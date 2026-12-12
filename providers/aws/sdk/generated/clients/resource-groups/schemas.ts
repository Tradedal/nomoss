// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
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
      "^arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26}\\/tag-sync-task\\/[a-z0-9]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\.-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\sa-zA-Z0-9_\\.-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_\\.-]{1,300}|[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_\\.-]{1,300}|[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26}|arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/([a-zA-Z0-9_\\.-]{1,300}|[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/([a-zA-Z0-9_\\.-]{1,300}|[a-zA-Z0-9_\\.-]{1,150}\\/[a-z0-9]{26})$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:[a-z0-9\\-]*:([a-z]{2}(-[a-z]+)+-\\d{1})?:([0-9]{12})?:.+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/]*={0,2}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^AWS::[a-zA-Z0-9]+::[a-zA-Z0-9]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^AWS::[a-zA-Z0-9]+::\\w+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^SUCCESS|FAILED|IN_PROGRESS|SKIPPED|arn:aws(-[a-z]+)*:[a-z0-9\\-]*:([a-z]{2}(-[a-z]+)+-\\d{1})?:([0-9]{12})?:.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^AWS::(AllSupported|[a-zA-Z0-9]+::[a-zA-Z0-9]+)|[\\s\\p{L}0-9_\\.-]*$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z-]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:\\/\\._-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group\\/[a-zA-Z0-9_\\.-]{1,150}\\/[a-zA-Z0-9]{22,26}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^awsApplication$", "u")),
);

export const CancelTagSyncTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type CancelTagSyncTaskInput = typeof CancelTagSyncTaskInput.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const MethodNotAllowedException = BadRequestException;

export type MethodNotAllowedException = typeof MethodNotAllowedException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const DeleteGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    Group: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type DeleteGroupInput = typeof DeleteGroupInput.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetGroupInput = DeleteGroupInput;

export type GetGroupInput = typeof GetGroupInput.Type;

export const GetGroupConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type GetGroupConfigurationInput = typeof GetGroupConfigurationInput.Type;

export const GetGroupQueryInput = DeleteGroupInput;

export type GetGroupQueryInput = typeof GetGroupQueryInput.Type;

export const GetTagSyncTaskInput = CancelTagSyncTaskInput;

export type GetTagSyncTaskInput = typeof GetTagSyncTaskInput.Type;

export const GetTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1600),
      schemaPattern_7,
    ),
  }),
);

export type GetTagsInput = typeof GetTagsInput.Type;

export const GroupResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    ResourceArns: Schema_Array(Schema_String.check(schemaPattern_9)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type GroupResourcesInput = typeof GroupResourcesInput.Type;

export const UngroupResourcesInput = GroupResourcesInput;

export type UngroupResourcesInput = typeof UngroupResourcesInput.Type;

export const UntagInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1600),
      schemaPattern_7,
    ),
    Keys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ),
  }),
);

export type UntagInput = typeof UntagInput.Type;

export const UntagResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1600),
          schemaPattern_7,
        ),
      ),
    ),
    Keys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
    ),
  }),
);

export type UntagResponseContent = typeof UntagResponseContent.Type;

export const UpdateGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    Group: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    Criticality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateGroupInput = typeof UpdateGroupInput.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const TagSyncTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagSyncTaskStatus" }),
);

export type TagSyncTaskStatus = typeof TagSyncTaskStatus.Type;

export const FailedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "FailedResource" }),
);

export type FailedResource = typeof FailedResource.Type;

export const PendingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "PendingResource" }),
);

export type PendingResource = typeof PendingResource.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
  }).annotate({ identifier: "ResourceIdentifier" }),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const GroupIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    GroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1600),
          schemaPattern_7,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    Criticality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "GroupIdentifier" }),
);

export type GroupIdentifier = typeof GroupIdentifier.Type;

export const ListTagSyncTasksFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1600),
          schemaPattern_7,
        ),
      ),
    ),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ListTagSyncTasksFilter" }),
);

export type ListTagSyncTasksFilter = typeof ListTagSyncTasksFilter.Type;

export const GroupLifecycleEventsDesiredStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GroupLifecycleEventsDesiredStatus" }),
  );

export type GroupLifecycleEventsDesiredStatus =
  typeof GroupLifecycleEventsDesiredStatus.Type;

export const QueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "QueryType" }),
  ),
);

export type QueryType = typeof QueryType.Type;

export const GroupConfigurationParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(80),
        schemaPattern_17,
      ),
      Values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_18,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "GroupConfigurationParameter" }),
);

export type GroupConfigurationParameter =
  typeof GroupConfigurationParameter.Type;

export const ApplicationTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1600),
      schemaPattern_19,
    ),
  ).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_20)).annotate({
      identifier: "ApplicationTag",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ApplicationTag = typeof ApplicationTag.Type;

export const GroupConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupConfigurationStatus" }),
);

export type GroupConfigurationStatus = typeof GroupConfigurationStatus.Type;

export const GroupLifecycleEventsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupLifecycleEventsStatus" }),
);

export type GroupLifecycleEventsStatus = typeof GroupLifecycleEventsStatus.Type;

export const ResourceFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceFilterName" }),
);

export type ResourceFilterName = typeof ResourceFilterName.Type;

export const QueryErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryErrorCode" }),
);

export type QueryErrorCode = typeof QueryErrorCode.Type;

export const ListGroupingStatusesFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ListGroupingStatusesFilterName" }),
);

export type ListGroupingStatusesFilterName =
  typeof ListGroupingStatusesFilterName.Type;

export const GroupingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupingType" }),
);

export type GroupingType = typeof GroupingType.Type;

export const GroupingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupingStatus" }),
);

export type GroupingStatus = typeof GroupingStatus.Type;

export const GroupFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupFilterName" }),
);

export type GroupFilterName = typeof GroupFilterName.Type;

export const ResourceStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatusValue" }),
);

export type ResourceStatusValue = typeof ResourceStatusValue.Type;

export const GetTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1600),
          schemaPattern_7,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetTagsResponseContent = typeof GetTagsResponseContent.Type;

export const TagInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1600),
      schemaPattern_7,
    ),
    Tags: Tags,
  }),
);

export type TagInput = typeof TagInput.Type;

export const TagResponseContent = GetTagsResponseContent;

export type TagResponseContent = typeof TagResponseContent.Type;

export const GroupResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Succeeded: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_9)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      Failed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FailedResource)),
      ),
      Pending: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PendingResource)),
      ),
    }),
);

export type GroupResourcesResponseContent =
  typeof GroupResourcesResponseContent.Type;

export const UngroupResourcesResponseContent = GroupResourcesResponseContent;

export type UngroupResourcesResponseContent =
  typeof UngroupResourcesResponseContent.Type;

export const ListTagSyncTasksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListTagSyncTasksFilter)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTagSyncTasksInput = typeof ListTagSyncTasksInput.Type;

export const UpdateAccountSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupLifecycleEventsDesiredStatus: Schema_optionalKey(
      optionalRestJsonMember(GroupLifecycleEventsDesiredStatus),
    ),
  }),
);

export type UpdateAccountSettingsInput = typeof UpdateAccountSettingsInput.Type;

export const ResourceQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: QueryType,
    Query: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "ResourceQuery" }),
);

export type ResourceQuery = typeof ResourceQuery.Type;

export const GroupConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(40),
      schemaPattern_12,
    ),
    Parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupConfigurationParameter)),
    ),
  }).annotate({ identifier: "GroupConfigurationItem" }),
);

export type GroupConfigurationItem = typeof GroupConfigurationItem.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1600),
      schemaPattern_7,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_5,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    Criticality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    ApplicationTag: Schema_optionalKey(optionalRestJsonMember(ApplicationTag)),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const AccountSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupLifecycleEventsDesiredStatus: Schema_optionalKey(
      optionalRestJsonMember(GroupLifecycleEventsDesiredStatus),
    ),
    GroupLifecycleEventsStatus: Schema_optionalKey(
      optionalRestJsonMember(GroupLifecycleEventsStatus),
    ),
    GroupLifecycleEventsStatusMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountSettings" }),
);

export type AccountSettings = typeof AccountSettings.Type;

export const ResourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceFilterName,
    Values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  }).annotate({ identifier: "ResourceFilter" }),
);

export type ResourceFilter = typeof ResourceFilter.Type;

export const QueryError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(QueryErrorCode)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueryError" }),
);

export type QueryError = typeof QueryError.Type;

export const ListGroupingStatusesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ListGroupingStatusesFilterName,
    Values: Schema_Array(Schema_String.check(schemaPattern_14)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "ListGroupingStatusesFilter" }),
);

export type ListGroupingStatusesFilter = typeof ListGroupingStatusesFilter.Type;

export const GroupingStatusesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    Action: Schema_optionalKey(optionalRestJsonMember(GroupingType)),
    Status: Schema_optionalKey(optionalRestJsonMember(GroupingStatus)),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GroupingStatusesItem" }),
);

export type GroupingStatusesItem = typeof GroupingStatusesItem.Type;

export const GroupFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: GroupFilterName,
    Values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
        schemaPattern_15,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  }).annotate({ identifier: "GroupFilter" }),
);

export type GroupFilter = typeof GroupFilter.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(ResourceStatusValue)),
  }).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const GetTagSyncTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1600),
            schemaPattern_7,
          ),
        ),
      ),
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
      TaskArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      TagKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      TagValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      ResourceQuery: Schema_optionalKey(optionalRestJsonMember(ResourceQuery)),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(TagSyncTaskStatus)),
      ErrorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetTagSyncTaskResponseContent =
  typeof GetTagSyncTaskResponseContent.Type;

export const SearchResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceQuery: ResourceQuery,
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type SearchResourcesInput = typeof SearchResourcesInput.Type;

export const StartTagSyncTaskInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    TagKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    TagValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    ResourceQuery: Schema_optionalKey(optionalRestJsonMember(ResourceQuery)),
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }),
);

export type StartTagSyncTaskInput = typeof StartTagSyncTaskInput.Type;

export const StartTagSyncTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1600),
            schemaPattern_7,
          ),
        ),
      ),
      GroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
      TaskArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      TagKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      TagValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      ResourceQuery: Schema_optionalKey(optionalRestJsonMember(ResourceQuery)),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type StartTagSyncTaskResponseContent =
  typeof StartTagSyncTaskResponseContent.Type;

export const UpdateGroupQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    Group: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    ResourceQuery: ResourceQuery,
  }),
);

export type UpdateGroupQueryInput = typeof UpdateGroupQueryInput.Type;

export const GroupQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_5,
    ),
    ResourceQuery: ResourceQuery,
  }).annotate({ identifier: "GroupQuery" }),
);

export type GroupQuery = typeof GroupQuery.Type;

export const TagSyncTaskItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1600),
          schemaPattern_7,
        ),
      ),
    ),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    TaskArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    TagKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    TagValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    ResourceQuery: Schema_optionalKey(optionalRestJsonMember(ResourceQuery)),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(TagSyncTaskStatus)),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TagSyncTaskItem" }),
);

export type TagSyncTaskItem = typeof TagSyncTaskItem.Type;

export const CreateGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    ResourceQuery: Schema_optionalKey(optionalRestJsonMember(ResourceQuery)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GroupConfigurationItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    Criticality: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
    DisplayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateGroupInput = typeof CreateGroupInput.Type;

export const PutGroupConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GroupConfigurationItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }),
);

export type PutGroupConfigurationInput = typeof PutGroupConfigurationInput.Type;

export const GroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GroupConfigurationItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    ProposedConfiguration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GroupConfigurationItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(GroupConfigurationStatus),
    ),
    FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupConfiguration" }),
);

export type GroupConfiguration = typeof GroupConfiguration.Type;

export const DeleteGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(optionalRestJsonMember(Group)),
  }),
);

export type DeleteGroupResponseContent = typeof DeleteGroupResponseContent.Type;

export const GetGroupResponseContent = DeleteGroupResponseContent;

export type GetGroupResponseContent = typeof GetGroupResponseContent.Type;

export const ListGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupIdentifier)),
    ),
    Groups: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Group))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListGroupsResponseContent = typeof ListGroupsResponseContent.Type;

export const UpdateGroupResponseContent = DeleteGroupResponseContent;

export type UpdateGroupResponseContent = typeof UpdateGroupResponseContent.Type;

export const GetAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountSettings: Schema_optionalKey(
        optionalRestJsonMember(AccountSettings),
      ),
    }),
  );

export type GetAccountSettingsResponseContent =
  typeof GetAccountSettingsResponseContent.Type;

export const UpdateAccountSettingsResponseContent =
  GetAccountSettingsResponseContent;

export type UpdateAccountSettingsResponseContent =
  typeof UpdateAccountSettingsResponseContent.Type;

export const ListGroupResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_5,
        ),
      ),
    ),
    Group: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_6,
        ),
      ),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceFilter)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListGroupResourcesInput = typeof ListGroupResourcesInput.Type;

export const SearchResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceIdentifier)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
      QueryErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QueryError)),
      ),
    }),
);

export type SearchResourcesResponseContent =
  typeof SearchResourcesResponseContent.Type;

export const ListGroupingStatusesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListGroupingStatusesFilter)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListGroupingStatusesInput = typeof ListGroupingStatusesInput.Type;

export const ListGroupingStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Group: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_6,
          ),
        ),
      ),
      GroupingStatuses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupingStatusesItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListGroupingStatusesResponseContent =
  typeof ListGroupingStatusesResponseContent.Type;

export const ListGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupFilter)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListGroupsInput = typeof ListGroupsInput.Type;

export const ListGroupResourcesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(optionalRestJsonMember(ResourceIdentifier)),
    Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
  }).annotate({ identifier: "ListGroupResourcesItem" }),
);

export type ListGroupResourcesItem = typeof ListGroupResourcesItem.Type;

export const GetGroupQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupQuery: Schema_optionalKey(optionalRestJsonMember(GroupQuery)),
    }),
);

export type GetGroupQueryResponseContent =
  typeof GetGroupQueryResponseContent.Type;

export const UpdateGroupQueryResponseContent = GetGroupQueryResponseContent;

export type UpdateGroupQueryResponseContent =
  typeof UpdateGroupQueryResponseContent.Type;

export const ListTagSyncTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TagSyncTasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TagSyncTaskItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListTagSyncTasksResponseContent =
  typeof ListTagSyncTasksResponseContent.Type;

export const CreateGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(optionalRestJsonMember(Group)),
    ResourceQuery: Schema_optionalKey(optionalRestJsonMember(ResourceQuery)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    GroupConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GroupConfiguration),
    ),
  }),
);

export type CreateGroupResponseContent = typeof CreateGroupResponseContent.Type;

export const GetGroupConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GroupConfiguration),
      ),
    }),
  );

export type GetGroupConfigurationResponseContent =
  typeof GetGroupConfigurationResponseContent.Type;

export const ListGroupResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ListGroupResourcesItem)),
      ),
      ResourceIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceIdentifier)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_10,
          ),
        ),
      ),
      QueryErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QueryError)),
      ),
    }),
  );

export type ListGroupResourcesResponseContent =
  typeof ListGroupResourcesResponseContent.Type;
