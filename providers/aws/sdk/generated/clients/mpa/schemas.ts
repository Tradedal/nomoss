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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:mpa:[a-z0-9-]{1,20}:[0-9]{12}:session\\/[a-zA-Z0-9._-]+\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:mpa:[a-z0-9-]{1,20}:[0-9]{12}:approval-team\\/[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.{1,63}:mpa:::aws:policy\\/[a-zA-Z0-9_\\.-]{1,1023}\\/[a-zA-Z0-9_\\.-]{1,1023}\\/(?:[\\d]+|\\$DEFAULT)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.{1,63}:mpa:::aws:policy\\/[a-zA-Z0-9_\\.-]{1,1023}\\/[a-zA-Z0-9_\\.-]{1,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\p{P}]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.+:sso:::instance\\/(?:sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

export const CancelSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type CancelSessionRequest = typeof CancelSessionRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(Schema_isMaxCodePoints(1000)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateApprovalTeamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      VersionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type CreateApprovalTeamResponseContent =
  typeof CreateApprovalTeamResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteIdentitySourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentitySourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
    }),
);

export type DeleteIdentitySourceRequest =
  typeof DeleteIdentitySourceRequest.Type;

export const DeleteInactiveApprovalTeamVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      VersionId: Schema_String.check(Schema_isMaxCodePoints(1000)),
    }),
  );

export type DeleteInactiveApprovalTeamVersionRequest =
  typeof DeleteInactiveApprovalTeamVersionRequest.Type;

export const GetApprovalTeamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
  }),
);

export type GetApprovalTeamRequest = typeof GetApprovalTeamRequest.Type;

export const GetIdentitySourceRequest = DeleteIdentitySourceRequest;

export type GetIdentitySourceRequest = typeof GetIdentitySourceRequest.Type;

export const GetPolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyVersionArn: Schema_String.check(
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
  }),
);

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequest.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const GetSessionRequest = CancelSessionRequest;

export type GetSessionRequest = typeof GetSessionRequest.Type;

export const ListApprovalTeamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
  }),
);

export type ListApprovalTeamsRequest = typeof ListApprovalTeamsRequest.Type;

export const ListIdentitySourcesRequest = ListApprovalTeamsRequest;

export type ListIdentitySourcesRequest = typeof ListIdentitySourcesRequest.Type;

export const ListPoliciesRequest = ListApprovalTeamsRequest;

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListPolicyVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    PolicyArn: Schema_String.check(
      Schema_isMaxCodePoints(1224),
      schemaPattern_6,
    ),
  }),
);

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequest.Type;

export const ListResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 20 }).check(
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
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListResourcePoliciesRequest =
  typeof ListResourcePoliciesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartActiveApprovalTeamDeletionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PendingWindowDays: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type StartActiveApprovalTeamDeletionRequest =
  typeof StartActiveApprovalTeamDeletionRequest.Type;

export const StartActiveApprovalTeamDeletionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeletionCompletionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      DeletionStartTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type StartActiveApprovalTeamDeletionResponseContent =
  typeof StartActiveApprovalTeamDeletionResponseContent.Type;

export const StartApprovalTeamBaselineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      ApproverIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(Schema_isMaxLength(20)),
        ),
      ),
    }),
  );

export type StartApprovalTeamBaselineRequest =
  typeof StartApprovalTeamBaselineRequest.Type;

export const StartApprovalTeamBaselineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BaselineSessionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type StartApprovalTeamBaselineResponseContent =
  typeof StartApprovalTeamBaselineResponseContent.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(Schema_isMaxCodePoints(1000)),
    ResourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
    TagKeys: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApprovalTeamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VersionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type UpdateApprovalTeamResponseContent =
  typeof UpdateApprovalTeamResponseContent.Type;

export const ApprovalTeamRequestApprover = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PrimaryIdentityId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      PrimaryIdentitySourceArn: Schema_String.check(
        Schema_isMaxCodePoints(1000),
      ),
    }).annotate({ identifier: "ApprovalTeamRequestApprover" }),
);

export type ApprovalTeamRequestApprover =
  typeof ApprovalTeamRequestApprover.Type;

export const PolicyReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyArn: Schema_String.check(
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "PolicyReference" }),
);

export type PolicyReference = typeof PolicyReference.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_makeFilterGroup([
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ]).annotate({ format: "password" }),
        ),
      ).annotate({
        identifier: "Tags",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Tags = typeof Tags.Type;

export const IdentitySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentitySourceType" }),
);

export type IdentitySourceType = typeof IdentitySourceType.Type;

export const ApprovalTeamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalTeamStatus" }),
);

export type ApprovalTeamStatus = typeof ApprovalTeamStatus.Type;

export const ApprovalTeamStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalTeamStatusCode" }),
);

export type ApprovalTeamStatusCode = typeof ApprovalTeamStatusCode.Type;

export const IdentitySourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentitySourceStatus" }),
);

export type IdentitySourceStatus = typeof IdentitySourceStatus.Type;

export const IdentitySourceStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentitySourceStatusCode" }),
);

export type IdentitySourceStatusCode = typeof IdentitySourceStatusCode.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const SessionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_7,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_makeFilterGroup([
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_7,
          ]).annotate({ format: "password" }),
        ),
      ).annotate({
        identifier: "SessionMetadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SessionMetadata = typeof SessionMetadata.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const SessionStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatusCode" }),
);

export type SessionStatusCode = typeof SessionStatusCode.Type;

export const SessionExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionExecutionStatus" }),
);

export type SessionExecutionStatus = typeof SessionExecutionStatus.Type;

export const ActionCompletionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionCompletionStrategy" }),
);

export type ActionCompletionStrategy = typeof ActionCompletionStrategy.Type;

export const AdditionalSecurityRequirement = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AdditionalSecurityRequirement" }),
);

export type AdditionalSecurityRequirement =
  typeof AdditionalSecurityRequirement.Type;

export const UpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateAction" }),
);

export type UpdateAction = typeof UpdateAction.Type;

export const MofNApprovalStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MinApprovalsRequired: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "MofNApprovalStrategy" }),
);

export type MofNApprovalStrategy = typeof MofNApprovalStrategy.Type;

export const IamIdentityCenter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    Region: Schema_String.check(Schema_isMaxCodePoints(1000)),
  }).annotate({ identifier: "IamIdentityCenter" }),
);

export type IamIdentityCenter = typeof IamIdentityCenter.Type;

export const IdentityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityStatus" }),
);

export type IdentityStatus = typeof IdentityStatus.Type;

export const ApproverLastActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApproverLastActivity" }),
);

export type ApproverLastActivity = typeof ApproverLastActivity.Type;

export const IamIdentityCenterForGet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    ApprovalPortalUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
  }).annotate({ identifier: "IamIdentityCenterForGet" }),
);

export type IamIdentityCenterForGet = typeof IamIdentityCenterForGet.Type;

export const PolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyStatus" }),
);

export type PolicyStatus = typeof PolicyStatus.Type;

export const SessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionResponse" }),
);

export type SessionResponse = typeof SessionResponse.Type;

export const FilterField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterField" }),
);

export type FilterField = typeof FilterField.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const MfaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MfaType" }),
);

export type MfaType = typeof MfaType.Type;

export const MfaSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MfaSyncStatus" }),
);

export type MfaSyncStatus = typeof MfaSyncStatus.Type;

export const IamIdentityCenterForList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    ApprovalPortalUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    Region: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
  }).annotate({ identifier: "IamIdentityCenterForList" }),
);

export type IamIdentityCenterForList = typeof IamIdentityCenterForList.Type;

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
    ResourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateIdentitySourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentitySourceType: Schema_optionalKey(
        optionalRestJsonMember(IdentitySourceType),
      ),
      IdentitySourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type CreateIdentitySourceResponseContent =
  typeof CreateIdentitySourceResponseContent.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
    PolicyName: Schema_String.check(Schema_isMaxCodePoints(1000)),
    PolicyType: PolicyType,
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_String.check(Schema_isMaxCodePoints(1000)),
      PolicyType: PolicyType,
      PolicyVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      PolicyName: Schema_String.check(Schema_isMaxCodePoints(64)),
      PolicyDocument: Schema_String.annotate({ format: "password" }).check(
        Schema_isMaxCodePoints(400000),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(Schema_isMaxCodePoints(1224), schemaPattern_6),
    DefaultVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    PolicyType: PolicyType,
    Name: Schema_String.check(Schema_isMaxCodePoints(64)),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const ListResourcePoliciesResponseResourcePolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PolicyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      PolicyType: Schema_optionalKey(optionalRestJsonMember(PolicyType)),
      PolicyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }).annotate({ identifier: "ListResourcePoliciesResponseResourcePolicy" }),
  );

export type ListResourcePoliciesResponseResourcePolicy =
  typeof ListResourcePoliciesResponseResourcePolicy.Type;

export const ListSessionsResponseSession = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      ApprovalTeamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_2),
        ),
      ),
      ApprovalTeamArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      InitiationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ExpirationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CompletionTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      ActionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      ProtectedResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      RequesterServicePrincipal: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      RequesterPrincipalArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      RequesterRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(100)),
        ),
      ),
      RequesterAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
      StatusCode: Schema_optionalKey(optionalRestJsonMember(SessionStatusCode)),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      ActionCompletionStrategy: Schema_optionalKey(
        optionalRestJsonMember(ActionCompletionStrategy),
      ),
      AdditionalSecurityRequirements: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AdditionalSecurityRequirement).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "ListSessionsResponseSession" }),
);

export type ListSessionsResponseSession =
  typeof ListSessionsResponseSession.Type;

export const ApprovalStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        MofN: MofNApprovalStrategy,
      }).annotate({ title: "MofN" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApprovalStrategy" }),
);

export type ApprovalStrategy = typeof ApprovalStrategy.Type;

export const ApprovalStrategyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        MofN: MofNApprovalStrategy,
      }).annotate({ title: "MofN" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApprovalStrategyResponse" }),
);

export type ApprovalStrategyResponse = typeof ApprovalStrategyResponse.Type;

export const IdentitySourceParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamIdentityCenter: Schema_optionalKey(
      optionalRestJsonMember(IamIdentityCenter),
    ),
  }).annotate({ identifier: "IdentitySourceParameters" }),
);

export type IdentitySourceParameters = typeof IdentitySourceParameters.Type;

export const IdentitySourceParametersForGet = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          IamIdentityCenter: IamIdentityCenterForGet,
        }).annotate({ title: "IamIdentityCenter" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IdentitySourceParametersForGet" }),
);

export type IdentitySourceParametersForGet =
  typeof IdentitySourceParametersForGet.Type;

export const PolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(Schema_isMaxCodePoints(1224), schemaPattern_4),
    PolicyArn: Schema_String.check(
      Schema_isMaxCodePoints(1224),
      schemaPattern_6,
    ),
    VersionId: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    PolicyType: PolicyType,
    IsDefault: Schema_Boolean,
    Name: Schema_String.check(Schema_isMaxCodePoints(64)),
    Status: PolicyStatus,
    CreationTime: Schema_String.annotate({ format: "date-time" }),
    LastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
    Document: Schema_String.annotate({ format: "password" }).check(
      Schema_isMaxCodePoints(400000),
    ),
  }).annotate({ identifier: "PolicyVersion" }),
);

export type PolicyVersion = typeof PolicyVersion.Type;

export const PolicyVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(Schema_isMaxCodePoints(1224), schemaPattern_4),
    PolicyArn: Schema_String.check(
      Schema_isMaxCodePoints(1224),
      schemaPattern_6,
    ),
    VersionId: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    PolicyType: PolicyType,
    IsDefault: Schema_Boolean,
    Name: Schema_String.check(Schema_isMaxCodePoints(64)),
    Status: PolicyStatus,
    CreationTime: Schema_String.annotate({ format: "date-time" }),
    LastUpdatedTime: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PolicyVersionSummary" }),
);

export type PolicyVersionSummary = typeof PolicyVersionSummary.Type;

export const GetSessionResponseApproverResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApproverId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      IdentitySourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      IdentityId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      Response: Schema_optionalKey(optionalRestJsonMember(SessionResponse)),
      ResponseTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "GetSessionResponseApproverResponse" }),
  );

export type GetSessionResponseApproverResponse =
  typeof GetSessionResponseApproverResponse.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldName: Schema_optionalKey(optionalRestJsonMember(FilterField)),
    Operator: Schema_optionalKey(optionalRestJsonMember(Operator)),
    Value: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const MfaMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: MfaType,
    SyncStatus: MfaSyncStatus,
  }).annotate({ identifier: "MfaMethod" }),
);

export type MfaMethod = typeof MfaMethod.Type;

export const IdentitySourceParametersForList = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          IamIdentityCenter: IamIdentityCenterForList,
        }).annotate({ title: "IamIdentityCenter" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IdentitySourceParametersForList" }),
);

export type IdentitySourceParametersForList =
  typeof IdentitySourceParametersForList.Type;

export const ListPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      Policies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Policy).check(Schema_isMaxLength(20)),
        ),
      ),
    }),
);

export type ListPoliciesResponseContent =
  typeof ListPoliciesResponseContent.Type;

export const ListResourcePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      ResourcePolicies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListResourcePoliciesResponseResourcePolicy).check(
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type ListResourcePoliciesResponseContent =
  typeof ListResourcePoliciesResponseContent.Type;

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      Sessions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListSessionsResponseSession).check(
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
);

export type ListSessionsResponseContent =
  typeof ListSessionsResponseContent.Type;

export const CreateApprovalTeamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    ApprovalStrategy: ApprovalStrategy,
    Approvers: Schema_Array(ApprovalTeamRequestApprover).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
    Description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Policies: Schema_Array(PolicyReference).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    Name: Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_2),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateApprovalTeamRequest = typeof CreateApprovalTeamRequest.Type;

export const UpdateApprovalTeamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApprovalStrategy: Schema_optionalKey(
      optionalRestJsonMember(ApprovalStrategy),
    ),
    Approvers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApprovalTeamRequestApprover).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    UpdateActions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(UpdateAction).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }),
);

export type UpdateApprovalTeamRequest = typeof UpdateApprovalTeamRequest.Type;

export const ListApprovalTeamsResponseApprovalTeam =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ApprovalStrategy: Schema_optionalKey(
        optionalRestJsonMember(ApprovalStrategyResponse),
      ),
      NumberOfApprovers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_2),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ApprovalTeamStatus)),
      StatusCode: Schema_optionalKey(
        optionalRestJsonMember(ApprovalTeamStatusCode),
      ),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
    }).annotate({ identifier: "ListApprovalTeamsResponseApprovalTeam" }),
  );

export type ListApprovalTeamsResponseApprovalTeam =
  typeof ListApprovalTeamsResponseApprovalTeam.Type;

export const CreateIdentitySourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentitySourceParameters: IdentitySourceParameters,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateIdentitySourceRequest =
  typeof CreateIdentitySourceRequest.Type;

export const GetIdentitySourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentitySourceType: Schema_optionalKey(
        optionalRestJsonMember(IdentitySourceType),
      ),
      IdentitySourceParameters: Schema_optionalKey(
        optionalRestJsonMember(IdentitySourceParametersForGet),
      ),
      IdentitySourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(IdentitySourceStatus)),
      StatusCode: Schema_optionalKey(
        optionalRestJsonMember(IdentitySourceStatusCode),
      ),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type GetIdentitySourceResponseContent =
  typeof GetIdentitySourceResponseContent.Type;

export const GetPolicyVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyVersion: PolicyVersion,
    }),
);

export type GetPolicyVersionResponseContent =
  typeof GetPolicyVersionResponseContent.Type;

export const ListPolicyVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      PolicyVersions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PolicyVersionSummary).check(Schema_isMaxLength(20)),
        ),
      ),
    }),
  );

export type ListPolicyVersionsResponseContent =
  typeof ListPolicyVersionsResponseContent.Type;

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    ApprovalTeamArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    ApprovalTeamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_2),
      ),
    ),
    ProtectedResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    ApprovalStrategy: Schema_optionalKey(
      optionalRestJsonMember(ApprovalStrategyResponse),
    ),
    NumberOfApprovers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InitiationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ExpirationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    CompletionTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Metadata: Schema_optionalKey(optionalRestJsonMember(SessionMetadata)),
    Status: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
    StatusCode: Schema_optionalKey(optionalRestJsonMember(SessionStatusCode)),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    ExecutionStatus: Schema_optionalKey(
      optionalRestJsonMember(SessionExecutionStatus),
    ),
    ActionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    RequesterServicePrincipal: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    RequesterPrincipalArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    RequesterAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(12), schemaPattern_5),
      ),
    ),
    RequesterRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(100))),
    ),
    RequesterComment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    ActionCompletionStrategy: Schema_optionalKey(
      optionalRestJsonMember(ActionCompletionStrategy),
    ),
    ApproverResponses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GetSessionResponseApproverResponse).check(
          Schema_isMaxLength(20),
        ),
      ),
    ),
    AdditionalSecurityRequirements: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AdditionalSecurityRequirement).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }),
);

export type GetSessionResponseContent = typeof GetSessionResponseContent.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApprovalTeamArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(4096))),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const GetApprovalTeamResponseApprover = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApproverId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      ResponseTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      PrimaryIdentityId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      PrimaryIdentitySourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      PrimaryIdentityStatus: Schema_optionalKey(
        optionalRestJsonMember(IdentityStatus),
      ),
      LastActivity: Schema_optionalKey(
        optionalRestJsonMember(ApproverLastActivity),
      ),
      LastActivityTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      PendingBaselineSessionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      MfaMethods: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MfaMethod).check(Schema_isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "GetApprovalTeamResponseApprover" }),
);

export type GetApprovalTeamResponseApprover =
  typeof GetApprovalTeamResponseApprover.Type;

export const IdentitySourceForList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentitySourceType: Schema_optionalKey(
      optionalRestJsonMember(IdentitySourceType),
    ),
    IdentitySourceParameters: Schema_optionalKey(
      optionalRestJsonMember(IdentitySourceParametersForList),
    ),
    IdentitySourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(IdentitySourceStatus)),
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(IdentitySourceStatusCode),
    ),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
  }).annotate({ identifier: "IdentitySourceForList" }),
);

export type IdentitySourceForList = typeof IdentitySourceForList.Type;

export const ListApprovalTeamsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      ApprovalTeams: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListApprovalTeamsResponseApprovalTeam).check(
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }),
  );

export type ListApprovalTeamsResponseContent =
  typeof ListApprovalTeamsResponseContent.Type;

export const PendingUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    ApprovalStrategy: Schema_optionalKey(
      optionalRestJsonMember(ApprovalStrategyResponse),
    ),
    NumberOfApprovers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ApprovalTeamStatus)),
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(ApprovalTeamStatusCode),
    ),
    StatusMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    Approvers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GetApprovalTeamResponseApprover).check(
          Schema_isMaxLength(20),
        ),
      ),
    ),
    UpdateInitiationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PendingUpdate" }),
);

export type PendingUpdate = typeof PendingUpdate.Type;

export const ListIdentitySourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      IdentitySources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IdentitySourceForList).check(Schema_isMaxLength(20)),
        ),
      ),
    }),
  );

export type ListIdentitySourcesResponseContent =
  typeof ListIdentitySourcesResponseContent.Type;

export const GetApprovalTeamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ApprovalStrategy: Schema_optionalKey(
        optionalRestJsonMember(ApprovalStrategyResponse),
      ),
      NumberOfApprovers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Approvers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetApprovalTeamResponseApprover).check(
            Schema_isMaxLength(20),
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ApprovalTeamStatus)),
      StatusCode: Schema_optionalKey(
        optionalRestJsonMember(ApprovalTeamStatusCode),
      ),
      StatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      UpdateSessionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      VersionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      Policies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PolicyReference).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      LastUpdateTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      PendingUpdate: Schema_optionalKey(optionalRestJsonMember(PendingUpdate)),
    }),
);

export type GetApprovalTeamResponseContent =
  typeof GetApprovalTeamResponseContent.Type;
