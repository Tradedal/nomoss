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
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.+:.+:.+:.+:.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!-|[0-9])(?!.*-$)(?!.*?--)[a-zA-Z0-9-]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?!.*[@'\\\\\"/])[a-zA-Z0-9\\S]*$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServiceErrorException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
);

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceAlreadyExistsException = AccessDeniedException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ResourceLimitExceededException = AccessDeniedException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const ThrottlingException = InternalServiceErrorException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const CreateMemberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MemberId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
    }),
);

export type CreateMemberResponseContent =
  typeof CreateMemberResponseContent.Type;

export const ResourceNotFoundException = TooManyTagsException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ResourceNotReadyException = AccessDeniedException;

export type ResourceNotReadyException = typeof ResourceNotReadyException.Type;

export const CreateNetworkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      MemberId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
    }),
);

export type CreateNetworkResponseContent =
  typeof CreateNetworkResponseContent.Type;

export const CreateNodeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NodeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
  }),
);

export type CreateNodeResponseContent = typeof CreateNodeResponseContent.Type;

export const CreateProposalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProposalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
    }),
);

export type CreateProposalResponseContent =
  typeof CreateProposalResponseContent.Type;

export const DeleteAccessorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }),
);

export type DeleteAccessorInput = typeof DeleteAccessorInput.Type;

export const DeleteMemberInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }),
);

export type DeleteMemberInput = typeof DeleteMemberInput.Type;

export const DeleteNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    NodeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }),
);

export type DeleteNodeInput = typeof DeleteNodeInput.Type;

export const GetAccessorInput = DeleteAccessorInput;

export type GetAccessorInput = typeof GetAccessorInput.Type;

export const GetMemberInput = DeleteMemberInput;

export type GetMemberInput = typeof GetMemberInput.Type;

export const GetNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }),
);

export type GetNetworkInput = typeof GetNetworkInput.Type;

export const GetNodeInput = DeleteNodeInput;

export type GetNodeInput = typeof GetNodeInput.Type;

export const GetProposalInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    ProposalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }),
);

export type GetProposalInput = typeof GetProposalInput.Type;

export const ListInvitationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListInvitationsInput = typeof ListInvitationsInput.Type;

export const ListProposalVotesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    ProposalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListProposalVotesInput = typeof ListProposalVotesInput.Type;

export const ListProposalsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListProposalsInput = typeof ListProposalsInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RejectInvitationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvitationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }),
);

export type RejectInvitationInput = typeof RejectInvitationInput.Type;

export const IllegalActionException = AccessDeniedException;

export type IllegalActionException = typeof IllegalActionException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AccessorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessorType" }),
);

export type AccessorType = typeof AccessorType.Type;

export const InputTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "InputTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InputTagMap = typeof InputTagMap.Type;

export const AccessorNetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessorNetworkType" }),
);

export type AccessorNetworkType = typeof AccessorNetworkType.Type;

export const Framework = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Framework" }),
);

export type Framework = typeof Framework.Type;

export const MemberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberStatus" }),
);

export type MemberStatus = typeof MemberStatus.Type;

export const NetworkStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkStatus" }),
);

export type NetworkStatus = typeof NetworkStatus.Type;

export const NodeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeStatus" }),
);

export type NodeStatus = typeof NodeStatus.Type;

export const OutputTagMap = /* @__PURE__ */ initializeSchema(() =>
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
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "OutputTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OutputTagMap = typeof OutputTagMap.Type;

export const VoteValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoteValue" }),
);

export type VoteValue = typeof VoteValue.Type;

export const StateDBType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StateDBType" }),
);

export type StateDBType = typeof StateDBType.Type;

export const InviteAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Principal: Schema_String,
  }).annotate({ identifier: "InviteAction" }),
);

export type InviteAction = typeof InviteAction.Type;

export const RemoveAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
  }).annotate({ identifier: "RemoveAction" }),
);

export type RemoveAction = typeof RemoveAction.Type;

export const AccessorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessorStatus" }),
);

export type AccessorStatus = typeof AccessorStatus.Type;

export const ProposalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProposalStatus" }),
);

export type ProposalStatus = typeof ProposalStatus.Type;

export const InvitationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvitationStatus" }),
);

export type InvitationStatus = typeof InvitationStatus.Type;

export const MemberFabricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminUsername: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16),
      schemaPattern_4,
    ),
    AdminPassword: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "MemberFabricConfiguration" }),
);

export type MemberFabricConfiguration = typeof MemberFabricConfiguration.Type;

export const Edition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Edition" }),
);

export type Edition = typeof Edition.Type;

export const ThresholdComparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThresholdComparator" }),
);

export type ThresholdComparator = typeof ThresholdComparator.Type;

export const MemberFabricAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminUsername: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16),
          schemaPattern_4,
        ),
      ),
    ),
    CaEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MemberFabricAttributes" }),
);

export type MemberFabricAttributes = typeof MemberFabricAttributes.Type;

export const NetworkEthereumAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChainId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NetworkEthereumAttributes" }),
);

export type NetworkEthereumAttributes = typeof NetworkEthereumAttributes.Type;

export const NodeFabricAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PeerEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PeerEventEndpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "NodeFabricAttributes" }),
);

export type NodeFabricAttributes = typeof NodeFabricAttributes.Type;

export const NodeEthereumAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HttpEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    WebSocketEndpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "NodeEthereumAttributes" }),
);

export type NodeEthereumAttributes = typeof NodeEthereumAttributes.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    Tags: InputTagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAccessorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    AccessorType: AccessorType,
    Tags: Schema_optionalKey(optionalRestJsonMember(InputTagMap)),
    NetworkType: Schema_optionalKey(
      optionalRestJsonMember(AccessorNetworkType),
    ),
  }),
);

export type CreateAccessorInput = typeof CreateAccessorInput.Type;

export const CreateAccessorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccessorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      BillingToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(42),
            Schema_isMaxCodePoints(42),
          ),
        ),
      ),
      NetworkType: Schema_optionalKey(
        optionalRestJsonMember(AccessorNetworkType),
      ),
    }),
);

export type CreateAccessorResponseContent =
  typeof CreateAccessorResponseContent.Type;

export const ListAccessorsInput = /* @__PURE__ */ initializeSchema(() =>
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
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    NetworkType: Schema_optionalKey(
      optionalRestJsonMember(AccessorNetworkType),
    ),
  }),
);

export type ListAccessorsInput = typeof ListAccessorsInput.Type;

export const ListMembersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(MemberStatus)),
    IsOwned: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListMembersInput = typeof ListMembersInput.Type;

export const MemberSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MemberStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    IsOwned: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "MemberSummary" }),
);

export type MemberSummary = typeof MemberSummary.Type;

export const ListNetworksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Framework: Schema_optionalKey(optionalRestJsonMember(Framework)),
    Status: Schema_optionalKey(optionalRestJsonMember(NetworkStatus)),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListNetworksInput = typeof ListNetworksInput.Type;

export const NetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Framework: Schema_optionalKey(optionalRestJsonMember(Framework)),
    FrameworkVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(NetworkStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkSummary" }),
);

export type NetworkSummary = typeof NetworkSummary.Type;

export const ListNodesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(NodeStatus)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListNodesInput = typeof ListNodesInput.Type;

export const NodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(NodeStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    AvailabilityZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "NodeSummary" }),
);

export type NodeSummary = typeof NodeSummary.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(OutputTagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const VoteOnProposalInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    ProposalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    VoterMemberId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    Vote: VoteValue,
  }),
);

export type VoteOnProposalInput = typeof VoteOnProposalInput.Type;

export const VoteSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Vote: Schema_optionalKey(optionalRestJsonMember(VoteValue)),
    MemberName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
  }).annotate({ identifier: "VoteSummary" }),
);

export type VoteSummary = typeof VoteSummary.Type;

export const ProposalActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Invitations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InviteAction)),
    ),
    Removals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RemoveAction)),
    ),
  }).annotate({ identifier: "ProposalActions" }),
);

export type ProposalActions = typeof ProposalActions.Type;

export const Accessor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(AccessorType)),
    BillingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(42),
          Schema_isMaxCodePoints(42),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(AccessorStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(OutputTagMap)),
    NetworkType: Schema_optionalKey(
      optionalRestJsonMember(AccessorNetworkType),
    ),
  }).annotate({ identifier: "Accessor" }),
);

export type Accessor = typeof Accessor.Type;

export const AccessorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(AccessorType)),
    Status: Schema_optionalKey(optionalRestJsonMember(AccessorStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    NetworkType: Schema_optionalKey(
      optionalRestJsonMember(AccessorNetworkType),
    ),
  }).annotate({ identifier: "AccessorSummary" }),
);

export type AccessorSummary = typeof AccessorSummary.Type;

export const ProposalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProposalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    ProposedByMemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    ProposedByMemberName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ProposalStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ProposalSummary" }),
);

export type ProposalSummary = typeof ProposalSummary.Type;

export const MemberFrameworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Fabric: Schema_optionalKey(
        optionalRestJsonMember(MemberFabricConfiguration),
      ),
    }).annotate({ identifier: "MemberFrameworkConfiguration" }),
);

export type MemberFrameworkConfiguration =
  typeof MemberFrameworkConfiguration.Type;

export const NetworkFabricConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Edition: Edition,
  }).annotate({ identifier: "NetworkFabricConfiguration" }),
);

export type NetworkFabricConfiguration = typeof NetworkFabricConfiguration.Type;

export const NetworkFabricAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrderingServiceEndpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Edition: Schema_optionalKey(optionalRestJsonMember(Edition)),
  }).annotate({ identifier: "NetworkFabricAttributes" }),
);

export type NetworkFabricAttributes = typeof NetworkFabricAttributes.Type;

export const ApprovalThresholdPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ThresholdPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    ProposalDurationInHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(168).annotate({
            expected: "a value less than or equal to 168",
          }),
        ),
      ),
    ),
    ThresholdComparator: Schema_optionalKey(
      optionalRestJsonMember(ThresholdComparator),
    ),
  }).annotate({ identifier: "ApprovalThresholdPolicy" }),
);

export type ApprovalThresholdPolicy = typeof ApprovalThresholdPolicy.Type;

export const MemberFrameworkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fabric: Schema_optionalKey(optionalRestJsonMember(MemberFabricAttributes)),
  }).annotate({ identifier: "MemberFrameworkAttributes" }),
);

export type MemberFrameworkAttributes = typeof MemberFrameworkAttributes.Type;

export const NodeFrameworkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fabric: Schema_optionalKey(optionalRestJsonMember(NodeFabricAttributes)),
    Ethereum: Schema_optionalKey(
      optionalRestJsonMember(NodeEthereumAttributes),
    ),
  }).annotate({ identifier: "NodeFrameworkAttributes" }),
);

export type NodeFrameworkAttributes = typeof NodeFrameworkAttributes.Type;

export const LogConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cloudwatch: Schema_optionalKey(optionalRestJsonMember(LogConfiguration)),
  }).annotate({ identifier: "LogConfigurations" }),
);

export type LogConfigurations = typeof LogConfigurations.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Members: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemberSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const ListNetworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Networks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
);

export type ListNetworksResponseContent =
  typeof ListNetworksResponseContent.Type;

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvitationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(InvitationStatus)),
    NetworkSummary: Schema_optionalKey(optionalRestJsonMember(NetworkSummary)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const ListNodesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Nodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NodeSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
  }),
);

export type ListNodesResponseContent = typeof ListNodesResponseContent.Type;

export const ListProposalVotesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProposalVotes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoteSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
  );

export type ListProposalVotesResponseContent =
  typeof ListProposalVotesResponseContent.Type;

export const CreateProposalInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    Actions: ProposalActions,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(InputTagMap)),
  }),
);

export type CreateProposalInput = typeof CreateProposalInput.Type;

export const Proposal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProposalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    NetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Actions: Schema_optionalKey(optionalRestJsonMember(ProposalActions)),
    ProposedByMemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    ProposedByMemberName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ProposalStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    YesVoteCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NoVoteCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OutstandingVoteCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(OutputTagMap)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Proposal" }),
);

export type Proposal = typeof Proposal.Type;

export const GetAccessorResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Accessor: Schema_optionalKey(optionalRestJsonMember(Accessor)),
  }),
);

export type GetAccessorResponseContent = typeof GetAccessorResponseContent.Type;

export const ListAccessorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Accessors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccessorSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
);

export type ListAccessorsResponseContent =
  typeof ListAccessorsResponseContent.Type;

export const ListProposalsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Proposals: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProposalSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
);

export type ListProposalsResponseContent =
  typeof ListProposalsResponseContent.Type;

export const NetworkFrameworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Fabric: Schema_optionalKey(
        optionalRestJsonMember(NetworkFabricConfiguration),
      ),
    }).annotate({ identifier: "NetworkFrameworkConfiguration" }),
);

export type NetworkFrameworkConfiguration =
  typeof NetworkFrameworkConfiguration.Type;

export const NetworkFrameworkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Fabric: Schema_optionalKey(optionalRestJsonMember(NetworkFabricAttributes)),
    Ethereum: Schema_optionalKey(
      optionalRestJsonMember(NetworkEthereumAttributes),
    ),
  }).annotate({ identifier: "NetworkFrameworkAttributes" }),
);

export type NetworkFrameworkAttributes = typeof NetworkFrameworkAttributes.Type;

export const VotingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApprovalThresholdPolicy: Schema_optionalKey(
      optionalRestJsonMember(ApprovalThresholdPolicy),
    ),
  }).annotate({ identifier: "VotingPolicy" }),
);

export type VotingPolicy = typeof VotingPolicy.Type;

export const MemberFabricLogPublishingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CaLogs: Schema_optionalKey(optionalRestJsonMember(LogConfigurations)),
    }).annotate({ identifier: "MemberFabricLogPublishingConfiguration" }),
  );

export type MemberFabricLogPublishingConfiguration =
  typeof MemberFabricLogPublishingConfiguration.Type;

export const NodeFabricLogPublishingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChaincodeLogs: Schema_optionalKey(
        optionalRestJsonMember(LogConfigurations),
      ),
      PeerLogs: Schema_optionalKey(optionalRestJsonMember(LogConfigurations)),
    }).annotate({ identifier: "NodeFabricLogPublishingConfiguration" }),
  );

export type NodeFabricLogPublishingConfiguration =
  typeof NodeFabricLogPublishingConfiguration.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Invitations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Invitation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const GetProposalResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Proposal: Schema_optionalKey(optionalRestJsonMember(Proposal)),
  }),
);

export type GetProposalResponseContent = typeof GetProposalResponseContent.Type;

export const Network = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Framework: Schema_optionalKey(optionalRestJsonMember(Framework)),
    FrameworkVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(8)),
      ),
    ),
    FrameworkAttributes: Schema_optionalKey(
      optionalRestJsonMember(NetworkFrameworkAttributes),
    ),
    VpcEndpointServiceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    VotingPolicy: Schema_optionalKey(optionalRestJsonMember(VotingPolicy)),
    Status: Schema_optionalKey(optionalRestJsonMember(NetworkStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(OutputTagMap)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "Network" }),
);

export type Network = typeof Network.Type;

export const MemberLogPublishingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Fabric: Schema_optionalKey(
        optionalRestJsonMember(MemberFabricLogPublishingConfiguration),
      ),
    }).annotate({ identifier: "MemberLogPublishingConfiguration" }),
  );

export type MemberLogPublishingConfiguration =
  typeof MemberLogPublishingConfiguration.Type;

export const NodeLogPublishingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Fabric: Schema_optionalKey(
        optionalRestJsonMember(NodeFabricLogPublishingConfiguration),
      ),
    }).annotate({ identifier: "NodeLogPublishingConfiguration" }),
);

export type NodeLogPublishingConfiguration =
  typeof NodeLogPublishingConfiguration.Type;

export const GetNetworkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Network: Schema_optionalKey(optionalRestJsonMember(Network)),
  }),
);

export type GetNetworkResponseContent = typeof GetNetworkResponseContent.Type;

export const UpdateMemberInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    LogPublishingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MemberLogPublishingConfiguration),
    ),
  }),
);

export type UpdateMemberInput = typeof UpdateMemberInput.Type;

export const MemberConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    FrameworkConfiguration: MemberFrameworkConfiguration,
    LogPublishingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MemberLogPublishingConfiguration),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(InputTagMap)),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "MemberConfiguration" }),
);

export type MemberConfiguration = typeof MemberConfiguration.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    FrameworkAttributes: Schema_optionalKey(
      optionalRestJsonMember(MemberFrameworkAttributes),
    ),
    LogPublishingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MemberLogPublishingConfiguration),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MemberStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(OutputTagMap)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    KmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const UpdateNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    NodeId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    LogPublishingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NodeLogPublishingConfiguration),
    ),
  }),
);

export type UpdateNodeInput = typeof UpdateNodeInput.Type;

export const NodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceType: Schema_String,
    AvailabilityZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LogPublishingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NodeLogPublishingConfiguration),
    ),
    StateDB: Schema_optionalKey(optionalRestJsonMember(StateDBType)),
  }).annotate({ identifier: "NodeConfiguration" }),
);

export type NodeConfiguration = typeof NodeConfiguration.Type;

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    InstanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AvailabilityZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FrameworkAttributes: Schema_optionalKey(
      optionalRestJsonMember(NodeFrameworkAttributes),
    ),
    LogPublishingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NodeLogPublishingConfiguration),
    ),
    StateDB: Schema_optionalKey(optionalRestJsonMember(StateDBType)),
    Status: Schema_optionalKey(optionalRestJsonMember(NodeStatus)),
    CreationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(OutputTagMap)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
    ),
    KmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Node" }),
);

export type Node = typeof Node.Type;

export const CreateMemberInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    InvitationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberConfiguration: MemberConfiguration,
  }),
);

export type CreateMemberInput = typeof CreateMemberInput.Type;

export const CreateNetworkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Framework: Framework,
    FrameworkVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8),
    ),
    FrameworkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkFrameworkConfiguration),
    ),
    VotingPolicy: VotingPolicy,
    MemberConfiguration: MemberConfiguration,
    Tags: Schema_optionalKey(optionalRestJsonMember(InputTagMap)),
  }),
);

export type CreateNetworkInput = typeof CreateNetworkInput.Type;

export const GetMemberResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Member: Schema_optionalKey(optionalRestJsonMember(Member)),
  }),
);

export type GetMemberResponseContent = typeof GetMemberResponseContent.Type;

export const CreateNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    NetworkId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    MemberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32)),
      ),
    ),
    NodeConfiguration: NodeConfiguration,
    Tags: Schema_optionalKey(optionalRestJsonMember(InputTagMap)),
  }),
);

export type CreateNodeInput = typeof CreateNodeInput.Type;

export const GetNodeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Node: Schema_optionalKey(optionalRestJsonMember(Node)),
  }),
);

export type GetNodeResponseContent = typeof GetNodeResponseContent.Type;
