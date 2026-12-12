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
      "^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\\.)+[A-Za-z]{2,63}$",
      "u",
    ),
  ),
);

export const AcceptInvitationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const BatchGetGraphMemberDatasourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GraphArn: Schema_String.check(schemaPattern),
      AccountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    }),
  );

export type BatchGetGraphMemberDatasourcesRequest =
  typeof BatchGetGraphMemberDatasourcesRequest.Type;

export const BatchGetMembershipDatasourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GraphArns: Schema_Array(Schema_String.check(schemaPattern)).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchGetMembershipDatasourcesRequest =
  typeof BatchGetMembershipDatasourcesRequest.Type;

export const CreateGraphResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type CreateGraphResponseContent = typeof CreateGraphResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Resources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        ),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteGraphRequest = AcceptInvitationRequest;

export type DeleteGraphRequest = typeof DeleteGraphRequest.Type;

export const DeleteMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
    AccountIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type DeleteMembersRequest = typeof DeleteMembersRequest.Type;

export const DescribeOrganizationConfigurationRequest = AcceptInvitationRequest;

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequest.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoEnable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const TooManyRequestsException = ConflictException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const DisassociateMembershipRequest = AcceptInvitationRequest;

export type DisassociateMembershipRequest =
  typeof DisassociateMembershipRequest.Type;

export const EnableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_2,
      ),
    }),
  );

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequest.Type;

export const GetInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
    InvestigationId: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_2,
    ),
  }),
);

export type GetInvestigationRequest = typeof GetInvestigationRequest.Type;

export const GetMembersRequest = DeleteMembersRequest;

export type GetMembersRequest = typeof GetMembersRequest.Type;

export const ListDatasourcePackagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GraphArn: Schema_String.check(schemaPattern),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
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
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
    }),
);

export type ListDatasourcePackagesRequest =
  typeof ListDatasourcePackagesRequest.Type;

export const ListGraphsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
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
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
  }),
);

export type ListGraphsRequest = typeof ListGraphsRequest.Type;

export const ListInvitationsRequest = ListGraphsRequest;

export type ListInvitationsRequest = typeof ListInvitationsRequest.Type;

export const ListMembersRequest = ListDatasourcePackagesRequest;

export type ListMembersRequest = typeof ListMembersRequest.Type;

export const ListOrganizationAdminAccountsRequest = ListGraphsRequest;

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RejectInvitationRequest = AcceptInvitationRequest;

export type RejectInvitationRequest = typeof RejectInvitationRequest.Type;

export const StartInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
    EntityArn: Schema_String.check(schemaPattern_3),
    ScopeStartTime: Schema_String.annotate({ format: "date-time" }),
    ScopeEndTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type StartInvestigationRequest = typeof StartInvestigationRequest.Type;

export const StartInvestigationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InvestigationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type StartInvestigationResponseContent =
  typeof StartInvestigationResponseContent.Type;

export const StartMonitoringMemberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GraphArn: Schema_String.check(schemaPattern),
      AccountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_2,
      ),
    }),
);

export type StartMonitoringMemberRequest =
  typeof StartMonitoringMemberRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GraphArn: Schema_String.check(schemaPattern),
      AutoEnable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequest.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const UnprocessedAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    Reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedAccount" }),
);

export type UnprocessedAccount = typeof UnprocessedAccount.Type;

export const UnprocessedGraph = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedGraph" }),
);

export type UnprocessedGraph = typeof UnprocessedGraph.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_2,
    ),
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "Account" }),
);

export type Account = typeof Account.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "State" }),
);

export type State = typeof State.Type;

export const Graph = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Graph" }),
);

export type Graph = typeof Graph.Type;

export const IndicatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndicatorType" }),
);

export type IndicatorType = typeof IndicatorType.Type;

export const Administrator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    GraphArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DelegationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Administrator" }),
);

export type Administrator = typeof Administrator.Type;

export const DatasourcePackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasourcePackage" }),
);

export type DatasourcePackage = typeof DatasourcePackage.Type;

export const MemberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberStatus" }),
);

export type MemberStatus = typeof MemberStatus.Type;

export const MemberDisabledReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberDisabledReason" }),
);

export type MemberDisabledReason = typeof MemberDisabledReason.Type;

export const InvitationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvitationType" }),
);

export type InvitationType = typeof InvitationType.Type;

export const StringFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "StringFilter" }),
);

export type StringFilter = typeof StringFilter.Type;

export const DateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartInclusive: Schema_String.annotate({ format: "date-time" }),
    EndInclusive: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "DateFilter" }),
);

export type DateFilter = typeof DateFilter.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Field" }),
);

export type Field = typeof Field.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const DatasourcePackageUsageInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeUsageInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    VolumeUsageUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DatasourcePackageUsageInfo" }),
);

export type DatasourcePackageUsageInfo = typeof DatasourcePackageUsageInfo.Type;

export const DatasourcePackageIngestState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DatasourcePackageIngestState" }),
);

export type DatasourcePackageIngestState =
  typeof DatasourcePackageIngestState.Type;

export const TTPsObservedDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tactic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Technique: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Procedure: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    APIName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    APISuccessCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    APIFailureCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TTPsObservedDetail" }),
);

export type TTPsObservedDetail = typeof TTPsObservedDetail.Type;

export const ImpossibleTravelDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartingIpAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    EndingIpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartingLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EndingLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HourlyTimeDelta: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ImpossibleTravelDetail" }),
);

export type ImpossibleTravelDetail = typeof ImpossibleTravelDetail.Type;

export const NewGeolocationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsNewForEntireAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NewGeolocationDetail" }),
);

export type NewGeolocationDetail = typeof NewGeolocationDetail.Type;

export const NewAsoDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Aso: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsNewForEntireAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NewAsoDetail" }),
);

export type NewAsoDetail = typeof NewAsoDetail.Type;

export const NewUserAgentDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserAgent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsNewForEntireAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NewUserAgentDetail" }),
);

export type NewUserAgentDetail = typeof NewUserAgentDetail.Type;

export const RelatedFindingDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RelatedFindingDetail" }),
);

export type RelatedFindingDetail = typeof RelatedFindingDetail.Type;

export const RelatedFindingGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RelatedFindingGroupDetail" }),
);

export type RelatedFindingGroupDetail = typeof RelatedFindingGroupDetail.Type;

export const TimestampForCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "TimestampForCollection" }),
);

export type TimestampForCollection = typeof TimestampForCollection.Type;

export const Reason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Reason" }),
);

export type Reason = typeof Reason.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorCodeReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    SubErrorCodeReason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorCodeReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        ),
      ),
      UnprocessedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
);

export type DeleteMembersResponseContent =
  typeof DeleteMembersResponseContent.Type;

export const CreateGraphRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateGraphRequest = typeof CreateGraphRequest.Type;

export const ListTagsForResourceResponseContent = CreateGraphRequest;

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    DisableEmailNotification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Accounts: Schema_Array(Account).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type CreateMembersRequest = typeof CreateMembersRequest.Type;

export const GetInvestigationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GraphArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InvestigationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_2,
          ),
        ),
      ),
      EntityArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      EntityType: Schema_optionalKey(optionalRestJsonMember(EntityType)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ScopeStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ScopeEndTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
      Severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
      State: Schema_optionalKey(optionalRestJsonMember(State)),
    }),
);

export type GetInvestigationResponseContent =
  typeof GetInvestigationResponseContent.Type;

export const UpdateInvestigationStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GraphArn: Schema_String.check(schemaPattern),
      InvestigationId: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_2,
      ),
      State: State,
    }),
);

export type UpdateInvestigationStateRequest =
  typeof UpdateInvestigationStateRequest.Type;

export const InvestigationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvestigationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern_2,
        ),
      ),
    ),
    Severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    State: Schema_optionalKey(optionalRestJsonMember(State)),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EntityArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    EntityType: Schema_optionalKey(optionalRestJsonMember(EntityType)),
  }).annotate({ identifier: "InvestigationDetail" }),
);

export type InvestigationDetail = typeof InvestigationDetail.Type;

export const ListGraphsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Graph))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type ListGraphsResponseContent = typeof ListGraphsResponseContent.Type;

export const ListIndicatorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
    InvestigationId: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_2,
    ),
    IndicatorType: Schema_optionalKey(optionalRestJsonMember(IndicatorType)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListIndicatorsRequest = typeof ListIndicatorsRequest.Type;

export const ListOrganizationAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Administrators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Administrator)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const UpdateDatasourcePackagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GraphArn: Schema_String.check(schemaPattern),
      DatasourcePackages: Schema_Array(DatasourcePackage).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
);

export type UpdateDatasourcePackagesRequest =
  typeof UpdateDatasourcePackagesRequest.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Severity: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
    Status: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
    State: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
    EntityArn: Schema_optionalKey(optionalRestJsonMember(StringFilter)),
    CreatedTime: Schema_optionalKey(optionalRestJsonMember(DateFilter)),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Field: Schema_optionalKey(optionalRestJsonMember(Field)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = typeof SortCriteria.Type;

export const VolumeUsageByDatasourcePackage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DatasourcePackageUsageInfo).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "VolumeUsageByDatasourcePackage",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type VolumeUsageByDatasourcePackage =
  typeof VolumeUsageByDatasourcePackage.Type;

export const DatasourcePackageIngestStates = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DatasourcePackageIngestState).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "DatasourcePackageIngestStates",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatasourcePackageIngestStates =
  typeof DatasourcePackageIngestStates.Type;

export const LastIngestStateChangeDates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TimestampForCollection).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LastIngestStateChangeDates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LastIngestStateChangeDates = typeof LastIngestStateChangeDates.Type;

export const FlaggedIpAddressDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(Reason)),
  }).annotate({ identifier: "FlaggedIpAddressDetail" }),
);

export type FlaggedIpAddressDetail = typeof FlaggedIpAddressDetail.Type;

export const ListInvestigationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InvestigationDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InvestigationDetail)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListInvestigationsResponseContent =
  typeof ListInvestigationsResponseContent.Type;

export const ListInvestigationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GraphArn: Schema_String.check(schemaPattern),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    FilterCriteria: Schema_optionalKey(optionalRestJsonMember(FilterCriteria)),
    SortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListInvestigationsRequest = typeof ListInvestigationsRequest.Type;

export const MemberDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    EmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    GraphArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MasterId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    AdministratorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MemberStatus)),
    DisabledReason: Schema_optionalKey(
      optionalRestJsonMember(MemberDisabledReason),
    ),
    InvitedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    VolumeUsageInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    VolumeUsageUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    PercentOfGraphUtilization: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PercentOfGraphUtilizationUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    InvitationType: Schema_optionalKey(optionalRestJsonMember(InvitationType)),
    VolumeUsageByDatasourcePackage: Schema_optionalKey(
      optionalRestJsonMember(VolumeUsageByDatasourcePackage),
    ),
    DatasourcePackageIngestStates: Schema_optionalKey(
      optionalRestJsonMember(DatasourcePackageIngestStates),
    ),
  }).annotate({ identifier: "MemberDetail" }),
);

export type MemberDetail = typeof MemberDetail.Type;

export const DatasourcePackageIngestHistory = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, LastIngestStateChangeDates).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "DatasourcePackageIngestHistory",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatasourcePackageIngestHistory =
  typeof DatasourcePackageIngestHistory.Type;

export const DatasourcePackageIngestDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasourcePackageIngestState: Schema_optionalKey(
        optionalRestJsonMember(DatasourcePackageIngestState),
      ),
      LastIngestStateChange: Schema_optionalKey(
        optionalRestJsonMember(LastIngestStateChangeDates),
      ),
    }).annotate({ identifier: "DatasourcePackageIngestDetail" }),
);

export type DatasourcePackageIngestDetail =
  typeof DatasourcePackageIngestDetail.Type;

export const IndicatorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TTPsObservedDetail: Schema_optionalKey(
      optionalRestJsonMember(TTPsObservedDetail),
    ),
    ImpossibleTravelDetail: Schema_optionalKey(
      optionalRestJsonMember(ImpossibleTravelDetail),
    ),
    FlaggedIpAddressDetail: Schema_optionalKey(
      optionalRestJsonMember(FlaggedIpAddressDetail),
    ),
    NewGeolocationDetail: Schema_optionalKey(
      optionalRestJsonMember(NewGeolocationDetail),
    ),
    NewAsoDetail: Schema_optionalKey(optionalRestJsonMember(NewAsoDetail)),
    NewUserAgentDetail: Schema_optionalKey(
      optionalRestJsonMember(NewUserAgentDetail),
    ),
    RelatedFindingDetail: Schema_optionalKey(
      optionalRestJsonMember(RelatedFindingDetail),
    ),
    RelatedFindingGroupDetail: Schema_optionalKey(
      optionalRestJsonMember(RelatedFindingGroupDetail),
    ),
  }).annotate({ identifier: "IndicatorDetail" }),
);

export type IndicatorDetail = typeof IndicatorDetail.Type;

export const CreateMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Members: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberDetail)),
      ),
      UnprocessedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
);

export type CreateMembersResponseContent =
  typeof CreateMembersResponseContent.Type;

export const GetMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemberDetail)),
    ),
    UnprocessedAccounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
    ),
  }),
);

export type GetMembersResponseContent = typeof GetMembersResponseContent.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Invitations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberDetail)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemberDetail)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const MembershipDatasources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    GraphArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DatasourcePackageIngestHistory: Schema_optionalKey(
      optionalRestJsonMember(DatasourcePackageIngestHistory),
    ),
  }).annotate({ identifier: "MembershipDatasources" }),
);

export type MembershipDatasources = typeof MembershipDatasources.Type;

export const DatasourcePackageIngestDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DatasourcePackageIngestDetail).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "DatasourcePackageIngestDetails",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatasourcePackageIngestDetails =
  typeof DatasourcePackageIngestDetails.Type;

export const Indicator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndicatorType: Schema_optionalKey(optionalRestJsonMember(IndicatorType)),
    IndicatorDetail: Schema_optionalKey(
      optionalRestJsonMember(IndicatorDetail),
    ),
  }).annotate({ identifier: "Indicator" }),
);

export type Indicator = typeof Indicator.Type;

export const BatchGetGraphMemberDatasourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MemberDatasources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MembershipDatasources)),
      ),
      UnprocessedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
  );

export type BatchGetGraphMemberDatasourcesResponseContent =
  typeof BatchGetGraphMemberDatasourcesResponseContent.Type;

export const BatchGetMembershipDatasourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MembershipDatasources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MembershipDatasources)),
      ),
      UnprocessedGraphs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedGraph)),
      ),
    }),
  );

export type BatchGetMembershipDatasourcesResponseContent =
  typeof BatchGetMembershipDatasourcesResponseContent.Type;

export const ListDatasourcePackagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatasourcePackages: Schema_optionalKey(
        optionalRestJsonMember(DatasourcePackageIngestDetails),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type ListDatasourcePackagesResponseContent =
  typeof ListDatasourcePackagesResponseContent.Type;

export const ListIndicatorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GraphArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InvestigationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Indicators: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Indicator)),
      ),
    }),
);

export type ListIndicatorsResponseContent =
  typeof ListIndicatorsResponseContent.Type;
