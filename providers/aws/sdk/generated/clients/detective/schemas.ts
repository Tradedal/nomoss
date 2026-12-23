// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-\\w]{0,10}?:detective:[-\\w]{2,20}?:\\d{12}?:graph:[abcdef\\d]{32}?$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^.+@(?:(?:(?!-)[A-Za-z0-9-]{1,62})?[A-Za-z0-9]{1}\\.)+[A-Za-z]{2,63}$",
      "u",
    ),
  ),
);

export const AcceptInvitationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const BatchGetGraphMemberDatasourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GraphArn: Schema_String.check(schemaPattern),
      AccountIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(200)),
    }),
  );

export type BatchGetGraphMemberDatasourcesRequest =
  typeof BatchGetGraphMemberDatasourcesRequest.Type;

export const BatchGetMembershipDatasourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GraphArns: Schema_Array(Schema_String.check(schemaPattern)).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    }),
  );

export type BatchGetMembershipDatasourcesRequest =
  typeof BatchGetMembershipDatasourcesRequest.Type;

export const CreateGraphResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type CreateGraphResponseContent = typeof CreateGraphResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
      Resources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteGraphRequest = AcceptInvitationRequest;

export type DeleteGraphRequest = typeof DeleteGraphRequest.Type;

export const DeleteMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
    AccountIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type DeleteMembersRequest = typeof DeleteMembersRequest.Type;

export const DescribeOrganizationConfigurationRequest = AcceptInvitationRequest;

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequest.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoEnable: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const TooManyRequestsException = ConflictException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const DisassociateMembershipRequest = AcceptInvitationRequest;

export type DisassociateMembershipRequest =
  typeof DisassociateMembershipRequest.Type;

export const EnableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
    }),
  );

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequest.Type;

export const GetInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
    InvestigationId: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_2,
    ),
  }),
);

export type GetInvestigationRequest = typeof GetInvestigationRequest.Type;

export const GetMembersRequest = DeleteMembersRequest;

export type GetMembersRequest = typeof GetMembersRequest.Type;

export const ListDatasourcePackagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GraphArn: Schema_String.check(schemaPattern),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(200).annotate({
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
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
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
  Struct({
    ResourceArn: Schema_String.check(schemaPattern),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RejectInvitationRequest = AcceptInvitationRequest;

export type RejectInvitationRequest = typeof RejectInvitationRequest.Type;

export const StartInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
    EntityArn: Schema_String.check(schemaPattern_3),
    ScopeStartTime: Schema_String.annotate({ format: "date-time" }),
    ScopeEndTime: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type StartInvestigationRequest = typeof StartInvestigationRequest.Type;

export const StartInvestigationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InvestigationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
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
    Struct({
      GraphArn: Schema_String.check(schemaPattern),
      AccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
    }),
);

export type StartMonitoringMemberRequest =
  typeof StartMonitoringMemberRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GraphArn: Schema_String.check(schemaPattern),
      AutoEnable: optionalKey(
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
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    Reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedAccount" }),
);

export type UnprocessedAccount = typeof UnprocessedAccount.Type;

export const UnprocessedGraph = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedGraph" }),
);

export type UnprocessedGraph = typeof UnprocessedGraph.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_2,
    ),
    EmailAddress: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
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
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CreatedTime: optionalKey(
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
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    GraphArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DelegationTime: optionalKey(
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
  Struct({
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
  }).annotate({ identifier: "StringFilter" }),
);

export type StringFilter = typeof StringFilter.Type;

export const DateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    VolumeUsageInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    VolumeUsageUpdateTime: optionalKey(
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
  Struct({
    Tactic: optionalKey(optionalRestJsonMember(Schema_String)),
    Technique: optionalKey(optionalRestJsonMember(Schema_String)),
    Procedure: optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    APIName: optionalKey(optionalRestJsonMember(Schema_String)),
    APISuccessCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    APIFailureCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TTPsObservedDetail" }),
);

export type TTPsObservedDetail = typeof TTPsObservedDetail.Type;

export const ImpossibleTravelDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartingIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    EndingIpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    StartingLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    EndingLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    HourlyTimeDelta: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ImpossibleTravelDetail" }),
);

export type ImpossibleTravelDetail = typeof ImpossibleTravelDetail.Type;

export const NewGeolocationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    IsNewForEntireAccount: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NewGeolocationDetail" }),
);

export type NewGeolocationDetail = typeof NewGeolocationDetail.Type;

export const NewAsoDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aso: optionalKey(optionalRestJsonMember(Schema_String)),
    IsNewForEntireAccount: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NewAsoDetail" }),
);

export type NewAsoDetail = typeof NewAsoDetail.Type;

export const NewUserAgentDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserAgent: optionalKey(optionalRestJsonMember(Schema_String)),
    IsNewForEntireAccount: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NewUserAgentDetail" }),
);

export type NewUserAgentDetail = typeof NewUserAgentDetail.Type;

export const RelatedFindingDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Type: optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RelatedFindingDetail" }),
);

export type RelatedFindingDetail = typeof RelatedFindingDetail.Type;

export const RelatedFindingGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RelatedFindingGroupDetail" }),
);

export type RelatedFindingGroupDetail = typeof RelatedFindingGroupDetail.Type;

export const TimestampForCollection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: optionalKey(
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
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorCodeReason: optionalKey(optionalRestJsonMember(Schema_String)),
    SubErrorCode: optionalKey(optionalRestJsonMember(ErrorCode)),
    SubErrorCodeReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorCodeReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_2,
            ),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      UnprocessedAccounts: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
);

export type DeleteMembersResponseContent =
  typeof DeleteMembersResponseContent.Type;

export const CreateGraphRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateGraphRequest = typeof CreateGraphRequest.Type;

export const ListTagsForResourceResponseContent = CreateGraphRequest;

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    DisableEmailNotification: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Accounts: Schema_Array(Account).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type CreateMembersRequest = typeof CreateMembersRequest.Type;

export const GetInvestigationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GraphArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InvestigationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_2,
          ),
        ),
      ),
      EntityArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      EntityType: optionalKey(optionalRestJsonMember(EntityType)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ScopeStartTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ScopeEndTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Status: optionalKey(optionalRestJsonMember(Status)),
      Severity: optionalKey(optionalRestJsonMember(Severity)),
      State: optionalKey(optionalRestJsonMember(State)),
    }),
);

export type GetInvestigationResponseContent =
  typeof GetInvestigationResponseContent.Type;

export const UpdateInvestigationStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GraphArn: Schema_String.check(schemaPattern),
      InvestigationId: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_2,
      ),
      State: State,
    }),
);

export type UpdateInvestigationStateRequest =
  typeof UpdateInvestigationStateRequest.Type;

export const InvestigationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvestigationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_2,
        ),
      ),
    ),
    Severity: optionalKey(optionalRestJsonMember(Severity)),
    Status: optionalKey(optionalRestJsonMember(Status)),
    State: optionalKey(optionalRestJsonMember(State)),
    CreatedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EntityArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    EntityType: optionalKey(optionalRestJsonMember(EntityType)),
  }).annotate({ identifier: "InvestigationDetail" }),
);

export type InvestigationDetail = typeof InvestigationDetail.Type;

export const ListGraphsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphList: optionalKey(optionalRestJsonMember(Schema_Array(Graph))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }),
);

export type ListGraphsResponseContent = typeof ListGraphsResponseContent.Type;

export const ListIndicatorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
    InvestigationId: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_2,
    ),
    IndicatorType: optionalKey(optionalRestJsonMember(IndicatorType)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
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
    Struct({
      Administrators: optionalKey(
        optionalRestJsonMember(Schema_Array(Administrator)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const UpdateDatasourcePackagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GraphArn: Schema_String.check(schemaPattern),
      DatasourcePackages: Schema_Array(DatasourcePackage).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type UpdateDatasourcePackagesRequest =
  typeof UpdateDatasourcePackagesRequest.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Severity: optionalKey(optionalRestJsonMember(StringFilter)),
    Status: optionalKey(optionalRestJsonMember(StringFilter)),
    State: optionalKey(optionalRestJsonMember(StringFilter)),
    EntityArn: optionalKey(optionalRestJsonMember(StringFilter)),
    CreatedTime: optionalKey(optionalRestJsonMember(DateFilter)),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Field: optionalKey(optionalRestJsonMember(Field)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = typeof SortCriteria.Type;

export const VolumeUsageByDatasourcePackage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DatasourcePackageUsageInfo).check(
      isPropertyNames(Schema_String).annotate({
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
      isPropertyNames(Schema_String).annotate({
        identifier: "DatasourcePackageIngestStates",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatasourcePackageIngestStates =
  typeof DatasourcePackageIngestStates.Type;

export const LastIngestStateChangeDates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TimestampForCollection).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LastIngestStateChangeDates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LastIngestStateChangeDates = typeof LastIngestStateChangeDates.Type;

export const FlaggedIpAddressDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: optionalKey(optionalRestJsonMember(Reason)),
  }).annotate({ identifier: "FlaggedIpAddressDetail" }),
);

export type FlaggedIpAddressDetail = typeof FlaggedIpAddressDetail.Type;

export const ListInvestigationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InvestigationDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(InvestigationDetail)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListInvestigationsResponseContent =
  typeof ListInvestigationsResponseContent.Type;

export const ListInvestigationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GraphArn: Schema_String.check(schemaPattern),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
    SortCriteria: optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListInvestigationsRequest = typeof ListInvestigationsRequest.Type;

export const MemberDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    EmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    GraphArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    MasterId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    AdministratorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(MemberStatus)),
    DisabledReason: optionalKey(optionalRestJsonMember(MemberDisabledReason)),
    InvitedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    VolumeUsageInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    VolumeUsageUpdatedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    PercentOfGraphUtilization: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PercentOfGraphUtilizationUpdatedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    InvitationType: optionalKey(optionalRestJsonMember(InvitationType)),
    VolumeUsageByDatasourcePackage: optionalKey(
      optionalRestJsonMember(VolumeUsageByDatasourcePackage),
    ),
    DatasourcePackageIngestStates: optionalKey(
      optionalRestJsonMember(DatasourcePackageIngestStates),
    ),
  }).annotate({ identifier: "MemberDetail" }),
);

export type MemberDetail = typeof MemberDetail.Type;

export const DatasourcePackageIngestHistory = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, LastIngestStateChangeDates).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "DatasourcePackageIngestHistory",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatasourcePackageIngestHistory =
  typeof DatasourcePackageIngestHistory.Type;

export const DatasourcePackageIngestDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatasourcePackageIngestState: optionalKey(
        optionalRestJsonMember(DatasourcePackageIngestState),
      ),
      LastIngestStateChange: optionalKey(
        optionalRestJsonMember(LastIngestStateChangeDates),
      ),
    }).annotate({ identifier: "DatasourcePackageIngestDetail" }),
);

export type DatasourcePackageIngestDetail =
  typeof DatasourcePackageIngestDetail.Type;

export const IndicatorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TTPsObservedDetail: optionalKey(optionalRestJsonMember(TTPsObservedDetail)),
    ImpossibleTravelDetail: optionalKey(
      optionalRestJsonMember(ImpossibleTravelDetail),
    ),
    FlaggedIpAddressDetail: optionalKey(
      optionalRestJsonMember(FlaggedIpAddressDetail),
    ),
    NewGeolocationDetail: optionalKey(
      optionalRestJsonMember(NewGeolocationDetail),
    ),
    NewAsoDetail: optionalKey(optionalRestJsonMember(NewAsoDetail)),
    NewUserAgentDetail: optionalKey(optionalRestJsonMember(NewUserAgentDetail)),
    RelatedFindingDetail: optionalKey(
      optionalRestJsonMember(RelatedFindingDetail),
    ),
    RelatedFindingGroupDetail: optionalKey(
      optionalRestJsonMember(RelatedFindingGroupDetail),
    ),
  }).annotate({ identifier: "IndicatorDetail" }),
);

export type IndicatorDetail = typeof IndicatorDetail.Type;

export const CreateMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Members: optionalKey(optionalRestJsonMember(Schema_Array(MemberDetail))),
      UnprocessedAccounts: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
);

export type CreateMembersResponseContent =
  typeof CreateMembersResponseContent.Type;

export const GetMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MemberDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(MemberDetail)),
    ),
    UnprocessedAccounts: optionalKey(
      optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
    ),
  }),
);

export type GetMembersResponseContent = typeof GetMembersResponseContent.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Invitations: optionalKey(
        optionalRestJsonMember(Schema_Array(MemberDetail)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MemberDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(MemberDetail)),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const MembershipDatasources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    GraphArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    DatasourcePackageIngestHistory: optionalKey(
      optionalRestJsonMember(DatasourcePackageIngestHistory),
    ),
  }).annotate({ identifier: "MembershipDatasources" }),
);

export type MembershipDatasources = typeof MembershipDatasources.Type;

export const DatasourcePackageIngestDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DatasourcePackageIngestDetail).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "DatasourcePackageIngestDetails",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DatasourcePackageIngestDetails =
  typeof DatasourcePackageIngestDetails.Type;

export const Indicator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndicatorType: optionalKey(optionalRestJsonMember(IndicatorType)),
    IndicatorDetail: optionalKey(optionalRestJsonMember(IndicatorDetail)),
  }).annotate({ identifier: "Indicator" }),
);

export type Indicator = typeof Indicator.Type;

export const BatchGetGraphMemberDatasourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MemberDatasources: optionalKey(
        optionalRestJsonMember(Schema_Array(MembershipDatasources)),
      ),
      UnprocessedAccounts: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
  );

export type BatchGetGraphMemberDatasourcesResponseContent =
  typeof BatchGetGraphMemberDatasourcesResponseContent.Type;

export const BatchGetMembershipDatasourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MembershipDatasources: optionalKey(
        optionalRestJsonMember(Schema_Array(MembershipDatasources)),
      ),
      UnprocessedGraphs: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedGraph)),
      ),
    }),
  );

export type BatchGetMembershipDatasourcesResponseContent =
  typeof BatchGetMembershipDatasourcesResponseContent.Type;

export const ListDatasourcePackagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatasourcePackages: optionalKey(
        optionalRestJsonMember(DatasourcePackageIngestDetails),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListDatasourcePackagesResponseContent =
  typeof ListDatasourcePackagesResponseContent.Type;

export const ListIndicatorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GraphArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      InvestigationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Indicators: optionalKey(optionalRestJsonMember(Schema_Array(Indicator))),
    }),
);

export type ListIndicatorsResponseContent =
  typeof ListIndicatorsResponseContent.Type;
