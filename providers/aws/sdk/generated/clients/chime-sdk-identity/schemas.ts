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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9]([A-Za-z0-9:\\-_\\.@]{0,62}[A-Za-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:lex:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:bot-alias\\/[A-Z0-9]{10}\\/[A-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z]_?)+$", "u")),
);

export const CreateAppInstanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateAppInstanceResponseContent =
  typeof CreateAppInstanceResponseContent.Type;

export const CreateAppInstanceAdminRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceAdminArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
    }),
);

export type CreateAppInstanceAdminRequest =
  typeof CreateAppInstanceAdminRequest.Type;

export const CreateAppInstanceBotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceBotArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateAppInstanceBotResponseContent =
  typeof CreateAppInstanceBotResponseContent.Type;

export const CreateAppInstanceUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateAppInstanceUserResponseContent =
  typeof CreateAppInstanceUserResponseContent.Type;

export const DeleteAppInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
  }),
);

export type DeleteAppInstanceRequest = typeof DeleteAppInstanceRequest.Type;

export const DeleteAppInstanceAdminRequest = CreateAppInstanceAdminRequest;

export type DeleteAppInstanceAdminRequest =
  typeof DeleteAppInstanceAdminRequest.Type;

export const DeleteAppInstanceBotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceBotArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
    }),
);

export type DeleteAppInstanceBotRequest =
  typeof DeleteAppInstanceBotRequest.Type;

export const DeleteAppInstanceUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
    }),
);

export type DeleteAppInstanceUserRequest =
  typeof DeleteAppInstanceUserRequest.Type;

export const DeregisterAppInstanceUserEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      EndpointId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type DeregisterAppInstanceUserEndpointRequest =
  typeof DeregisterAppInstanceUserEndpointRequest.Type;

export const DescribeAppInstanceRequest = DeleteAppInstanceRequest;

export type DescribeAppInstanceRequest = typeof DescribeAppInstanceRequest.Type;

export const DescribeAppInstanceAdminRequest = CreateAppInstanceAdminRequest;

export type DescribeAppInstanceAdminRequest =
  typeof DescribeAppInstanceAdminRequest.Type;

export const DescribeAppInstanceBotRequest = DeleteAppInstanceBotRequest;

export type DescribeAppInstanceBotRequest =
  typeof DescribeAppInstanceBotRequest.Type;

export const DescribeAppInstanceUserRequest = DeleteAppInstanceUserRequest;

export type DescribeAppInstanceUserRequest =
  typeof DescribeAppInstanceUserRequest.Type;

export const DescribeAppInstanceUserEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1600),
        schemaPattern_2,
      ),
      EndpointId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type DescribeAppInstanceUserEndpointRequest =
  typeof DescribeAppInstanceUserEndpointRequest.Type;

export const GetAppInstanceRetentionSettingsRequest = DeleteAppInstanceRequest;

export type GetAppInstanceRetentionSettingsRequest =
  typeof GetAppInstanceRetentionSettingsRequest.Type;

export const ListAppInstanceAdminsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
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
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListAppInstanceAdminsRequest =
  typeof ListAppInstanceAdminsRequest.Type;

export const ListAppInstanceBotsRequest = ListAppInstanceAdminsRequest;

export type ListAppInstanceBotsRequest = typeof ListAppInstanceBotsRequest.Type;

export const ListAppInstanceUserEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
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
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAppInstanceUserEndpointsRequest =
  typeof ListAppInstanceUserEndpointsRequest.Type;

export const ListAppInstanceUsersRequest = ListAppInstanceAdminsRequest;

export type ListAppInstanceUsersRequest =
  typeof ListAppInstanceUsersRequest.Type;

export const ListAppInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListAppInstancesRequest = typeof ListAppInstancesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterAppInstanceUserEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      EndpointId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type RegisterAppInstanceUserEndpointResponseContent =
  typeof RegisterAppInstanceUserEndpointResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
    TagKeys: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAppInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    Metadata: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }),
);

export type UpdateAppInstanceRequest = typeof UpdateAppInstanceRequest.Type;

export const UpdateAppInstanceResponseContent =
  CreateAppInstanceResponseContent;

export type UpdateAppInstanceResponseContent =
  typeof UpdateAppInstanceResponseContent.Type;

export const UpdateAppInstanceBotResponseContent =
  CreateAppInstanceBotResponseContent;

export type UpdateAppInstanceBotResponseContent =
  typeof UpdateAppInstanceBotResponseContent.Type;

export const UpdateAppInstanceUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_6,
      ),
      Metadata: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
    }),
);

export type UpdateAppInstanceUserRequest =
  typeof UpdateAppInstanceUserRequest.Type;

export const UpdateAppInstanceUserResponseContent =
  CreateAppInstanceUserResponseContent;

export type UpdateAppInstanceUserResponseContent =
  typeof UpdateAppInstanceUserResponseContent.Type;

export const UpdateAppInstanceUserEndpointResponseContent =
  RegisterAppInstanceUserEndpointResponseContent;

export type UpdateAppInstanceUserEndpointResponseContent =
  typeof UpdateAppInstanceUserEndpointResponseContent.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = typeof Identity.Type;

export const AppInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AppInstance" }),
);

export type AppInstance = typeof AppInstance.Type;

export const AppInstanceBotSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceBotArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AppInstanceBotSummary" }),
);

export type AppInstanceBotSummary = typeof AppInstanceBotSummary.Type;

export const AppInstanceUserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceUserArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AppInstanceUserSummary" }),
);

export type AppInstanceUserSummary = typeof AppInstanceUserSummary.Type;

export const AppInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AppInstanceSummary" }),
);

export type AppInstanceSummary = typeof AppInstanceSummary.Type;

export const AppInstanceUserEndpointType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AppInstanceUserEndpointType" }),
);

export type AppInstanceUserEndpointType =
  typeof AppInstanceUserEndpointType.Type;

export const EndpointAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_2,
    ),
    VoipDeviceToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EndpointAttributes" }),
);

export type EndpointAttributes = typeof EndpointAttributes.Type;

export const AllowMessages = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowMessages" }),
);

export type AllowMessages = typeof AllowMessages.Type;

export const ExpirationCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExpirationCriterion" }),
);

export type ExpirationCriterion = typeof ExpirationCriterion.Type;

export const ChannelRetentionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5475).annotate({
            expected: "a value less than or equal to 5475",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelRetentionSettings" }),
);

export type ChannelRetentionSettings = typeof ChannelRetentionSettings.Type;

export const RespondsTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RespondsTo" }),
);

export type RespondsTo = typeof RespondsTo.Type;

export const EndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointStatus" }),
);

export type EndpointStatus = typeof EndpointStatus.Type;

export const EndpointStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointStatusReason" }),
);

export type EndpointStatusReason = typeof EndpointStatusReason.Type;

export const StandardMessages = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StandardMessages" }),
);

export type StandardMessages = typeof StandardMessages.Type;

export const TargetedMessages = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetedMessages" }),
);

export type TargetedMessages = typeof TargetedMessages.Type;

export const CreateAppInstanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    ClientRequestToken: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type CreateAppInstanceRequest = typeof CreateAppInstanceRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const ResourceLimitExceededException = BadRequestException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const ServiceFailureException = BadRequestException;

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const ServiceUnavailableException = BadRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottledClientException = BadRequestException;

export type ThrottledClientException = typeof ThrottledClientException.Type;

export const UnauthorizedClientException = BadRequestException;

export type UnauthorizedClientException =
  typeof UnauthorizedClientException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const CreateAppInstanceAdminResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceAdmin: Schema_optionalKey(optionalRestJsonMember(Identity)),
      AppInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type CreateAppInstanceAdminResponseContent =
  typeof CreateAppInstanceAdminResponseContent.Type;

export const AppInstanceAdmin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Admin: Schema_optionalKey(optionalRestJsonMember(Identity)),
    AppInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AppInstanceAdmin" }),
);

export type AppInstanceAdmin = typeof AppInstanceAdmin.Type;

export const AppInstanceAdminSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Admin: Schema_optionalKey(optionalRestJsonMember(Identity)),
  }).annotate({ identifier: "AppInstanceAdminSummary" }),
);

export type AppInstanceAdminSummary = typeof AppInstanceAdminSummary.Type;

export const DescribeAppInstanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstance: Schema_optionalKey(optionalRestJsonMember(AppInstance)),
    }),
  );

export type DescribeAppInstanceResponseContent =
  typeof DescribeAppInstanceResponseContent.Type;

export const ListAppInstanceBotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      AppInstanceBots: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppInstanceBotSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAppInstanceBotsResponseContent =
  typeof ListAppInstanceBotsResponseContent.Type;

export const ListAppInstanceUsersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      AppInstanceUsers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppInstanceUserSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAppInstanceUsersResponseContent =
  typeof ListAppInstanceUsersResponseContent.Type;

export const ListAppInstancesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstances: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppInstanceSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListAppInstancesResponseContent =
  typeof ListAppInstancesResponseContent.Type;

export const RegisterAppInstanceUserEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1600),
            schemaPattern_2,
          ),
        ),
      ),
      Type: AppInstanceUserEndpointType,
      ResourceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      EndpointAttributes: EndpointAttributes,
      ClientRequestToken: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      AllowMessages: Schema_optionalKey(optionalRestJsonMember(AllowMessages)),
    }),
  );

export type RegisterAppInstanceUserEndpointRequest =
  typeof RegisterAppInstanceUserEndpointRequest.Type;

export const UpdateAppInstanceUserEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      EndpointId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1600),
            schemaPattern_2,
          ),
        ),
      ),
      AllowMessages: Schema_optionalKey(optionalRestJsonMember(AllowMessages)),
    }),
  );

export type UpdateAppInstanceUserEndpointRequest =
  typeof UpdateAppInstanceUserEndpointRequest.Type;

export const ExpirationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExpirationDays: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(5475).annotate({
        expected: "a value less than or equal to 5475",
      }),
    ),
    ExpirationCriterion: ExpirationCriterion,
  }).annotate({ identifier: "ExpirationSettings" }),
);

export type ExpirationSettings = typeof ExpirationSettings.Type;

export const AppInstanceRetentionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelRetentionSettings: Schema_optionalKey(
        optionalRestJsonMember(ChannelRetentionSettings),
      ),
    }).annotate({ identifier: "AppInstanceRetentionSettings" }),
);

export type AppInstanceRetentionSettings =
  typeof AppInstanceRetentionSettings.Type;

export const EndpointState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: EndpointStatus,
    StatusReason: Schema_optionalKey(
      optionalRestJsonMember(EndpointStatusReason),
    ),
  }).annotate({ identifier: "EndpointState" }),
);

export type EndpointState = typeof EndpointState.Type;

export const InvokedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StandardMessages: StandardMessages,
    TargetedMessages: TargetedMessages,
  }).annotate({ identifier: "InvokedBy" }),
);

export type InvokedBy = typeof InvokedBy.Type;

export const DescribeAppInstanceAdminResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceAdmin: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceAdmin),
      ),
    }),
  );

export type DescribeAppInstanceAdminResponseContent =
  typeof DescribeAppInstanceAdminResponseContent.Type;

export const ListAppInstanceAdminsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      AppInstanceAdmins: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppInstanceAdminSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAppInstanceAdminsResponseContent =
  typeof ListAppInstanceAdminsResponseContent.Type;

export const CreateAppInstanceUserRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      AppInstanceUserId: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_6,
      ),
      Metadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      ClientRequestToken: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      ExpirationSettings: Schema_optionalKey(
        optionalRestJsonMember(ExpirationSettings),
      ),
    }),
);

export type CreateAppInstanceUserRequest =
  typeof CreateAppInstanceUserRequest.Type;

export const PutAppInstanceUserExpirationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      ExpirationSettings: Schema_optionalKey(
        optionalRestJsonMember(ExpirationSettings),
      ),
    }),
  );

export type PutAppInstanceUserExpirationSettingsRequest =
  typeof PutAppInstanceUserExpirationSettingsRequest.Type;

export const PutAppInstanceUserExpirationSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      ExpirationSettings: Schema_optionalKey(
        optionalRestJsonMember(ExpirationSettings),
      ),
    }),
  );

export type PutAppInstanceUserExpirationSettingsResponseContent =
  typeof PutAppInstanceUserExpirationSettingsResponseContent.Type;

export const AppInstanceUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceUserArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ExpirationSettings: Schema_optionalKey(
      optionalRestJsonMember(ExpirationSettings),
    ),
  }).annotate({ identifier: "AppInstanceUser" }),
);

export type AppInstanceUser = typeof AppInstanceUser.Type;

export const GetAppInstanceRetentionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceRetentionSettings: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceRetentionSettings),
      ),
      InitiateDeletionTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetAppInstanceRetentionSettingsResponseContent =
  typeof GetAppInstanceRetentionSettingsResponseContent.Type;

export const PutAppInstanceRetentionSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      AppInstanceRetentionSettings: AppInstanceRetentionSettings,
    }),
  );

export type PutAppInstanceRetentionSettingsRequest =
  typeof PutAppInstanceRetentionSettingsRequest.Type;

export const PutAppInstanceRetentionSettingsResponseContent =
  GetAppInstanceRetentionSettingsResponseContent;

export type PutAppInstanceRetentionSettingsResponseContent =
  typeof PutAppInstanceRetentionSettingsResponseContent.Type;

export const AppInstanceUserEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceUserArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    EndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1600),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(AppInstanceUserEndpointType),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    EndpointAttributes: Schema_optionalKey(
      optionalRestJsonMember(EndpointAttributes),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AllowMessages: Schema_optionalKey(optionalRestJsonMember(AllowMessages)),
    EndpointState: Schema_optionalKey(optionalRestJsonMember(EndpointState)),
  }).annotate({ identifier: "AppInstanceUserEndpoint" }),
);

export type AppInstanceUserEndpoint = typeof AppInstanceUserEndpoint.Type;

export const AppInstanceUserEndpointSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceUserArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      EndpointId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1600),
            schemaPattern_2,
          ),
        ),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceUserEndpointType),
      ),
      AllowMessages: Schema_optionalKey(optionalRestJsonMember(AllowMessages)),
      EndpointState: Schema_optionalKey(optionalRestJsonMember(EndpointState)),
    }).annotate({ identifier: "AppInstanceUserEndpointSummary" }),
);

export type AppInstanceUserEndpointSummary =
  typeof AppInstanceUserEndpointSummary.Type;

export const LexConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RespondsTo: Schema_optionalKey(optionalRestJsonMember(RespondsTo)),
    InvokedBy: Schema_optionalKey(optionalRestJsonMember(InvokedBy)),
    LexBotAliasArn: Schema_String.check(
      Schema_isMinCodePoints(15),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    LocaleId: Schema_String,
    WelcomeIntent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "LexConfiguration" }),
);

export type LexConfiguration = typeof LexConfiguration.Type;

export const DescribeAppInstanceUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUser: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceUser),
      ),
    }),
  );

export type DescribeAppInstanceUserResponseContent =
  typeof DescribeAppInstanceUserResponseContent.Type;

export const DescribeAppInstanceUserEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserEndpoint: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceUserEndpoint),
      ),
    }),
  );

export type DescribeAppInstanceUserEndpointResponseContent =
  typeof DescribeAppInstanceUserEndpointResponseContent.Type;

export const ListAppInstanceUserEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserEndpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppInstanceUserEndpointSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAppInstanceUserEndpointsResponseContent =
  typeof ListAppInstanceUserEndpointsResponseContent.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Lex: LexConfiguration,
  }).annotate({ identifier: "Configuration" }),
);

export type Configuration = typeof Configuration.Type;

export const CreateAppInstanceBotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      Metadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      ClientRequestToken: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      Configuration: Configuration,
    }),
);

export type CreateAppInstanceBotRequest =
  typeof CreateAppInstanceBotRequest.Type;

export const UpdateAppInstanceBotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AppInstanceBotArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      Name: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      Metadata: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      Configuration: Schema_optionalKey(optionalRestJsonMember(Configuration)),
    }),
);

export type UpdateAppInstanceBotRequest =
  typeof UpdateAppInstanceBotRequest.Type;

export const AppInstanceBot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceBotArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    Configuration: Schema_optionalKey(optionalRestJsonMember(Configuration)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AppInstanceBot" }),
);

export type AppInstanceBot = typeof AppInstanceBot.Type;

export const DescribeAppInstanceBotResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceBot: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceBot),
      ),
    }),
  );

export type DescribeAppInstanceBotResponseContent =
  typeof DescribeAppInstanceBotResponseContent.Type;
