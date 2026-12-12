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
  makeFilterGroup as Schema_makeFilterGroup,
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
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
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
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:lambda:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9\\-_\\.]+(:(\\$LATEST|[a-zA-Z0-9\\-_]+))?$",
      "u",
    ),
  ),
);

export const AssociateChannelFlowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChannelFlowArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
    }),
);

export type AssociateChannelFlowRequest =
  typeof AssociateChannelFlowRequest.Type;

export const ChannelFlowCallbackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      CallbackId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type ChannelFlowCallbackResponseContent =
  typeof ChannelFlowCallbackResponseContent.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const CreateChannelBanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    MemberArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type CreateChannelBanRequest = typeof CreateChannelBanRequest.Type;

export const CreateChannelFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelFlowArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateChannelFlowResponseContent =
  typeof CreateChannelFlowResponseContent.Type;

export const CreateChannelModeratorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChannelModeratorArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
    }),
);

export type CreateChannelModeratorRequest =
  typeof CreateChannelModeratorRequest.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteChannelBanRequest = CreateChannelBanRequest;

export type DeleteChannelBanRequest = typeof DeleteChannelBanRequest.Type;

export const DeleteChannelFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelFlowArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type DeleteChannelFlowRequest = typeof DeleteChannelFlowRequest.Type;

export const DeleteChannelMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      MemberArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteChannelMembershipRequest =
  typeof DeleteChannelMembershipRequest.Type;

export const DeleteChannelMessageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      MessageId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteChannelMessageRequest =
  typeof DeleteChannelMessageRequest.Type;

export const DeleteChannelModeratorRequest = CreateChannelModeratorRequest;

export type DeleteChannelModeratorRequest =
  typeof DeleteChannelModeratorRequest.Type;

export const DeleteMessagingStreamingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
    }),
  );

export type DeleteMessagingStreamingConfigurationsRequest =
  typeof DeleteMessagingStreamingConfigurationsRequest.Type;

export const DescribeChannelRequest = DeleteChannelRequest;

export type DescribeChannelRequest = typeof DescribeChannelRequest.Type;

export const DescribeChannelBanRequest = CreateChannelBanRequest;

export type DescribeChannelBanRequest = typeof DescribeChannelBanRequest.Type;

export const DescribeChannelFlowRequest = DeleteChannelFlowRequest;

export type DescribeChannelFlowRequest = typeof DescribeChannelFlowRequest.Type;

export const DescribeChannelMembershipRequest = DeleteChannelMembershipRequest;

export type DescribeChannelMembershipRequest =
  typeof DescribeChannelMembershipRequest.Type;

export const DescribeChannelMembershipForAppInstanceUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      AppInstanceUserArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
    }),
  );

export type DescribeChannelMembershipForAppInstanceUserRequest =
  typeof DescribeChannelMembershipForAppInstanceUserRequest.Type;

export const DescribeChannelModeratedByAppInstanceUserRequest =
  DescribeChannelMembershipForAppInstanceUserRequest;

export type DescribeChannelModeratedByAppInstanceUserRequest =
  typeof DescribeChannelModeratedByAppInstanceUserRequest.Type;

export const DescribeChannelModeratorRequest = CreateChannelModeratorRequest;

export type DescribeChannelModeratorRequest =
  typeof DescribeChannelModeratorRequest.Type;

export const DisassociateChannelFlowRequest = AssociateChannelFlowRequest;

export type DisassociateChannelFlowRequest =
  typeof DisassociateChannelFlowRequest.Type;

export const GetChannelMembershipPreferencesRequest = CreateChannelBanRequest;

export type GetChannelMembershipPreferencesRequest =
  typeof GetChannelMembershipPreferencesRequest.Type;

export const GetChannelMessageRequest = DeleteChannelMessageRequest;

export type GetChannelMessageRequest = typeof GetChannelMessageRequest.Type;

export const GetChannelMessageStatusRequest = DeleteChannelMessageRequest;

export type GetChannelMessageStatusRequest =
  typeof GetChannelMessageStatusRequest.Type;

export const GetMessagingStreamingConfigurationsRequest =
  DeleteMessagingStreamingConfigurationsRequest;

export type GetMessagingStreamingConfigurationsRequest =
  typeof GetMessagingStreamingConfigurationsRequest.Type;

export const ListChannelBansRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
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
          schemaPattern_4,
        ),
      ),
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type ListChannelBansRequest = typeof ListChannelBansRequest.Type;

export const ListChannelFlowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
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
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListChannelFlowsRequest = typeof ListChannelFlowsRequest.Type;

export const ListChannelMembershipsForAppInstanceUserRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceUserArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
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
            schemaPattern_4,
          ),
        ),
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
    }),
  );

export type ListChannelMembershipsForAppInstanceUserRequest =
  typeof ListChannelMembershipsForAppInstanceUserRequest.Type;

export const ListChannelModeratorsRequest = ListChannelBansRequest;

export type ListChannelModeratorsRequest =
  typeof ListChannelModeratorsRequest.Type;

export const ListChannelsAssociatedWithChannelFlowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelFlowArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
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
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListChannelsAssociatedWithChannelFlowRequest =
  typeof ListChannelsAssociatedWithChannelFlowRequest.Type;

export const ListChannelsModeratedByAppInstanceUserRequest =
  ListChannelMembershipsForAppInstanceUserRequest;

export type ListChannelsModeratedByAppInstanceUserRequest =
  typeof ListChannelsModeratedByAppInstanceUserRequest.Type;

export const ListSubChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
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
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListSubChannelsRequest = typeof ListSubChannelsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RedactChannelMessageRequest = DeleteChannelMessageRequest;

export type RedactChannelMessageRequest =
  typeof RedactChannelMessageRequest.Type;

export const RedactChannelMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      MessageId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type RedactChannelMessageResponseContent =
  typeof RedactChannelMessageResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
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

export const UpdateChannelResponseContent = CreateChannelResponseContent;

export type UpdateChannelResponseContent =
  typeof UpdateChannelResponseContent.Type;

export const UpdateChannelFlowResponseContent =
  CreateChannelFlowResponseContent;

export type UpdateChannelFlowResponseContent =
  typeof UpdateChannelFlowResponseContent.Type;

export const UpdateChannelMessageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      MessageId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      Content: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        schemaPattern_6,
      ),
      Metadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      ContentType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(45),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type UpdateChannelMessageRequest =
  typeof UpdateChannelMessageRequest.Type;

export const UpdateChannelReadMarkerRequest = DeleteChannelRequest;

export type UpdateChannelReadMarkerRequest =
  typeof UpdateChannelReadMarkerRequest.Type;

export const UpdateChannelReadMarkerResponseContent =
  CreateChannelResponseContent;

export type UpdateChannelReadMarkerResponseContent =
  typeof UpdateChannelReadMarkerResponseContent.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const ChannelMembershipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelMembershipType" }),
);

export type ChannelMembershipType = typeof ChannelMembershipType.Type;

export const ChannelMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelMode" }),
);

export type ChannelMode = typeof ChannelMode.Type;

export const ChannelPrivacy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelPrivacy" }),
);

export type ChannelPrivacy = typeof ChannelPrivacy.Type;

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

export const ElasticChannelConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaximumSubChannels: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
      TargetMembershipsPerSubChannel: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
      MinimumMembershipPercentage: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(40).annotate({
          expected: "a value less than or equal to 40",
        }),
      ),
    }).annotate({ identifier: "ElasticChannelConfiguration" }),
);

export type ElasticChannelConfiguration =
  typeof ElasticChannelConfiguration.Type;

export const Identity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "Identity" }),
);

export type Identity = typeof Identity.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const MessagingSessionEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "MessagingSessionEndpoint" }),
);

export type MessagingSessionEndpoint = typeof MessagingSessionEndpoint.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const SubChannelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    MembershipCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SubChannelSummary" }),
);

export type SubChannelSummary = typeof SubChannelSummary.Type;

export const ChannelMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelMessageType" }),
);

export type ChannelMessageType = typeof ChannelMessageType.Type;

export const ChannelMessagePersistenceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ChannelMessagePersistenceType" }),
);

export type ChannelMessagePersistenceType =
  typeof ChannelMessagePersistenceType.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const ExpirationCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExpirationCriterion" }),
);

export type ExpirationCriterion = typeof ExpirationCriterion.Type;

export const FallbackAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FallbackAction" }),
);

export type FallbackAction = typeof FallbackAction.Type;

export const ChannelMessageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelMessageStatus" }),
);

export type ChannelMessageStatus = typeof ChannelMessageStatus.Type;

export const MessagingDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessagingDataType" }),
);

export type MessagingDataType = typeof MessagingDataType.Type;

export const SearchFieldKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchFieldKey" }),
);

export type SearchFieldKey = typeof SearchFieldKey.Type;

export const SearchFieldOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchFieldOperator" }),
);

export type SearchFieldOperator = typeof SearchFieldOperator.Type;

export const PushNotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PushNotificationType" }),
);

export type PushNotificationType = typeof PushNotificationType.Type;

export const MessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StringValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "MessageAttributeValue" }),
);

export type MessageAttributeValue = typeof MessageAttributeValue.Type;

export const AllowNotifications = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowNotifications" }),
);

export type AllowNotifications = typeof AllowNotifications.Type;

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvocationType" }),
);

export type InvocationType = typeof InvocationType.Type;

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

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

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

export const ResourceLimitExceededException = BadRequestException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const BatchCreateChannelMembershipError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MemberArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
      ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchCreateChannelMembershipError" }),
  );

export type BatchCreateChannelMembershipError =
  typeof BatchCreateChannelMembershipError.Type;

export const BatchCreateChannelMembershipRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(ChannelMembershipType)),
      MemberArns: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type BatchCreateChannelMembershipRequest =
  typeof BatchCreateChannelMembershipRequest.Type;

export const CreateChannelMembershipRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      MemberArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      Type: ChannelMembershipType,
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateChannelMembershipRequest =
  typeof CreateChannelMembershipRequest.Type;

export const ListChannelMembershipsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(ChannelMembershipType)),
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
            schemaPattern_4,
          ),
        ),
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListChannelMembershipsRequest =
  typeof ListChannelMembershipsRequest.Type;

export const AppInstanceUserMembershipSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(optionalRestJsonMember(ChannelMembershipType)),
      ReadMarkerTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "AppInstanceUserMembershipSummary" }),
  );

export type AppInstanceUserMembershipSummary =
  typeof AppInstanceUserMembershipSummary.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(ChannelMode)),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    Privacy: Schema_optionalKey(optionalRestJsonMember(ChannelPrivacy)),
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
          schemaPattern_4,
        ),
      ),
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ChannelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(ChannelMode)),
    Privacy: Schema_optionalKey(optionalRestJsonMember(ChannelPrivacy)),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    LastMessageTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ChannelSummary" }),
);

export type ChannelSummary = typeof ChannelSummary.Type;

export const ChannelAssociatedWithFlowSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      Mode: Schema_optionalKey(optionalRestJsonMember(ChannelMode)),
      Privacy: Schema_optionalKey(optionalRestJsonMember(ChannelPrivacy)),
      Metadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "ChannelAssociatedWithFlowSummary" }),
  );

export type ChannelAssociatedWithFlowSummary =
  typeof ChannelAssociatedWithFlowSummary.Type;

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
      schemaPattern,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateChannelBanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
    }),
);

export type CreateChannelBanResponseContent =
  typeof CreateChannelBanResponseContent.Type;

export const CreateChannelMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateChannelMembershipResponseContent =
  typeof CreateChannelMembershipResponseContent.Type;

export const CreateChannelModeratorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      ChannelModerator: Schema_optionalKey(optionalRestJsonMember(Identity)),
    }),
  );

export type CreateChannelModeratorResponseContent =
  typeof CreateChannelModeratorResponseContent.Type;

export const BatchChannelMemberships = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvitedBy: Schema_optionalKey(optionalRestJsonMember(Identity)),
    Type: Schema_optionalKey(optionalRestJsonMember(ChannelMembershipType)),
    Members: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Identity))),
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "BatchChannelMemberships" }),
);

export type BatchChannelMemberships = typeof BatchChannelMemberships.Type;

export const ChannelBan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Identity)),
  }).annotate({ identifier: "ChannelBan" }),
);

export type ChannelBan = typeof ChannelBan.Type;

export const ChannelMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvitedBy: Schema_optionalKey(optionalRestJsonMember(Identity)),
    Type: Schema_optionalKey(optionalRestJsonMember(ChannelMembershipType)),
    Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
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
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelMembership" }),
);

export type ChannelMembership = typeof ChannelMembership.Type;

export const ChannelModerator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Moderator: Schema_optionalKey(optionalRestJsonMember(Identity)),
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Identity)),
  }).annotate({ identifier: "ChannelModerator" }),
);

export type ChannelModerator = typeof ChannelModerator.Type;

export const ChannelBanSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
  }).annotate({ identifier: "ChannelBanSummary" }),
);

export type ChannelBanSummary = typeof ChannelBanSummary.Type;

export const ChannelMembershipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
  }).annotate({ identifier: "ChannelMembershipSummary" }),
);

export type ChannelMembershipSummary = typeof ChannelMembershipSummary.Type;

export const ChannelModeratorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Moderator: Schema_optionalKey(optionalRestJsonMember(Identity)),
  }).annotate({ identifier: "ChannelModeratorSummary" }),
);

export type ChannelModeratorSummary = typeof ChannelModeratorSummary.Type;

export const GetMessagingSessionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
    }),
  );

export type GetMessagingSessionEndpointRequest =
  typeof GetMessagingSessionEndpointRequest.Type;

export const GetMessagingSessionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Endpoint: Schema_optionalKey(
        optionalRestJsonMember(MessagingSessionEndpoint),
      ),
    }),
  );

export type GetMessagingSessionEndpointResponseContent =
  typeof GetMessagingSessionEndpointResponseContent.Type;

export const ListChannelMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    NotBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    NotAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
          schemaPattern_4,
        ),
      ),
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListChannelMessagesRequest = typeof ListChannelMessagesRequest.Type;

export const ListSubChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      SubChannels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SubChannelSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListSubChannelsResponseContent =
  typeof ListSubChannelsResponseContent.Type;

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

export const ChannelMessageStatusStructure = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Value: Schema_optionalKey(optionalRestJsonMember(ChannelMessageStatus)),
      Detail: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "ChannelMessageStatusStructure" }),
);

export type ChannelMessageStatusStructure =
  typeof ChannelMessageStatusStructure.Type;

export const StreamingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataType: MessagingDataType,
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
  }).annotate({ identifier: "StreamingConfiguration" }),
);

export type StreamingConfiguration = typeof StreamingConfiguration.Type;

export const SearchField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: SearchFieldKey,
    Values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_6,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    Operator: SearchFieldOperator,
  }).annotate({ identifier: "SearchField" }),
);

export type SearchField = typeof SearchField.Type;

export const PushNotificationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Title: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      Body: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(150),
            schemaPattern_6,
          ),
        ),
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(PushNotificationType)),
    }).annotate({ identifier: "PushNotificationConfiguration" }),
);

export type PushNotificationConfiguration =
  typeof PushNotificationConfiguration.Type;

export const MessageAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MessageAttributeValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_makeFilterGroup([
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_6,
        ]).annotate({ format: "password" }),
      ),
    ).annotate({
      identifier: "MessageAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MessageAttributeMap = typeof MessageAttributeMap.Type;

export const PushNotificationPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AllowNotifications: AllowNotifications,
      FilterRule: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "PushNotificationPreferences" }),
);

export type PushNotificationPreferences =
  typeof PushNotificationPreferences.Type;

export const LambdaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(15),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    InvocationType: InvocationType,
  }).annotate({ identifier: "LambdaConfiguration" }),
);

export type LambdaConfiguration = typeof LambdaConfiguration.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Channels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const SearchChannelsResponseContent = ListChannelsResponseContent;

export type SearchChannelsResponseContent =
  typeof SearchChannelsResponseContent.Type;

export const ChannelMembershipForAppInstanceUserSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelSummary: Schema_optionalKey(
        optionalRestJsonMember(ChannelSummary),
      ),
      AppInstanceUserMembershipSummary: Schema_optionalKey(
        optionalRestJsonMember(AppInstanceUserMembershipSummary),
      ),
    }).annotate({ identifier: "ChannelMembershipForAppInstanceUserSummary" }),
  );

export type ChannelMembershipForAppInstanceUserSummary =
  typeof ChannelMembershipForAppInstanceUserSummary.Type;

export const ChannelModeratedByAppInstanceUserSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelSummary: Schema_optionalKey(
        optionalRestJsonMember(ChannelSummary),
      ),
    }).annotate({ identifier: "ChannelModeratedByAppInstanceUserSummary" }),
  );

export type ChannelModeratedByAppInstanceUserSummary =
  typeof ChannelModeratedByAppInstanceUserSummary.Type;

export const ListChannelsAssociatedWithChannelFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Channels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelAssociatedWithFlowSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListChannelsAssociatedWithChannelFlowResponseContent =
  typeof ListChannelsAssociatedWithChannelFlowResponseContent.Type;

export const BatchCreateChannelMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BatchChannelMemberships: Schema_optionalKey(
        optionalRestJsonMember(BatchChannelMemberships),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BatchCreateChannelMembershipError)),
      ),
    }),
  );

export type BatchCreateChannelMembershipResponseContent =
  typeof BatchCreateChannelMembershipResponseContent.Type;

export const DescribeChannelBanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelBan: Schema_optionalKey(optionalRestJsonMember(ChannelBan)),
    }),
  );

export type DescribeChannelBanResponseContent =
  typeof DescribeChannelBanResponseContent.Type;

export const DescribeChannelMembershipResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelMembership: Schema_optionalKey(
        optionalRestJsonMember(ChannelMembership),
      ),
    }),
  );

export type DescribeChannelMembershipResponseContent =
  typeof DescribeChannelMembershipResponseContent.Type;

export const DescribeChannelModeratorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelModerator: Schema_optionalKey(
        optionalRestJsonMember(ChannelModerator),
      ),
    }),
  );

export type DescribeChannelModeratorResponseContent =
  typeof DescribeChannelModeratorResponseContent.Type;

export const ListChannelBansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ChannelBans: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelBanSummary)),
      ),
    }),
);

export type ListChannelBansResponseContent =
  typeof ListChannelBansResponseContent.Type;

export const ListChannelMembershipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      ChannelMemberships: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelMembershipSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListChannelMembershipsResponseContent =
  typeof ListChannelMembershipsResponseContent.Type;

export const ListChannelModeratorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ChannelModerators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelModeratorSummary)),
      ),
    }),
  );

export type ListChannelModeratorsResponseContent =
  typeof ListChannelModeratorsResponseContent.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(ChannelMode)),
    Privacy: Schema_optionalKey(optionalRestJsonMember(ChannelPrivacy)),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    ClientRequestToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    ChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    MemberArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    ModeratorArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    ElasticChannelConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ElasticChannelConfiguration),
    ),
    ExpirationSettings: Schema_optionalKey(
      optionalRestJsonMember(ExpirationSettings),
    ),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const PutChannelExpirationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChimeBearer: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      ExpirationSettings: Schema_optionalKey(
        optionalRestJsonMember(ExpirationSettings),
      ),
    }),
  );

export type PutChannelExpirationSettingsRequest =
  typeof PutChannelExpirationSettingsRequest.Type;

export const PutChannelExpirationSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      ExpirationSettings: Schema_optionalKey(
        optionalRestJsonMember(ExpirationSettings),
      ),
    }),
  );

export type PutChannelExpirationSettingsResponseContent =
  typeof PutChannelExpirationSettingsResponseContent.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(ChannelMode)),
    Privacy: Schema_optionalKey(optionalRestJsonMember(ChannelPrivacy)),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    CreatedBy: Schema_optionalKey(optionalRestJsonMember(Identity)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastMessageTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ChannelFlowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    ElasticChannelConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ElasticChannelConfiguration),
    ),
    ExpirationSettings: Schema_optionalKey(
      optionalRestJsonMember(ExpirationSettings),
    ),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const GetChannelMessageStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(
        optionalRestJsonMember(ChannelMessageStatusStructure),
      ),
    }),
  );

export type GetChannelMessageStatusResponseContent =
  typeof GetChannelMessageStatusResponseContent.Type;

export const SendChannelMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      MessageId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ChannelMessageStatusStructure),
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type SendChannelMessageResponseContent =
  typeof SendChannelMessageResponseContent.Type;

export const UpdateChannelMessageResponseContent =
  SendChannelMessageResponseContent;

export type UpdateChannelMessageResponseContent =
  typeof UpdateChannelMessageResponseContent.Type;

export const GetMessagingStreamingConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamingConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(StreamingConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }),
  );

export type GetMessagingStreamingConfigurationsResponseContent =
  typeof GetMessagingStreamingConfigurationsResponseContent.Type;

export const PutMessagingStreamingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AppInstanceArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      StreamingConfigurations: Schema_Array(StreamingConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    }),
  );

export type PutMessagingStreamingConfigurationsRequest =
  typeof PutMessagingStreamingConfigurationsRequest.Type;

export const PutMessagingStreamingConfigurationsResponseContent =
  GetMessagingStreamingConfigurationsResponseContent;

export type PutMessagingStreamingConfigurationsResponseContent =
  typeof PutMessagingStreamingConfigurationsResponseContent.Type;

export const SearchChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChimeBearer: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    Fields: Schema_Array(SearchField).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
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
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type SearchChannelsRequest = typeof SearchChannelsRequest.Type;

export const SendChannelMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    Content: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      schemaPattern_6,
    ),
    Type: ChannelMessageType,
    Persistence: ChannelMessagePersistenceType,
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    ClientRequestToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ChimeBearer: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    PushNotification: Schema_optionalKey(
      optionalRestJsonMember(PushNotificationConfiguration),
    ),
    MessageAttributes: Schema_optionalKey(
      optionalRestJsonMember(MessageAttributeMap),
    ),
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(45),
          schemaPattern_6,
        ),
      ),
    ),
    Target: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Target).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type SendChannelMessageRequest = typeof SendChannelMessageRequest.Type;

export const ChannelMessageCallback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    Content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          schemaPattern_6,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    PushNotification: Schema_optionalKey(
      optionalRestJsonMember(PushNotificationConfiguration),
    ),
    MessageAttributes: Schema_optionalKey(
      optionalRestJsonMember(MessageAttributeMap),
    ),
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(45),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelMessageCallback" }),
);

export type ChannelMessageCallback = typeof ChannelMessageCallback.Type;

export const ChannelMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    MessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    Content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_6,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ChannelMessageType)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastEditedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Sender: Schema_optionalKey(optionalRestJsonMember(Identity)),
    Redacted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Persistence: Schema_optionalKey(
      optionalRestJsonMember(ChannelMessagePersistenceType),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(ChannelMessageStatusStructure),
    ),
    MessageAttributes: Schema_optionalKey(
      optionalRestJsonMember(MessageAttributeMap),
    ),
    SubChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(45),
          schemaPattern_6,
        ),
      ),
    ),
    Target: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Target).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelMessage" }),
);

export type ChannelMessage = typeof ChannelMessage.Type;

export const ChannelMessageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    Content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_6,
        ),
      ),
    ),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ChannelMessageType)),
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
    LastEditedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Sender: Schema_optionalKey(optionalRestJsonMember(Identity)),
    Redacted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(ChannelMessageStatusStructure),
    ),
    MessageAttributes: Schema_optionalKey(
      optionalRestJsonMember(MessageAttributeMap),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(45),
          schemaPattern_6,
        ),
      ),
    ),
    Target: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Target).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelMessageSummary" }),
);

export type ChannelMessageSummary = typeof ChannelMessageSummary.Type;

export const ChannelMembershipPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PushNotifications: Schema_optionalKey(
        optionalRestJsonMember(PushNotificationPreferences),
      ),
    }).annotate({ identifier: "ChannelMembershipPreferences" }),
);

export type ChannelMembershipPreferences =
  typeof ChannelMembershipPreferences.Type;

export const ProcessorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Lambda: LambdaConfiguration,
  }).annotate({ identifier: "ProcessorConfiguration" }),
);

export type ProcessorConfiguration = typeof ProcessorConfiguration.Type;

export const DescribeChannelMembershipForAppInstanceUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelMembership: Schema_optionalKey(
        optionalRestJsonMember(ChannelMembershipForAppInstanceUserSummary),
      ),
    }),
  );

export type DescribeChannelMembershipForAppInstanceUserResponseContent =
  typeof DescribeChannelMembershipForAppInstanceUserResponseContent.Type;

export const ListChannelMembershipsForAppInstanceUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelMemberships: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ChannelMembershipForAppInstanceUserSummary),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListChannelMembershipsForAppInstanceUserResponseContent =
  typeof ListChannelMembershipsForAppInstanceUserResponseContent.Type;

export const DescribeChannelModeratedByAppInstanceUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Channel: Schema_optionalKey(
        optionalRestJsonMember(ChannelModeratedByAppInstanceUserSummary),
      ),
    }),
  );

export type DescribeChannelModeratedByAppInstanceUserResponseContent =
  typeof DescribeChannelModeratedByAppInstanceUserResponseContent.Type;

export const ListChannelsModeratedByAppInstanceUserResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Channels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ChannelModeratedByAppInstanceUserSummary),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListChannelsModeratedByAppInstanceUserResponseContent =
  typeof ListChannelsModeratedByAppInstanceUserResponseContent.Type;

export const DescribeChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Channel: Schema_optionalKey(optionalRestJsonMember(Channel)),
    }),
);

export type DescribeChannelResponseContent =
  typeof DescribeChannelResponseContent.Type;

export const ChannelFlowCallbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CallbackId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(64),
    ),
    ChannelArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    DeleteResource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ChannelMessage: ChannelMessageCallback,
  }),
);

export type ChannelFlowCallbackRequest = typeof ChannelFlowCallbackRequest.Type;

export const GetChannelMessageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelMessage: Schema_optionalKey(
        optionalRestJsonMember(ChannelMessage),
      ),
    }),
  );

export type GetChannelMessageResponseContent =
  typeof GetChannelMessageResponseContent.Type;

export const ListChannelMessagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ChannelMessages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelMessageSummary)),
      ),
      SubChannelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListChannelMessagesResponseContent =
  typeof ListChannelMessagesResponseContent.Type;

export const GetChannelMembershipPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(1600),
            schemaPattern,
          ),
        ),
      ),
      Member: Schema_optionalKey(optionalRestJsonMember(Identity)),
      Preferences: Schema_optionalKey(
        optionalRestJsonMember(ChannelMembershipPreferences),
      ),
    }),
  );

export type GetChannelMembershipPreferencesResponseContent =
  typeof GetChannelMembershipPreferencesResponseContent.Type;

export const PutChannelMembershipPreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      MemberArn: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      ChimeBearer: Schema_String.check(
        Schema_isMinCodePoints(5),
        Schema_isMaxCodePoints(1600),
        schemaPattern,
      ),
      Preferences: ChannelMembershipPreferences,
    }),
  );

export type PutChannelMembershipPreferencesRequest =
  typeof PutChannelMembershipPreferencesRequest.Type;

export const PutChannelMembershipPreferencesResponseContent =
  GetChannelMembershipPreferencesResponseContent;

export type PutChannelMembershipPreferencesResponseContent =
  typeof PutChannelMembershipPreferencesResponseContent.Type;

export const Processor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    Configuration: ProcessorConfiguration,
    ExecutionOrder: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(3).annotate({
        expected: "a value less than or equal to 3",
      }),
    ),
    FallbackAction: FallbackAction,
  }).annotate({ identifier: "Processor" }),
);

export type Processor = typeof Processor.Type;

export const CreateChannelFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AppInstanceArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    Processors: Schema_Array(Processor).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(3),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    ClientRequestToken: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type CreateChannelFlowRequest = typeof CreateChannelFlowRequest.Type;

export const UpdateChannelFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelFlowArn: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(1600),
      schemaPattern,
    ),
    Processors: Schema_Array(Processor).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(3),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type UpdateChannelFlowRequest = typeof UpdateChannelFlowRequest.Type;

export const ChannelFlow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelFlowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    Processors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Processor).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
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
  }).annotate({ identifier: "ChannelFlow" }),
);

export type ChannelFlow = typeof ChannelFlow.Type;

export const ChannelFlowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelFlowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1600),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    Processors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Processor).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelFlowSummary" }),
);

export type ChannelFlowSummary = typeof ChannelFlowSummary.Type;

export const DescribeChannelFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelFlow: Schema_optionalKey(optionalRestJsonMember(ChannelFlow)),
    }),
  );

export type DescribeChannelFlowResponseContent =
  typeof DescribeChannelFlowResponseContent.Type;

export const ListChannelFlowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelFlows: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelFlowSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListChannelFlowsResponseContent =
  typeof ListChannelFlowsResponseContent.Type;
