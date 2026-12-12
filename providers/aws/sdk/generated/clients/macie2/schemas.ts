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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):macie2:[a-z1-9-]{9,20}:\\d{12}:allow-list\\/[a-z0-9]{22}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{22}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_\\\\-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9.\\-_]{3,255}$", "u")),
);

export const AcceptInvitationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    administratorAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    invitationId: Schema_String,
    masterAccount: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const BatchGetCustomDataIdentifiersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ids: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetCustomDataIdentifiersRequest =
  typeof BatchGetCustomDataIdentifiersRequest.Type;

export const CreateAllowListResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(71),
            Schema_isMaxCodePoints(89),
            schemaPattern_3,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(22),
            Schema_isMaxCodePoints(22),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreateAllowListResponseContent =
  typeof CreateAllowListResponseContent.Type;

export const CreateClassificationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateClassificationJobResponseContent =
  typeof CreateClassificationJobResponseContent.Type;

export const CreateCustomDataIdentifierResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customDataIdentifierId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateCustomDataIdentifierResponseContent =
  typeof CreateCustomDataIdentifierResponseContent.Type;

export const CreateFindingsFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateFindingsFilterResponseContent =
  typeof CreateFindingsFilterResponseContent.Type;

export const CreateInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_Array(Schema_String),
    disableEmailNotification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateInvitationsRequest = typeof CreateInvitationsRequest.Type;

export const CreateMemberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateMemberResponseContent =
  typeof CreateMemberResponseContent.Type;

export const DeclineInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_Array(Schema_String),
  }),
);

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequest.Type;

export const DeleteAllowListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    ignoreJobChecks: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteAllowListRequest = typeof DeleteAllowListRequest.Type;

export const DeleteCustomDataIdentifierRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String,
    }),
  );

export type DeleteCustomDataIdentifierRequest =
  typeof DeleteCustomDataIdentifierRequest.Type;

export const DeleteFindingsFilterRequest = DeleteCustomDataIdentifierRequest;

export type DeleteFindingsFilterRequest =
  typeof DeleteFindingsFilterRequest.Type;

export const DeleteInvitationsRequest = DeclineInvitationsRequest;

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequest.Type;

export const DeleteMemberRequest = DeleteCustomDataIdentifierRequest;

export type DeleteMemberRequest = typeof DeleteMemberRequest.Type;

export const DescribeClassificationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobId: Schema_String,
    }),
  );

export type DescribeClassificationJobRequest =
  typeof DescribeClassificationJobRequest.Type;

export const DescribeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequest.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoEnable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      maxAccountLimitReached: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const DisableMacieRequest = DescribeOrganizationConfigurationRequest;

export type DisableMacieRequest = typeof DisableMacieRequest.Type;

export const DisableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccountId: Schema_String,
    }),
  );

export type DisableOrganizationAdminAccountRequest =
  typeof DisableOrganizationAdminAccountRequest.Type;

export const DisassociateFromAdministratorAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type DisassociateFromAdministratorAccountRequest =
  typeof DisassociateFromAdministratorAccountRequest.Type;

export const DisassociateFromMasterAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type DisassociateFromMasterAccountRequest =
  typeof DisassociateFromMasterAccountRequest.Type;

export const DisassociateMemberRequest = DeleteCustomDataIdentifierRequest;

export type DisassociateMemberRequest = typeof DisassociateMemberRequest.Type;

export const EnableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccountId: Schema_String,
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequest.Type;

export const GetAdministratorAccountRequest =
  DescribeOrganizationConfigurationRequest;

export type GetAdministratorAccountRequest =
  typeof GetAdministratorAccountRequest.Type;

export const GetAllowListRequest = DeleteCustomDataIdentifierRequest;

export type GetAllowListRequest = typeof GetAllowListRequest.Type;

export const GetAutomatedDiscoveryConfigurationRequest =
  DescribeOrganizationConfigurationRequest;

export type GetAutomatedDiscoveryConfigurationRequest =
  typeof GetAutomatedDiscoveryConfigurationRequest.Type;

export const GetBucketStatisticsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetBucketStatisticsRequest = typeof GetBucketStatisticsRequest.Type;

export const GetClassificationExportConfigurationRequest =
  DescribeOrganizationConfigurationRequest;

export type GetClassificationExportConfigurationRequest =
  typeof GetClassificationExportConfigurationRequest.Type;

export const GetClassificationScopeRequest = DeleteCustomDataIdentifierRequest;

export type GetClassificationScopeRequest =
  typeof GetClassificationScopeRequest.Type;

export const GetCustomDataIdentifierRequest = DeleteCustomDataIdentifierRequest;

export type GetCustomDataIdentifierRequest =
  typeof GetCustomDataIdentifierRequest.Type;

export const GetFindingsFilterRequest = DeleteCustomDataIdentifierRequest;

export type GetFindingsFilterRequest = typeof GetFindingsFilterRequest.Type;

export const GetFindingsPublicationConfigurationRequest =
  DescribeOrganizationConfigurationRequest;

export type GetFindingsPublicationConfigurationRequest =
  typeof GetFindingsPublicationConfigurationRequest.Type;

export const GetInvitationsCountRequest =
  DescribeOrganizationConfigurationRequest;

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequest.Type;

export const GetInvitationsCountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invitationsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetInvitationsCountResponseContent =
  typeof GetInvitationsCountResponseContent.Type;

export const GetMacieSessionRequest = DescribeOrganizationConfigurationRequest;

export type GetMacieSessionRequest = typeof GetMacieSessionRequest.Type;

export const GetMasterAccountRequest = DescribeOrganizationConfigurationRequest;

export type GetMasterAccountRequest = typeof GetMasterAccountRequest.Type;

export const GetMemberRequest = DeleteCustomDataIdentifierRequest;

export type GetMemberRequest = typeof GetMemberRequest.Type;

export const GetResourceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type GetResourceProfileRequest = typeof GetResourceProfileRequest.Type;

export const GetRevealConfigurationRequest =
  DescribeOrganizationConfigurationRequest;

export type GetRevealConfigurationRequest =
  typeof GetRevealConfigurationRequest.Type;

export const GetSensitiveDataOccurrencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingId: Schema_String,
    }),
  );

export type GetSensitiveDataOccurrencesRequest =
  typeof GetSensitiveDataOccurrencesRequest.Type;

export const UnprocessableEntityException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
    }),
);

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const GetSensitiveDataOccurrencesAvailabilityRequest =
  GetSensitiveDataOccurrencesRequest;

export type GetSensitiveDataOccurrencesAvailabilityRequest =
  typeof GetSensitiveDataOccurrencesAvailabilityRequest.Type;

export const GetSensitivityInspectionTemplateRequest =
  DeleteCustomDataIdentifierRequest;

export type GetSensitivityInspectionTemplateRequest =
  typeof GetSensitivityInspectionTemplateRequest.Type;

export const GetUsageTotalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeRange: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetUsageTotalsRequest = typeof GetUsageTotalsRequest.Type;

export const ListAllowListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAllowListsRequest = typeof ListAllowListsRequest.Type;

export const ListAutomatedDiscoveryAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAutomatedDiscoveryAccountsRequest =
  typeof ListAutomatedDiscoveryAccountsRequest.Type;

export const ListClassificationScopesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListClassificationScopesRequest =
  typeof ListClassificationScopesRequest.Type;

export const ListCustomDataIdentifiersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDataIdentifiersRequest =
  typeof ListCustomDataIdentifiersRequest.Type;

export const ListFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFindingsResponseContent =
  typeof ListFindingsResponseContent.Type;

export const ListFindingsFiltersRequest = ListAllowListsRequest;

export type ListFindingsFiltersRequest = typeof ListFindingsFiltersRequest.Type;

export const ListInvitationsRequest = ListAllowListsRequest;

export type ListInvitationsRequest = typeof ListInvitationsRequest.Type;

export const ListManagedDataIdentifiersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListManagedDataIdentifiersRequest =
  typeof ListManagedDataIdentifiersRequest.Type;

export const ListMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    onlyAssociated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersRequest = typeof ListMembersRequest.Type;

export const ListOrganizationAdminAccountsRequest = ListAllowListsRequest;

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequest.Type;

export const ListResourceProfileArtifactsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceArn: Schema_String,
    }),
  );

export type ListResourceProfileArtifactsRequest =
  typeof ListResourceProfileArtifactsRequest.Type;

export const ListResourceProfileDetectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceArn: Schema_String,
    }),
  );

export type ListResourceProfileDetectionsRequest =
  typeof ListResourceProfileDetectionsRequest.Type;

export const ListSensitivityInspectionTemplatesRequest = ListAllowListsRequest;

export type ListSensitivityInspectionTemplatesRequest =
  typeof ListSensitivityInspectionTemplatesRequest.Type;

export const ListTagsForResourceRequest = GetResourceProfileRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const TestCustomDataIdentifierRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ignoreWords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      keywords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maximumMatchDistance: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      regex: Schema_String,
      sampleText: Schema_String,
    }),
);

export type TestCustomDataIdentifierRequest =
  typeof TestCustomDataIdentifierRequest.Type;

export const TestCustomDataIdentifierResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      matchCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type TestCustomDataIdentifierResponseContent =
  typeof TestCustomDataIdentifierResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAllowListResponseContent = CreateAllowListResponseContent;

export type UpdateAllowListResponseContent =
  typeof UpdateAllowListResponseContent.Type;

export const UpdateFindingsFilterResponseContent =
  CreateFindingsFilterResponseContent;

export type UpdateFindingsFilterResponseContent =
  typeof UpdateFindingsFilterResponseContent.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoEnable: Schema_Boolean,
    }),
  );

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequest.Type;

export const UpdateResourceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String,
      sensitivityScoreOverride: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type UpdateResourceProfileRequest =
  typeof UpdateResourceProfileRequest.Type;

export const BatchGetCustomDataIdentifierSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      deleted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchGetCustomDataIdentifierSummary" }),
  );

export type BatchGetCustomDataIdentifierSummary =
  typeof BatchGetCustomDataIdentifierSummary.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof JobType.Type;

export const ManagedDataIdentifierSelector = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ManagedDataIdentifierSelector" }),
);

export type ManagedDataIdentifierSelector =
  typeof ManagedDataIdentifierSelector.Type;

export const FindingsFilterAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingsFilterAction" }),
);

export type FindingsFilterAction = typeof FindingsFilterAction.Type;

export const AccountDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    email: Schema_String,
  }).annotate({ identifier: "AccountDetail" }),
);

export type AccountDetail = typeof AccountDetail.Type;

export const FindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingType" }),
);

export type FindingType = typeof FindingType.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const Statistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approximateNumberOfObjectsToProcess: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    numberOfRuns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Statistics" }),
);

export type Statistics = typeof Statistics.Type;

export const UserPausedDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobExpiresAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobImminentExpirationHealthEventArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    jobPausedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "UserPausedDetails" }),
);

export type UserPausedDetails = typeof UserPausedDetails.Type;

export const FindingPublishingFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingPublishingFrequency" }),
);

export type FindingPublishingFrequency = typeof FindingPublishingFrequency.Type;

export const MacieStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MacieStatus" }),
);

export type MacieStatus = typeof MacieStatus.Type;

export const AutoEnableMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoEnableMode" }),
);

export type AutoEnableMode = typeof AutoEnableMode.Type;

export const AutomatedDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutomatedDiscoveryStatus" }),
);

export type AutomatedDiscoveryStatus = typeof AutomatedDiscoveryStatus.Type;

export const BucketCountByEffectivePermission =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      publiclyAccessible: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      publiclyReadable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      publiclyWritable: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unknown: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "BucketCountByEffectivePermission" }),
  );

export type BucketCountByEffectivePermission =
  typeof BucketCountByEffectivePermission.Type;

export const BucketCountByEncryptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      kmsManaged: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      s3Managed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unencrypted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unknown: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "BucketCountByEncryptionType" }),
);

export type BucketCountByEncryptionType =
  typeof BucketCountByEncryptionType.Type;

export const BucketCountPolicyAllowsUnencryptedObjectUploads =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowsUnencryptedObjectUploads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      deniesUnencryptedObjectUploads: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unknown: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "BucketCountPolicyAllowsUnencryptedObjectUploads",
    }),
  );

export type BucketCountPolicyAllowsUnencryptedObjectUploads =
  typeof BucketCountPolicyAllowsUnencryptedObjectUploads.Type;

export const BucketCountBySharedAccessType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      external: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      internal: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      notShared: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unknown: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "BucketCountBySharedAccessType" }),
);

export type BucketCountBySharedAccessType =
  typeof BucketCountBySharedAccessType.Type;

export const ObjectLevelStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileType: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    storageClass: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    total: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ObjectLevelStatistics" }),
);

export type ObjectLevelStatistics = typeof ObjectLevelStatistics.Type;

export const GroupBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupBy" }),
);

export type GroupBy = typeof GroupBy.Type;

export const GroupCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    groupKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupCount" }),
);

export type GroupCount = typeof GroupCount.Type;

export const SecurityHubConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    publishClassificationFindings: Schema_Boolean,
    publishPolicyFindings: Schema_Boolean,
  }).annotate({ identifier: "SecurityHubConfiguration" }),
);

export type SecurityHubConfiguration = typeof SecurityHubConfiguration.Type;

export const RelationshipStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelationshipStatus" }),
);

export type RelationshipStatus = typeof RelationshipStatus.Type;

export const ResourceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalBytesClassified: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalDetections: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalDetectionsSuppressed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalItemsClassified: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalItemsSensitive: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalItemsSkipped: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalItemsSkippedInvalidEncryption: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalItemsSkippedInvalidKms: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalItemsSkippedPermissionDenied: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResourceStatistics" }),
);

export type ResourceStatistics = typeof ResourceStatistics.Type;

export const RevealRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RevealRequestStatus" }),
);

export type RevealRequestStatus = typeof RevealRequestStatus.Type;

export const AvailabilityCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvailabilityCode" }),
);

export type AvailabilityCode = typeof AvailabilityCode.Type;

export const UnavailabilityReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UnavailabilityReasonCode" }),
);

export type UnavailabilityReasonCode = typeof UnavailabilityReasonCode.Type;

export const SensitivityInspectionTemplateExcludes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      managedDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "SensitivityInspectionTemplateExcludes" }),
  );

export type SensitivityInspectionTemplateExcludes =
  typeof SensitivityInspectionTemplateExcludes.Type;

export const SensitivityInspectionTemplateIncludes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowListIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      customDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      managedDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "SensitivityInspectionTemplateIncludes" }),
  );

export type SensitivityInspectionTemplateIncludes =
  typeof SensitivityInspectionTemplateIncludes.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const AllowListSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(71),
          Schema_isMaxCodePoints(89),
          schemaPattern_3,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(22),
          Schema_isMaxCodePoints(22),
          schemaPattern_4,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AllowListSummary" }),
);

export type AllowListSummary = typeof AllowListSummary.Type;

export const ClassificationScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "ClassificationScopeSummary" }),
);

export type ClassificationScopeSummary = typeof ClassificationScopeSummary.Type;

export const CustomDataIdentifierSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CustomDataIdentifierSummary" }),
);

export type CustomDataIdentifierSummary =
  typeof CustomDataIdentifierSummary.Type;

export const ResourceProfileArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    classificationResultStatus: Schema_String,
    sensitive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResourceProfileArtifact" }),
);

export type ResourceProfileArtifact = typeof ResourceProfileArtifact.Type;

export const SensitivityInspectionTemplatesEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SensitivityInspectionTemplatesEntry" }),
  );

export type SensitivityInspectionTemplatesEntry =
  typeof SensitivityInspectionTemplatesEntry.Type;

export const AutomatedDiscoveryAccountStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AutomatedDiscoveryAccountStatus" }),
);

export type AutomatedDiscoveryAccountStatus =
  typeof AutomatedDiscoveryAccountStatus.Type;

export const AutomatedDiscoveryAccountUpdateErrorCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedDiscoveryAccountUpdateErrorCode",
    }),
  );

export type AutomatedDiscoveryAccountUpdateErrorCode =
  typeof AutomatedDiscoveryAccountUpdateErrorCode.Type;

export const S3WordsList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    objectKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern,
    ),
  }).annotate({ identifier: "S3WordsList" }),
);

export type S3WordsList = typeof S3WordsList.Type;

export const S3BucketDefinitionForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    buckets: Schema_Array(Schema_String),
  }).annotate({ identifier: "S3BucketDefinitionForJob" }),
);

export type S3BucketDefinitionForJob = typeof S3BucketDefinitionForJob.Type;

export const DailySchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DailySchedule" }),
);

export type DailySchedule = typeof DailySchedule.Type;

export const MonthlySchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dayOfMonth: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MonthlySchedule" }),
);

export type MonthlySchedule = typeof MonthlySchedule.Type;

export const DataIdentifierSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataIdentifierSeverity" }),
);

export type DataIdentifierSeverity = typeof DataIdentifierSeverity.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const BucketCriteriaAdditionalProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eq: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      gt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      gte: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lte: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      neq: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BucketCriteriaAdditionalProperties" }),
  );

export type BucketCriteriaAdditionalProperties =
  typeof BucketCriteriaAdditionalProperties.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const AllowsUnencryptedObjectUploads = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AllowsUnencryptedObjectUploads" }),
);

export type AllowsUnencryptedObjectUploads =
  typeof AllowsUnencryptedObjectUploads.Type;

export const AutomatedDiscoveryMonitoringStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutomatedDiscoveryMonitoringStatus",
    }),
  );

export type AutomatedDiscoveryMonitoringStatus =
  typeof AutomatedDiscoveryMonitoringStatus.Type;

export const BucketMetadataErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BucketMetadataErrorCode" }),
);

export type BucketMetadataErrorCode = typeof BucketMetadataErrorCode.Type;

export const ObjectCountByEncryptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      customerManaged: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      kmsManaged: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      s3Managed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unencrypted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unknown: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ObjectCountByEncryptionType" }),
);

export type ObjectCountByEncryptionType =
  typeof ObjectCountByEncryptionType.Type;

export const ReplicationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    replicated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    replicatedExternally: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    replicationAccounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ReplicationDetails" }),
);

export type ReplicationDetails = typeof ReplicationDetails.Type;

export const SharedAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharedAccess" }),
);

export type SharedAccess = typeof SharedAccess.Type;

export const KeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyValuePair" }),
);

export type KeyValuePair = typeof KeyValuePair.Type;

export const LastRunErrorStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastRunErrorStatusCode" }),
);

export type LastRunErrorStatusCode = typeof LastRunErrorStatusCode.Type;

export const AllowListStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllowListStatusCode" }),
);

export type AllowListStatusCode = typeof AllowListStatusCode.Type;

export const SensitivityAggregations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    classifiableSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    publiclyAccessibleCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SensitivityAggregations" }),
);

export type SensitivityAggregations = typeof SensitivityAggregations.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String,
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    keyPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: Schema_String,
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const S3ClassificationScopeExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketNames: Schema_Array(Schema_String.check(schemaPattern_9)),
    }).annotate({ identifier: "S3ClassificationScopeExclusion" }),
);

export type S3ClassificationScopeExclusion =
  typeof S3ClassificationScopeExclusion.Type;

export const FindingStatisticsSortAttributeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "FindingStatisticsSortAttributeName",
    }),
  );

export type FindingStatisticsSortAttributeName =
  typeof FindingStatisticsSortAttributeName.Type;

export const FindingCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingCategory" }),
);

export type FindingCategory = typeof FindingCategory.Type;

export const RevealStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RevealStatus" }),
);

export type RevealStatus = typeof RevealStatus.Type;

export const RetrievalMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrievalMode" }),
);

export type RetrievalMode = typeof RetrievalMode.Type;

export const DetectedDataDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "DetectedDataDetails" }),
);

export type DetectedDataDetails = typeof DetectedDataDetails.Type;

export const UsageStatisticsFilterComparator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "UsageStatisticsFilterComparator" }),
);

export type UsageStatisticsFilterComparator =
  typeof UsageStatisticsFilterComparator.Type;

export const UsageStatisticsFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageStatisticsFilterKey" }),
);

export type UsageStatisticsFilterKey = typeof UsageStatisticsFilterKey.Type;

export const UsageStatisticsSortKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageStatisticsSortKey" }),
);

export type UsageStatisticsSortKey = typeof UsageStatisticsSortKey.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Currency" }),
);

export type Currency = typeof Currency.Type;

export const UsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageType" }),
);

export type UsageType = typeof UsageType.Type;

export const ListJobsSortAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListJobsSortAttributeName" }),
);

export type ListJobsSortAttributeName = typeof ListJobsSortAttributeName.Type;

export const SensitiveDataItemCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SensitiveDataItemCategory" }),
);

export type SensitiveDataItemCategory = typeof SensitiveDataItemCategory.Type;

export const AdminStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdminStatus" }),
);

export type AdminStatus = typeof AdminStatus.Type;

export const DataIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataIdentifierType" }),
);

export type DataIdentifierType = typeof DataIdentifierType.Type;

export const SearchResourcesSortAttributeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchResourcesSortAttributeName" }),
  );

export type SearchResourcesSortAttributeName =
  typeof SearchResourcesSortAttributeName.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const CriterionAdditionalProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eq: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      eqExactMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      gt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      gte: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lt: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lte: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      neq: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "CriterionAdditionalProperties" }),
);

export type CriterionAdditionalProperties =
  typeof CriterionAdditionalProperties.Type;

export const IsDefinedInJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsDefinedInJob" }),
);

export type IsDefinedInJob = typeof IsDefinedInJob.Type;

export const IsMonitoredByJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsMonitoredByJob" }),
);

export type IsMonitoredByJob = typeof IsMonitoredByJob.Type;

export const EffectivePermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EffectivePermission" }),
);

export type EffectivePermission = typeof EffectivePermission.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const OriginType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OriginType" }),
);

export type OriginType = typeof OriginType.Type;

export const SeverityDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SeverityDescription" }),
);

export type SeverityDescription = typeof SeverityDescription.Type;

export const JobComparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobComparator" }),
);

export type JobComparator = typeof JobComparator.Type;

export const ListJobsFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListJobsFilterKey" }),
);

export type ListJobsFilterKey = typeof ListJobsFilterKey.Type;

export const ClassificationScopeUpdateOperation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ClassificationScopeUpdateOperation",
    }),
  );

export type ClassificationScopeUpdateOperation =
  typeof ClassificationScopeUpdateOperation.Type;

export const ClassificationResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClassificationResultStatus" }),
);

export type ClassificationResultStatus = typeof ClassificationResultStatus.Type;

export const FindingActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingActionType" }),
);

export type FindingActionType = typeof FindingActionType.Type;

export const ApiCallDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    api: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    apiServiceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    firstSeen: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastSeen: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ApiCallDetails" }),
);

export type ApiCallDetails = typeof ApiCallDetails.Type;

export const DomainDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainDetails" }),
);

export type DomainDetails = typeof DomainDetails.Type;

export const S3BucketOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3BucketOwner" }),
);

export type S3BucketOwner = typeof S3BucketOwner.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const BlockPublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blockPublicAcls: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    blockPublicPolicy: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ignorePublicAcls: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    restrictPublicBuckets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "BlockPublicAccess" }),
);

export type BlockPublicAccess = typeof BlockPublicAccess.Type;

export const AccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowsPublicReadAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    allowsPublicWriteAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AccessControlList" }),
);

export type AccessControlList = typeof AccessControlList.Type;

export const BucketPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowsPublicReadAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    allowsPublicWriteAccess: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "BucketPolicy" }),
);

export type BucketPolicy = typeof BucketPolicy.Type;

export const IpCity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IpCity" }),
);

export type IpCity = typeof IpCity.Type;

export const IpCountry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IpCountry" }),
);

export type IpCountry = typeof IpCountry.Type;

export const IpGeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lat: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lon: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IpGeoLocation" }),
);

export type IpGeoLocation = typeof IpGeoLocation.Type;

export const IpOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    asn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    asnOrg: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    org: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IpOwner" }),
);

export type IpOwner = typeof IpOwner.Type;

export const AwsAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AwsAccount" }),
);

export type AwsAccount = typeof AwsAccount.Type;

export const AwsService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invokedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AwsService" }),
);

export type AwsService = typeof AwsService.Type;

export const IamUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IamUser" }),
);

export type IamUser = typeof IamUser.Type;

export const UserIdentityRoot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UserIdentityRoot" }),
);

export type UserIdentityRoot = typeof UserIdentityRoot.Type;

export const UserIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserIdentityType" }),
);

export type UserIdentityType = typeof UserIdentityType.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const SearchResourcesComparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchResourcesComparator" }),
);

export type SearchResourcesComparator = typeof SearchResourcesComparator.Type;

export const SearchResourcesSimpleCriterionKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchResourcesSimpleCriterionKey" }),
  );

export type SearchResourcesSimpleCriterionKey =
  typeof SearchResourcesSimpleCriterionKey.Type;

export const SearchResourcesTagCriterionPair = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SearchResourcesTagCriterionPair" }),
);

export type SearchResourcesTagCriterionPair =
  typeof SearchResourcesTagCriterionPair.Type;

export const SimpleCriterionKeyForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SimpleCriterionKeyForJob" }),
);

export type SimpleCriterionKeyForJob = typeof SimpleCriterionKeyForJob.Type;

export const TagCriterionPairForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TagCriterionPairForJob" }),
);

export type TagCriterionPairForJob = typeof TagCriterionPairForJob.Type;

export const ScopeFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeFilterKey" }),
);

export type ScopeFilterKey = typeof ScopeFilterKey.Type;

export const TagValuePair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TagValuePair" }),
);

export type TagValuePair = typeof TagValuePair.Type;

export const TagTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TagTarget" }),
);

export type TagTarget = typeof TagTarget.Type;

export const Cell = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cellReference: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    column: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    columnName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    row: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Cell" }),
);

export type Cell = typeof Cell.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    end: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    start: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startColumn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jsonPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recordIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const SessionContextAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    mfaAuthenticated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SessionContextAttributes" }),
);

export type SessionContextAttributes = typeof SessionContextAttributes.Type;

export const SessionIssuer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SessionIssuer" }),
);

export type SessionIssuer = typeof SessionIssuer.Type;

export const BatchGetCustomDataIdentifiersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customDataIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchGetCustomDataIdentifierSummary),
        ),
      ),
      notFoundIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type BatchGetCustomDataIdentifiersResponseContent =
  typeof BatchGetCustomDataIdentifiersResponseContent.Type;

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
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const FindingsFilterListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(FindingsFilterAction)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "FindingsFilterListItem" }),
);

export type FindingsFilterListItem = typeof FindingsFilterListItem.Type;

export const CreateMemberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    account: AccountDetail,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMemberRequest = typeof CreateMemberRequest.Type;

export const CreateSampleFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FindingType)),
      ),
    }),
);

export type CreateSampleFindingsRequest =
  typeof CreateSampleFindingsRequest.Type;

export const UpdateClassificationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String,
      jobStatus: JobStatus,
    }),
);

export type UpdateClassificationJobRequest =
  typeof UpdateClassificationJobRequest.Type;

export const EnableMacieRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    findingPublishingFrequency: Schema_optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(MacieStatus)),
  }),
);

export type EnableMacieRequest = typeof EnableMacieRequest.Type;

export const GetMacieSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      findingPublishingFrequency: Schema_optionalKey(
        optionalRestJsonMember(FindingPublishingFrequency),
      ),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(MacieStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetMacieSessionResponseContent =
  typeof GetMacieSessionResponseContent.Type;

export const UpdateMacieSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingPublishingFrequency: Schema_optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(MacieStatus)),
  }),
);

export type UpdateMacieSessionRequest = typeof UpdateMacieSessionRequest.Type;

export const UpdateMemberSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    status: MacieStatus,
  }),
);

export type UpdateMemberSessionRequest = typeof UpdateMemberSessionRequest.Type;

export const GetAutomatedDiscoveryConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoEnableOrganizationMembers: Schema_optionalKey(
        optionalRestJsonMember(AutoEnableMode),
      ),
      classificationScopeId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      disabledAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      firstEnabledAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sensitivityInspectionTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(AutomatedDiscoveryStatus),
      ),
    }),
  );

export type GetAutomatedDiscoveryConfigurationResponseContent =
  typeof GetAutomatedDiscoveryConfigurationResponseContent.Type;

export const UpdateAutomatedDiscoveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoEnableOrganizationMembers: Schema_optionalKey(
        optionalRestJsonMember(AutoEnableMode),
      ),
      status: AutomatedDiscoveryStatus,
    }),
  );

export type UpdateAutomatedDiscoveryConfigurationRequest =
  typeof UpdateAutomatedDiscoveryConfigurationRequest.Type;

export const GetFindingStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      countsByGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupCount)),
      ),
    }),
  );

export type GetFindingStatisticsResponseContent =
  typeof GetFindingStatisticsResponseContent.Type;

export const GetFindingsPublicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityHubConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SecurityHubConfiguration),
      ),
    }),
  );

export type GetFindingsPublicationConfigurationResponseContent =
  typeof GetFindingsPublicationConfigurationResponseContent.Type;

export const PutFindingsPublicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      securityHubConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SecurityHubConfiguration),
      ),
    }),
  );

export type PutFindingsPublicationConfigurationRequest =
  typeof PutFindingsPublicationConfigurationRequest.Type;

export const GetMemberResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    administratorAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    email: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    invitedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    masterAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: Schema_optionalKey(
      optionalRestJsonMember(RelationshipStatus),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetMemberResponseContent = typeof GetMemberResponseContent.Type;

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    invitationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    invitedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    relationshipStatus: Schema_optionalKey(
      optionalRestJsonMember(RelationshipStatus),
    ),
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    administratorAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    email: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    invitedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    masterAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: Schema_optionalKey(
      optionalRestJsonMember(RelationshipStatus),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const GetResourceProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      sensitivityScore: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sensitivityScoreOverridden: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      statistics: Schema_optionalKey(
        optionalRestJsonMember(ResourceStatistics),
      ),
    }),
  );

export type GetResourceProfileResponseContent =
  typeof GetResourceProfileResponseContent.Type;

export const GetSensitiveDataOccurrencesAvailabilityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      code: Schema_optionalKey(optionalRestJsonMember(AvailabilityCode)),
      reasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnavailabilityReasonCode).check(Schema_isMinLength(0)),
        ),
      ),
    }),
  );

export type GetSensitiveDataOccurrencesAvailabilityResponseContent =
  typeof GetSensitiveDataOccurrencesAvailabilityResponseContent.Type;

export const GetSensitivityInspectionTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      excludes: Schema_optionalKey(
        optionalRestJsonMember(SensitivityInspectionTemplateExcludes),
      ),
      includes: Schema_optionalKey(
        optionalRestJsonMember(SensitivityInspectionTemplateIncludes),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sensitivityInspectionTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetSensitivityInspectionTemplateResponseContent =
  typeof GetSensitivityInspectionTemplateResponseContent.Type;

export const UpdateSensitivityInspectionTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      excludes: Schema_optionalKey(
        optionalRestJsonMember(SensitivityInspectionTemplateExcludes),
      ),
      id: Schema_String,
      includes: Schema_optionalKey(
        optionalRestJsonMember(SensitivityInspectionTemplateIncludes),
      ),
    }),
  );

export type UpdateSensitivityInspectionTemplateRequest =
  typeof UpdateSensitivityInspectionTemplateRequest.Type;

export const ListAllowListsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      allowLists: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AllowListSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAllowListsResponseContent =
  typeof ListAllowListsResponseContent.Type;

export const ListClassificationScopesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      classificationScopes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ClassificationScopeSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListClassificationScopesResponseContent =
  typeof ListClassificationScopesResponseContent.Type;

export const ListCustomDataIdentifiersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomDataIdentifierSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDataIdentifiersResponseContent =
  typeof ListCustomDataIdentifiersResponseContent.Type;

export const ListResourceProfileArtifactsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      artifacts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceProfileArtifact)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceProfileArtifactsResponseContent =
  typeof ListResourceProfileArtifactsResponseContent.Type;

export const ListSensitivityInspectionTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sensitivityInspectionTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SensitivityInspectionTemplatesEntry),
        ),
      ),
    }),
  );

export type ListSensitivityInspectionTemplatesResponseContent =
  typeof ListSensitivityInspectionTemplatesResponseContent.Type;

export const AutomatedDiscoveryAccountUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(AutomatedDiscoveryAccountStatus),
      ),
    }).annotate({ identifier: "AutomatedDiscoveryAccountUpdate" }),
);

export type AutomatedDiscoveryAccountUpdate =
  typeof AutomatedDiscoveryAccountUpdate.Type;

export const AutomatedDiscoveryAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(
      optionalRestJsonMember(AutomatedDiscoveryAccountStatus),
    ),
  }).annotate({ identifier: "AutomatedDiscoveryAccount" }),
);

export type AutomatedDiscoveryAccount = typeof AutomatedDiscoveryAccount.Type;

export const AutomatedDiscoveryAccountUpdateError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(AutomatedDiscoveryAccountUpdateErrorCode),
      ),
    }).annotate({ identifier: "AutomatedDiscoveryAccountUpdateError" }),
  );

export type AutomatedDiscoveryAccountUpdateError =
  typeof AutomatedDiscoveryAccountUpdateError.Type;

export const AllowListCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    regex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern,
        ),
      ),
    ),
    s3WordsList: Schema_optionalKey(optionalRestJsonMember(S3WordsList)),
  }).annotate({ identifier: "AllowListCriteria" }),
);

export type AllowListCriteria = typeof AllowListCriteria.Type;

export const SeverityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    occurrencesThreshold: Schema_Number.check(Schema_isFinite()),
    severity: DataIdentifierSeverity,
  }).annotate({ identifier: "SeverityLevel" }),
);

export type SeverityLevel = typeof SeverityLevel.Type;

export const UnprocessedAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedAccount" }),
);

export type UnprocessedAccount = typeof UnprocessedAccount.Type;

export const BucketCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, BucketCriteriaAdditionalProperties).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "BucketCriteria",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BucketCriteria = typeof BucketCriteria.Type;

export const BucketSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "BucketSortCriteria" }),
);

export type BucketSortCriteria = typeof BucketSortCriteria.Type;

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = typeof SortCriteria.Type;

export const LastRunErrorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(LastRunErrorStatusCode)),
  }).annotate({ identifier: "LastRunErrorStatus" }),
);

export type LastRunErrorStatus = typeof LastRunErrorStatus.Type;

export const AllowListStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: AllowListStatusCode,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AllowListStatus" }),
);

export type AllowListStatus = typeof AllowListStatus.Type;

export const BucketStatisticsBySensitivity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      classificationError: Schema_optionalKey(
        optionalRestJsonMember(SensitivityAggregations),
      ),
      notClassified: Schema_optionalKey(
        optionalRestJsonMember(SensitivityAggregations),
      ),
      notSensitive: Schema_optionalKey(
        optionalRestJsonMember(SensitivityAggregations),
      ),
      sensitive: Schema_optionalKey(
        optionalRestJsonMember(SensitivityAggregations),
      ),
    }).annotate({ identifier: "BucketStatisticsBySensitivity" }),
);

export type BucketStatisticsBySensitivity =
  typeof BucketStatisticsBySensitivity.Type;

export const ClassificationExportConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Destination: Schema_optionalKey(optionalRestJsonMember(S3Destination)),
    }).annotate({ identifier: "ClassificationExportConfiguration" }),
  );

export type ClassificationExportConfiguration =
  typeof ClassificationExportConfiguration.Type;

export const S3ClassificationScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    excludes: S3ClassificationScopeExclusion,
  }).annotate({ identifier: "S3ClassificationScope" }),
);

export type S3ClassificationScope = typeof S3ClassificationScope.Type;

export const FindingStatisticsSortCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attributeName: Schema_optionalKey(
        optionalRestJsonMember(FindingStatisticsSortAttributeName),
      ),
      orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
    }).annotate({ identifier: "FindingStatisticsSortCriteria" }),
);

export type FindingStatisticsSortCriteria =
  typeof FindingStatisticsSortCriteria.Type;

export const RevealConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    status: RevealStatus,
  }).annotate({ identifier: "RevealConfiguration" }),
);

export type RevealConfiguration = typeof RevealConfiguration.Type;

export const RetrievalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    externalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retrievalMode: RetrievalMode,
    roleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "RetrievalConfiguration" }),
);

export type RetrievalConfiguration = typeof RetrievalConfiguration.Type;

export const UpdateRetrievalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      retrievalMode: RetrievalMode,
      roleName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateRetrievalConfiguration" }),
);

export type UpdateRetrievalConfiguration =
  typeof UpdateRetrievalConfiguration.Type;

export const SensitiveDataOccurrences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(DetectedDataDetails)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SensitiveDataOccurrences",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SensitiveDataOccurrences = typeof SensitiveDataOccurrences.Type;

export const UsageStatisticsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparator: Schema_optionalKey(
      optionalRestJsonMember(UsageStatisticsFilterComparator),
    ),
    key: Schema_optionalKey(optionalRestJsonMember(UsageStatisticsFilterKey)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "UsageStatisticsFilter" }),
);

export type UsageStatisticsFilter = typeof UsageStatisticsFilter.Type;

export const UsageStatisticsSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(optionalRestJsonMember(UsageStatisticsSortKey)),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "UsageStatisticsSortBy" }),
);

export type UsageStatisticsSortBy = typeof UsageStatisticsSortBy.Type;

export const UsageTotal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currency: Schema_optionalKey(optionalRestJsonMember(Currency)),
    estimatedCost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(UsageType)),
  }).annotate({ identifier: "UsageTotal" }),
);

export type UsageTotal = typeof UsageTotal.Type;

export const ListJobsSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(
      optionalRestJsonMember(ListJobsSortAttributeName),
    ),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "ListJobsSortCriteria" }),
);

export type ListJobsSortCriteria = typeof ListJobsSortCriteria.Type;

export const ManagedDataIdentifierSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      category: Schema_optionalKey(
        optionalRestJsonMember(SensitiveDataItemCategory),
      ),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ManagedDataIdentifierSummary" }),
);

export type ManagedDataIdentifierSummary =
  typeof ManagedDataIdentifierSummary.Type;

export const AdminAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(AdminStatus)),
  }).annotate({ identifier: "AdminAccount" }),
);

export type AdminAccount = typeof AdminAccount.Type;

export const Detection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    suppressed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    type: Schema_optionalKey(optionalRestJsonMember(DataIdentifierType)),
  }).annotate({ identifier: "Detection" }),
);

export type Detection = typeof Detection.Type;

export const SuppressDataIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(DataIdentifierType)),
  }).annotate({ identifier: "SuppressDataIdentifier" }),
);

export type SuppressDataIdentifier = typeof SuppressDataIdentifier.Type;

export const SearchResourcesSortCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attributeName: Schema_optionalKey(
        optionalRestJsonMember(SearchResourcesSortAttributeName),
      ),
      orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
    }).annotate({ identifier: "SearchResourcesSortCriteria" }),
);

export type SearchResourcesSortCriteria =
  typeof SearchResourcesSortCriteria.Type;

export const WeeklySchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dayOfWeek: Schema_optionalKey(optionalRestJsonMember(DayOfWeek)),
  }).annotate({ identifier: "WeeklySchedule" }),
);

export type WeeklySchedule = typeof WeeklySchedule.Type;

export const Criterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CriterionAdditionalProperties).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Criterion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Criterion = typeof Criterion.Type;

export const JobDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isDefinedInJob: Schema_optionalKey(optionalRestJsonMember(IsDefinedInJob)),
    isMonitoredByJob: Schema_optionalKey(
      optionalRestJsonMember(IsMonitoredByJob),
    ),
    lastJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastJobRunTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "JobDetails" }),
);

export type JobDetails = typeof JobDetails.Type;

export const BucketServerSideEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsMasterKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "BucketServerSideEncryption" }),
);

export type BucketServerSideEncryption = typeof BucketServerSideEncryption.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(SeverityDescription),
    ),
    score: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const ListJobsFilterTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparator: Schema_optionalKey(optionalRestJsonMember(JobComparator)),
    key: Schema_optionalKey(optionalRestJsonMember(ListJobsFilterKey)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ListJobsFilterTerm" }),
);

export type ListJobsFilterTerm = typeof ListJobsFilterTerm.Type;

export const S3ClassificationScopeExclusionUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketNames: Schema_Array(Schema_String.check(schemaPattern_9)),
      operation: ClassificationScopeUpdateOperation,
    }).annotate({ identifier: "S3ClassificationScopeExclusionUpdate" }),
  );

export type S3ClassificationScopeExclusionUpdate =
  typeof S3ClassificationScopeExclusionUpdate.Type;

export const FindingAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionType: Schema_optionalKey(optionalRestJsonMember(FindingActionType)),
    apiCallDetails: Schema_optionalKey(optionalRestJsonMember(ApiCallDetails)),
  }).annotate({ identifier: "FindingAction" }),
);

export type FindingAction = typeof FindingAction.Type;

export const ServiceLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isServiceLimited: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    unit: Schema_optionalKey(optionalRestJsonMember(Unit)),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServiceLimit" }),
);

export type ServiceLimit = typeof ServiceLimit.Type;

export const AccountLevelPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blockPublicAccess: Schema_optionalKey(
      optionalRestJsonMember(BlockPublicAccess),
    ),
  }).annotate({ identifier: "AccountLevelPermissions" }),
);

export type AccountLevelPermissions = typeof AccountLevelPermissions.Type;

export const BucketLevelPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessControlList: Schema_optionalKey(
      optionalRestJsonMember(AccessControlList),
    ),
    blockPublicAccess: Schema_optionalKey(
      optionalRestJsonMember(BlockPublicAccess),
    ),
    bucketPolicy: Schema_optionalKey(optionalRestJsonMember(BucketPolicy)),
  }).annotate({ identifier: "BucketLevelPermissions" }),
);

export type BucketLevelPermissions = typeof BucketLevelPermissions.Type;

export const IpAddressDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddressV4: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ipCity: Schema_optionalKey(optionalRestJsonMember(IpCity)),
    ipCountry: Schema_optionalKey(optionalRestJsonMember(IpCountry)),
    ipGeoLocation: Schema_optionalKey(optionalRestJsonMember(IpGeoLocation)),
    ipOwner: Schema_optionalKey(optionalRestJsonMember(IpOwner)),
  }).annotate({ identifier: "IpAddressDetails" }),
);

export type IpAddressDetails = typeof IpAddressDetails.Type;

export const ServerSideEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionType: Schema_optionalKey(optionalRestJsonMember(EncryptionType)),
    kmsMasterKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServerSideEncryption" }),
);

export type ServerSideEncryption = typeof ServerSideEncryption.Type;

export const SearchResourcesSimpleCriterion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      comparator: Schema_optionalKey(
        optionalRestJsonMember(SearchResourcesComparator),
      ),
      key: Schema_optionalKey(
        optionalRestJsonMember(SearchResourcesSimpleCriterionKey),
      ),
      values: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "SearchResourcesSimpleCriterion" }),
);

export type SearchResourcesSimpleCriterion =
  typeof SearchResourcesSimpleCriterion.Type;

export const SearchResourcesTagCriterion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      comparator: Schema_optionalKey(
        optionalRestJsonMember(SearchResourcesComparator),
      ),
      tagValues: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SearchResourcesTagCriterionPair)),
      ),
    }).annotate({ identifier: "SearchResourcesTagCriterion" }),
);

export type SearchResourcesTagCriterion =
  typeof SearchResourcesTagCriterion.Type;

export const SimpleCriterionForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparator: Schema_optionalKey(optionalRestJsonMember(JobComparator)),
    key: Schema_optionalKey(optionalRestJsonMember(SimpleCriterionKeyForJob)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SimpleCriterionForJob" }),
);

export type SimpleCriterionForJob = typeof SimpleCriterionForJob.Type;

export const TagCriterionForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparator: Schema_optionalKey(optionalRestJsonMember(JobComparator)),
    tagValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TagCriterionPairForJob)),
    ),
  }).annotate({ identifier: "TagCriterionForJob" }),
);

export type TagCriterionForJob = typeof TagCriterionForJob.Type;

export const SimpleScopeTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparator: Schema_optionalKey(optionalRestJsonMember(JobComparator)),
    key: Schema_optionalKey(optionalRestJsonMember(ScopeFilterKey)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SimpleScopeTerm" }),
);

export type SimpleScopeTerm = typeof SimpleScopeTerm.Type;

export const TagScopeTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparator: Schema_optionalKey(optionalRestJsonMember(JobComparator)),
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tagValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TagValuePair)),
    ),
    target: Schema_optionalKey(optionalRestJsonMember(TagTarget)),
  }).annotate({ identifier: "TagScopeTerm" }),
);

export type TagScopeTerm = typeof TagScopeTerm.Type;

export const Page = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lineRange: Schema_optionalKey(optionalRestJsonMember(Range)),
    offsetRange: Schema_optionalKey(optionalRestJsonMember(Range)),
    pageNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Page" }),
);

export type Page = typeof Page.Type;

export const SessionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_optionalKey(
      optionalRestJsonMember(SessionContextAttributes),
    ),
    sessionIssuer: Schema_optionalKey(optionalRestJsonMember(SessionIssuer)),
  }).annotate({ identifier: "SessionContext" }),
);

export type SessionContext = typeof SessionContext.Type;

export const ListFindingsFiltersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingsFilterListItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FindingsFilterListItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListFindingsFiltersResponseContent =
  typeof ListFindingsFiltersResponseContent.Type;

export const GetAdministratorAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      administrator: Schema_optionalKey(optionalRestJsonMember(Invitation)),
    }),
  );

export type GetAdministratorAccountResponseContent =
  typeof GetAdministratorAccountResponseContent.Type;

export const GetMasterAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      master: Schema_optionalKey(optionalRestJsonMember(Invitation)),
    }),
);

export type GetMasterAccountResponseContent =
  typeof GetMasterAccountResponseContent.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      invitations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Invitation)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    members: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Member))),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const BatchUpdateAutomatedDiscoveryAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedDiscoveryAccountUpdate)),
      ),
    }),
  );

export type BatchUpdateAutomatedDiscoveryAccountsRequest =
  typeof BatchUpdateAutomatedDiscoveryAccountsRequest.Type;

export const ListAutomatedDiscoveryAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutomatedDiscoveryAccount)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAutomatedDiscoveryAccountsResponseContent =
  typeof ListAutomatedDiscoveryAccountsResponseContent.Type;

export const BatchUpdateAutomatedDiscoveryAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AutomatedDiscoveryAccountUpdateError),
        ),
      ),
    }),
  );

export type BatchUpdateAutomatedDiscoveryAccountsResponseContent =
  typeof BatchUpdateAutomatedDiscoveryAccountsResponseContent.Type;

export const CreateAllowListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_String,
    criteria: AllowListCriteria,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAllowListRequest = typeof CreateAllowListRequest.Type;

export const UpdateAllowListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteria: AllowListCriteria,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern,
        ),
      ),
    ),
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type UpdateAllowListRequest = typeof UpdateAllowListRequest.Type;

export const CreateCustomDataIdentifierRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ignoreWords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      keywords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maximumMatchDistance: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      name: Schema_String,
      regex: Schema_String,
      severityLevels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SeverityLevel)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCustomDataIdentifierRequest =
  typeof CreateCustomDataIdentifierRequest.Type;

export const GetCustomDataIdentifierResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      deleted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ignoreWords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      keywords: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      maximumMatchDistance: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      regex: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      severityLevels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SeverityLevel)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCustomDataIdentifierResponseContent =
  typeof GetCustomDataIdentifierResponseContent.Type;

export const CreateInvitationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      unprocessedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedAccount)),
      ),
    }),
  );

export type CreateInvitationsResponseContent =
  typeof CreateInvitationsResponseContent.Type;

export const DeclineInvitationsResponseContent =
  CreateInvitationsResponseContent;

export type DeclineInvitationsResponseContent =
  typeof DeclineInvitationsResponseContent.Type;

export const DeleteInvitationsResponseContent =
  CreateInvitationsResponseContent;

export type DeleteInvitationsResponseContent =
  typeof DeleteInvitationsResponseContent.Type;

export const DescribeBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteria: Schema_optionalKey(optionalRestJsonMember(BucketCriteria)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sortCriteria: Schema_optionalKey(
      optionalRestJsonMember(BucketSortCriteria),
    ),
  }),
);

export type DescribeBucketsRequest = typeof DescribeBucketsRequest.Type;

export const GetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingIds: Schema_Array(Schema_String),
    sortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type GetFindingsRequest = typeof GetFindingsRequest.Type;

export const GetAllowListResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(71),
            Schema_isMaxCodePoints(89),
            schemaPattern_3,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      criteria: Schema_optionalKey(optionalRestJsonMember(AllowListCriteria)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(22),
            Schema_isMaxCodePoints(22),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(AllowListStatus)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetAllowListResponseContent =
  typeof GetAllowListResponseContent.Type;

export const GetBucketStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      bucketCountByEffectivePermission: Schema_optionalKey(
        optionalRestJsonMember(BucketCountByEffectivePermission),
      ),
      bucketCountByEncryptionType: Schema_optionalKey(
        optionalRestJsonMember(BucketCountByEncryptionType),
      ),
      bucketCountByObjectEncryptionRequirement: Schema_optionalKey(
        optionalRestJsonMember(BucketCountPolicyAllowsUnencryptedObjectUploads),
      ),
      bucketCountBySharedAccessType: Schema_optionalKey(
        optionalRestJsonMember(BucketCountBySharedAccessType),
      ),
      bucketStatisticsBySensitivity: Schema_optionalKey(
        optionalRestJsonMember(BucketStatisticsBySensitivity),
      ),
      classifiableObjectCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      classifiableSizeInBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      lastUpdated: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      objectCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sizeInBytes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sizeInBytesCompressed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      unclassifiableObjectCount: Schema_optionalKey(
        optionalRestJsonMember(ObjectLevelStatistics),
      ),
      unclassifiableObjectSizeInBytes: Schema_optionalKey(
        optionalRestJsonMember(ObjectLevelStatistics),
      ),
    }),
  );

export type GetBucketStatisticsResponseContent =
  typeof GetBucketStatisticsResponseContent.Type;

export const GetClassificationExportConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_optionalKey(
        optionalRestJsonMember(ClassificationExportConfiguration),
      ),
    }),
  );

export type GetClassificationExportConfigurationResponseContent =
  typeof GetClassificationExportConfigurationResponseContent.Type;

export const PutClassificationExportConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: ClassificationExportConfiguration,
    }),
  );

export type PutClassificationExportConfigurationRequest =
  typeof PutClassificationExportConfigurationRequest.Type;

export const PutClassificationExportConfigurationResponseContent =
  GetClassificationExportConfigurationResponseContent;

export type PutClassificationExportConfigurationResponseContent =
  typeof PutClassificationExportConfigurationResponseContent.Type;

export const GetClassificationScopeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      s3: Schema_optionalKey(optionalRestJsonMember(S3ClassificationScope)),
    }),
  );

export type GetClassificationScopeResponseContent =
  typeof GetClassificationScopeResponseContent.Type;

export const GetRevealConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_optionalKey(
        optionalRestJsonMember(RevealConfiguration),
      ),
      retrievalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RetrievalConfiguration),
      ),
    }),
  );

export type GetRevealConfigurationResponseContent =
  typeof GetRevealConfigurationResponseContent.Type;

export const UpdateRevealConfigurationResponseContent =
  GetRevealConfigurationResponseContent;

export type UpdateRevealConfigurationResponseContent =
  typeof UpdateRevealConfigurationResponseContent.Type;

export const UpdateRevealConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: RevealConfiguration,
      retrievalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(UpdateRetrievalConfiguration),
      ),
    }),
  );

export type UpdateRevealConfigurationRequest =
  typeof UpdateRevealConfigurationRequest.Type;

export const GetSensitiveDataOccurrencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sensitiveDataOccurrences: Schema_optionalKey(
        optionalRestJsonMember(SensitiveDataOccurrences),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(RevealRequestStatus)),
    }),
  );

export type GetSensitiveDataOccurrencesResponseContent =
  typeof GetSensitiveDataOccurrencesResponseContent.Type;

export const GetUsageStatisticsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterBy: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageStatisticsFilter)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sortBy: Schema_optionalKey(optionalRestJsonMember(UsageStatisticsSortBy)),
    timeRange: Schema_optionalKey(optionalRestJsonMember(TimeRange)),
  }),
);

export type GetUsageStatisticsRequest = typeof GetUsageStatisticsRequest.Type;

export const GetUsageTotalsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeRange: Schema_optionalKey(optionalRestJsonMember(TimeRange)),
      usageTotals: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UsageTotal)),
      ),
    }),
);

export type GetUsageTotalsResponseContent =
  typeof GetUsageTotalsResponseContent.Type;

export const ListManagedDataIdentifiersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedDataIdentifierSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListManagedDataIdentifiersResponseContent =
  typeof ListManagedDataIdentifiersResponseContent.Type;

export const ListOrganizationAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AdminAccount)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const ListResourceProfileDetectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      detections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Detection)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceProfileDetectionsResponseContent =
  typeof ListResourceProfileDetectionsResponseContent.Type;

export const UpdateResourceProfileDetectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_String,
      suppressDataIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressDataIdentifier)),
      ),
    }),
  );

export type UpdateResourceProfileDetectionsRequest =
  typeof UpdateResourceProfileDetectionsRequest.Type;

export const JobScheduleFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dailySchedule: Schema_optionalKey(optionalRestJsonMember(DailySchedule)),
    monthlySchedule: Schema_optionalKey(
      optionalRestJsonMember(MonthlySchedule),
    ),
    weeklySchedule: Schema_optionalKey(optionalRestJsonMember(WeeklySchedule)),
  }).annotate({ identifier: "JobScheduleFrequency" }),
);

export type JobScheduleFrequency = typeof JobScheduleFrequency.Type;

export const FindingCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criterion: Schema_optionalKey(optionalRestJsonMember(Criterion)),
  }).annotate({ identifier: "FindingCriteria" }),
);

export type FindingCriteria = typeof FindingCriteria.Type;

export const MatchingBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    automatedDiscoveryMonitoringStatus: Schema_optionalKey(
      optionalRestJsonMember(AutomatedDiscoveryMonitoringStatus),
    ),
    bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    classifiableObjectCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    classifiableSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(BucketMetadataErrorCode),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobDetails: Schema_optionalKey(optionalRestJsonMember(JobDetails)),
    lastAutomatedDiscoveryTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    objectCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    objectCountByEncryptionType: Schema_optionalKey(
      optionalRestJsonMember(ObjectCountByEncryptionType),
    ),
    sensitivityScore: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sizeInBytesCompressed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    unclassifiableObjectCount: Schema_optionalKey(
      optionalRestJsonMember(ObjectLevelStatistics),
    ),
    unclassifiableObjectSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(ObjectLevelStatistics),
    ),
  }).annotate({ identifier: "MatchingBucket" }),
);

export type MatchingBucket = typeof MatchingBucket.Type;

export const ListJobsFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    excludes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListJobsFilterTerm)),
    ),
    includes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListJobsFilterTerm)),
    ),
  }).annotate({ identifier: "ListJobsFilterCriteria" }),
);

export type ListJobsFilterCriteria = typeof ListJobsFilterCriteria.Type;

export const S3ClassificationScopeUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      excludes: S3ClassificationScopeExclusionUpdate,
    }).annotate({ identifier: "S3ClassificationScopeUpdate" }),
);

export type S3ClassificationScopeUpdate =
  typeof S3ClassificationScopeUpdate.Type;

export const UsageByAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currency: Schema_optionalKey(optionalRestJsonMember(Currency)),
    estimatedCost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceLimit: Schema_optionalKey(optionalRestJsonMember(ServiceLimit)),
    type: Schema_optionalKey(optionalRestJsonMember(UsageType)),
  }).annotate({ identifier: "UsageByAccount" }),
);

export type UsageByAccount = typeof UsageByAccount.Type;

export const BucketPermissionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountLevelPermissions: Schema_optionalKey(
        optionalRestJsonMember(AccountLevelPermissions),
      ),
      bucketLevelPermissions: Schema_optionalKey(
        optionalRestJsonMember(BucketLevelPermissions),
      ),
    }).annotate({ identifier: "BucketPermissionConfiguration" }),
);

export type BucketPermissionConfiguration =
  typeof BucketPermissionConfiguration.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    eTag: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    extension: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastModified: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    publicAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    serverSideEncryption: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryption),
    ),
    size: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    storageClass: Schema_optionalKey(optionalRestJsonMember(StorageClass)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    versionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const SearchResourcesCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    simpleCriterion: Schema_optionalKey(
      optionalRestJsonMember(SearchResourcesSimpleCriterion),
    ),
    tagCriterion: Schema_optionalKey(
      optionalRestJsonMember(SearchResourcesTagCriterion),
    ),
  }).annotate({ identifier: "SearchResourcesCriteria" }),
);

export type SearchResourcesCriteria = typeof SearchResourcesCriteria.Type;

export const CriteriaForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    simpleCriterion: Schema_optionalKey(
      optionalRestJsonMember(SimpleCriterionForJob),
    ),
    tagCriterion: Schema_optionalKey(
      optionalRestJsonMember(TagCriterionForJob),
    ),
  }).annotate({ identifier: "CriteriaForJob" }),
);

export type CriteriaForJob = typeof CriteriaForJob.Type;

export const JobScopeTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    simpleScopeTerm: Schema_optionalKey(
      optionalRestJsonMember(SimpleScopeTerm),
    ),
    tagScopeTerm: Schema_optionalKey(optionalRestJsonMember(TagScopeTerm)),
  }).annotate({ identifier: "JobScopeTerm" }),
);

export type JobScopeTerm = typeof JobScopeTerm.Type;

export const Occurrences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cells: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Cell))),
    lineRanges: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Range))),
    offsetRanges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Range)),
    ),
    pages: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Page))),
    records: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Record1))),
  }).annotate({ identifier: "Occurrences" }),
);

export type Occurrences = typeof Occurrences.Type;

export const AssumedRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionContext: Schema_optionalKey(optionalRestJsonMember(SessionContext)),
  }).annotate({ identifier: "AssumedRole" }),
);

export type AssumedRole = typeof AssumedRole.Type;

export const FederatedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionContext: Schema_optionalKey(optionalRestJsonMember(SessionContext)),
  }).annotate({ identifier: "FederatedUser" }),
);

export type FederatedUser = typeof FederatedUser.Type;

export const CreateFindingsFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      action: FindingsFilterAction,
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      findingCriteria: FindingCriteria,
      name: Schema_String,
      position: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateFindingsFilterRequest =
  typeof CreateFindingsFilterRequest.Type;

export const GetFindingStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingCriteria: Schema_optionalKey(
        optionalRestJsonMember(FindingCriteria),
      ),
      groupBy: GroupBy,
      size: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      sortCriteria: Schema_optionalKey(
        optionalRestJsonMember(FindingStatisticsSortCriteria),
      ),
    }),
);

export type GetFindingStatisticsRequest =
  typeof GetFindingStatisticsRequest.Type;

export const GetFindingsFilterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      action: Schema_optionalKey(optionalRestJsonMember(FindingsFilterAction)),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      findingCriteria: Schema_optionalKey(
        optionalRestJsonMember(FindingCriteria),
      ),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      position: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetFindingsFilterResponseContent =
  typeof GetFindingsFilterResponseContent.Type;

export const ListFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingCriteria: Schema_optionalKey(
      optionalRestJsonMember(FindingCriteria),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListFindingsRequest = typeof ListFindingsRequest.Type;

export const UpdateFindingsFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      action: Schema_optionalKey(optionalRestJsonMember(FindingsFilterAction)),
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      findingCriteria: Schema_optionalKey(
        optionalRestJsonMember(FindingCriteria),
      ),
      id: Schema_String,
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      position: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type UpdateFindingsFilterRequest =
  typeof UpdateFindingsFilterRequest.Type;

export const MatchingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    matchingBucket: Schema_optionalKey(optionalRestJsonMember(MatchingBucket)),
  }).annotate({ identifier: "MatchingResource" }),
);

export type MatchingResource = typeof MatchingResource.Type;

export const ListClassificationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filterCriteria: Schema_optionalKey(
        optionalRestJsonMember(ListJobsFilterCriteria),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      sortCriteria: Schema_optionalKey(
        optionalRestJsonMember(ListJobsSortCriteria),
      ),
    }),
);

export type ListClassificationJobsRequest =
  typeof ListClassificationJobsRequest.Type;

export const UpdateClassificationScopeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String,
      s3: Schema_optionalKey(
        optionalRestJsonMember(S3ClassificationScopeUpdate),
      ),
    }),
  );

export type UpdateClassificationScopeRequest =
  typeof UpdateClassificationScopeRequest.Type;

export const UsageRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    automatedDiscoveryFreeTrialStartDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    freeTrialStartDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    usage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageByAccount)),
    ),
  }).annotate({ identifier: "UsageRecord" }),
);

export type UsageRecord = typeof UsageRecord.Type;

export const BucketPublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    effectivePermission: Schema_optionalKey(
      optionalRestJsonMember(EffectivePermission),
    ),
    permissionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BucketPermissionConfiguration),
    ),
  }).annotate({ identifier: "BucketPublicAccess" }),
);

export type BucketPublicAccess = typeof BucketPublicAccess.Type;

export const SearchResourcesCriteriaBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      and: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SearchResourcesCriteria)),
      ),
    }).annotate({ identifier: "SearchResourcesCriteriaBlock" }),
);

export type SearchResourcesCriteriaBlock =
  typeof SearchResourcesCriteriaBlock.Type;

export const CriteriaBlockForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    and: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CriteriaForJob)),
    ),
  }).annotate({ identifier: "CriteriaBlockForJob" }),
);

export type CriteriaBlockForJob = typeof CriteriaBlockForJob.Type;

export const JobScopingBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    and: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobScopeTerm))),
  }).annotate({ identifier: "JobScopingBlock" }),
);

export type JobScopingBlock = typeof JobScopingBlock.Type;

export const CustomDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    occurrences: Schema_optionalKey(optionalRestJsonMember(Occurrences)),
  }).annotate({ identifier: "CustomDetection" }),
);

export type CustomDetection = typeof CustomDetection.Type;

export const DefaultDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    occurrences: Schema_optionalKey(optionalRestJsonMember(Occurrences)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DefaultDetection" }),
);

export type DefaultDetection = typeof DefaultDetection.Type;

export const UserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assumedRole: Schema_optionalKey(optionalRestJsonMember(AssumedRole)),
    awsAccount: Schema_optionalKey(optionalRestJsonMember(AwsAccount)),
    awsService: Schema_optionalKey(optionalRestJsonMember(AwsService)),
    federatedUser: Schema_optionalKey(optionalRestJsonMember(FederatedUser)),
    iamUser: Schema_optionalKey(optionalRestJsonMember(IamUser)),
    root: Schema_optionalKey(optionalRestJsonMember(UserIdentityRoot)),
    type: Schema_optionalKey(optionalRestJsonMember(UserIdentityType)),
  }).annotate({ identifier: "UserIdentity" }),
);

export type UserIdentity = typeof UserIdentity.Type;

export const SearchResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      matchingResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MatchingResource)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SearchResourcesResponseContent =
  typeof SearchResourcesResponseContent.Type;

export const GetUsageStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      records: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UsageRecord)),
      ),
      timeRange: Schema_optionalKey(optionalRestJsonMember(TimeRange)),
    }),
  );

export type GetUsageStatisticsResponseContent =
  typeof GetUsageStatisticsResponseContent.Type;

export const BucketMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    allowsUnencryptedObjectUploads: Schema_optionalKey(
      optionalRestJsonMember(AllowsUnencryptedObjectUploads),
    ),
    automatedDiscoveryMonitoringStatus: Schema_optionalKey(
      optionalRestJsonMember(AutomatedDiscoveryMonitoringStatus),
    ),
    bucketArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    bucketCreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    classifiableObjectCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    classifiableSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(BucketMetadataErrorCode),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobDetails: Schema_optionalKey(optionalRestJsonMember(JobDetails)),
    lastAutomatedDiscoveryTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdated: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    objectCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    objectCountByEncryptionType: Schema_optionalKey(
      optionalRestJsonMember(ObjectCountByEncryptionType),
    ),
    publicAccess: Schema_optionalKey(
      optionalRestJsonMember(BucketPublicAccess),
    ),
    region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    replicationDetails: Schema_optionalKey(
      optionalRestJsonMember(ReplicationDetails),
    ),
    sensitivityScore: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    serverSideEncryption: Schema_optionalKey(
      optionalRestJsonMember(BucketServerSideEncryption),
    ),
    sharedAccess: Schema_optionalKey(optionalRestJsonMember(SharedAccess)),
    sizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sizeInBytesCompressed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
    unclassifiableObjectCount: Schema_optionalKey(
      optionalRestJsonMember(ObjectLevelStatistics),
    ),
    unclassifiableObjectSizeInBytes: Schema_optionalKey(
      optionalRestJsonMember(ObjectLevelStatistics),
    ),
    versioning: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BucketMetadata" }),
);

export type BucketMetadata = typeof BucketMetadata.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowsUnencryptedObjectUploads: Schema_optionalKey(
      optionalRestJsonMember(AllowsUnencryptedObjectUploads),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    defaultServerSideEncryption: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryption),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    owner: Schema_optionalKey(optionalRestJsonMember(S3BucketOwner)),
    publicAccess: Schema_optionalKey(
      optionalRestJsonMember(BucketPublicAccess),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(KeyValuePair)),
    ),
  }).annotate({ identifier: "S3Bucket" }),
);

export type S3Bucket = typeof S3Bucket.Type;

export const SearchResourcesBucketCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      excludes: Schema_optionalKey(
        optionalRestJsonMember(SearchResourcesCriteriaBlock),
      ),
      includes: Schema_optionalKey(
        optionalRestJsonMember(SearchResourcesCriteriaBlock),
      ),
    }).annotate({ identifier: "SearchResourcesBucketCriteria" }),
);

export type SearchResourcesBucketCriteria =
  typeof SearchResourcesBucketCriteria.Type;

export const S3BucketCriteriaForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    excludes: Schema_optionalKey(optionalRestJsonMember(CriteriaBlockForJob)),
    includes: Schema_optionalKey(optionalRestJsonMember(CriteriaBlockForJob)),
  }).annotate({ identifier: "S3BucketCriteriaForJob" }),
);

export type S3BucketCriteriaForJob = typeof S3BucketCriteriaForJob.Type;

export const Scoping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    excludes: Schema_optionalKey(optionalRestJsonMember(JobScopingBlock)),
    includes: Schema_optionalKey(optionalRestJsonMember(JobScopingBlock)),
  }).annotate({ identifier: "Scoping" }),
);

export type Scoping = typeof Scoping.Type;

export const CustomDataIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detections: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomDetection)),
    ),
    totalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CustomDataIdentifiers" }),
);

export type CustomDataIdentifiers = typeof CustomDataIdentifiers.Type;

export const SensitiveDataItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    category: Schema_optionalKey(
      optionalRestJsonMember(SensitiveDataItemCategory),
    ),
    detections: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DefaultDetection)),
    ),
    totalCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SensitiveDataItem" }),
);

export type SensitiveDataItem = typeof SensitiveDataItem.Type;

export const FindingActor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainDetails: Schema_optionalKey(optionalRestJsonMember(DomainDetails)),
    ipAddressDetails: Schema_optionalKey(
      optionalRestJsonMember(IpAddressDetails),
    ),
    userIdentity: Schema_optionalKey(optionalRestJsonMember(UserIdentity)),
  }).annotate({ identifier: "FindingActor" }),
);

export type FindingActor = typeof FindingActor.Type;

export const DescribeBucketsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      buckets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BucketMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeBucketsResponseContent =
  typeof DescribeBucketsResponseContent.Type;

export const ResourcesAffected = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_optionalKey(optionalRestJsonMember(S3Bucket)),
    s3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
  }).annotate({ identifier: "ResourcesAffected" }),
);

export type ResourcesAffected = typeof ResourcesAffected.Type;

export const SearchResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketCriteria: Schema_optionalKey(
      optionalRestJsonMember(SearchResourcesBucketCriteria),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sortCriteria: Schema_optionalKey(
      optionalRestJsonMember(SearchResourcesSortCriteria),
    ),
  }),
);

export type SearchResourcesRequest = typeof SearchResourcesRequest.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketCriteria: Schema_optionalKey(
      optionalRestJsonMember(S3BucketCriteriaForJob),
    ),
    bucketDefinitions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(S3BucketDefinitionForJob)),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
    lastRunErrorStatus: Schema_optionalKey(
      optionalRestJsonMember(LastRunErrorStatus),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userPausedDetails: Schema_optionalKey(
      optionalRestJsonMember(UserPausedDetails),
    ),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const S3JobDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketCriteria: Schema_optionalKey(
      optionalRestJsonMember(S3BucketCriteriaForJob),
    ),
    bucketDefinitions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(S3BucketDefinitionForJob)),
    ),
    scoping: Schema_optionalKey(optionalRestJsonMember(Scoping)),
  }).annotate({ identifier: "S3JobDefinition" }),
);

export type S3JobDefinition = typeof S3JobDefinition.Type;

export const ClassificationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    additionalOccurrences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    customDataIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(CustomDataIdentifiers),
    ),
    mimeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sensitiveData: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SensitiveDataItem)),
    ),
    sizeClassified: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(ClassificationResultStatus),
    ),
  }).annotate({ identifier: "ClassificationResult" }),
);

export type ClassificationResult = typeof ClassificationResult.Type;

export const PolicyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(FindingAction)),
    actor: Schema_optionalKey(optionalRestJsonMember(FindingActor)),
  }).annotate({ identifier: "PolicyDetails" }),
);

export type PolicyDetails = typeof PolicyDetails.Type;

export const ListClassificationJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClassificationJobsResponseContent =
  typeof ListClassificationJobsResponseContent.Type;

export const CreateClassificationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      allowListIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clientToken: Schema_String,
      customDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      initialRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      jobType: JobType,
      managedDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      managedDataIdentifierSelector: Schema_optionalKey(
        optionalRestJsonMember(ManagedDataIdentifierSelector),
      ),
      name: Schema_String,
      s3JobDefinition: S3JobDefinition,
      samplingPercentage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      scheduleFrequency: Schema_optionalKey(
        optionalRestJsonMember(JobScheduleFrequency),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateClassificationJobRequest =
  typeof CreateClassificationJobRequest.Type;

export const DescribeClassificationJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowListIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      customDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      initialRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      jobType: Schema_optionalKey(optionalRestJsonMember(JobType)),
      lastRunErrorStatus: Schema_optionalKey(
        optionalRestJsonMember(LastRunErrorStatus),
      ),
      lastRunTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      managedDataIdentifierIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      managedDataIdentifierSelector: Schema_optionalKey(
        optionalRestJsonMember(ManagedDataIdentifierSelector),
      ),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      s3JobDefinition: Schema_optionalKey(
        optionalRestJsonMember(S3JobDefinition),
      ),
      samplingPercentage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      scheduleFrequency: Schema_optionalKey(
        optionalRestJsonMember(JobScheduleFrequency),
      ),
      statistics: Schema_optionalKey(optionalRestJsonMember(Statistics)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      userPausedDetails: Schema_optionalKey(
        optionalRestJsonMember(UserPausedDetails),
      ),
    }),
  );

export type DescribeClassificationJobResponseContent =
  typeof DescribeClassificationJobResponseContent.Type;

export const ClassificationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detailedResultsLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    originType: Schema_optionalKey(optionalRestJsonMember(OriginType)),
    result: Schema_optionalKey(optionalRestJsonMember(ClassificationResult)),
  }).annotate({ identifier: "ClassificationDetails" }),
);

export type ClassificationDetails = typeof ClassificationDetails.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    archived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    category: Schema_optionalKey(optionalRestJsonMember(FindingCategory)),
    classificationDetails: Schema_optionalKey(
      optionalRestJsonMember(ClassificationDetails),
    ),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    partition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyDetails: Schema_optionalKey(optionalRestJsonMember(PolicyDetails)),
    region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourcesAffected: Schema_optionalKey(
      optionalRestJsonMember(ResourcesAffected),
    ),
    sample: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    schemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(FindingType)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const GetFindingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findings: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Finding))),
  }),
);

export type GetFindingsResponseContent = typeof GetFindingsResponseContent.Type;
