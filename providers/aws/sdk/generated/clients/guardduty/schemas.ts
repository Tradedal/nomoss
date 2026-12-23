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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-fA-F0-9\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=_\\-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_/.-]{0,63}:\\d+:detector\\/[A-Za-z0-9_/.-]{32,264}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[A-Za-z-]+:[A-Za-z0-9]+:[A-Za-z0-9-]+:\\d+:(([A-Za-z0-9-]+)[:\\/])?[A-Za-z0-9:-]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:([0-9]*|aws):.+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.\\-:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\\-]+\\/[a-zA-Z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT))$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+){1,3}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT)|(ENFORCED))$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(TA|T)\\d{4}(\\.\\d{3})?$", "u")),
);

export const AcceptAdministratorInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      administratorId: Schema_String,
      invitationId: Schema_String,
    }),
  );

export type AcceptAdministratorInvitationRequest =
  typeof AcceptAdministratorInvitationRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const AcceptInvitationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    masterId: Schema_String,
    invitationId: Schema_String,
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const ArchiveFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    findingIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type ArchiveFindingsRequest = typeof ArchiveFindingsRequest.Type;

export const AccessDeniedException = BadRequestException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = BadRequestException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateFilterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(64)),
    }),
);

export type CreateFilterResponseContent =
  typeof CreateFilterResponseContent.Type;

export const CreateIPSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipSetId: Schema_String,
  }),
);

export type CreateIPSetResponseContent = typeof CreateIPSetResponseContent.Type;

export const CreateInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    triggerPrompt: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type CreateInvestigationRequest = typeof CreateInvestigationRequest.Type;

export const CreateInvestigationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      investigationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type CreateInvestigationResponseContent =
  typeof CreateInvestigationResponseContent.Type;

export const CreateMalwareProtectionPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      malwareProtectionPlanId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateMalwareProtectionPlanResponseContent =
  typeof CreateMalwareProtectionPlanResponseContent.Type;

export const CreatePublishingDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationId: Schema_String,
    }),
  );

export type CreatePublishingDestinationResponseContent =
  typeof CreatePublishingDestinationResponseContent.Type;

export const CreateSampleFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      findingTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
    }),
);

export type CreateSampleFindingsRequest =
  typeof CreateSampleFindingsRequest.Type;

export const CreateThreatEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      threatEntitySetId: Schema_String,
    }),
  );

export type CreateThreatEntitySetResponseContent =
  typeof CreateThreatEntitySetResponseContent.Type;

export const CreateThreatIntelSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      threatIntelSetId: Schema_String,
    }),
  );

export type CreateThreatIntelSetResponseContent =
  typeof CreateThreatIntelSetResponseContent.Type;

export const CreateTrustedEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      trustedEntitySetId: Schema_String,
    }),
  );

export type CreateTrustedEntitySetResponseContent =
  typeof CreateTrustedEntitySetResponseContent.Type;

export const DeclineInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: Schema_Array(
      Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequest.Type;

export const DeleteCustomDetectionRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      AssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteCustomDetectionRuleAssociationRequest =
  typeof DeleteCustomDetectionRuleAssociationRequest.Type;

export const DeleteDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
  }),
);

export type DeleteDetectorRequest = typeof DeleteDetectorRequest.Type;

export const DeleteFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    FilterName: Schema_String,
  }),
);

export type DeleteFilterRequest = typeof DeleteFilterRequest.Type;

export const DeleteIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    IpSetId: Schema_String,
  }),
);

export type DeleteIPSetRequest = typeof DeleteIPSetRequest.Type;

export const DeleteInvitationsRequest = DeclineInvitationsRequest;

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequest.Type;

export const DeleteMalwareProtectionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MalwareProtectionPlanId: Schema_String,
    }),
  );

export type DeleteMalwareProtectionPlanRequest =
  typeof DeleteMalwareProtectionPlanRequest.Type;

export const DeleteMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    accountIds: Schema_Array(
      Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type DeleteMembersRequest = typeof DeleteMembersRequest.Type;

export const DeletePublishingDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      DestinationId: Schema_String,
    }),
  );

export type DeletePublishingDestinationRequest =
  typeof DeletePublishingDestinationRequest.Type;

export const DeleteThreatEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ThreatEntitySetId: Schema_String,
    }),
);

export type DeleteThreatEntitySetRequest =
  typeof DeleteThreatEntitySetRequest.Type;

export const DeleteThreatIntelSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ThreatIntelSetId: Schema_String,
    }),
);

export type DeleteThreatIntelSetRequest =
  typeof DeleteThreatIntelSetRequest.Type;

export const DeleteTrustedEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      TrustedEntitySetId: Schema_String,
    }),
);

export type DeleteTrustedEntitySetRequest =
  typeof DeleteTrustedEntitySetRequest.Type;

export const DescribeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeOrganizationConfigurationRequest =
  typeof DescribeOrganizationConfigurationRequest.Type;

export const DescribePublishingDestinationRequest =
  DeletePublishingDestinationRequest;

export type DescribePublishingDestinationRequest =
  typeof DescribePublishingDestinationRequest.Type;

export const DisableOrganizationAdminAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      adminAccountId: Schema_String,
    }),
  );

export type DisableOrganizationAdminAccountRequest =
  typeof DisableOrganizationAdminAccountRequest.Type;

export const DisassociateFromAdministratorAccountRequest =
  DeleteDetectorRequest;

export type DisassociateFromAdministratorAccountRequest =
  typeof DisassociateFromAdministratorAccountRequest.Type;

export const DisassociateFromMasterAccountRequest = DeleteDetectorRequest;

export type DisassociateFromMasterAccountRequest =
  typeof DisassociateFromMasterAccountRequest.Type;

export const DisassociateMembersRequest = DeleteMembersRequest;

export type DisassociateMembersRequest = typeof DisassociateMembersRequest.Type;

export const EnableOrganizationAdminAccountRequest =
  DisableOrganizationAdminAccountRequest;

export type EnableOrganizationAdminAccountRequest =
  typeof EnableOrganizationAdminAccountRequest.Type;

export const GetAdministratorAccountRequest = DeleteDetectorRequest;

export type GetAdministratorAccountRequest =
  typeof GetAdministratorAccountRequest.Type;

export const GetCustomDetectionRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
    }),
);

export type GetCustomDetectionRuleRequest =
  typeof GetCustomDetectionRuleRequest.Type;

export const GetCustomDetectionRuleAssociationRequest =
  DeleteCustomDetectionRuleAssociationRequest;

export type GetCustomDetectionRuleAssociationRequest =
  typeof GetCustomDetectionRuleAssociationRequest.Type;

export const GetDetectorRequest = DeleteDetectorRequest;

export type GetDetectorRequest = typeof GetDetectorRequest.Type;

export const GetFilterRequest = DeleteFilterRequest;

export type GetFilterRequest = typeof GetFilterRequest.Type;

export const GetIPSetRequest = DeleteIPSetRequest;

export type GetIPSetRequest = typeof GetIPSetRequest.Type;

export const GetInvitationsCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetInvitationsCountRequest = typeof GetInvitationsCountRequest.Type;

export const GetInvitationsCountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      invitationsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetInvitationsCountResponseContent =
  typeof GetInvitationsCountResponseContent.Type;

export const GetMalwareProtectionPlanRequest =
  DeleteMalwareProtectionPlanRequest;

export type GetMalwareProtectionPlanRequest =
  typeof GetMalwareProtectionPlanRequest.Type;

export const GetMalwareScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScanId: Schema_String,
  }),
);

export type GetMalwareScanRequest = typeof GetMalwareScanRequest.Type;

export const GetMalwareScanSettingsRequest = DeleteDetectorRequest;

export type GetMalwareScanSettingsRequest =
  typeof GetMalwareScanSettingsRequest.Type;

export const GetMasterAccountRequest = DeleteDetectorRequest;

export type GetMasterAccountRequest = typeof GetMasterAccountRequest.Type;

export const GetMemberDetectorsRequest = DeleteMembersRequest;

export type GetMemberDetectorsRequest = typeof GetMemberDetectorsRequest.Type;

export const GetMembersRequest = DeleteMembersRequest;

export type GetMembersRequest = typeof GetMembersRequest.Type;

export const Unit = GetInvitationsCountRequest;

export type Unit = typeof Unit.Type;

export const GetRemainingFreeTrialDaysRequest = DeleteMembersRequest;

export type GetRemainingFreeTrialDaysRequest =
  typeof GetRemainingFreeTrialDaysRequest.Type;

export const GetThreatEntitySetRequest = DeleteThreatEntitySetRequest;

export type GetThreatEntitySetRequest = typeof GetThreatEntitySetRequest.Type;

export const GetThreatIntelSetRequest = DeleteThreatIntelSetRequest;

export type GetThreatIntelSetRequest = typeof GetThreatIntelSetRequest.Type;

export const GetTrustedEntitySetRequest = DeleteTrustedEntitySetRequest;

export type GetTrustedEntitySetRequest = typeof GetTrustedEntitySetRequest.Type;

export const InviteMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    accountIds: Schema_Array(
      Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    ).check(isMinLength(1), isMaxLength(50)),
    disableEmailNotification: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InviteMembersRequest = typeof InviteMembersRequest.Type;

export const ListDetectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDetectorsRequest = typeof ListDetectorsRequest.Type;

export const ListDetectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      detectorIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ).check(isMinLength(0), isMaxLength(50)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDetectorsResponseContent =
  typeof ListDetectorsResponseContent.Type;

export const ListFiltersRequest = DescribeOrganizationConfigurationRequest;

export type ListFiltersRequest = typeof ListFiltersRequest.Type;

export const ListFiltersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterNames: Schema_Array(
      Schema_String.check(isMinCodePoints(3), isMaxCodePoints(64)),
    ).check(isMinLength(0), isMaxLength(50)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFiltersResponseContent = typeof ListFiltersResponseContent.Type;

export const ListFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      findingIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ).check(isMinLength(0), isMaxLength(50)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFindingsResponseContent =
  typeof ListFindingsResponseContent.Type;

export const ListIPSetsRequest = DescribeOrganizationConfigurationRequest;

export type ListIPSetsRequest = typeof ListIPSetsRequest.Type;

export const ListIPSetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipSetIds: Schema_Array(Schema_String).check(
      isMinLength(0),
      isMaxLength(50),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIPSetsResponseContent = typeof ListIPSetsResponseContent.Type;

export const ListInvitationsRequest = ListDetectorsRequest;

export type ListInvitationsRequest = typeof ListInvitationsRequest.Type;

export const ListMalwareProtectionPlansRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMalwareProtectionPlansRequest =
  typeof ListMalwareProtectionPlansRequest.Type;

export const ListMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    OnlyAssociated: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersRequest = typeof ListMembersRequest.Type;

export const ListOrganizationAdminAccountsRequest = ListDetectorsRequest;

export type ListOrganizationAdminAccountsRequest =
  typeof ListOrganizationAdminAccountsRequest.Type;

export const ListPublishingDestinationsRequest =
  DescribeOrganizationConfigurationRequest;

export type ListPublishingDestinationsRequest =
  typeof ListPublishingDestinationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_6),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListThreatEntitySetsRequest =
  DescribeOrganizationConfigurationRequest;

export type ListThreatEntitySetsRequest =
  typeof ListThreatEntitySetsRequest.Type;

export const ListThreatEntitySetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      threatEntitySetIds: Schema_Array(Schema_String).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThreatEntitySetsResponseContent =
  typeof ListThreatEntitySetsResponseContent.Type;

export const ListThreatIntelSetsRequest =
  DescribeOrganizationConfigurationRequest;

export type ListThreatIntelSetsRequest = typeof ListThreatIntelSetsRequest.Type;

export const ListThreatIntelSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      threatIntelSetIds: Schema_Array(Schema_String).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThreatIntelSetsResponseContent =
  typeof ListThreatIntelSetsResponseContent.Type;

export const ListTrustedEntitySetsRequest =
  DescribeOrganizationConfigurationRequest;

export type ListTrustedEntitySetsRequest =
  typeof ListTrustedEntitySetsRequest.Type;

export const ListTrustedEntitySetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      trustedEntitySetIds: Schema_Array(Schema_String).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTrustedEntitySetsResponseContent =
  typeof ListTrustedEntitySetsResponseContent.Type;

export const StartMalwareScanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
    }),
);

export type StartMalwareScanResponseContent =
  typeof StartMalwareScanResponseContent.Type;

export const StartMonitoringMembersRequest = DeleteMembersRequest;

export type StartMonitoringMembersRequest =
  typeof StartMonitoringMembersRequest.Type;

export const StopMonitoringMembersRequest = DeleteMembersRequest;

export type StopMonitoringMembersRequest =
  typeof StopMonitoringMembersRequest.Type;

export const UnarchiveFindingsRequest = ArchiveFindingsRequest;

export type UnarchiveFindingsRequest = typeof UnarchiveFindingsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_6),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateFilterResponseContent = CreateFilterResponseContent;

export type UpdateFilterResponseContent =
  typeof UpdateFilterResponseContent.Type;

export const UpdateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    IpSetId: Schema_String,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    location: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    activate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    expectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
  }),
);

export type UpdateIPSetRequest = typeof UpdateIPSetRequest.Type;

export const UpdateThreatEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ThreatEntitySetId: Schema_String,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      location: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateThreatEntitySetRequest =
  typeof UpdateThreatEntitySetRequest.Type;

export const UpdateThreatIntelSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ThreatIntelSetId: Schema_String,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      location: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      activate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
        ),
      ),
    }),
);

export type UpdateThreatIntelSetRequest =
  typeof UpdateThreatIntelSetRequest.Type;

export const UpdateTrustedEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      TrustedEntitySetId: Schema_String,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      location: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateTrustedEntitySetRequest =
  typeof UpdateTrustedEntitySetRequest.Type;

export const AssociationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationMode" }),
);

export type AssociationMode = typeof AssociationMode.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const FindingPublishingFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingPublishingFrequency" }),
);

export type FindingPublishingFrequency = typeof FindingPublishingFrequency.Type;

export const FilterAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "FilterAction" }),
  ),
);

export type FilterAction = typeof FilterAction.Type;

export const IpSetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "IpSetFormat" }),
  ),
);

export type IpSetFormat = typeof IpSetFormat.Type;

export const AccountDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    email: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "AccountDetail" }),
);

export type AccountDetail = typeof AccountDetail.Type;

export const UnprocessedAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    result: Schema_String,
  }).annotate({ identifier: "UnprocessedAccount" }),
);

export type UnprocessedAccount = typeof UnprocessedAccount.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "DestinationType" }),
  ),
);

export type DestinationType = typeof DestinationType.Type;

export const DestinationProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    expectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
  }).annotate({ identifier: "DestinationProperties" }),
);

export type DestinationProperties = typeof DestinationProperties.Type;

export const ThreatEntitySetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ThreatEntitySetFormat" }),
  ),
);

export type ThreatEntitySetFormat = typeof ThreatEntitySetFormat.Type;

export const ThreatIntelSetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ThreatIntelSetFormat" }),
  ),
);

export type ThreatIntelSetFormat = typeof ThreatIntelSetFormat.Type;

export const TrustedEntitySetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "TrustedEntitySetFormat" }),
  ),
);

export type TrustedEntitySetFormat = typeof TrustedEntitySetFormat.Type;

export const AutoEnableMembers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoEnableMembers" }),
);

export type AutoEnableMembers = typeof AutoEnableMembers.Type;

export const PublishingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "PublishingStatus" }),
  ),
);

export type PublishingStatus = typeof PublishingStatus.Type;

export const Administrator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    invitationId: optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    invitedAt: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Administrator" }),
);

export type Administrator = typeof Administrator.Type;

export const CoverageStatisticsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageStatisticsType" }),
);

export type CoverageStatisticsType = typeof CoverageStatisticsType.Type;

export const DetectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "DetectorStatus" }),
  ),
);

export type DetectorStatus = typeof DetectorStatus.Type;

export const FindingStatisticType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatisticType" }),
);

export type FindingStatisticType = typeof FindingStatisticType.Type;

export const GroupByType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupByType" }),
);

export type GroupByType = typeof GroupByType.Type;

export const OrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderBy" }),
);

export type OrderBy = typeof OrderBy.Type;

export const IpSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "IpSetStatus" }),
  ),
);

export type IpSetStatus = typeof IpSetStatus.Type;

export const SummaryFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SummaryFormat" }),
);

export type SummaryFormat = typeof SummaryFormat.Type;

export const MalwareProtectionPlanStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MalwareProtectionPlanStatus" }),
);

export type MalwareProtectionPlanStatus =
  typeof MalwareProtectionPlanStatus.Type;

export const MalwareProtectionPlanStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      code: optionalKey(optionalRestJsonMember(Schema_String)),
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MalwareProtectionPlanStatusReason" }),
  );

export type MalwareProtectionPlanStatusReason =
  typeof MalwareProtectionPlanStatusReason.Type;

export const MalwareProtectionResourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MalwareProtectionResourceType" }),
);

export type MalwareProtectionResourceType =
  typeof MalwareProtectionResourceType.Type;

export const ScanCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanCategory" }),
);

export type ScanCategory = typeof ScanCategory.Type;

export const MalwareProtectionScanStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MalwareProtectionScanStatus" }),
);

export type MalwareProtectionScanStatus =
  typeof MalwareProtectionScanStatus.Type;

export const ScanStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanStatusReason" }),
);

export type ScanStatusReason = typeof ScanStatusReason.Type;

export const MalwareProtectionScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MalwareProtectionScanType" }),
);

export type MalwareProtectionScanType = typeof MalwareProtectionScanType.Type;

export const EbsSnapshotPreservation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EbsSnapshotPreservation" }),
);

export type EbsSnapshotPreservation = typeof EbsSnapshotPreservation.Type;

export const Master = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    invitationId: optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    invitedAt: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Master" }),
);

export type Master = typeof Master.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    detectorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    masterId: Schema_String,
    email: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    relationshipStatus: Schema_String,
    invitedAt: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_String,
    administratorId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const ThreatEntitySetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ThreatEntitySetStatus" }),
  ),
);

export type ThreatEntitySetStatus = typeof ThreatEntitySetStatus.Type;

export const ThreatIntelSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "ThreatIntelSetStatus" }),
  ),
);

export type ThreatIntelSetStatus = typeof ThreatIntelSetStatus.Type;

export const TrustedEntitySetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "TrustedEntitySetStatus" }),
  ),
);

export type TrustedEntitySetStatus = typeof TrustedEntitySetStatus.Type;

export const UsageStatisticType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageStatisticType" }),
);

export type UsageStatisticType = typeof UsageStatisticType.Type;

export const DetectionRuleConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DetectionRuleConfigurationStatus" }),
  );

export type DetectionRuleConfigurationStatus =
  typeof DetectionRuleConfigurationStatus.Type;

export const RecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordType" }),
);

export type RecordType = typeof RecordType.Type;

export const InvestigationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "InvestigationStatus" }),
  ),
);

export type InvestigationStatus = typeof InvestigationStatus.Type;

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    invitationId: optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    invitedAt: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const MalwareProtectionPlanSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      malwareProtectionPlanId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "MalwareProtectionPlanSummary" }),
);

export type MalwareProtectionPlanSummary =
  typeof MalwareProtectionPlanSummary.Type;

export const S3ObjectForSendObjectMalwareScan =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bucket: optionalKey(optionalRestJsonMember(Schema_String)),
      key: optionalKey(optionalRestJsonMember(Schema_String)),
      versionId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "S3ObjectForSendObjectMalwareScan" }),
  );

export type S3ObjectForSendObjectMalwareScan =
  typeof S3ObjectForSendObjectMalwareScan.Type;

export const Feedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Feedback" }),
);

export type Feedback = typeof Feedback.Type;

export const S3LogsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enable: Schema_Boolean,
  }).annotate({ identifier: "S3LogsConfiguration" }),
);

export type S3LogsConfiguration = typeof S3LogsConfiguration.Type;

export const DetectorFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetectorFeature" }),
);

export type DetectorFeature = typeof DetectorFeature.Type;

export const FeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureStatus" }),
);

export type FeatureStatus = typeof FeatureStatus.Type;

export const CreateS3BucketResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketName: optionalKey(optionalRestJsonMember(Schema_String)),
    objectPrefixes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "CreateS3BucketResource" }),
);

export type CreateS3BucketResource = typeof CreateS3BucketResource.Type;

export const ScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanStatus" }),
);

export type ScanStatus = typeof ScanStatus.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const VolumeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    volumeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    volumeType: optionalKey(optionalRestJsonMember(Schema_String)),
    deviceName: optionalKey(optionalRestJsonMember(Schema_String)),
    volumeSizeInGB: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    encryptionType: optionalKey(optionalRestJsonMember(Schema_String)),
    snapshotArn: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VolumeDetail" }),
);

export type VolumeDetail = typeof VolumeDetail.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanType" }),
);

export type ScanType = typeof ScanType.Type;

export const OrganizationS3LogsConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autoEnable: Schema_Boolean,
    }).annotate({ identifier: "OrganizationS3LogsConfigurationResult" }),
  );

export type OrganizationS3LogsConfigurationResult =
  typeof OrganizationS3LogsConfigurationResult.Type;

export const OrgFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrgFeature" }),
);

export type OrgFeature = typeof OrgFeature.Type;

export const OrgFeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrgFeatureStatus" }),
);

export type OrgFeatureStatus = typeof OrgFeatureStatus.Type;

export const CountByResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "CountByResourceType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CountByResourceType = typeof CountByResourceType.Type;

export const CountByCoverageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "CountByCoverageStatus",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CountByCoverageStatus = typeof CountByCoverageStatus.Type;

export const DetectionRuleSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetectionRuleSeverity" }),
);

export type DetectionRuleSeverity = typeof DetectionRuleSeverity.Type;

export const DetectionRuleDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetectionRuleDataSource" }),
);

export type DetectionRuleDataSource = typeof DetectionRuleDataSource.Type;

export const RuleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expression: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "RuleDefinition" }),
);

export type RuleDefinition = typeof RuleDefinition.Type;

export const RuleLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleLanguage" }),
);

export type RuleLanguage = typeof RuleLanguage.Type;

export const RuleSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleSchema" }),
);

export type RuleSchema = typeof RuleSchema.Type;

export const DetectorFeatureResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetectorFeatureResult" }),
);

export type DetectorFeatureResult = typeof DetectorFeatureResult.Type;

export const ManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagedBy" }),
);

export type ManagedBy = typeof ManagedBy.Type;

export const CountBySeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "CountBySeverity",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CountBySeverity = typeof CountBySeverity.Type;

export const AccountStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    lastGeneratedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AccountStatistics" }),
);

export type AccountStatistics = typeof AccountStatistics.Type;

export const DateStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    date: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastGeneratedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    severity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DateStatistics" }),
);

export type DateStatistics = typeof DateStatistics.Type;

export const FindingTypeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(optionalRestJsonMember(Schema_String)),
    lastGeneratedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FindingTypeStatistics" }),
);

export type FindingTypeStatistics = typeof FindingTypeStatistics.Type;

export const ResourceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    lastGeneratedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResourceStatistics" }),
);

export type ResourceStatistics = typeof ResourceStatistics.Type;

export const SeverityStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastGeneratedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    severity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SeverityStatistics" }),
);

export type SeverityStatistics = typeof SeverityStatistics.Type;

export const RiskLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "RiskLevel" }),
  ),
);

export type RiskLevel = typeof RiskLevel.Type;

export const Confidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Confidence" }),
  ),
);

export type Confidence = typeof Confidence.Type;

export const IncrementalScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baselineResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
  }).annotate({ identifier: "IncrementalScanDetails" }),
);

export type IncrementalScanDetails = typeof IncrementalScanDetails.Type;

export const ScanResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanResultStatus" }),
);

export type ScanResultStatus = typeof ScanResultStatus.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const UsageFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageFeature" }),
);

export type UsageFeature = typeof UsageFeature.Type;

export const CoverageSortKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageSortKey" }),
);

export type CoverageSortKey = typeof CoverageSortKey.Type;

export const CoverageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageStatus" }),
);

export type CoverageStatus = typeof CoverageStatus.Type;

export const FilterFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterFieldName" }),
);

export type FilterFieldName = typeof FilterFieldName.Type;

export const DetectionRuleFilterCondition = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DetectionRuleFilterCondition" }),
);

export type DetectionRuleFilterCondition =
  typeof DetectionRuleFilterCondition.Type;

export const InvestigationSortField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvestigationSortField" }),
);

export type InvestigationSortField = typeof InvestigationSortField.Type;

export const InvestigationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvestigationType" }),
);

export type InvestigationType = typeof InvestigationType.Type;

export const AdminStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "AdminStatus" }),
  ),
);

export type AdminStatus = typeof AdminStatus.Type;

export const UpdateS3BucketResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    objectPrefixes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "UpdateS3BucketResource" }),
);

export type UpdateS3BucketResource = typeof UpdateS3BucketResource.Type;

export const OrganizationS3LogsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autoEnable: Schema_Boolean,
    }).annotate({ identifier: "OrganizationS3LogsConfiguration" }),
);

export type OrganizationS3LogsConfiguration =
  typeof OrganizationS3LogsConfiguration.Type;

export const KubernetesAuditLogsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enable: Schema_Boolean,
    }).annotate({ identifier: "KubernetesAuditLogsConfiguration" }),
  );

export type KubernetesAuditLogsConfiguration =
  typeof KubernetesAuditLogsConfiguration.Type;

export const ScanEc2InstanceWithFindings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ebsVolumes: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ScanEc2InstanceWithFindings" }),
);

export type ScanEc2InstanceWithFindings =
  typeof ScanEc2InstanceWithFindings.Type;

export const FeatureAdditionalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "FeatureAdditionalConfiguration" }),
);

export type FeatureAdditionalConfiguration =
  typeof FeatureAdditionalConfiguration.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eq: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    neq: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    gt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    gte: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lt: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lte: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    equals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    notEquals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    greaterThan: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    greaterThanOrEqual: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lessThan: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lessThanOrEqual: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    matches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    notMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const MalwareProtectionPlanTaggingActionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MalwareProtectionPlanTaggingActionStatus",
    }),
  );

export type MalwareProtectionPlanTaggingActionStatus =
  typeof MalwareProtectionPlanTaggingActionStatus.Type;

export const CriterionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CriterionKey" }),
);

export type CriterionKey = typeof CriterionKey.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    equalsValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    greaterThan: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lessThan: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof TriggerType.Type;

export const ScanResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanResult" }),
);

export type ScanResult = typeof ScanResult.Type;

export const OrganizationKubernetesAuditLogsConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autoEnable: Schema_Boolean,
    }).annotate({
      identifier: "OrganizationKubernetesAuditLogsConfigurationResult",
    }),
  );

export type OrganizationKubernetesAuditLogsConfigurationResult =
  typeof OrganizationKubernetesAuditLogsConfigurationResult.Type;

export const OrgFeatureAdditionalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "OrgFeatureAdditionalConfiguration" }),
  );

export type OrgFeatureAdditionalConfiguration =
  typeof OrgFeatureAdditionalConfiguration.Type;

export const CoverageFilterCriterionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageFilterCriterionKey" }),
);

export type CoverageFilterCriterionKey = typeof CoverageFilterCriterionKey.Type;

export const CoverageFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    equals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    notEquals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "CoverageFilterCondition" }),
);

export type CoverageFilterCondition = typeof CoverageFilterCondition.Type;

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "DataSourceStatus" }),
  ),
);

export type DataSourceStatus = typeof DataSourceStatus.Type;

export const AccessKeyDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: optionalKey(optionalRestJsonMember(Schema_String)),
    userName: optionalKey(optionalRestJsonMember(Schema_String)),
    userType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessKeyDetails" }),
);

export type AccessKeyDetails = typeof AccessKeyDetails.Type;

export const RdsDbUserDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    application: optionalKey(optionalRestJsonMember(Schema_String)),
    database: optionalKey(optionalRestJsonMember(Schema_String)),
    ssl: optionalKey(optionalRestJsonMember(Schema_String)),
    authMethod: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RdsDbUserDetails" }),
);

export type RdsDbUserDetails = typeof RdsDbUserDetails.Type;

export const EbsSnapshotDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    snapshotArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EbsSnapshotDetails" }),
);

export type EbsSnapshotDetails = typeof EbsSnapshotDetails.Type;

export const Ec2ImageDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Ec2ImageDetails" }),
);

export type Ec2ImageDetails = typeof Ec2ImageDetails.Type;

export const ModelDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "ModelDetail" }),
);

export type ModelDetail = typeof ModelDetail.Type;

export const ServiceAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceAdditionalInfo" }),
);

export type ServiceAdditionalInfo = typeof ServiceAdditionalInfo.Type;

export const Product = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    feature: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Product" }),
);

export type Product = typeof Product.Type;

export const CloudProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "CloudProvider" }),
  ),
);

export type CloudProvider = typeof CloudProvider.Type;

export const KeyObservations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    narrative: optionalKey(optionalRestJsonMember(Schema_String)),
    observations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "KeyObservations" }),
);

export type KeyObservations = typeof KeyObservations.Type;

export const QueryTimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QueryTimeWindow" }),
);

export type QueryTimeWindow = typeof QueryTimeWindow.Type;

export const EbsSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "EbsSnapshot" }),
);

export type EbsSnapshot = typeof EbsSnapshot.Type;

export const ScanConfigurationContinuousScanDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      startTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ScanConfigurationContinuousScanDetails" }),
  );

export type ScanConfigurationContinuousScanDetails =
  typeof ScanConfigurationContinuousScanDetails.Type;

export const DetectionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetectionSource" }),
);

export type DetectionSource = typeof DetectionSource.Type;

export const DataSourceFreeTrial = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    freeTrialDaysRemaining: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DataSourceFreeTrial" }),
);

export type DataSourceFreeTrial = typeof DataSourceFreeTrial.Type;

export const FreeTrialFeatureResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTrialFeatureResult" }),
);

export type FreeTrialFeatureResult = typeof FreeTrialFeatureResult.Type;

export const Total = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: optionalKey(optionalRestJsonMember(Schema_String)),
    unit: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Total" }),
);

export type Total = typeof Total.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const MetadataRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalTimeMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MetadataRecord" }),
);

export type MetadataRecord = typeof MetadataRecord.Type;

export const InvestigationFilterCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      equals: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      notEquals: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InvestigationFilterCondition" }),
);

export type InvestigationFilterCondition =
  typeof InvestigationFilterCondition.Type;

export const ListMalwareScansCriterionKey = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ListMalwareScansCriterionKey" }),
);

export type ListMalwareScansCriterionKey =
  typeof ListMalwareScansCriterionKey.Type;

export const ContinuousScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ContinuousScanDetails" }),
);

export type ContinuousScanDetails = typeof ContinuousScanDetails.Type;

export const OrganizationKubernetesAuditLogsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autoEnable: Schema_Boolean,
    }).annotate({ identifier: "OrganizationKubernetesAuditLogsConfiguration" }),
  );

export type OrganizationKubernetesAuditLogsConfiguration =
  typeof OrganizationKubernetesAuditLogsConfiguration.Type;

export const OrganizationEbsVolumesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autoEnable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "OrganizationEbsVolumesResult" }),
);

export type OrganizationEbsVolumesResult =
  typeof OrganizationEbsVolumesResult.Type;

export const DetectionRuleEksRequirements = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      minAgentVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleEksRequirements" }),
);

export type DetectionRuleEksRequirements =
  typeof DetectionRuleEksRequirements.Type;

export const DetectionRuleEc2Requirements = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      minAgentVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleEc2Requirements" }),
);

export type DetectionRuleEc2Requirements =
  typeof DetectionRuleEc2Requirements.Type;

export const DetectionRuleEcsFargateRequirements =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      minAgentVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleEcsFargateRequirements" }),
  );

export type DetectionRuleEcsFargateRequirements =
  typeof DetectionRuleEcsFargateRequirements.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Owner" }),
);

export type Owner = typeof Owner.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DefaultServerSideEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      encryptionType: optionalKey(optionalRestJsonMember(Schema_String)),
      kmsMasterKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DefaultServerSideEncryption" }),
);

export type DefaultServerSideEncryption =
  typeof DefaultServerSideEncryption.Type;

export const S3ObjectDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    objectArn: optionalKey(optionalRestJsonMember(Schema_String)),
    key: optionalKey(optionalRestJsonMember(Schema_String)),
    eTag: optionalKey(optionalRestJsonMember(Schema_String)),
    hash: optionalKey(optionalRestJsonMember(Schema_String)),
    versionId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3ObjectDetail" }),
);

export type S3ObjectDetail = typeof S3ObjectDetail.Type;

export const IamInstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IamInstanceProfile" }),
);

export type IamInstanceProfile = typeof IamInstanceProfile.Type;

export const ProductCode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productCodeId: optionalKey(optionalRestJsonMember(Schema_String)),
    productCodeType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProductCode" }),
);

export type ProductCode = typeof ProductCode.Type;

export const VolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    mountPath: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VolumeMount" }),
);

export type VolumeMount = typeof VolumeMount.Type;

export const SecurityContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    privileged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    allowPrivilegeEscalation: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SecurityContext" }),
);

export type SecurityContext = typeof SecurityContext.Type;

export const BedrockGuardrail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "BedrockGuardrail" }),
);

export type BedrockGuardrail = typeof BedrockGuardrail.Type;

export const GuardrailAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailAction" }),
);

export type GuardrailAction = typeof GuardrailAction.Type;

export const GuardrailSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GuardrailSource" }),
);

export type GuardrailSource = typeof GuardrailSource.Type;

export const DnsRequestAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domain: optionalKey(optionalRestJsonMember(Schema_String)),
    protocol: optionalKey(optionalRestJsonMember(Schema_String)),
    blocked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    domainWithSuffix: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcOwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
  }).annotate({ identifier: "DnsRequestAction" }),
);

export type DnsRequestAction = typeof DnsRequestAction.Type;

export const KubernetesPermissionCheckedDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      verb: optionalKey(optionalRestJsonMember(Schema_String)),
      resource: optionalKey(optionalRestJsonMember(Schema_String)),
      namespace: optionalKey(optionalRestJsonMember(Schema_String)),
      allowed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "KubernetesPermissionCheckedDetails" }),
  );

export type KubernetesPermissionCheckedDetails =
  typeof KubernetesPermissionCheckedDetails.Type;

export const KubernetesRoleBindingDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      kind: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      uid: optionalKey(optionalRestJsonMember(Schema_String)),
      roleRefName: optionalKey(optionalRestJsonMember(Schema_String)),
      roleRefKind: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "KubernetesRoleBindingDetails" }),
);

export type KubernetesRoleBindingDetails =
  typeof KubernetesRoleBindingDetails.Type;

export const KubernetesRoleDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kind: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    uid: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KubernetesRoleDetails" }),
);

export type KubernetesRoleDetails = typeof KubernetesRoleDetails.Type;

export const ThreatIntelligenceDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    threatListName: optionalKey(optionalRestJsonMember(Schema_String)),
    threatNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    threatFileSha256: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThreatIntelligenceDetail" }),
);

export type ThreatIntelligenceDetail = typeof ThreatIntelligenceDetail.Type;

export const DefenseTactic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefenseTactic" }),
);

export type DefenseTactic = typeof DefenseTactic.Type;

export const AccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    findingCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AccountSummary" }),
);

export type AccountSummary = typeof AccountSummary.Type;

export const RecommendationCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationCategory" }),
);

export type RecommendationCategory = typeof RecommendationCategory.Type;

export const ActionPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionPriority" }),
);

export type ActionPriority = typeof ActionPriority.Type;

export const AdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    versionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    deviceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "AdditionalInfo" }),
);

export type AdditionalInfo = typeof AdditionalInfo.Type;

export const ScanConditionPair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "ScanConditionPair" }),
);

export type ScanConditionPair = typeof ScanConditionPair.Type;

export const AddonDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addonVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    addonStatus: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AddonDetails" }),
);

export type AddonDetails = typeof AddonDetails.Type;

export const ManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagementType" }),
);

export type ManagementType = typeof ManagementType.Type;

export const ContainerInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    coveredContainerInstances: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compatibleContainerInstances: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ContainerInstanceDetails" }),
);

export type ContainerInstanceDetails = typeof ContainerInstanceDetails.Type;

export const AgentDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgentDetails" }),
);

export type AgentDetails = typeof AgentDetails.Type;

export const FetchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FetchType" }),
);

export type FetchType = typeof FetchType.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType = typeof AnalysisType.Type;

export const KubernetesPolicyViolation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    violationType: optionalKey(optionalRestJsonMember(Schema_String)),
    affectedResource: optionalKey(optionalRestJsonMember(Schema_String)),
    subject: optionalKey(optionalRestJsonMember(Schema_String)),
    grantedAccess: optionalKey(optionalRestJsonMember(Schema_String)),
    exposureVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    misconfigurationImpact: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "KubernetesPolicyViolation" }),
);

export type KubernetesPolicyViolation = typeof KubernetesPolicyViolation.Type;

export const S3Analysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingSubtype: optionalKey(optionalRestJsonMember(Schema_String)),
    effectivePermission: optionalKey(optionalRestJsonMember(Schema_String)),
    blockPublicAccessSettings: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    exposure: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
    userAgentClassification: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
    ipReputation: optionalKey(optionalRestJsonMember(Schema_String)),
    actorAssessment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    s3ApiActivity: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    sourceContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    authorizationAssessment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "S3Analysis" }),
);

export type S3Analysis = typeof S3Analysis.Type;

export const ObservationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ObservationType" }),
);

export type ObservationType = typeof ObservationType.Type;

export const OrganizationEbsVolumes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    autoEnable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OrganizationEbsVolumes" }),
);

export type OrganizationEbsVolumes = typeof OrganizationEbsVolumes.Type;

export const PrivateIpAddressDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    privateDnsName: optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpAddress: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PrivateIpAddressDetails" }),
);

export type PrivateIpAddressDetails = typeof PrivateIpAddressDetails.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    groupId: optionalKey(optionalRestJsonMember(Schema_String)),
    groupName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SecurityGroup" }),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const ImpersonatedUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    groups: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "ImpersonatedUser" }),
);

export type ImpersonatedUser = typeof ImpersonatedUser.Type;

export const ContentPolicyFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentPolicyFilterType" }),
);

export type ContentPolicyFilterType = typeof ContentPolicyFilterType.Type;

export const ConfidenceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfidenceLevel" }),
);

export type ConfidenceLevel = typeof ConfidenceLevel.Type;

export const ContentPolicyFilterAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentPolicyFilterAction" }),
);

export type ContentPolicyFilterAction = typeof ContentPolicyFilterAction.Type;

export const DomainDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domain: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainDetails" }),
);

export type DomainDetails = typeof DomainDetails.Type;

export const RemoteAccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    affiliated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    awsServiceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RemoteAccountDetails" }),
);

export type RemoteAccountDetails = typeof RemoteAccountDetails.Type;

export const AffectedResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AffectedResources",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AffectedResources = typeof AffectedResources.Type;

export const LocalPortDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    portName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LocalPortDetails" }),
);

export type LocalPortDetails = typeof LocalPortDetails.Type;

export const LocalIpDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipAddressV4: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ipAddressV6: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "LocalIpDetails" }),
);

export type LocalIpDetails = typeof LocalIpDetails.Type;

export const RemotePortDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    portName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RemotePortDetails" }),
);

export type RemotePortDetails = typeof RemotePortDetails.Type;

export const LoginAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    application: optionalKey(optionalRestJsonMember(Schema_String)),
    failedLoginAttempts: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    successfulLoginAttempts: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "LoginAttribute" }),
);

export type LoginAttribute = typeof LoginAttribute.Type;

export const ScannedItemCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalGb: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    files: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    volumes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ScannedItemCount" }),
);

export type ScannedItemCount = typeof ScannedItemCount.Type;

export const ThreatsDetectedItemCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    files: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ThreatsDetectedItemCount" }),
);

export type ThreatsDetectedItemCount = typeof ThreatsDetectedItemCount.Type;

export const HighestSeverityThreatDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      severity: optionalKey(optionalRestJsonMember(Schema_String)),
      threatName: optionalKey(optionalRestJsonMember(Schema_String)),
      count: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "HighestSeverityThreatDetails" }),
);

export type HighestSeverityThreatDetails =
  typeof HighestSeverityThreatDetails.Type;

export const LineageObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    namespacePid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    userId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uuid: optionalKey(optionalRestJsonMember(Schema_String)),
    executablePath: optionalKey(optionalRestJsonMember(Schema_String)),
    euid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parentUuid: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LineageObject" }),
);

export type LineageObject = typeof LineageObject.Type;

export const ItemPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nestedItemPath: optionalKey(optionalRestJsonMember(Schema_String)),
    hash: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ItemPath" }),
);

export type ItemPath = typeof ItemPath.Type;

export const AttackPhaseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttackPhaseName" }),
);

export type AttackPhaseName = typeof AttackPhaseName.Type;

export const Disposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Disposition" }),
);

export type Disposition = typeof Disposition.Type;

export const SeverityBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    critical: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    high: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    medium: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    low: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    info: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SeverityBreakdown" }),
);

export type SeverityBreakdown = typeof SeverityBreakdown.Type;

export const FindingTypeCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(optionalRestJsonMember(Schema_String)),
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FindingTypeCount" }),
);

export type FindingTypeCount = typeof FindingTypeCount.Type;

export const TimeWindowGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    findingCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TimeWindowGroup" }),
);

export type TimeWindowGroup = typeof TimeWindowGroup.Type;

export const InvestigationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvestigationResourceType" }),
);

export type InvestigationResourceType = typeof InvestigationResourceType.Type;

export const FetchTimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    durationInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FetchTimeWindow" }),
);

export type FetchTimeWindow = typeof FetchTimeWindow.Type;

export const InvestigationIndicatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvestigationIndicatorType" }),
);

export type InvestigationIndicatorType = typeof InvestigationIndicatorType.Type;

export const FetchVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FetchVerdict" }),
);

export type FetchVerdict = typeof FetchVerdict.Type;

export const FindingTypeDocumentation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    severity: optionalKey(optionalRestJsonMember(Schema_String)),
    feature: optionalKey(optionalRestJsonMember(Schema_String)),
    fullDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    remediation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    learnMoreLinks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "FindingTypeDocumentation" }),
);

export type FindingTypeDocumentation = typeof FindingTypeDocumentation.Type;

export const Reputation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingTimeDisposition: optionalKey(optionalRestJsonMember(Schema_String)),
    currentDisposition: optionalKey(optionalRestJsonMember(Schema_String)),
    reputationComparison: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Reputation" }),
);

export type Reputation = typeof Reputation.Type;

export const ThreatConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThreatConfidence" }),
);

export type ThreatConfidence = typeof ThreatConfidence.Type;

export const FindingReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(optionalRestJsonMember(Schema_String)),
    uid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
  }).annotate({ identifier: "FindingReference" }),
);

export type FindingReference = typeof FindingReference.Type;

export const ActivityWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstSeenAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastSeenAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ActivityWindow" }),
);

export type ActivityWindow = typeof ActivityWindow.Type;

export const NetworkPorts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetPort: optionalKey(optionalRestJsonMember(Schema_String)),
    remotePort: optionalKey(optionalRestJsonMember(Schema_String)),
    resolverPort: optionalKey(optionalRestJsonMember(Schema_String)),
    ports: optionalKey(optionalRestJsonMember(Schema_String)),
    portsUsed: optionalKey(optionalRestJsonMember(Schema_String)),
    portCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkPorts" }),
);

export type NetworkPorts = typeof NetworkPorts.Type;

export const NetworkTraffic = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bytesSent: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    bytesReceived: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkTraffic" }),
);

export type NetworkTraffic = typeof NetworkTraffic.Type;

export const NetworkAnomaly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baselineBytes: optionalKey(optionalRestJsonMember(Schema_String)),
    deviation: optionalKey(optionalRestJsonMember(Schema_String)),
    profileAgeDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    remoteService: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    duration: optionalKey(optionalRestJsonMember(Schema_String)),
    resetRatio: optionalKey(optionalRestJsonMember(Schema_String)),
    targetHostCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkAnomaly" }),
);

export type NetworkAnomaly = typeof NetworkAnomaly.Type;

export const DnsContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainSuffix: optionalKey(optionalRestJsonMember(Schema_String)),
    otherDomains: optionalKey(optionalRestJsonMember(Schema_String)),
    resolverHistory: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DnsContext" }),
);

export type DnsContext = typeof DnsContext.Type;

export const NetworkCounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    totalAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    suspiciousAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    resetAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkCounts" }),
);

export type NetworkCounts = typeof NetworkCounts.Type;

export const Enrichment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    countryName: optionalKey(optionalRestJsonMember(Schema_String)),
    asnOrg: optionalKey(optionalRestJsonMember(Schema_String)),
    threatListName: optionalKey(optionalRestJsonMember(Schema_String)),
    threatName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Enrichment" }),
);

export type Enrichment = typeof Enrichment.Type;

export const InvestigationActor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: optionalKey(optionalRestJsonMember(Schema_String)),
    userName: optionalKey(optionalRestJsonMember(Schema_String)),
    userType: optionalKey(optionalRestJsonMember(Schema_String)),
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InvestigationActor" }),
);

export type InvestigationActor = typeof InvestigationActor.Type;

export const KubernetesApiCall = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    userGroups: optionalKey(optionalRestJsonMember(Schema_String)),
    userId: optionalKey(optionalRestJsonMember(Schema_String)),
    verb: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    requestUri: optionalKey(optionalRestJsonMember(Schema_String)),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sourceIPs: optionalKey(optionalRestJsonMember(Schema_String)),
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
    eventCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "KubernetesApiCall" }),
);

export type KubernetesApiCall = typeof KubernetesApiCall.Type;

export const KubernetesAnomaly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    unusualBehavior: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    baselineContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    anomalyScore: optionalKey(optionalRestJsonMember(Schema_String)),
    trainingPeriod: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KubernetesAnomaly" }),
);

export type KubernetesAnomaly = typeof KubernetesAnomaly.Type;

export const InvestigationKubernetesWorkload = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workloadType: optionalKey(optionalRestJsonMember(Schema_String)),
      workloadName: optionalKey(optionalRestJsonMember(Schema_String)),
      containers: optionalKey(optionalRestJsonMember(Schema_String)),
      volumes: optionalKey(optionalRestJsonMember(Schema_String)),
      securityContext: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "InvestigationKubernetesWorkload" }),
);

export type InvestigationKubernetesWorkload =
  typeof InvestigationKubernetesWorkload.Type;

export const MalwareThreat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    severity: optionalKey(optionalRestJsonMember(Schema_String)),
    infectedFileCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    sampleFiles: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MalwareThreat" }),
);

export type MalwareThreat = typeof MalwareThreat.Type;

export const InvestigationDetectorFeature = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InvestigationDetectorFeature" }),
);

export type InvestigationDetectorFeature =
  typeof InvestigationDetectorFeature.Type;

export const SignalGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    severity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SignalGroup" }),
);

export type SignalGroup = typeof SignalGroup.Type;

export const DistributionDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DistributionDimension" }),
);

export type DistributionDimension = typeof DistributionDimension.Type;

export const TypeDistribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    percentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    dominantSeverity: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TypeDistribution" }),
);

export type TypeDistribution = typeof TypeDistribution.Type;

export const ResourceDistribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ResourceDistribution" }),
);

export type ResourceDistribution = typeof ResourceDistribution.Type;

export const ArchiveDistribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    archivedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    unarchivedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    archivedPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    unarchivedPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ArchiveDistribution" }),
);

export type ArchiveDistribution = typeof ArchiveDistribution.Type;

export const HostPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HostPath" }),
);

export type HostPath = typeof HostPath.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cityName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "City" }),
);

export type City = typeof City.Type;

export const Country = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    countryCode: optionalKey(optionalRestJsonMember(Schema_String)),
    countryName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Country" }),
);

export type Country = typeof Country.Type;

export const GeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lat: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lon: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GeoLocation" }),
);

export type GeoLocation = typeof GeoLocation.Type;

export const Organization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    asn: optionalKey(optionalRestJsonMember(Schema_String)),
    asnOrg: optionalKey(optionalRestJsonMember(Schema_String)),
    isp: optionalKey(optionalRestJsonMember(Schema_String)),
    org: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Organization" }),
);

export type Organization = typeof Organization.Type;

export const ActorProcess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
    path: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
    sha256: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ActorProcess" }),
);

export type ActorProcess = typeof ActorProcess.Type;

export const FindingResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingResourceType" }),
);

export type FindingResourceType = typeof FindingResourceType.Type;

export const NetworkGeoLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    city: Schema_String,
    country: Schema_String,
    lat: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    lon: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  }).annotate({ identifier: "NetworkGeoLocation" }),
);

export type NetworkGeoLocation = typeof NetworkGeoLocation.Type;

export const AutonomousSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    number: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AutonomousSystem" }),
);

export type AutonomousSystem = typeof AutonomousSystem.Type;

export const SignalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignalType" }),
);

export type SignalType = typeof SignalType.Type;

export const IndicatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndicatorType" }),
);

export type IndicatorType = typeof IndicatorType.Type;

export const ThreatReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    uid: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "ThreatReference" }),
);

export type ThreatReference = typeof ThreatReference.Type;

export const FetchCriterionCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FetchCriterionCondition" }),
);

export type FetchCriterionCondition = typeof FetchCriterionCondition.Type;

export const TimeGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeGranularity" }),
);

export type TimeGranularity = typeof TimeGranularity.Type;

export const FindingTypeClassification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    classification: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    percentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "FindingTypeClassification" }),
);

export type FindingTypeClassification = typeof FindingTypeClassification.Type;

export const InvestigationEc2Instance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceState: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpAddress: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    publicIp: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    subnetId: optionalKey(optionalRestJsonMember(Schema_String)),
    imageId: optionalKey(optionalRestJsonMember(Schema_String)),
    launchedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InvestigationEc2Instance" }),
);

export type InvestigationEc2Instance = typeof InvestigationEc2Instance.Type;

export const LambdaFunction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionName: optionalKey(optionalRestJsonMember(Schema_String)),
    functionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    functionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    role: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    revisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    vpcConfigurationSummary: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LambdaFunction" }),
);

export type LambdaFunction = typeof LambdaFunction.Type;

export const RdsDbInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbInstanceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    dbClusterIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    dbInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    dbiResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    engine: optionalKey(optionalRestJsonMember(Schema_String)),
    engineVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RdsDbInstance" }),
);

export type RdsDbInstance = typeof RdsDbInstance.Type;

export const RdsDbUser = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    application: optionalKey(optionalRestJsonMember(Schema_String)),
    database: optionalKey(optionalRestJsonMember(Schema_String)),
    authMethod: optionalKey(optionalRestJsonMember(Schema_String)),
    ssl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RdsDbUser" }),
);

export type RdsDbUser = typeof RdsDbUser.Type;

export const InvestigationEksCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InvestigationEksCluster" }),
);

export type InvestigationEksCluster = typeof InvestigationEksCluster.Type;

export const InvestigationEcsCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InvestigationEcsCluster" }),
);

export type InvestigationEcsCluster = typeof InvestigationEcsCluster.Type;

export const CorrelationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CorrelationReason" }),
);

export type CorrelationReason = typeof CorrelationReason.Type;

export const SharedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SharedResource" }),
);

export type SharedResource = typeof SharedResource.Type;

export const SharedBehavior = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SharedBehavior" }),
);

export type SharedBehavior = typeof SharedBehavior.Type;

export const AccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowsPublicReadAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    allowsPublicWriteAccess: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AccessControlList" }),
);

export type AccessControlList = typeof AccessControlList.Type;

export const BucketPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowsPublicReadAccess: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    allowsPublicWriteAccess: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "BucketPolicy" }),
);

export type BucketPolicy = typeof BucketPolicy.Type;

export const BlockPublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ignorePublicAcls: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    restrictPublicBuckets: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    blockPublicAcls: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    blockPublicPolicy: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "BlockPublicAccess" }),
);

export type BlockPublicAccess = typeof BlockPublicAccess.Type;

export const ScanFilePath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filePath: optionalKey(optionalRestJsonMember(Schema_String)),
    volumeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    hash: optionalKey(optionalRestJsonMember(Schema_String)),
    fileName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScanFilePath" }),
);

export type ScanFilePath = typeof ScanFilePath.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: Schema_String,
    account: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Account" }),
);

export type Account = typeof Account.Type;

export const MfaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MfaStatus" }),
);

export type MfaStatus = typeof MfaStatus.Type;

export const AccessKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalId: optionalKey(optionalRestJsonMember(Schema_String)),
    userName: optionalKey(optionalRestJsonMember(Schema_String)),
    userType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessKey" }),
);

export type AccessKey = typeof AccessKey.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eTag: optionalKey(optionalRestJsonMember(Schema_String)),
    key: optionalKey(optionalRestJsonMember(Schema_String)),
    versionId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const ContainerFindingResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: Schema_String,
    imageUid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ContainerFindingResource" }),
);

export type ContainerFindingResource = typeof ContainerFindingResource.Type;

export const IamInstanceProfileV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "IamInstanceProfileV2" }),
);

export type IamInstanceProfileV2 = typeof IamInstanceProfileV2.Type;

export const AutoscalingAutoScalingGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ec2InstanceUids: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ).check(isMinLength(0), isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "AutoscalingAutoScalingGroup" }),
);

export type AutoscalingAutoScalingGroup =
  typeof AutoscalingAutoScalingGroup.Type;

export const Ec2LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "Ec2LaunchTemplate" }),
);

export type Ec2LaunchTemplate = typeof Ec2LaunchTemplate.Type;

export const Ec2Vpc = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "Ec2Vpc" }),
);

export type Ec2Vpc = typeof Ec2Vpc.Type;

export const Ec2Image = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "Ec2Image" }),
);

export type Ec2Image = typeof Ec2Image.Type;

export const CloudformationStack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "CloudformationStack" }),
);

export type CloudformationStack = typeof CloudformationStack.Type;

export const NetworkDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkDirection" }),
);

export type NetworkDirection = typeof NetworkDirection.Type;

export const ActivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActivityType" }),
);

export type ActivityType = typeof ActivityType.Type;

export const ApiCall = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    service: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    error: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    userAgent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ApiCall" }),
);

export type ApiCall = typeof ApiCall.Type;

export const ProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileType" }),
);

export type ProfileType = typeof ProfileType.Type;

export const ProfileSubtype = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileSubtype" }),
);

export type ProfileSubtype = typeof ProfileSubtype.Type;

export const Observations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    number: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "Observations" }),
);

export type Observations = typeof Observations.Type;

export const PublicAccessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PublicAccessStatus" }),
);

export type PublicAccessStatus = typeof PublicAccessStatus.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof ClusterStatus.Type;

export const KubernetesResourcesTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KubernetesResourcesTypes" }),
);

export type KubernetesResourcesTypes = typeof KubernetesResourcesTypes.Type;

export const EcsClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcsClusterStatus" }),
);

export type EcsClusterStatus = typeof EcsClusterStatus.Type;

export const EcsLaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcsLaunchType" }),
);

export type EcsLaunchType = typeof EcsLaunchType.Type;

export const PublicAclIgnoreBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PublicAclIgnoreBehavior" }),
);

export type PublicAclIgnoreBehavior = typeof PublicAclIgnoreBehavior.Type;

export const PublicBucketRestrictBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PublicBucketRestrictBehavior" }),
);

export type PublicBucketRestrictBehavior =
  typeof PublicBucketRestrictBehavior.Type;

export const CreateCustomDetectionRuleOrgConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      includeAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
          ).check(isMinLength(0), isMaxLength(50000)),
        ),
      ),
      excludeAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
          ).check(isMinLength(0), isMaxLength(50000)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
    }),
  );

export type CreateCustomDetectionRuleOrgConfigurationRequest =
  typeof CreateCustomDetectionRuleOrgConfigurationRequest.Type;

export const DeleteCustomDetectionRuleOrgConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      Mode: AssociationMode,
    }),
  );

export type DeleteCustomDetectionRuleOrgConfigurationRequest =
  typeof DeleteCustomDetectionRuleOrgConfigurationRequest.Type;

export const GetCustomDetectionRuleOrgConfigurationRequest =
  DeleteCustomDetectionRuleOrgConfigurationRequest;

export type GetCustomDetectionRuleOrgConfigurationRequest =
  typeof GetCustomDetectionRuleOrgConfigurationRequest.Type;

export const ListCustomDetectionRuleAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      RuleId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      Mode: optionalKey(optionalRestJsonMember(AssociationMode)),
    }),
  );

export type ListCustomDetectionRuleAssociationsRequest =
  typeof ListCustomDetectionRuleAssociationsRequest.Type;

export const UpdateCustomDetectionRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      AssociationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_4,
      ),
      mode: AssociationMode,
    }),
  );

export type UpdateCustomDetectionRuleAssociationRequest =
  typeof UpdateCustomDetectionRuleAssociationRequest.Type;

export const UpdateCustomDetectionRuleOrgConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RuleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      includeAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
          ).check(isMinLength(0), isMaxLength(50000)),
        ),
      ),
      excludeAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
          ).check(isMinLength(0), isMaxLength(50000)),
        ),
      ),
    }),
  );

export type UpdateCustomDetectionRuleOrgConfigurationRequest =
  typeof UpdateCustomDetectionRuleOrgConfigurationRequest.Type;

export const AssociationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    ruleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    accountId: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
    mode: AssociationMode,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    expiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssociationDetail" }),
);

export type AssociationDetail = typeof AssociationDetail.Type;

export const AssociationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    ruleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    mode: AssociationMode,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    expiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssociationSummary" }),
);

export type AssociationSummary = typeof AssociationSummary.Type;

export const CreateCustomDetectionRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCustomDetectionRuleAssociationRequest =
  typeof CreateCustomDetectionRuleAssociationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_6),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    format: IpSetFormat,
    location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    activate: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    expectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
  }),
);

export type CreateIPSetRequest = typeof CreateIPSetRequest.Type;

export const CreateMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    accountDetails: Schema_Array(AccountDetail).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }),
);

export type CreateMembersRequest = typeof CreateMembersRequest.Type;

export const CreateMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      unprocessedAccounts: Schema_Array(UnprocessedAccount).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    }),
);

export type CreateMembersResponseContent =
  typeof CreateMembersResponseContent.Type;

export const DeclineInvitationsResponseContent = CreateMembersResponseContent;

export type DeclineInvitationsResponseContent =
  typeof DeclineInvitationsResponseContent.Type;

export const DeleteInvitationsResponseContent = CreateMembersResponseContent;

export type DeleteInvitationsResponseContent =
  typeof DeleteInvitationsResponseContent.Type;

export const DeleteMembersResponseContent = CreateMembersResponseContent;

export type DeleteMembersResponseContent =
  typeof DeleteMembersResponseContent.Type;

export const DisassociateMembersResponseContent = CreateMembersResponseContent;

export type DisassociateMembersResponseContent =
  typeof DisassociateMembersResponseContent.Type;

export const InviteMembersResponseContent = CreateMembersResponseContent;

export type InviteMembersResponseContent =
  typeof InviteMembersResponseContent.Type;

export const StartMonitoringMembersResponseContent =
  CreateMembersResponseContent;

export type StartMonitoringMembersResponseContent =
  typeof StartMonitoringMembersResponseContent.Type;

export const StopMonitoringMembersResponseContent =
  CreateMembersResponseContent;

export type StopMonitoringMembersResponseContent =
  typeof StopMonitoringMembersResponseContent.Type;

export const UpdateMemberDetectorsResponseContent =
  CreateMembersResponseContent;

export type UpdateMemberDetectorsResponseContent =
  typeof UpdateMemberDetectorsResponseContent.Type;

export const CreatePublishingDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      destinationType: DestinationType,
      destinationProperties: DestinationProperties,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreatePublishingDestinationRequest =
  typeof CreatePublishingDestinationRequest.Type;

export const UpdatePublishingDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      DestinationId: Schema_String,
      destinationProperties: optionalKey(
        optionalRestJsonMember(DestinationProperties),
      ),
    }),
  );

export type UpdatePublishingDestinationRequest =
  typeof UpdatePublishingDestinationRequest.Type;

export const CreateThreatEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      format: ThreatEntitySetFormat,
      location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: Schema_Boolean,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateThreatEntitySetRequest =
  typeof CreateThreatEntitySetRequest.Type;

export const CreateThreatIntelSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      format: ThreatIntelSetFormat,
      location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      activate: Schema_Boolean,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
        ),
      ),
    }),
);

export type CreateThreatIntelSetRequest =
  typeof CreateThreatIntelSetRequest.Type;

export const CreateTrustedEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      format: TrustedEntitySetFormat,
      location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: Schema_Boolean,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateTrustedEntitySetRequest =
  typeof CreateTrustedEntitySetRequest.Type;

export const DescribePublishingDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinationId: Schema_String,
      destinationType: DestinationType,
      status: PublishingStatus,
      publishingFailureStartTimestamp: Schema_Number.check(Schema_isFinite()),
      destinationProperties: DestinationProperties,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribePublishingDestinationResponseContent =
  typeof DescribePublishingDestinationResponseContent.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationId: Schema_String,
    destinationType: DestinationType,
    status: PublishingStatus,
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const GetAdministratorAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      administrator: Administrator,
    }),
  );

export type GetAdministratorAccountResponseContent =
  typeof GetAdministratorAccountResponseContent.Type;

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeName: optionalKey(optionalRestJsonMember(Schema_String)),
    orderBy: optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = typeof SortCriteria.Type;

export const GetIPSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    format: IpSetFormat,
    location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    status: IpSetStatus,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    expectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
  }),
);

export type GetIPSetResponseContent = typeof GetIPSetResponseContent.Type;

export const GetInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    InvestigationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    SummaryFormat: optionalKey(optionalRestJsonMember(SummaryFormat)),
  }),
);

export type GetInvestigationRequest = typeof GetInvestigationRequest.Type;

export const GetMasterAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      master: Master,
    }),
);

export type GetMasterAccountResponseContent =
  typeof GetMasterAccountResponseContent.Type;

export const GetMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    members: Schema_Array(Member).check(isMinLength(0), isMaxLength(50)),
    unprocessedAccounts: Schema_Array(UnprocessedAccount).check(
      isMinLength(0),
      isMaxLength(50),
    ),
  }),
);

export type GetMembersResponseContent = typeof GetMembersResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    members: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Member).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const GetThreatEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      format: ThreatEntitySetFormat,
      location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      status: ThreatEntitySetStatus,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorDetails: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetThreatEntitySetResponseContent =
  typeof GetThreatEntitySetResponseContent.Type;

export const GetThreatIntelSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      format: ThreatIntelSetFormat,
      location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      status: ThreatIntelSetStatus,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
        ),
      ),
    }),
  );

export type GetThreatIntelSetResponseContent =
  typeof GetThreatIntelSetResponseContent.Type;

export const GetTrustedEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      format: TrustedEntitySetFormat,
      location: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      expectedBucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      status: TrustedEntitySetStatus,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorDetails: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetTrustedEntitySetResponseContent =
  typeof GetTrustedEntitySetResponseContent.Type;

export const ListCustomDetectionRuleOrgConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Status: optionalKey(
        optionalRestJsonMember(DetectionRuleConfigurationStatus),
      ),
    }),
  );

export type ListCustomDetectionRuleOrgConfigurationsRequest =
  typeof ListCustomDetectionRuleOrgConfigurationsRequest.Type;

export const DetectionRuleOrgConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ruleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      status: DetectionRuleConfigurationStatus,
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      includeAccountIds: Schema_Array(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ).check(isMinLength(0), isMaxLength(50000)),
      excludeAccountIds: Schema_Array(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ).check(isMinLength(0), isMaxLength(50000)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      expiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleOrgConfiguration" }),
);

export type DetectionRuleOrgConfiguration =
  typeof DetectionRuleOrgConfiguration.Type;

export const DetectionRuleOrgConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      status: DetectionRuleConfigurationStatus,
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      expiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleOrgConfigurationSummary" }),
  );

export type DetectionRuleOrgConfigurationSummary =
  typeof DetectionRuleOrgConfigurationSummary.Type;

export const ListInvestigationRecordsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      investigationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      recordTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecordType).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type ListInvestigationRecordsRequest =
  typeof ListInvestigationRecordsRequest.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      invitations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Invitation).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const ListMalwareProtectionPlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      malwareProtectionPlans: optionalKey(
        optionalRestJsonMember(Schema_Array(MalwareProtectionPlanSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMalwareProtectionPlansResponseContent =
  typeof ListMalwareProtectionPlansResponseContent.Type;

export const SendObjectMalwareScanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3Object: optionalKey(
        optionalRestJsonMember(S3ObjectForSendObjectMalwareScan),
      ),
    }),
);

export type SendObjectMalwareScanRequest =
  typeof SendObjectMalwareScanRequest.Type;

export const UpdateFindingsFeedbackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      findingIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ).check(isMinLength(0), isMaxLength(50)),
      feedback: Feedback,
      comments: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
);

export type UpdateFindingsFeedbackRequest =
  typeof UpdateFindingsFeedbackRequest.Type;

export const CreateProtectedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Bucket: optionalKey(optionalRestJsonMember(CreateS3BucketResource)),
  }).annotate({ identifier: "CreateProtectedResource" }),
);

export type CreateProtectedResource = typeof CreateProtectedResource.Type;

export const EbsVolumeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scannedVolumeDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeDetail)),
    ),
    skippedVolumeDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeDetail)),
    ),
  }).annotate({ identifier: "EbsVolumeDetails" }),
);

export type EbsVolumeDetails = typeof EbsVolumeDetails.Type;

export const CoverageStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    countByResourceType: optionalKey(
      optionalRestJsonMember(CountByResourceType),
    ),
    countByCoverageStatus: optionalKey(
      optionalRestJsonMember(CountByCoverageStatus),
    ),
  }).annotate({ identifier: "CoverageStatistics" }),
);

export type CoverageStatistics = typeof CoverageStatistics.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    description: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    severity: DetectionRuleSeverity,
    dataSource: DetectionRuleDataSource,
    tactic: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    technique: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    service: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    language: optionalKey(optionalRestJsonMember(RuleLanguage)),
    schema: optionalKey(optionalRestJsonMember(RuleSchema)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const FindingStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    countBySeverity: optionalKey(optionalRestJsonMember(CountBySeverity)),
    groupedByAccount: optionalKey(
      optionalRestJsonMember(Schema_Array(AccountStatistics)),
    ),
    groupedByDate: optionalKey(
      optionalRestJsonMember(Schema_Array(DateStatistics)),
    ),
    groupedByFindingType: optionalKey(
      optionalRestJsonMember(Schema_Array(FindingTypeStatistics)),
    ),
    groupedByResource: optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceStatistics)),
    ),
    groupedBySeverity: optionalKey(
      optionalRestJsonMember(Schema_Array(SeverityStatistics)),
    ),
  }).annotate({ identifier: "FindingStatistics" }),
);

export type FindingStatistics = typeof FindingStatistics.Type;

export const RepresentativeFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    findingCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    riskLevel: optionalKey(optionalRestJsonMember(RiskLevel)),
    riskRationale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "RepresentativeFinding" }),
);

export type RepresentativeFinding = typeof RepresentativeFinding.Type;

export const MemberAccountRanking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rank: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    findingCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    riskLevel: optionalKey(optionalRestJsonMember(RiskLevel)),
    riskRationale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "MemberAccountRanking" }),
);

export type MemberAccountRanking = typeof MemberAccountRanking.Type;

export const MalwareScan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(MalwareProtectionResourceType),
    ),
    scanId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    scanStatus: optionalKey(
      optionalRestJsonMember(MalwareProtectionScanStatus),
    ),
    scanResultStatus: optionalKey(optionalRestJsonMember(ScanResultStatus)),
    scanType: optionalKey(optionalRestJsonMember(MalwareProtectionScanType)),
    scanStartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanCompletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MalwareScan" }),
);

export type MalwareScan = typeof MalwareScan.Type;

export const UsageCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    dataSources: optionalKey(optionalRestJsonMember(Schema_Array(DataSource))),
    resources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    features: optionalKey(optionalRestJsonMember(Schema_Array(UsageFeature))),
  }).annotate({ identifier: "UsageCriteria" }),
);

export type UsageCriteria = typeof UsageCriteria.Type;

export const CoverageSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeName: optionalKey(optionalRestJsonMember(CoverageSortKey)),
    orderBy: optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "CoverageSortCriteria" }),
);

export type CoverageSortCriteria = typeof CoverageSortCriteria.Type;

export const DetectionRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: FilterFieldName,
    values: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_10,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
    condition: optionalKey(
      optionalRestJsonMember(DetectionRuleFilterCondition),
    ),
  }).annotate({ identifier: "DetectionRuleFilter" }),
);

export type DetectionRuleFilter = typeof DetectionRuleFilter.Type;

export const InvestigationSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeName: optionalKey(optionalRestJsonMember(InvestigationSortField)),
    orderBy: optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "InvestigationSortCriteria" }),
);

export type InvestigationSortCriteria = typeof InvestigationSortCriteria.Type;

export const InvestigationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investigationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(InvestigationStatus)),
    triggerPrompt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    riskLevel: optionalKey(optionalRestJsonMember(RiskLevel)),
    confidence: optionalKey(optionalRestJsonMember(Confidence)),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    investigationType: optionalKey(optionalRestJsonMember(InvestigationType)),
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    adminAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InvestigationSummary" }),
);

export type InvestigationSummary = typeof InvestigationSummary.Type;

export const AdminAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adminAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    adminStatus: optionalKey(optionalRestJsonMember(AdminStatus)),
  }).annotate({ identifier: "AdminAccount" }),
);

export type AdminAccount = typeof AdminAccount.Type;

export const UpdateProtectedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Bucket: optionalKey(optionalRestJsonMember(UpdateS3BucketResource)),
  }).annotate({ identifier: "UpdateProtectedResource" }),
);

export type UpdateProtectedResource = typeof UpdateProtectedResource.Type;

export const KubernetesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    auditLogs: KubernetesAuditLogsConfiguration,
  }).annotate({ identifier: "KubernetesConfiguration" }),
);

export type KubernetesConfiguration = typeof KubernetesConfiguration.Type;

export const MalwareProtectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanEc2InstanceWithFindings: optionalKey(
        optionalRestJsonMember(ScanEc2InstanceWithFindings),
      ),
    }).annotate({ identifier: "MalwareProtectionConfiguration" }),
);

export type MalwareProtectionConfiguration =
  typeof MalwareProtectionConfiguration.Type;

export const DetectorAdditionalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(FeatureAdditionalConfiguration)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
    }).annotate({ identifier: "DetectorAdditionalConfiguration" }),
);

export type DetectorAdditionalConfiguration =
  typeof DetectorAdditionalConfiguration.Type;

export const DetectorAdditionalConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(FeatureAdditionalConfiguration)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      managedBy: optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "DetectorAdditionalConfigurationResult" }),
  );

export type DetectorAdditionalConfigurationResult =
  typeof DetectorAdditionalConfigurationResult.Type;

export const Criterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Condition).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Criterion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Criterion = typeof Criterion.Type;

export const MalwareProtectionPlanTaggingAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanTaggingActionStatus),
      ),
    }).annotate({ identifier: "MalwareProtectionPlanTaggingAction" }),
  );

export type MalwareProtectionPlanTaggingAction =
  typeof MalwareProtectionPlanTaggingAction.Type;

export const FilterCriterion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    criterionKey: optionalKey(optionalRestJsonMember(CriterionKey)),
    filterCondition: optionalKey(optionalRestJsonMember(FilterCondition)),
  }).annotate({ identifier: "FilterCriterion" }),
);

export type FilterCriterion = typeof FilterCriterion.Type;

export const TriggerDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardDutyFindingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    triggerType: optionalKey(optionalRestJsonMember(TriggerType)),
  }).annotate({ identifier: "TriggerDetails" }),
);

export type TriggerDetails = typeof TriggerDetails.Type;

export const MalwareProtectionFindingsScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      triggerType: optionalKey(optionalRestJsonMember(TriggerType)),
      incrementalScanDetails: optionalKey(
        optionalRestJsonMember(IncrementalScanDetails),
      ),
    }).annotate({ identifier: "MalwareProtectionFindingsScanConfiguration" }),
  );

export type MalwareProtectionFindingsScanConfiguration =
  typeof MalwareProtectionFindingsScanConfiguration.Type;

export const ScanResultDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanResult: optionalKey(optionalRestJsonMember(ScanResult)),
  }).annotate({ identifier: "ScanResultDetails" }),
);

export type ScanResultDetails = typeof ScanResultDetails.Type;

export const OrganizationKubernetesConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      auditLogs: OrganizationKubernetesAuditLogsConfigurationResult,
    }).annotate({ identifier: "OrganizationKubernetesConfigurationResult" }),
  );

export type OrganizationKubernetesConfigurationResult =
  typeof OrganizationKubernetesConfigurationResult.Type;

export const OrganizationAdditionalConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      autoEnable: optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
    }).annotate({ identifier: "OrganizationAdditionalConfigurationResult" }),
  );

export type OrganizationAdditionalConfigurationResult =
  typeof OrganizationAdditionalConfigurationResult.Type;

export const MemberAdditionalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
    }).annotate({ identifier: "MemberAdditionalConfiguration" }),
);

export type MemberAdditionalConfiguration =
  typeof MemberAdditionalConfiguration.Type;

export const OrganizationAdditionalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      autoEnable: optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
    }).annotate({ identifier: "OrganizationAdditionalConfiguration" }),
  );

export type OrganizationAdditionalConfiguration =
  typeof OrganizationAdditionalConfiguration.Type;

export const MemberAdditionalConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      managedBy: optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "MemberAdditionalConfigurationResult" }),
  );

export type MemberAdditionalConfigurationResult =
  typeof MemberAdditionalConfigurationResult.Type;

export const OrganizationFeatureStatisticsAdditionalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      enabledAccountsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "OrganizationFeatureStatisticsAdditionalConfiguration",
    }),
  );

export type OrganizationFeatureStatisticsAdditionalConfiguration =
  typeof OrganizationFeatureStatisticsAdditionalConfiguration.Type;

export const CoverageFilterCriterion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    criterionKey: optionalKey(
      optionalRestJsonMember(CoverageFilterCriterionKey),
    ),
    filterCondition: optionalKey(
      optionalRestJsonMember(CoverageFilterCondition),
    ),
  }).annotate({ identifier: "CoverageFilterCriterion" }),
);

export type CoverageFilterCriterion = typeof CoverageFilterCriterion.Type;

export const CloudTrailConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: DataSourceStatus,
    }).annotate({ identifier: "CloudTrailConfigurationResult" }),
);

export type CloudTrailConfigurationResult =
  typeof CloudTrailConfigurationResult.Type;

export const DNSLogsConfigurationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: DataSourceStatus,
  }).annotate({ identifier: "DNSLogsConfigurationResult" }),
);

export type DNSLogsConfigurationResult = typeof DNSLogsConfigurationResult.Type;

export const FlowLogsConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: DataSourceStatus,
    }).annotate({ identifier: "FlowLogsConfigurationResult" }),
);

export type FlowLogsConfigurationResult =
  typeof FlowLogsConfigurationResult.Type;

export const S3LogsConfigurationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: DataSourceStatus,
  }).annotate({ identifier: "S3LogsConfigurationResult" }),
);

export type S3LogsConfigurationResult = typeof S3LogsConfigurationResult.Type;

export const KubernetesAuditLogsConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: DataSourceStatus,
    }).annotate({ identifier: "KubernetesAuditLogsConfigurationResult" }),
  );

export type KubernetesAuditLogsConfigurationResult =
  typeof KubernetesAuditLogsConfigurationResult.Type;

export const EbsVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(DataSourceStatus)),
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EbsVolumesResult" }),
);

export type EbsVolumesResult = typeof EbsVolumesResult.Type;

export const InvestigationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String,
    product: Product,
  }).annotate({ identifier: "InvestigationMetadata" }),
);

export type InvestigationMetadata = typeof InvestigationMetadata.Type;

export const CloudDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    provider: CloudProvider,
    region: Schema_String,
    account: Schema_String,
  }).annotate({ identifier: "CloudDetails" }),
);

export type CloudDetails = typeof CloudDetails.Type;

export const InvestigationScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investigationType: optionalKey(optionalRestJsonMember(InvestigationType)),
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    adminAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    queryTimeWindow: optionalKey(optionalRestJsonMember(QueryTimeWindow)),
  }).annotate({ identifier: "InvestigationScope" }),
);

export type InvestigationScope = typeof InvestigationScope.Type;

export const ScannedResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ebsVolume: optionalKey(optionalRestJsonMember(VolumeDetail)),
    ebsSnapshot: optionalKey(optionalRestJsonMember(EbsSnapshot)),
  }).annotate({ identifier: "ScannedResourceDetails" }),
);

export type ScannedResourceDetails = typeof ScannedResourceDetails.Type;

export const ScanConfigurationRecoveryPoint = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      backupVaultName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      continuousScanDetails: optionalKey(
        optionalRestJsonMember(ScanConfigurationContinuousScanDetails),
      ),
    }).annotate({ identifier: "ScanConfigurationRecoveryPoint" }),
);

export type ScanConfigurationRecoveryPoint =
  typeof ScanConfigurationRecoveryPoint.Type;

export const RecoveryPointDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPointArn: optionalKey(optionalRestJsonMember(Schema_String)),
    backupVaultName: optionalKey(optionalRestJsonMember(Schema_String)),
    continuousScanDetails: optionalKey(
      optionalRestJsonMember(ScanConfigurationContinuousScanDetails),
    ),
  }).annotate({ identifier: "RecoveryPointDetails" }),
);

export type RecoveryPointDetails = typeof RecoveryPointDetails.Type;

export const KubernetesDataSourceFreeTrial = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      auditLogs: optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    }).annotate({ identifier: "KubernetesDataSourceFreeTrial" }),
);

export type KubernetesDataSourceFreeTrial =
  typeof KubernetesDataSourceFreeTrial.Type;

export const MalwareProtectionDataSourceFreeTrial =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanEc2InstanceWithFindings: optionalKey(
        optionalRestJsonMember(DataSourceFreeTrial),
      ),
    }).annotate({ identifier: "MalwareProtectionDataSourceFreeTrial" }),
  );

export type MalwareProtectionDataSourceFreeTrial =
  typeof MalwareProtectionDataSourceFreeTrial.Type;

export const FreeTrialFeatureConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(FreeTrialFeatureResult)),
      freeTrialDaysRemaining: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "FreeTrialFeatureConfigurationResult" }),
  );

export type FreeTrialFeatureConfigurationResult =
  typeof FreeTrialFeatureConfigurationResult.Type;

export const UsageAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    total: optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageAccountResult" }),
);

export type UsageAccountResult = typeof UsageAccountResult.Type;

export const UsageDataSourceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSource: optionalKey(optionalRestJsonMember(DataSource)),
    total: optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageDataSourceResult" }),
);

export type UsageDataSourceResult = typeof UsageDataSourceResult.Type;

export const UsageResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resource: optionalKey(optionalRestJsonMember(Schema_String)),
    total: optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageResourceResult" }),
);

export type UsageResourceResult = typeof UsageResourceResult.Type;

export const UsageFeatureResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feature: optionalKey(optionalRestJsonMember(UsageFeature)),
    total: optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageFeatureResult" }),
);

export type UsageFeatureResult = typeof UsageFeatureResult.Type;

export const UsageTopAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    total: optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageTopAccountResult" }),
);

export type UsageTopAccountResult = typeof UsageTopAccountResult.Type;

export const InvestigationCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, InvestigationFilterCondition).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "InvestigationCriterion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InvestigationCriterion = typeof InvestigationCriterion.Type;

export const ListMalwareScansFilterCriterion = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      criterionKey: optionalKey(
        optionalRestJsonMember(ListMalwareScansCriterionKey),
      ),
      filterCondition: optionalKey(optionalRestJsonMember(FilterCondition)),
    }).annotate({ identifier: "ListMalwareScansFilterCriterion" }),
);

export type ListMalwareScansFilterCriterion =
  typeof ListMalwareScansFilterCriterion.Type;

export const RecoveryPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    backupVaultName: Schema_String,
    continuousScanDetails: optionalKey(
      optionalRestJsonMember(ContinuousScanDetails),
    ),
  }).annotate({ identifier: "RecoveryPoint" }),
);

export type RecoveryPoint = typeof RecoveryPoint.Type;

export const OrganizationKubernetesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      auditLogs: OrganizationKubernetesAuditLogsConfiguration,
    }).annotate({ identifier: "OrganizationKubernetesConfiguration" }),
  );

export type OrganizationKubernetesConfiguration =
  typeof OrganizationKubernetesConfiguration.Type;

export const OrganizationScanEc2InstanceWithFindingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ebsVolumes: optionalKey(
        optionalRestJsonMember(OrganizationEbsVolumesResult),
      ),
    }).annotate({
      identifier: "OrganizationScanEc2InstanceWithFindingsResult",
    }),
  );

export type OrganizationScanEc2InstanceWithFindingsResult =
  typeof OrganizationScanEc2InstanceWithFindingsResult.Type;

export const DetectionRuleRuntimePlatforms = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      eks: optionalKey(optionalRestJsonMember(DetectionRuleEksRequirements)),
      ec2: optionalKey(optionalRestJsonMember(DetectionRuleEc2Requirements)),
      ecsFargate: optionalKey(
        optionalRestJsonMember(DetectionRuleEcsFargateRequirements),
      ),
    }).annotate({ identifier: "DetectionRuleRuntimePlatforms" }),
);

export type DetectionRuleRuntimePlatforms =
  typeof DetectionRuleRuntimePlatforms.Type;

export const EksClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EksClusterDetails" }),
);

export type EksClusterDetails = typeof EksClusterDetails.Type;

export const RdsDbInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbInstanceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    engine: optionalKey(optionalRestJsonMember(Schema_String)),
    engineVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    dbClusterIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    dbInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    dbiResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "RdsDbInstanceDetails" }),
);

export type RdsDbInstanceDetails = typeof RdsDbInstanceDetails.Type;

export const RdsLimitlessDbDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dbShardGroupIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    dbShardGroupResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    dbShardGroupArn: optionalKey(optionalRestJsonMember(Schema_String)),
    engine: optionalKey(optionalRestJsonMember(Schema_String)),
    engineVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    dbClusterIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "RdsLimitlessDbDetails" }),
);

export type RdsLimitlessDbDetails = typeof RdsLimitlessDbDetails.Type;

export const Ec2Instance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    imageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceState: optionalKey(optionalRestJsonMember(Schema_String)),
    IamInstanceProfile: optionalKey(optionalRestJsonMember(IamInstanceProfile)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    outpostArn: optionalKey(optionalRestJsonMember(Schema_String)),
    platform: optionalKey(optionalRestJsonMember(Schema_String)),
    productCodes: optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCode)),
    ),
    ec2NetworkInterfaceUids: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Ec2Instance" }),
);

export type Ec2Instance = typeof Ec2Instance.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerRuntime: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    image: optionalKey(optionalRestJsonMember(Schema_String)),
    imagePrefix: optionalKey(optionalRestJsonMember(Schema_String)),
    volumeMounts: optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeMount)),
    ),
    securityContext: optionalKey(optionalRestJsonMember(SecurityContext)),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const BedrockGuardrailResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8),
          schemaPattern_15,
        ),
      ),
    ),
    guardrailAction: optionalKey(optionalRestJsonMember(GuardrailAction)),
    guardrailSource: optionalKey(optionalRestJsonMember(GuardrailSource)),
  }).annotate({ identifier: "BedrockGuardrailResource" }),
);

export type BedrockGuardrailResource = typeof BedrockGuardrailResource.Type;

export const Evidence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    threatIntelligenceDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ThreatIntelligenceDetail)),
    ),
  }).annotate({ identifier: "Evidence" }),
);

export type Evidence = typeof Evidence.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    rationale: optionalKey(optionalRestJsonMember(Schema_String)),
    category: optionalKey(optionalRestJsonMember(RecommendationCategory)),
    priority: optionalKey(optionalRestJsonMember(ActionPriority)),
    cliCommands: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const ItemDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    itemPath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    hash: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalInfo: optionalKey(optionalRestJsonMember(AdditionalInfo)),
  }).annotate({ identifier: "ItemDetails" }),
);

export type ItemDetails = typeof ItemDetails.Type;

export const ScanCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mapEquals: Schema_Array(ScanConditionPair),
  }).annotate({ identifier: "ScanCondition" }),
);

export type ScanCondition = typeof ScanCondition.Type;

export const CoverageEksClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    coveredNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compatibleNodes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    addonDetails: optionalKey(optionalRestJsonMember(AddonDetails)),
    managementType: optionalKey(optionalRestJsonMember(ManagementType)),
  }).annotate({ identifier: "CoverageEksClusterDetails" }),
);

export type CoverageEksClusterDetails = typeof CoverageEksClusterDetails.Type;

export const FargateDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    managementType: optionalKey(optionalRestJsonMember(ManagementType)),
  }).annotate({ identifier: "FargateDetails" }),
);

export type FargateDetails = typeof FargateDetails.Type;

export const CoverageEc2InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    clusterArn: optionalKey(optionalRestJsonMember(Schema_String)),
    agentDetails: optionalKey(optionalRestJsonMember(AgentDetails)),
    managementType: optionalKey(optionalRestJsonMember(ManagementType)),
  }).annotate({ identifier: "CoverageEc2InstanceDetails" }),
);

export type CoverageEc2InstanceDetails = typeof CoverageEc2InstanceDetails.Type;

export const OrganizationScanEc2InstanceWithFindings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ebsVolumes: optionalKey(optionalRestJsonMember(OrganizationEbsVolumes)),
    }).annotate({ identifier: "OrganizationScanEc2InstanceWithFindings" }),
  );

export type OrganizationScanEc2InstanceWithFindings =
  typeof OrganizationScanEc2InstanceWithFindings.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipv6Addresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    networkInterfaceId: optionalKey(optionalRestJsonMember(Schema_String)),
    privateDnsName: optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpAddress: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    privateIpAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(PrivateIpAddressDetails)),
    ),
    publicDnsName: optionalKey(optionalRestJsonMember(Schema_String)),
    publicIp: optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroup)),
    ),
    subnetId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnetIds: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroup)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const Ec2NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipv6Addresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    privateIpAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(PrivateIpAddressDetails)),
    ),
    publicIp: optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroup)),
    ),
    subNetId: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Ec2NetworkInterface" }),
);

export type Ec2NetworkInterface = typeof Ec2NetworkInterface.Type;

export const KubernetesUserDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    username: optionalKey(optionalRestJsonMember(Schema_String)),
    uid: optionalKey(optionalRestJsonMember(Schema_String)),
    groups: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    sessionName: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    impersonatedUser: optionalKey(optionalRestJsonMember(ImpersonatedUser)),
  }).annotate({ identifier: "KubernetesUserDetails" }),
);

export type KubernetesUserDetails = typeof KubernetesUserDetails.Type;

export const ContentPolicyFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(ContentPolicyFilterType)),
    confidence: optionalKey(optionalRestJsonMember(ConfidenceLevel)),
    action: optionalKey(optionalRestJsonMember(ContentPolicyFilterAction)),
  }).annotate({ identifier: "ContentPolicyFilter" }),
);

export type ContentPolicyFilter = typeof ContentPolicyFilter.Type;

export const ProcessDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    executablePath: optionalKey(optionalRestJsonMember(Schema_String)),
    executableSha256: optionalKey(optionalRestJsonMember(Schema_String)),
    namespacePid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pwd: optionalKey(optionalRestJsonMember(Schema_String)),
    pid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    uuid: optionalKey(optionalRestJsonMember(Schema_String)),
    parentUuid: optionalKey(optionalRestJsonMember(Schema_String)),
    user: optionalKey(optionalRestJsonMember(Schema_String)),
    userId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    euid: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lineage: optionalKey(optionalRestJsonMember(Schema_Array(LineageObject))),
  }).annotate({ identifier: "ProcessDetails" }),
);

export type ProcessDetails = typeof ProcessDetails.Type;

export const FindingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    severityBreakdown: optionalKey(optionalRestJsonMember(SeverityBreakdown)),
    topFindingTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingTypeCount).check(isMaxLength(50)),
      ),
    ),
    byTimeWindow: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeWindowGroup).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "FindingsSummary" }),
);

export type FindingsSummary = typeof FindingsSummary.Type;

export const OrganizationFindingsSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      totalFindings: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      severityBreakdown: optionalKey(optionalRestJsonMember(SeverityBreakdown)),
      topFindingTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingTypeCount).check(isMaxLength(50)),
        ),
      ),
      byTimeWindow: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TimeWindowGroup).check(isMaxLength(100)),
        ),
      ),
      totalAccountCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      affectedAccountCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "OrganizationFindingsSummary" }),
);

export type OrganizationFindingsSummary =
  typeof OrganizationFindingsSummary.Type;

export const AccountAffectedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(InvestigationResourceType)),
    findingCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AccountAffectedResource" }),
);

export type AccountAffectedResource = typeof AccountAffectedResource.Type;

export const AffectedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(InvestigationResourceType)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AffectedResource" }),
);

export type AffectedResource = typeof AffectedResource.Type;

export const InvestigationIndicator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
    type: optionalKey(optionalRestJsonMember(InvestigationIndicatorType)),
  }).annotate({ identifier: "InvestigationIndicator" }),
);

export type InvestigationIndicator = typeof InvestigationIndicator.Type;

export const InvestigationThreatAssessment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reputation: optionalKey(optionalRestJsonMember(Reputation)),
      threatConfidence: optionalKey(optionalRestJsonMember(ThreatConfidence)),
      classification: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      assessment: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      authenticationContext: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      rdsControlPlaneActivity: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      ipAccountActivity: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      credentialCompromise: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
    }).annotate({ identifier: "InvestigationThreatAssessment" }),
);

export type InvestigationThreatAssessment =
  typeof InvestigationThreatAssessment.Type;

export const Process = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uuid: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    path: optionalKey(optionalRestJsonMember(Schema_String)),
    parentUuid: optionalKey(optionalRestJsonMember(Schema_String)),
    findings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingReference).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "Process" }),
);

export type Process = typeof Process.Type;

export const FindingDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    severity: optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    activityWindow: optionalKey(optionalRestJsonMember(ActivityWindow)),
  }).annotate({ identifier: "FindingDetail" }),
);

export type FindingDetail = typeof FindingDetail.Type;

export const NetworkActivity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocol: optionalKey(optionalRestJsonMember(Schema_String)),
    direction: optionalKey(optionalRestJsonMember(Schema_String)),
    method: optionalKey(optionalRestJsonMember(Schema_String)),
    blocked: optionalKey(optionalRestJsonMember(Schema_String)),
    platform: optionalKey(optionalRestJsonMember(Schema_String)),
    ports: optionalKey(optionalRestJsonMember(NetworkPorts)),
    traffic: optionalKey(optionalRestJsonMember(NetworkTraffic)),
    anomaly: optionalKey(optionalRestJsonMember(NetworkAnomaly)),
    dns: optionalKey(optionalRestJsonMember(DnsContext)),
    counts: optionalKey(optionalRestJsonMember(NetworkCounts)),
    enrichment: optionalKey(optionalRestJsonMember(Enrichment)),
  }).annotate({ identifier: "NetworkActivity" }),
);

export type NetworkActivity = typeof NetworkActivity.Type;

export const RdsLoginActivity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outcome: optionalKey(optionalRestJsonMember(Schema_String)),
    rate: optionalKey(optionalRestJsonMember(Schema_String)),
    anomalyContext: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    loginCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    activityWindow: optionalKey(optionalRestJsonMember(ActivityWindow)),
    enrichment: optionalKey(optionalRestJsonMember(Enrichment)),
  }).annotate({ identifier: "RdsLoginActivity" }),
);

export type RdsLoginActivity = typeof RdsLoginActivity.Type;

export const S3Activity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    api: optionalKey(optionalRestJsonMember(Schema_String)),
    affectedBucket: optionalKey(optionalRestJsonMember(Schema_String)),
    otherS3Activity: optionalKey(optionalRestJsonMember(Schema_String)),
    nonS3Activity: optionalKey(optionalRestJsonMember(Schema_String)),
    sessionAssessment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    eventCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    actor: optionalKey(optionalRestJsonMember(InvestigationActor)),
    sourceIp: optionalKey(optionalRestJsonMember(Schema_String)),
    enrichment: optionalKey(optionalRestJsonMember(Enrichment)),
    activityWindow: optionalKey(optionalRestJsonMember(ActivityWindow)),
  }).annotate({ identifier: "S3Activity" }),
);

export type S3Activity = typeof S3Activity.Type;

export const KubernetesActivity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiCall: optionalKey(optionalRestJsonMember(KubernetesApiCall)),
    anomaly: optionalKey(optionalRestJsonMember(KubernetesAnomaly)),
    workload: optionalKey(
      optionalRestJsonMember(InvestigationKubernetesWorkload),
    ),
    enrichment: optionalKey(optionalRestJsonMember(Enrichment)),
  }).annotate({ identifier: "KubernetesActivity" }),
);

export type KubernetesActivity = typeof KubernetesActivity.Type;

export const InvestigationMalwareScan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanId: optionalKey(optionalRestJsonMember(Schema_String)),
    scanType: optionalKey(optionalRestJsonMember(MalwareProtectionScanType)),
    scanCategory: optionalKey(optionalRestJsonMember(ScanCategory)),
    triggerFindingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    engineSources: optionalKey(optionalRestJsonMember(Schema_String)),
    scanStartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanCompletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    filesScanned: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    gigabytesScanned: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    volumesScanned: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    infectedFileCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    highestSeverity: optionalKey(optionalRestJsonMember(Schema_String)),
    highestSeverityThreatName: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    uniqueThreatCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    totalInfectedItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    threats: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MalwareThreat).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "InvestigationMalwareScan" }),
);

export type InvestigationMalwareScan = typeof InvestigationMalwareScan.Type;

export const InvestigationDetectorFeatureConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(InvestigationDetectorFeature)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "InvestigationDetectorFeatureConfiguration" }),
  );

export type InvestigationDetectorFeatureConfiguration =
  typeof InvestigationDetectorFeatureConfiguration.Type;

export const ProtectionPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(InvestigationDetectorFeature)),
    status: optionalKey(optionalRestJsonMember(FeatureStatus)),
  }).annotate({ identifier: "ProtectionPlan" }),
);

export type ProtectionPlan = typeof ProtectionPlan.Type;

export const RuntimeSignals = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    signalGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SignalGroup).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    keyObservation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "RuntimeSignals" }),
);

export type RuntimeSignals = typeof RuntimeSignals.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    hostPath: optionalKey(optionalRestJsonMember(HostPath)),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = typeof Volume.Type;

export const RemoteIpDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    city: optionalKey(optionalRestJsonMember(City)),
    country: optionalKey(optionalRestJsonMember(Country)),
    geoLocation: optionalKey(optionalRestJsonMember(GeoLocation)),
    ipAddressV4: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ipAddressV6: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    organization: optionalKey(optionalRestJsonMember(Organization)),
  }).annotate({ identifier: "RemoteIpDetails" }),
);

export type RemoteIpDetails = typeof RemoteIpDetails.Type;

export const Indicator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: IndicatorType,
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(isMinLength(1), isMaxLength(400)),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Indicator" }),
);

export type Indicator = typeof Indicator.Type;

export const Attack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tactic: optionalKey(optionalRestJsonMember(ThreatReference)),
    technique: optionalKey(optionalRestJsonMember(ThreatReference)),
    findings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingReference).check(isMaxLength(100)),
      ),
    ),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Attack" }),
);

export type Attack = typeof Attack.Type;

export const TechniqueCoverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    technique: optionalKey(optionalRestJsonMember(ThreatReference)),
    findingCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    findingTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "TechniqueCoverage" }),
);

export type TechniqueCoverage = typeof TechniqueCoverage.Type;

export const FetchCriterion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    condition: FetchCriterionCondition,
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "FetchCriterion" }),
);

export type FetchCriterion = typeof FetchCriterion.Type;

export const Trend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    granularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    byTimeWindow: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TimeWindowGroup).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "Trend" }),
);

export type Trend = typeof Trend.Type;

export const Baseline = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalFindings: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    baselineFindings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingTypeClassification).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    anomalousFindings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingTypeClassification).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "Baseline" }),
);

export type Baseline = typeof Baseline.Type;

export const InvestigationResourceData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2Instance: optionalKey(optionalRestJsonMember(InvestigationEc2Instance)),
    lambdaFunction: optionalKey(optionalRestJsonMember(LambdaFunction)),
    rdsDbInstance: optionalKey(optionalRestJsonMember(RdsDbInstance)),
    rdsDbUser: optionalKey(optionalRestJsonMember(RdsDbUser)),
    eksCluster: optionalKey(optionalRestJsonMember(InvestigationEksCluster)),
    ecsCluster: optionalKey(optionalRestJsonMember(InvestigationEcsCluster)),
  }).annotate({ identifier: "InvestigationResourceData" }),
);

export type InvestigationResourceData = typeof InvestigationResourceData.Type;

export const ObservedFindingType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    severityMax: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    sharedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SharedResource).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "ObservedFindingType" }),
);

export type ObservedFindingType = typeof ObservedFindingType.Type;

export const CorrelatedFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    severityMax: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    correlationReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CorrelationReason).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    findingIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    sharedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SharedResource).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    sharedBehaviors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SharedBehavior).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "CorrelatedFinding" }),
);

export type CorrelatedFinding = typeof CorrelatedFinding.Type;

export const BucketLevelPermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessControlList: optionalKey(optionalRestJsonMember(AccessControlList)),
    bucketPolicy: optionalKey(optionalRestJsonMember(BucketPolicy)),
    blockPublicAccess: optionalKey(optionalRestJsonMember(BlockPublicAccess)),
  }).annotate({ identifier: "BucketLevelPermissions" }),
);

export type BucketLevelPermissions = typeof BucketLevelPermissions.Type;

export const AccountLevelPermissions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blockPublicAccess: optionalKey(optionalRestJsonMember(BlockPublicAccess)),
  }).annotate({ identifier: "AccountLevelPermissions" }),
);

export type AccountLevelPermissions = typeof AccountLevelPermissions.Type;

export const ScanThreatName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    severity: optionalKey(optionalRestJsonMember(Schema_String)),
    itemCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    filePaths: optionalKey(optionalRestJsonMember(Schema_Array(ScanFilePath))),
  }).annotate({ identifier: "ScanThreatName" }),
);

export type ScanThreatName = typeof ScanThreatName.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    uid: Schema_String,
    type: Schema_String,
    credentialUid: optionalKey(optionalRestJsonMember(Schema_String)),
    account: optionalKey(optionalRestJsonMember(Account)),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: optionalKey(optionalRestJsonMember(Schema_String)),
    mfaStatus: optionalKey(optionalRestJsonMember(MfaStatus)),
    createdTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    issuer: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const NetworkConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    direction: NetworkDirection,
  }).annotate({ identifier: "NetworkConnection" }),
);

export type NetworkConnection = typeof NetworkConnection.Type;

export const Activity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ActivityType,
    api: optionalKey(optionalRestJsonMember(ApiCall)),
  }).annotate({ identifier: "Activity" }),
);

export type Activity = typeof Activity.Type;

export const AnomalyObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileType: optionalKey(optionalRestJsonMember(ProfileType)),
    profileSubtype: optionalKey(optionalRestJsonMember(ProfileSubtype)),
    observations: optionalKey(optionalRestJsonMember(Observations)),
  }).annotate({ identifier: "AnomalyObject" }),
);

export type AnomalyObject = typeof AnomalyObject.Type;

export const EksCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ClusterStatus)),
    vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "EksCluster" }),
);

export type EksCluster = typeof EksCluster.Type;

export const KubernetesWorkload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    ),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(KubernetesResourcesTypes)),
  }).annotate({ identifier: "KubernetesWorkload" }),
);

export type KubernetesWorkload = typeof KubernetesWorkload.Type;

export const EcsCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(EcsClusterStatus)),
    ec2InstanceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "EcsCluster" }),
);

export type EcsCluster = typeof EcsCluster.Type;

export const EcsTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    taskDefinitionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    launchType: optionalKey(optionalRestJsonMember(EcsLaunchType)),
    containerUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    ),
  }).annotate({ identifier: "EcsTask" }),
);

export type EcsTask = typeof EcsTask.Type;

export const PublicAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    publicAclAccess: optionalKey(optionalRestJsonMember(PublicAccessStatus)),
    publicPolicyAccess: optionalKey(optionalRestJsonMember(PublicAccessStatus)),
    publicAclIgnoreBehavior: optionalKey(
      optionalRestJsonMember(PublicAclIgnoreBehavior),
    ),
    publicBucketRestrictBehavior: optionalKey(
      optionalRestJsonMember(PublicBucketRestrictBehavior),
    ),
  }).annotate({ identifier: "PublicAccessConfiguration" }),
);

export type PublicAccessConfiguration = typeof PublicAccessConfiguration.Type;

export const CreateCustomDetectionRuleAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleAssociation: AssociationDetail,
    }),
  );

export type CreateCustomDetectionRuleAssociationResponseContent =
  typeof CreateCustomDetectionRuleAssociationResponseContent.Type;

export const GetCustomDetectionRuleAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleAssociation: AssociationDetail,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCustomDetectionRuleAssociationResponseContent =
  typeof GetCustomDetectionRuleAssociationResponseContent.Type;

export const ListCustomDetectionRuleAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleAssociations: Schema_Array(AssociationSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDetectionRuleAssociationsResponseContent =
  typeof ListCustomDetectionRuleAssociationsResponseContent.Type;

export const ListPublishingDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      destinations: Schema_Array(Destination),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPublishingDestinationsResponseContent =
  typeof ListPublishingDestinationsResponseContent.Type;

export const GetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    findingIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    ).check(isMinLength(0), isMaxLength(50)),
    sortCriteria: optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type GetFindingsRequest = typeof GetFindingsRequest.Type;

export const GetCustomDetectionRuleOrgConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configuration: DetectionRuleOrgConfiguration,
    }),
  );

export type GetCustomDetectionRuleOrgConfigurationResponseContent =
  typeof GetCustomDetectionRuleOrgConfigurationResponseContent.Type;

export const ListCustomDetectionRuleOrgConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configurations: Schema_Array(DetectionRuleOrgConfigurationSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDetectionRuleOrgConfigurationsResponseContent =
  typeof ListCustomDetectionRuleOrgConfigurationsResponseContent.Type;

export const GetCoverageStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      coverageStatistics: optionalKey(
        optionalRestJsonMember(CoverageStatistics),
      ),
    }),
  );

export type GetCoverageStatisticsResponseContent =
  typeof GetCoverageStatisticsResponseContent.Type;

export const ListCustomDetectionRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rules: Schema_Array(RuleSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDetectionRulesResponseContent =
  typeof ListCustomDetectionRulesResponseContent.Type;

export const GetFindingsStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingStatistics: FindingStatistics,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFindingsStatisticsResponseContent =
  typeof GetFindingsStatisticsResponseContent.Type;

export const AccountOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    accountStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    detectorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    delegatedAdminAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
    totalMemberAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    totalFindings: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    affectedAccountCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    accountRankings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MemberAccountRanking).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountOverview" }),
);

export type AccountOverview = typeof AccountOverview.Type;

export const ListMalwareScansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scans: Schema_Array(MalwareScan),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMalwareScansResponseContent =
  typeof ListMalwareScansResponseContent.Type;

export const GetUsageStatisticsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    usageStatisticsType: UsageStatisticType,
    usageCriteria: UsageCriteria,
    unit: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetUsageStatisticsRequest = typeof GetUsageStatisticsRequest.Type;

export const ListCustomDetectionRulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DetectionRuleFilter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type ListCustomDetectionRulesRequest =
  typeof ListCustomDetectionRulesRequest.Type;

export const ListInvestigationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      investigations: Schema_Array(InvestigationSummary).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListInvestigationsResponseContent =
  typeof ListInvestigationsResponseContent.Type;

export const ListOrganizationAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      adminAccounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AdminAccount).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const DataSourceConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Logs: optionalKey(optionalRestJsonMember(S3LogsConfiguration)),
    kubernetes: optionalKey(optionalRestJsonMember(KubernetesConfiguration)),
    malwareProtection: optionalKey(
      optionalRestJsonMember(MalwareProtectionConfiguration),
    ),
  }).annotate({ identifier: "DataSourceConfigurations" }),
);

export type DataSourceConfigurations = typeof DataSourceConfigurations.Type;

export const DetectorFeatureConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(DetectorFeature)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Array(DetectorAdditionalConfiguration)),
      ),
    }).annotate({ identifier: "DetectorFeatureConfiguration" }),
);

export type DetectorFeatureConfiguration =
  typeof DetectorFeatureConfiguration.Type;

export const DetectorFeatureConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(DetectorFeatureResult)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DetectorAdditionalConfigurationResult),
        ),
      ),
      managedBy: optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "DetectorFeatureConfigurationResult" }),
  );

export type DetectorFeatureConfigurationResult =
  typeof DetectorFeatureConfigurationResult.Type;

export const FindingCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    criterion: optionalKey(optionalRestJsonMember(Criterion)),
  }).annotate({ identifier: "FindingCriteria" }),
);

export type FindingCriteria = typeof FindingCriteria.Type;

export const MalwareProtectionPlanActions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tagging: optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanTaggingAction),
      ),
    }).annotate({ identifier: "MalwareProtectionPlanActions" }),
);

export type MalwareProtectionPlanActions =
  typeof MalwareProtectionPlanActions.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterCriterion: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilterCriterion).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const Scan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    detectorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    adminDetectorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    scanId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    scanStatus: optionalKey(optionalRestJsonMember(ScanStatus)),
    failureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    scanStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    triggerDetails: optionalKey(optionalRestJsonMember(TriggerDetails)),
    resourceDetails: optionalKey(optionalRestJsonMember(ResourceDetails)),
    scanResultDetails: optionalKey(optionalRestJsonMember(ScanResultDetails)),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    totalBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    fileCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    attachedVolumes: optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeDetail)),
    ),
    scanType: optionalKey(optionalRestJsonMember(ScanType)),
  }).annotate({ identifier: "Scan" }),
);

export type Scan = typeof Scan.Type;

export const OrganizationFeatureConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(OrgFeature)),
      autoEnable: optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationAdditionalConfigurationResult),
        ),
      ),
    }).annotate({ identifier: "OrganizationFeatureConfigurationResult" }),
  );

export type OrganizationFeatureConfigurationResult =
  typeof OrganizationFeatureConfigurationResult.Type;

export const MemberFeaturesConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(OrgFeature)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Array(MemberAdditionalConfiguration)),
      ),
    }).annotate({ identifier: "MemberFeaturesConfiguration" }),
);

export type MemberFeaturesConfiguration =
  typeof MemberFeaturesConfiguration.Type;

export const OrganizationFeatureConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(OrgFeature)),
      autoEnable: optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationAdditionalConfiguration),
        ),
      ),
    }).annotate({ identifier: "OrganizationFeatureConfiguration" }),
  );

export type OrganizationFeatureConfiguration =
  typeof OrganizationFeatureConfiguration.Type;

export const MemberFeaturesConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(optionalRestJsonMember(OrgFeature)),
      status: optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MemberAdditionalConfigurationResult),
        ),
      ),
      managedBy: optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "MemberFeaturesConfigurationResult" }),
  );

export type MemberFeaturesConfigurationResult =
  typeof MemberFeaturesConfigurationResult.Type;

export const OrganizationFeatureStatistics = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(optionalRestJsonMember(OrgFeature)),
      enabledAccountsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      additionalConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationFeatureStatisticsAdditionalConfiguration),
        ),
      ),
    }).annotate({ identifier: "OrganizationFeatureStatistics" }),
);

export type OrganizationFeatureStatistics =
  typeof OrganizationFeatureStatistics.Type;

export const CoverageFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterCriterion: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageFilterCriterion).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "CoverageFilterCriteria" }),
);

export type CoverageFilterCriteria = typeof CoverageFilterCriteria.Type;

export const KubernetesConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      auditLogs: KubernetesAuditLogsConfigurationResult,
    }).annotate({ identifier: "KubernetesConfigurationResult" }),
);

export type KubernetesConfigurationResult =
  typeof KubernetesConfigurationResult.Type;

export const ScanEc2InstanceWithFindingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ebsVolumes: optionalKey(optionalRestJsonMember(EbsVolumesResult)),
    }).annotate({ identifier: "ScanEc2InstanceWithFindingsResult" }),
  );

export type ScanEc2InstanceWithFindingsResult =
  typeof ScanEc2InstanceWithFindingsResult.Type;

export const ScannedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scannedResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    scannedResourceType: optionalKey(
      optionalRestJsonMember(MalwareProtectionResourceType),
    ),
    scannedResourceStatus: optionalKey(
      optionalRestJsonMember(MalwareProtectionScanStatus),
    ),
    scanStatusReason: optionalKey(optionalRestJsonMember(ScanStatusReason)),
    resourceDetails: optionalKey(
      optionalRestJsonMember(ScannedResourceDetails),
    ),
  }).annotate({ identifier: "ScannedResource" }),
);

export type ScannedResource = typeof ScannedResource.Type;

export const ScanConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    triggerDetails: optionalKey(optionalRestJsonMember(TriggerDetails)),
    incrementalScanDetails: optionalKey(
      optionalRestJsonMember(IncrementalScanDetails),
    ),
    recoveryPoint: optionalKey(
      optionalRestJsonMember(ScanConfigurationRecoveryPoint),
    ),
  }).annotate({ identifier: "ScanConfiguration" }),
);

export type ScanConfiguration = typeof ScanConfiguration.Type;

export const DataSourcesFreeTrial = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudTrail: optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    dnsLogs: optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    flowLogs: optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    s3Logs: optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    kubernetes: optionalKey(
      optionalRestJsonMember(KubernetesDataSourceFreeTrial),
    ),
    malwareProtection: optionalKey(
      optionalRestJsonMember(MalwareProtectionDataSourceFreeTrial),
    ),
  }).annotate({ identifier: "DataSourcesFreeTrial" }),
);

export type DataSourcesFreeTrial = typeof DataSourcesFreeTrial.Type;

export const UsageTopAccountsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feature: optionalKey(optionalRestJsonMember(UsageFeature)),
    accounts: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageTopAccountResult)),
    ),
  }).annotate({ identifier: "UsageTopAccountsResult" }),
);

export type UsageTopAccountsResult = typeof UsageTopAccountsResult.Type;

export const InvestigationFilterCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      criterion: optionalKey(optionalRestJsonMember(InvestigationCriterion)),
    }).annotate({ identifier: "InvestigationFilterCriteria" }),
);

export type InvestigationFilterCriteria =
  typeof InvestigationFilterCriteria.Type;

export const ListMalwareScansFilterCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterCriterion: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListMalwareScansFilterCriterion).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "ListMalwareScansFilterCriteria" }),
);

export type ListMalwareScansFilterCriteria =
  typeof ListMalwareScansFilterCriteria.Type;

export const StartMalwareScanConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      role: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      incrementalScanDetails: optionalKey(
        optionalRestJsonMember(IncrementalScanDetails),
      ),
      recoveryPoint: optionalKey(optionalRestJsonMember(RecoveryPoint)),
    }).annotate({ identifier: "StartMalwareScanConfiguration" }),
);

export type StartMalwareScanConfiguration =
  typeof StartMalwareScanConfiguration.Type;

export const OrganizationMalwareProtectionConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanEc2InstanceWithFindings: optionalKey(
        optionalRestJsonMember(OrganizationScanEc2InstanceWithFindingsResult),
      ),
    }).annotate({
      identifier: "OrganizationMalwareProtectionConfigurationResult",
    }),
  );

export type OrganizationMalwareProtectionConfigurationResult =
  typeof OrganizationMalwareProtectionConfigurationResult.Type;

export const DetectionRuleRuntimeMonitoringDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      platforms: optionalKey(
        optionalRestJsonMember(DetectionRuleRuntimePlatforms),
      ),
    }).annotate({ identifier: "DetectionRuleRuntimeMonitoringDetails" }),
  );

export type DetectionRuleRuntimeMonitoringDetails =
  typeof DetectionRuleRuntimeMonitoringDetails.Type;

export const ScanResultThreat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(DetectionSource)),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    hash: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    itemDetails: optionalKey(optionalRestJsonMember(Schema_Array(ItemDetails))),
  }).annotate({ identifier: "ScanResultThreat" }),
);

export type ScanResultThreat = typeof ScanResultThreat.Type;

export const Threat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    source: optionalKey(optionalRestJsonMember(Schema_String)),
    itemPaths: optionalKey(optionalRestJsonMember(Schema_Array(ItemPath))),
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    hash: optionalKey(optionalRestJsonMember(Schema_String)),
    itemDetails: optionalKey(optionalRestJsonMember(Schema_Array(ItemDetails))),
  }).annotate({ identifier: "Threat" }),
);

export type Threat = typeof Threat.Type;

export const ScanCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ScanCondition).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ScanCriterion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ScanCriterion = typeof ScanCriterion.Type;

export const CoverageEcsClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterName: optionalKey(optionalRestJsonMember(Schema_String)),
    fargateDetails: optionalKey(optionalRestJsonMember(FargateDetails)),
    containerInstanceDetails: optionalKey(
      optionalRestJsonMember(ContainerInstanceDetails),
    ),
  }).annotate({ identifier: "CoverageEcsClusterDetails" }),
);

export type CoverageEcsClusterDetails = typeof CoverageEcsClusterDetails.Type;

export const OrganizationMalwareProtectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanEc2InstanceWithFindings: optionalKey(
        optionalRestJsonMember(OrganizationScanEc2InstanceWithFindings),
      ),
    }).annotate({ identifier: "OrganizationMalwareProtectionConfiguration" }),
  );

export type OrganizationMalwareProtectionConfiguration =
  typeof OrganizationMalwareProtectionConfiguration.Type;

export const InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
    iamInstanceProfile: optionalKey(optionalRestJsonMember(IamInstanceProfile)),
    imageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    imageId: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceState: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    outpostArn: optionalKey(optionalRestJsonMember(Schema_String)),
    launchTime: optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
    platform: optionalKey(optionalRestJsonMember(Schema_String)),
    productCodes: optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCode)),
    ),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "InstanceDetails" }),
);

export type InstanceDetails = typeof InstanceDetails.Type;

export const LambdaDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    functionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    functionName: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    lastModifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    revisionId: optionalKey(optionalRestJsonMember(Schema_String)),
    functionVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    role: optionalKey(optionalRestJsonMember(Schema_String)),
    vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "LambdaDetails" }),
);

export type LambdaDetails = typeof LambdaDetails.Type;

export const BedrockGuardrailDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    guardrailArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    guardrailVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8),
          schemaPattern_13,
        ),
      ),
    ),
    guardrails: optionalKey(
      optionalRestJsonMember(
        Schema_Array(BedrockGuardrail).check(isMaxLength(10)),
      ),
    ),
    guardrailAction: optionalKey(optionalRestJsonMember(GuardrailAction)),
    guardrailSource: optionalKey(optionalRestJsonMember(GuardrailSource)),
    contentPolicyFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContentPolicyFilter).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "BedrockGuardrailDetails" }),
);

export type BedrockGuardrailDetails = typeof BedrockGuardrailDetails.Type;

export const RuntimeContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modifyingProcess: optionalKey(optionalRestJsonMember(ProcessDetails)),
    modifiedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scriptPath: optionalKey(optionalRestJsonMember(Schema_String)),
    libraryPath: optionalKey(optionalRestJsonMember(Schema_String)),
    ldPreloadValue: optionalKey(optionalRestJsonMember(Schema_String)),
    socketPath: optionalKey(optionalRestJsonMember(Schema_String)),
    runcBinaryPath: optionalKey(optionalRestJsonMember(Schema_String)),
    releaseAgentPath: optionalKey(optionalRestJsonMember(Schema_String)),
    mountSource: optionalKey(optionalRestJsonMember(Schema_String)),
    mountTarget: optionalKey(optionalRestJsonMember(Schema_String)),
    fileSystemType: optionalKey(optionalRestJsonMember(Schema_String)),
    flags: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    moduleName: optionalKey(optionalRestJsonMember(Schema_String)),
    moduleFilePath: optionalKey(optionalRestJsonMember(Schema_String)),
    moduleSha256: optionalKey(optionalRestJsonMember(Schema_String)),
    shellHistoryFilePath: optionalKey(optionalRestJsonMember(Schema_String)),
    targetProcess: optionalKey(optionalRestJsonMember(ProcessDetails)),
    addressFamily: optionalKey(optionalRestJsonMember(Schema_String)),
    ianaProtocolNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memoryRegions: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    toolName: optionalKey(optionalRestJsonMember(Schema_String)),
    toolCategory: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
    commandLineExample: optionalKey(optionalRestJsonMember(Schema_String)),
    threatFilePath: optionalKey(optionalRestJsonMember(Schema_String)),
    fileOperation: optionalKey(optionalRestJsonMember(Schema_String)),
    filePath: optionalKey(optionalRestJsonMember(Schema_String)),
    relatedFilePaths: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "RuntimeContext" }),
);

export type RuntimeContext = typeof RuntimeContext.Type;

export const OrganizationAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingsSummary: optionalKey(
      optionalRestJsonMember(OrganizationFindingsSummary),
    ),
    accountBreakdown: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccountSummary).check(isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "OrganizationAnalysis" }),
);

export type OrganizationAnalysis = typeof OrganizationAnalysis.Type;

export const CountermeasureAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    priority: optionalKey(optionalRestJsonMember(ActionPriority)),
    defenseTechnique: optionalKey(optionalRestJsonMember(Schema_String)),
    mitigates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_16)).check(
          isMaxLength(20),
        ),
      ),
    ),
    cliCommands: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(20)),
      ),
    ),
    dispositionId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    disposition: optionalKey(optionalRestJsonMember(Disposition)),
    affectedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AffectedResource).check(isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "CountermeasureAction" }),
);

export type CountermeasureAction = typeof CountermeasureAction.Type;

export const FetchResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    itemIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    totalCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    features: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvestigationDetectorFeatureConfiguration).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    verdict: optionalKey(optionalRestJsonMember(FetchVerdict)),
    documentation: optionalKey(
      optionalRestJsonMember(FindingTypeDocumentation),
    ),
  }).annotate({ identifier: "FetchResult" }),
);

export type FetchResult = typeof FetchResult.Type;

export const DetectionCoverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protectionPlans: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProtectionPlan).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    foundationalDataSources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvestigationDetectorFeature).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
    coverageGaps: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    keyObservation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }).annotate({ identifier: "DetectionCoverage" }),
);

export type DetectionCoverage = typeof DetectionCoverage.Type;

export const KubernetesWorkloadDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
    uid: optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    hostNetwork: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    serviceAccountName: optionalKey(optionalRestJsonMember(Schema_String)),
    containers: optionalKey(optionalRestJsonMember(Schema_Array(Container))),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    hostIPC: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hostPID: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "KubernetesWorkloadDetails" }),
);

export type KubernetesWorkloadDetails = typeof KubernetesWorkloadDetails.Type;

export const EcsTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    definitionArn: optionalKey(optionalRestJsonMember(Schema_String)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedBy: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    volumes: optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    containers: optionalKey(optionalRestJsonMember(Schema_Array(Container))),
    group: optionalKey(optionalRestJsonMember(Schema_String)),
    launchType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsTaskDetails" }),
);

export type EcsTaskDetails = typeof EcsTaskDetails.Type;

export const AwsApiCallAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    api: optionalKey(optionalRestJsonMember(Schema_String)),
    callerType: optionalKey(optionalRestJsonMember(Schema_String)),
    domainDetails: optionalKey(optionalRestJsonMember(DomainDetails)),
    errorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteIpDetails: optionalKey(optionalRestJsonMember(RemoteIpDetails)),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteAccountDetails: optionalKey(
      optionalRestJsonMember(RemoteAccountDetails),
    ),
    affectedResources: optionalKey(optionalRestJsonMember(AffectedResources)),
  }).annotate({ identifier: "AwsApiCallAction" }),
);

export type AwsApiCallAction = typeof AwsApiCallAction.Type;

export const NetworkConnectionAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blocked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    connectionDirection: optionalKey(optionalRestJsonMember(Schema_String)),
    localPortDetails: optionalKey(optionalRestJsonMember(LocalPortDetails)),
    protocol: optionalKey(optionalRestJsonMember(Schema_String)),
    localIpDetails: optionalKey(optionalRestJsonMember(LocalIpDetails)),
    localNetworkInterface: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteIpDetails: optionalKey(optionalRestJsonMember(RemoteIpDetails)),
    remotePortDetails: optionalKey(optionalRestJsonMember(RemotePortDetails)),
  }).annotate({ identifier: "NetworkConnectionAction" }),
);

export type NetworkConnectionAction = typeof NetworkConnectionAction.Type;

export const KubernetesApiCallAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestUri: optionalKey(optionalRestJsonMember(Schema_String)),
    verb: optionalKey(optionalRestJsonMember(Schema_String)),
    resource: optionalKey(optionalRestJsonMember(Schema_String)),
    subresource: optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceIPs: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    userAgent: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteIpDetails: optionalKey(optionalRestJsonMember(RemoteIpDetails)),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parameters: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KubernetesApiCallAction" }),
);

export type KubernetesApiCallAction = typeof KubernetesApiCallAction.Type;

export const RdsLoginAttemptAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    remoteIpDetails: optionalKey(optionalRestJsonMember(RemoteIpDetails)),
    LoginAttributes: optionalKey(
      optionalRestJsonMember(Schema_Array(LoginAttribute)),
    ),
  }).annotate({ identifier: "RdsLoginAttemptAction" }),
);

export type RdsLoginAttemptAction = typeof RdsLoginAttemptAction.Type;

export const PortProbeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    localPortDetails: optionalKey(optionalRestJsonMember(LocalPortDetails)),
    localIpDetails: optionalKey(optionalRestJsonMember(LocalIpDetails)),
    remoteIpDetails: optionalKey(optionalRestJsonMember(RemoteIpDetails)),
  }).annotate({ identifier: "PortProbeDetail" }),
);

export type PortProbeDetail = typeof PortProbeDetail.Type;

export const AttackPhase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phase: optionalKey(optionalRestJsonMember(AttackPhaseName)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    attacks: optionalKey(
      optionalRestJsonMember(Schema_Array(Attack).check(isMaxLength(25))),
    ),
  }).annotate({ identifier: "AttackPhase" }),
);

export type AttackPhase = typeof AttackPhase.Type;

export const TacticCoverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phase: optionalKey(optionalRestJsonMember(AttackPhaseName)),
    findingCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    findingTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(50)),
      ),
    ),
    techniques: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TechniqueCoverage).check(isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "TacticCoverage" }),
);

export type TacticCoverage = typeof TacticCoverage.Type;

export const FetchQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    criteria: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FetchCriterion).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
    timeWindow: optionalKey(optionalRestJsonMember(FetchTimeWindow)),
    rowLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    indicator: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    indicatorType: optionalKey(
      optionalRestJsonMember(InvestigationIndicatorType),
    ),
    findingType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
  }).annotate({ identifier: "FetchQuery" }),
);

export type FetchQuery = typeof FetchQuery.Type;

export const InvestigationAccountAnalysis = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      trend: optionalKey(optionalRestJsonMember(Trend)),
      baseline: optionalKey(optionalRestJsonMember(Baseline)),
    }).annotate({ identifier: "InvestigationAccountAnalysis" }),
);

export type InvestigationAccountAnalysis =
  typeof InvestigationAccountAnalysis.Type;

export const InvestigationResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: InvestigationResourceType,
    data: optionalKey(optionalRestJsonMember(InvestigationResourceData)),
  }).annotate({ identifier: "InvestigationResource" }),
);

export type InvestigationResource = typeof InvestigationResource.Type;

export const RelatedFindings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    correlated: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CorrelatedFinding).check(isMinLength(0), isMaxLength(8)),
      ),
    ),
    observed: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ObservedFindingType).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "RelatedFindings" }),
);

export type RelatedFindings = typeof RelatedFindings.Type;

export const PermissionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucketLevelPermissions: optionalKey(
      optionalRestJsonMember(BucketLevelPermissions),
    ),
    accountLevelPermissions: optionalKey(
      optionalRestJsonMember(AccountLevelPermissions),
    ),
  }).annotate({ identifier: "PermissionConfiguration" }),
);

export type PermissionConfiguration = typeof PermissionConfiguration.Type;

export const ThreatDetectedByName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    itemCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uniqueThreatNameCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shortened: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    threatNames: optionalKey(
      optionalRestJsonMember(Schema_Array(ScanThreatName)),
    ),
  }).annotate({ identifier: "ThreatDetectedByName" }),
);

export type ThreatDetectedByName = typeof ThreatDetectedByName.Type;

export const Actor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    user: optionalKey(optionalRestJsonMember(User)),
    session: optionalKey(optionalRestJsonMember(Session)),
    process: optionalKey(optionalRestJsonMember(ActorProcess)),
  }).annotate({ identifier: "Actor" }),
);

export type Actor = typeof Actor.Type;

export const NetworkEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
    ip: optionalKey(optionalRestJsonMember(Schema_String)),
    domain: optionalKey(optionalRestJsonMember(Schema_String)),
    port: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    location: optionalKey(optionalRestJsonMember(NetworkGeoLocation)),
    autonomousSystem: optionalKey(optionalRestJsonMember(AutonomousSystem)),
    connection: optionalKey(optionalRestJsonMember(NetworkConnection)),
  }).annotate({ identifier: "NetworkEndpoint" }),
);

export type NetworkEndpoint = typeof NetworkEndpoint.Type;

export const Signal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: Schema_String,
    type: SignalType,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2000)),
      ),
    ),
    name: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    firstSeenAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastSeenAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    severity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    count: Schema_Number.check(Schema_isFinite()),
    resourceUids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    actorIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    endpointIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    signalIndicators: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Indicator).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    activities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Activity).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "Signal" }),
);

export type Signal = typeof Signal.Type;

export const AnomalyProfileFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(AnomalyObject)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AnomalyProfileFeatures",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AnomalyProfileFeatures = typeof AnomalyProfileFeatures.Type;

export const AnomalyUnusualBehaviorFeature = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, AnomalyObject).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "AnomalyUnusualBehaviorFeature",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AnomalyUnusualBehaviorFeature =
  typeof AnomalyUnusualBehaviorFeature.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ownerId: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    encryptionType: optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    effectivePermission: optionalKey(optionalRestJsonMember(Schema_String)),
    publicReadAccess: optionalKey(optionalRestJsonMember(PublicAccessStatus)),
    publicWriteAccess: optionalKey(optionalRestJsonMember(PublicAccessStatus)),
    accountPublicAccess: optionalKey(
      optionalRestJsonMember(PublicAccessConfiguration),
    ),
    bucketPublicAccess: optionalKey(
      optionalRestJsonMember(PublicAccessConfiguration),
    ),
    s3ObjectUids: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "S3Bucket" }),
);

export type S3Bucket = typeof S3Bucket.Type;

export const CreateDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enable: Schema_Boolean,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
    findingPublishingFrequency: optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    dataSources: optionalKey(optionalRestJsonMember(DataSourceConfigurations)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    features: optionalKey(
      optionalRestJsonMember(Schema_Array(DetectorFeatureConfiguration)),
    ),
  }),
);

export type CreateDetectorRequest = typeof CreateDetectorRequest.Type;

export const UpdateDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    enable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    findingPublishingFrequency: optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    dataSources: optionalKey(optionalRestJsonMember(DataSourceConfigurations)),
    features: optionalKey(
      optionalRestJsonMember(Schema_Array(DetectorFeatureConfiguration)),
    ),
  }),
);

export type UpdateDetectorRequest = typeof UpdateDetectorRequest.Type;

export const CreateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(64)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(FilterAction)),
    rank: optionalKey(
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
    findingCriteria: FindingCriteria,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFilterRequest = typeof CreateFilterRequest.Type;

export const GetFilterResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(64)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    action: FilterAction,
    rank: optionalKey(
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
    findingCriteria: FindingCriteria,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type GetFilterResponseContent = typeof GetFilterResponseContent.Type;

export const GetFindingsStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      findingStatisticTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingStatisticType).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      findingCriteria: optionalKey(optionalRestJsonMember(FindingCriteria)),
      groupBy: optionalKey(optionalRestJsonMember(GroupByType)),
      orderBy: optionalKey(optionalRestJsonMember(OrderBy)),
      maxResults: optionalKey(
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

export type GetFindingsStatisticsRequest =
  typeof GetFindingsStatisticsRequest.Type;

export const ListFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    findingCriteria: optionalKey(optionalRestJsonMember(FindingCriteria)),
    sortCriteria: optionalKey(optionalRestJsonMember(SortCriteria)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFindingsRequest = typeof ListFindingsRequest.Type;

export const UpdateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    FilterName: Schema_String,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(FilterAction)),
    rank: optionalKey(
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
    findingCriteria: optionalKey(optionalRestJsonMember(FindingCriteria)),
  }),
);

export type UpdateFilterRequest = typeof UpdateFilterRequest.Type;

export const CreateMalwareProtectionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      role: Schema_String,
      protectedResource: CreateProtectedResource,
      actions: optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanActions),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateMalwareProtectionPlanRequest =
  typeof CreateMalwareProtectionPlanRequest.Type;

export const GetMalwareProtectionPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(optionalRestJsonMember(Schema_String)),
      role: optionalKey(optionalRestJsonMember(Schema_String)),
      protectedResource: optionalKey(
        optionalRestJsonMember(CreateProtectedResource),
      ),
      actions: optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanActions),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(MalwareProtectionPlanStatus)),
      statusReasons: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MalwareProtectionPlanStatusReason).check(
            isMinLength(0),
            isMaxLength(50),
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetMalwareProtectionPlanResponseContent =
  typeof GetMalwareProtectionPlanResponseContent.Type;

export const UpdateMalwareProtectionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MalwareProtectionPlanId: Schema_String,
      role: optionalKey(optionalRestJsonMember(Schema_String)),
      actions: optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanActions),
      ),
      protectedResource: optionalKey(
        optionalRestJsonMember(UpdateProtectedResource),
      ),
    }),
  );

export type UpdateMalwareProtectionPlanRequest =
  typeof UpdateMalwareProtectionPlanRequest.Type;

export const DescribeMalwareScansRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      filterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
      sortCriteria: optionalKey(optionalRestJsonMember(SortCriteria)),
    }),
);

export type DescribeMalwareScansRequest =
  typeof DescribeMalwareScansRequest.Type;

export const DescribeMalwareScansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scans: Schema_Array(Scan),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeMalwareScansResponseContent =
  typeof DescribeMalwareScansResponseContent.Type;

export const UpdateMemberDetectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      accountIds: Schema_Array(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ).check(isMinLength(1), isMaxLength(50)),
      dataSources: optionalKey(
        optionalRestJsonMember(DataSourceConfigurations),
      ),
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(MemberFeaturesConfiguration)),
      ),
    }),
);

export type UpdateMemberDetectorsRequest =
  typeof UpdateMemberDetectorsRequest.Type;

export const OrganizationStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalAccountsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memberAccountsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    activeAccountsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    enabledAccountsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    countByFeature: optionalKey(
      optionalRestJsonMember(Schema_Array(OrganizationFeatureStatistics)),
    ),
  }).annotate({ identifier: "OrganizationStatistics" }),
);

export type OrganizationStatistics = typeof OrganizationStatistics.Type;

export const GetCoverageStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      filterCriteria: optionalKey(
        optionalRestJsonMember(CoverageFilterCriteria),
      ),
      statisticsType: Schema_Array(CoverageStatisticsType),
    }),
);

export type GetCoverageStatisticsRequest =
  typeof GetCoverageStatisticsRequest.Type;

export const ListCoverageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    filterCriteria: optionalKey(optionalRestJsonMember(CoverageFilterCriteria)),
    sortCriteria: optionalKey(optionalRestJsonMember(CoverageSortCriteria)),
  }),
);

export type ListCoverageRequest = typeof ListCoverageRequest.Type;

export const MalwareProtectionConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanEc2InstanceWithFindings: optionalKey(
        optionalRestJsonMember(ScanEc2InstanceWithFindingsResult),
      ),
      serviceRole: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MalwareProtectionConfigurationResult" }),
  );

export type MalwareProtectionConfigurationResult =
  typeof MalwareProtectionConfigurationResult.Type;

export const AccountFreeTrialInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    dataSources: optionalKey(optionalRestJsonMember(DataSourcesFreeTrial)),
    features: optionalKey(
      optionalRestJsonMember(Schema_Array(FreeTrialFeatureConfigurationResult)),
    ),
  }).annotate({ identifier: "AccountFreeTrialInfo" }),
);

export type AccountFreeTrialInfo = typeof AccountFreeTrialInfo.Type;

export const UsageStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sumByAccount: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageAccountResult)),
    ),
    topAccountsByFeature: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageTopAccountsResult)),
    ),
    sumByDataSource: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageDataSourceResult)),
    ),
    sumByResource: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageResourceResult)),
    ),
    topResources: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageResourceResult)),
    ),
    sumByFeature: optionalKey(
      optionalRestJsonMember(Schema_Array(UsageFeatureResult)),
    ),
  }).annotate({ identifier: "UsageStatistics" }),
);

export type UsageStatistics = typeof UsageStatistics.Type;

export const ListInvestigationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
    filterCriteria: optionalKey(
      optionalRestJsonMember(InvestigationFilterCriteria),
    ),
    sortCriteria: optionalKey(
      optionalRestJsonMember(InvestigationSortCriteria),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListInvestigationsRequest = typeof ListInvestigationsRequest.Type;

export const ListMalwareScansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filterCriteria: optionalKey(
      optionalRestJsonMember(ListMalwareScansFilterCriteria),
    ),
    sortCriteria: optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListMalwareScansRequest = typeof ListMalwareScansRequest.Type;

export const StartMalwareScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_7),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
    scanConfiguration: optionalKey(
      optionalRestJsonMember(StartMalwareScanConfiguration),
    ),
  }),
);

export type StartMalwareScanRequest = typeof StartMalwareScanRequest.Type;

export const OrganizationDataSourceConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3Logs: OrganizationS3LogsConfigurationResult,
      kubernetes: optionalKey(
        optionalRestJsonMember(OrganizationKubernetesConfigurationResult),
      ),
      malwareProtection: optionalKey(
        optionalRestJsonMember(
          OrganizationMalwareProtectionConfigurationResult,
        ),
      ),
    }).annotate({ identifier: "OrganizationDataSourceConfigurationsResult" }),
  );

export type OrganizationDataSourceConfigurationsResult =
  typeof OrganizationDataSourceConfigurationsResult.Type;

export const RuleDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    description: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    severity: DetectionRuleSeverity,
    dataSource: DetectionRuleDataSource,
    tactic: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    technique: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    service: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    definition: RuleDefinition,
    language: optionalKey(optionalRestJsonMember(RuleLanguage)),
    schema: optionalKey(optionalRestJsonMember(RuleSchema)),
    runtimeMonitoringDetails: optionalKey(
      optionalRestJsonMember(DetectionRuleRuntimeMonitoringDetails),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RuleDetail" }),
);

export type RuleDetail = typeof RuleDetail.Type;

export const GetMalwareScanResultDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanResultStatus: optionalKey(optionalRestJsonMember(ScanResultStatus)),
      skippedFileCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      failedFileCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      threatFoundFileCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      totalFileCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      totalBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      uniqueThreatCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      threats: optionalKey(
        optionalRestJsonMember(Schema_Array(ScanResultThreat)),
      ),
    }).annotate({ identifier: "GetMalwareScanResultDetails" }),
);

export type GetMalwareScanResultDetails =
  typeof GetMalwareScanResultDetails.Type;

export const MalwareScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    threats: optionalKey(optionalRestJsonMember(Schema_Array(Threat))),
    scanId: optionalKey(optionalRestJsonMember(Schema_String)),
    scanType: optionalKey(optionalRestJsonMember(MalwareProtectionScanType)),
    scanCategory: optionalKey(optionalRestJsonMember(ScanCategory)),
    scanConfiguration: optionalKey(
      optionalRestJsonMember(MalwareProtectionFindingsScanConfiguration),
    ),
    uniqueThreatCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MalwareScanDetails" }),
);

export type MalwareScanDetails = typeof MalwareScanDetails.Type;

export const ScanResourceCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    include: optionalKey(optionalRestJsonMember(ScanCriterion)),
    exclude: optionalKey(optionalRestJsonMember(ScanCriterion)),
  }).annotate({ identifier: "ScanResourceCriteria" }),
);

export type ScanResourceCriteria = typeof ScanResourceCriteria.Type;

export const CoverageResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eksClusterDetails: optionalKey(
      optionalRestJsonMember(CoverageEksClusterDetails),
    ),
    ecsClusterDetails: optionalKey(
      optionalRestJsonMember(CoverageEcsClusterDetails),
    ),
    ec2InstanceDetails: optionalKey(
      optionalRestJsonMember(CoverageEc2InstanceDetails),
    ),
    resourceType: optionalKey(optionalRestJsonMember(ResourceType)),
  }).annotate({ identifier: "CoverageResourceDetails" }),
);

export type CoverageResourceDetails = typeof CoverageResourceDetails.Type;

export const OrganizationDataSourceConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      s3Logs: optionalKey(
        optionalRestJsonMember(OrganizationS3LogsConfiguration),
      ),
      kubernetes: optionalKey(
        optionalRestJsonMember(OrganizationKubernetesConfiguration),
      ),
      malwareProtection: optionalKey(
        optionalRestJsonMember(OrganizationMalwareProtectionConfiguration),
      ),
    }).annotate({ identifier: "OrganizationDataSourceConfigurations" }),
  );

export type OrganizationDataSourceConfigurations =
  typeof OrganizationDataSourceConfigurations.Type;

export const RuntimeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    process: optionalKey(optionalRestJsonMember(ProcessDetails)),
    context: optionalKey(optionalRestJsonMember(RuntimeContext)),
  }).annotate({ identifier: "RuntimeDetails" }),
);

export type RuntimeDetails = typeof RuntimeDetails.Type;

export const Countermeasure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    defenseTactic: optionalKey(optionalRestJsonMember(DefenseTactic)),
    actions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CountermeasureAction).check(isMaxLength(25)),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Countermeasure" }),
);

export type Countermeasure = typeof Countermeasure.Type;

export const KubernetesDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kubernetesUserDetails: optionalKey(
      optionalRestJsonMember(KubernetesUserDetails),
    ),
    kubernetesWorkloadDetails: optionalKey(
      optionalRestJsonMember(KubernetesWorkloadDetails),
    ),
  }).annotate({ identifier: "KubernetesDetails" }),
);

export type KubernetesDetails = typeof KubernetesDetails.Type;

export const EcsClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(Schema_String)),
    activeServicesCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    registeredContainerInstancesCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    runningTasksCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    taskDetails: optionalKey(optionalRestJsonMember(EcsTaskDetails)),
  }).annotate({ identifier: "EcsClusterDetails" }),
);

export type EcsClusterDetails = typeof EcsClusterDetails.Type;

export const PortProbeAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    blocked: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    portProbeDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(PortProbeDetail)),
    ),
  }).annotate({ identifier: "PortProbeAction" }),
);

export type PortProbeAction = typeof PortProbeAction.Type;

export const ThreatAssessment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attackProgression: optionalKey(
      optionalRestJsonMember(Schema_Array(AttackPhase).check(isMaxLength(20))),
    ),
    threatActorProfile: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThreatAssessment" }),
);

export type ThreatAssessment = typeof ThreatAssessment.Type;

export const AccountAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingsSummary: optionalKey(optionalRestJsonMember(FindingsSummary)),
    tacticCoverage: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TacticCoverage).check(isMaxLength(20)),
      ),
    ),
    affectedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AccountAffectedResource).check(isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "AccountAnalysis" }),
);

export type AccountAnalysis = typeof AccountAnalysis.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimension: DistributionDimension,
    totalFindings: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    severityBreakdown: optionalKey(optionalRestJsonMember(SeverityBreakdown)),
    findingTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TypeDistribution).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    topFindingTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FindingTypeCount).check(isMaxLength(50)),
      ),
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceDistribution).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    attackVectors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TacticCoverage).check(isMaxLength(20)),
      ),
    ),
    archive: optionalKey(optionalRestJsonMember(ArchiveDistribution)),
  }).annotate({ identifier: "Distribution" }),
);

export type Distribution = typeof Distribution.Type;

export const FetchRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fetchType: FetchType,
    query: optionalKey(optionalRestJsonMember(FetchQuery)),
    result: optionalKey(optionalRestJsonMember(FetchResult)),
  }).annotate({ identifier: "FetchRecord" }),
);

export type FetchRecord = typeof FetchRecord.Type;

export const AnalysisRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    analysisType: AnalysisType,
    threatAssessment: optionalKey(
      optionalRestJsonMember(InvestigationThreatAssessment),
    ),
    kubernetesPolicyViolation: optionalKey(
      optionalRestJsonMember(KubernetesPolicyViolation),
    ),
    s3Analysis: optionalKey(optionalRestJsonMember(S3Analysis)),
    processes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Process).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    accountAnalysis: optionalKey(
      optionalRestJsonMember(InvestigationAccountAnalysis),
    ),
    indicators: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvestigationIndicator).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "AnalysisRecord" }),
);

export type AnalysisRecord = typeof AnalysisRecord.Type;

export const PublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    permissionConfiguration: optionalKey(
      optionalRestJsonMember(PermissionConfiguration),
    ),
    effectivePermission: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PublicAccess" }),
);

export type PublicAccess = typeof PublicAccess.Type;

export const ScanDetections = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scannedItemCount: optionalKey(optionalRestJsonMember(ScannedItemCount)),
    threatsDetectedItemCount: optionalKey(
      optionalRestJsonMember(ThreatsDetectedItemCount),
    ),
    highestSeverityThreatDetails: optionalKey(
      optionalRestJsonMember(HighestSeverityThreatDetails),
    ),
    threatDetectedByName: optionalKey(
      optionalRestJsonMember(ThreatDetectedByName),
    ),
  }).annotate({ identifier: "ScanDetections" }),
);

export type ScanDetections = typeof ScanDetections.Type;

export const AnomalyProfiles = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AnomalyProfileFeatures).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AnomalyProfiles",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AnomalyProfiles = typeof AnomalyProfiles.Type;

export const Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AnomalyUnusualBehaviorFeature).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Behavior",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Behavior = typeof Behavior.Type;

export const ResourceData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Bucket: optionalKey(optionalRestJsonMember(S3Bucket)),
    ec2Instance: optionalKey(optionalRestJsonMember(Ec2Instance)),
    accessKey: optionalKey(optionalRestJsonMember(AccessKey)),
    ec2NetworkInterface: optionalKey(
      optionalRestJsonMember(Ec2NetworkInterface),
    ),
    s3Object: optionalKey(optionalRestJsonMember(S3Object)),
    eksCluster: optionalKey(optionalRestJsonMember(EksCluster)),
    kubernetesWorkload: optionalKey(optionalRestJsonMember(KubernetesWorkload)),
    container: optionalKey(optionalRestJsonMember(ContainerFindingResource)),
    ecsCluster: optionalKey(optionalRestJsonMember(EcsCluster)),
    ecsTask: optionalKey(optionalRestJsonMember(EcsTask)),
    iamInstanceProfile: optionalKey(
      optionalRestJsonMember(IamInstanceProfileV2),
    ),
    autoscalingAutoScalingGroup: optionalKey(
      optionalRestJsonMember(AutoscalingAutoScalingGroup),
    ),
    ec2LaunchTemplate: optionalKey(optionalRestJsonMember(Ec2LaunchTemplate)),
    ec2Vpc: optionalKey(optionalRestJsonMember(Ec2Vpc)),
    ec2Image: optionalKey(optionalRestJsonMember(Ec2Image)),
    cloudformationStack: optionalKey(
      optionalRestJsonMember(CloudformationStack),
    ),
    bedrockGuardrail: optionalKey(
      optionalRestJsonMember(BedrockGuardrailResource),
    ),
  }).annotate({ identifier: "ResourceData" }),
);

export type ResourceData = typeof ResourceData.Type;

export const OrganizationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    organizationStatistics: optionalKey(
      optionalRestJsonMember(OrganizationStatistics),
    ),
  }).annotate({ identifier: "OrganizationDetails" }),
);

export type OrganizationDetails = typeof OrganizationDetails.Type;

export const UnprocessedDataSourcesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      malwareProtection: optionalKey(
        optionalRestJsonMember(MalwareProtectionConfigurationResult),
      ),
    }).annotate({ identifier: "UnprocessedDataSourcesResult" }),
);

export type UnprocessedDataSourcesResult =
  typeof UnprocessedDataSourcesResult.Type;

export const DataSourceConfigurationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      cloudTrail: CloudTrailConfigurationResult,
      dnsLogs: DNSLogsConfigurationResult,
      flowLogs: FlowLogsConfigurationResult,
      s3Logs: S3LogsConfigurationResult,
      kubernetes: optionalKey(
        optionalRestJsonMember(KubernetesConfigurationResult),
      ),
      malwareProtection: optionalKey(
        optionalRestJsonMember(MalwareProtectionConfigurationResult),
      ),
    }).annotate({ identifier: "DataSourceConfigurationsResult" }),
);

export type DataSourceConfigurationsResult =
  typeof DataSourceConfigurationsResult.Type;

export const GetRemainingFreeTrialDaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accounts: optionalKey(
        optionalRestJsonMember(Schema_Array(AccountFreeTrialInfo)),
      ),
      unprocessedAccounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnprocessedAccount).check(
            isMinLength(0),
            isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type GetRemainingFreeTrialDaysResponseContent =
  typeof GetRemainingFreeTrialDaysResponseContent.Type;

export const GetUsageStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      usageStatistics: optionalKey(optionalRestJsonMember(UsageStatistics)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetUsageStatisticsResponseContent =
  typeof GetUsageStatisticsResponseContent.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      autoEnable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      memberAccountLimitReached: Schema_Boolean,
      dataSources: optionalKey(
        optionalRestJsonMember(OrganizationDataSourceConfigurationsResult),
      ),
      features: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationFeatureConfigurationResult),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      autoEnableOrganizationMembers: optionalKey(
        optionalRestJsonMember(AutoEnableMembers),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const GetCustomDetectionRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rule: RuleDetail,
    }),
  );

export type GetCustomDetectionRuleResponseContent =
  typeof GetCustomDetectionRuleResponseContent.Type;

export const GetMalwareScanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      scanId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      detectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      adminDetectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      resourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      resourceType: optionalKey(
        optionalRestJsonMember(MalwareProtectionResourceType),
      ),
      scannedResourcesCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      skippedResourcesCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      failedResourcesCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      scannedResources: optionalKey(
        optionalRestJsonMember(Schema_Array(ScannedResource)),
      ),
      scanConfiguration: optionalKey(optionalRestJsonMember(ScanConfiguration)),
      scanCategory: optionalKey(optionalRestJsonMember(ScanCategory)),
      scanStatus: optionalKey(
        optionalRestJsonMember(MalwareProtectionScanStatus),
      ),
      scanStatusReason: optionalKey(optionalRestJsonMember(ScanStatusReason)),
      scanType: optionalKey(optionalRestJsonMember(MalwareProtectionScanType)),
      scanStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      scanCompletedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      scanResultDetails: optionalKey(
        optionalRestJsonMember(GetMalwareScanResultDetails),
      ),
    }),
);

export type GetMalwareScanResponseContent =
  typeof GetMalwareScanResponseContent.Type;

export const GetMalwareScanSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scanResourceCriteria: optionalKey(
        optionalRestJsonMember(ScanResourceCriteria),
      ),
      ebsSnapshotPreservation: optionalKey(
        optionalRestJsonMember(EbsSnapshotPreservation),
      ),
    }),
  );

export type GetMalwareScanSettingsResponseContent =
  typeof GetMalwareScanSettingsResponseContent.Type;

export const UpdateMalwareScanSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      scanResourceCriteria: optionalKey(
        optionalRestJsonMember(ScanResourceCriteria),
      ),
      ebsSnapshotPreservation: optionalKey(
        optionalRestJsonMember(EbsSnapshotPreservation),
      ),
    }),
  );

export type UpdateMalwareScanSettingsRequest =
  typeof UpdateMalwareScanSettingsRequest.Type;

export const CoverageResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    detectorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      ),
    ),
    resourceDetails: optionalKey(
      optionalRestJsonMember(CoverageResourceDetails),
    ),
    coverageStatus: optionalKey(optionalRestJsonMember(CoverageStatus)),
    issue: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CoverageResource" }),
);

export type CoverageResource = typeof CoverageResource.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      autoEnable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dataSources: optionalKey(
        optionalRestJsonMember(OrganizationDataSourceConfigurations),
      ),
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(OrganizationFeatureConfiguration)),
      ),
      autoEnableOrganizationMembers: optionalKey(
        optionalRestJsonMember(AutoEnableMembers),
      ),
    }),
  );

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequest.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionType: optionalKey(optionalRestJsonMember(Schema_String)),
    awsApiCallAction: optionalKey(optionalRestJsonMember(AwsApiCallAction)),
    dnsRequestAction: optionalKey(optionalRestJsonMember(DnsRequestAction)),
    networkConnectionAction: optionalKey(
      optionalRestJsonMember(NetworkConnectionAction),
    ),
    portProbeAction: optionalKey(optionalRestJsonMember(PortProbeAction)),
    kubernetesApiCallAction: optionalKey(
      optionalRestJsonMember(KubernetesApiCallAction),
    ),
    kubernetesPermissionCheckedDetails: optionalKey(
      optionalRestJsonMember(KubernetesPermissionCheckedDetails),
    ),
    kubernetesRoleBindingDetails: optionalKey(
      optionalRestJsonMember(KubernetesRoleBindingDetails),
    ),
    kubernetesRoleDetails: optionalKey(
      optionalRestJsonMember(KubernetesRoleDetails),
    ),
    rdsLoginAttemptAction: optionalKey(
      optionalRestJsonMember(RdsLoginAttemptAction),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const InvestigationSummaryData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingType: optionalKey(optionalRestJsonMember(Schema_String)),
    threatAssessment: optionalKey(optionalRestJsonMember(ThreatAssessment)),
    countermeasures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Countermeasure).check(isMaxLength(20)),
      ),
    ),
    accountAnalysis: optionalKey(optionalRestJsonMember(AccountAnalysis)),
    organizationAnalysis: optionalKey(
      optionalRestJsonMember(OrganizationAnalysis),
    ),
    keyObservations: optionalKey(optionalRestJsonMember(KeyObservations)),
    recommendations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Recommendation).check(isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "InvestigationSummaryData" }),
);

export type InvestigationSummaryData = typeof InvestigationSummaryData.Type;

export const ObservationRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    observationType: ObservationType,
    findingDetail: optionalKey(optionalRestJsonMember(FindingDetail)),
    resource: optionalKey(optionalRestJsonMember(InvestigationResource)),
    networkActivity: optionalKey(optionalRestJsonMember(NetworkActivity)),
    rdsLoginActivity: optionalKey(optionalRestJsonMember(RdsLoginActivity)),
    s3Activity: optionalKey(optionalRestJsonMember(S3Activity)),
    kubernetesActivity: optionalKey(optionalRestJsonMember(KubernetesActivity)),
    malwareScan: optionalKey(optionalRestJsonMember(InvestigationMalwareScan)),
    relatedFindings: optionalKey(optionalRestJsonMember(RelatedFindings)),
    detectionCoverage: optionalKey(optionalRestJsonMember(DetectionCoverage)),
    accountOverview: optionalKey(optionalRestJsonMember(AccountOverview)),
    recommendations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Recommendation).check(isMaxLength(25)),
      ),
    ),
    runtimeSignals: optionalKey(optionalRestJsonMember(RuntimeSignals)),
    distribution: optionalKey(optionalRestJsonMember(Distribution)),
    representativeResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RepresentativeFinding).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
    indicators: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InvestigationIndicator).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "ObservationRecord" }),
);

export type ObservationRecord = typeof ObservationRecord.Type;

export const S3BucketDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    owner: optionalKey(optionalRestJsonMember(Owner)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    defaultServerSideEncryption: optionalKey(
      optionalRestJsonMember(DefaultServerSideEncryption),
    ),
    publicAccess: optionalKey(optionalRestJsonMember(PublicAccess)),
    s3ObjectDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(S3ObjectDetail)),
    ),
  }).annotate({ identifier: "S3BucketDetail" }),
);

export type S3BucketDetail = typeof S3BucketDetail.Type;

export const EbsVolumeScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scanId: optionalKey(optionalRestJsonMember(Schema_String)),
    scanStartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanCompletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    triggerFindingId: optionalKey(optionalRestJsonMember(Schema_String)),
    sources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    scanDetections: optionalKey(optionalRestJsonMember(ScanDetections)),
    scanType: optionalKey(optionalRestJsonMember(ScanType)),
  }).annotate({ identifier: "EbsVolumeScanDetails" }),
);

export type EbsVolumeScanDetails = typeof EbsVolumeScanDetails.Type;

export const AnomalyUnusual = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    behavior: optionalKey(optionalRestJsonMember(Behavior)),
  }).annotate({ identifier: "AnomalyUnusual" }),
);

export type AnomalyUnusual = typeof AnomalyUnusual.Type;

export const ResourceV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: Schema_String,
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: FindingResourceType,
    region: optionalKey(optionalRestJsonMember(Schema_String)),
    service: optionalKey(optionalRestJsonMember(Schema_String)),
    cloudPartition: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    data: optionalKey(optionalRestJsonMember(ResourceData)),
  }).annotate({ identifier: "ResourceV2" }),
);

export type ResourceV2 = typeof ResourceV2.Type;

export const GetOrganizationStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationDetails: optionalKey(
        optionalRestJsonMember(OrganizationDetails),
      ),
    }),
  );

export type GetOrganizationStatisticsResponseContent =
  typeof GetOrganizationStatisticsResponseContent.Type;

export const CreateDetectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      detectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
        ),
      ),
      unprocessedDataSources: optionalKey(
        optionalRestJsonMember(UnprocessedDataSourcesResult),
      ),
    }),
);

export type CreateDetectorResponseContent =
  typeof CreateDetectorResponseContent.Type;

export const GetDetectorResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAt: optionalKey(optionalRestJsonMember(Schema_String)),
    findingPublishingFrequency: optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    serviceRole: Schema_String,
    status: DetectorStatus,
    updatedAt: optionalKey(optionalRestJsonMember(Schema_String)),
    dataSources: optionalKey(
      optionalRestJsonMember(DataSourceConfigurationsResult),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    features: optionalKey(
      optionalRestJsonMember(Schema_Array(DetectorFeatureConfigurationResult)),
    ),
  }),
);

export type GetDetectorResponseContent = typeof GetDetectorResponseContent.Type;

export const MemberDataSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: Schema_String.check(isMinCodePoints(12), isMaxCodePoints(12)),
      dataSources: DataSourceConfigurationsResult,
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(MemberFeaturesConfigurationResult)),
      ),
    }).annotate({ identifier: "MemberDataSourceConfiguration" }),
);

export type MemberDataSourceConfiguration =
  typeof MemberDataSourceConfiguration.Type;

export const ListCoverageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resources: Schema_Array(CoverageResource),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCoverageResponseContent =
  typeof ListCoverageResponseContent.Type;

export const Investigation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investigationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    status: InvestigationStatus,
    triggerPrompt: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    triggeredBy: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    metadata: optionalKey(optionalRestJsonMember(InvestigationMetadata)),
    cloud: optionalKey(optionalRestJsonMember(CloudDetails)),
    riskLevel: optionalKey(optionalRestJsonMember(RiskLevel)),
    risk: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    confidence: optionalKey(optionalRestJsonMember(Confidence)),
    summary: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(262144)),
      ),
    ),
    summaryData: optionalKey(optionalRestJsonMember(InvestigationSummaryData)),
    scope: optionalKey(optionalRestJsonMember(InvestigationScope)),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    error: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "Investigation" }),
);

export type Investigation = typeof Investigation.Type;

export const SupportingData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fetch: FetchRecord,
      }).annotate({ title: "fetch" }),
      Struct({
        analysis: AnalysisRecord,
      }).annotate({ title: "analysis" }),
      Struct({
        observation: ObservationRecord,
      }).annotate({ title: "observation" }),
      Struct({
        metadata: MetadataRecord,
      }).annotate({ title: "metadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SupportingData" }),
);

export type SupportingData = typeof SupportingData.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyDetails: optionalKey(optionalRestJsonMember(AccessKeyDetails)),
    s3BucketDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(S3BucketDetail)),
    ),
    instanceDetails: optionalKey(optionalRestJsonMember(InstanceDetails)),
    eksClusterDetails: optionalKey(optionalRestJsonMember(EksClusterDetails)),
    kubernetesDetails: optionalKey(optionalRestJsonMember(KubernetesDetails)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    ebsVolumeDetails: optionalKey(optionalRestJsonMember(EbsVolumeDetails)),
    ecsClusterDetails: optionalKey(optionalRestJsonMember(EcsClusterDetails)),
    containerDetails: optionalKey(optionalRestJsonMember(Container)),
    lambdaDetails: optionalKey(optionalRestJsonMember(LambdaDetails)),
    rdsDbInstanceDetails: optionalKey(
      optionalRestJsonMember(RdsDbInstanceDetails),
    ),
    rdsLimitlessDbDetails: optionalKey(
      optionalRestJsonMember(RdsLimitlessDbDetails),
    ),
    rdsDbUserDetails: optionalKey(optionalRestJsonMember(RdsDbUserDetails)),
    ebsSnapshotDetails: optionalKey(optionalRestJsonMember(EbsSnapshotDetails)),
    ec2ImageDetails: optionalKey(optionalRestJsonMember(Ec2ImageDetails)),
    recoveryPointDetails: optionalKey(
      optionalRestJsonMember(RecoveryPointDetails),
    ),
    bedrockGuardrailDetails: optionalKey(
      optionalRestJsonMember(BedrockGuardrailDetails),
    ),
    modelDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ModelDetail)),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profiles: optionalKey(optionalRestJsonMember(AnomalyProfiles)),
    unusual: optionalKey(optionalRestJsonMember(AnomalyUnusual)),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = typeof Anomaly.Type;

export const Sequence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uid: Schema_String,
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
    actors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Actor).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceV2).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    endpoints: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NetworkEndpoint).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    signals: Schema_Array(Signal).check(isMinLength(1), isMaxLength(100)),
    sequenceIndicators: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Indicator).check(isMinLength(0), isMaxLength(400)),
      ),
    ),
    additionalSequenceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1), isMaxCodePoints(100))),
      ),
    ),
  }).annotate({ identifier: "Sequence" }),
);

export type Sequence = typeof Sequence.Type;

export const GetMemberDetectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      members: Schema_Array(MemberDataSourceConfiguration).check(
        isMinLength(1),
        isMaxLength(50),
      ),
      unprocessedAccounts: Schema_Array(UnprocessedAccount).check(
        isMinLength(0),
        isMaxLength(50),
      ),
    }),
  );

export type GetMemberDetectorsResponseContent =
  typeof GetMemberDetectorsResponseContent.Type;

export const GetInvestigationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      investigation: Investigation,
    }),
);

export type GetInvestigationResponseContent =
  typeof GetInvestigationResponseContent.Type;

export const InvestigationRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    type: RecordType,
    title: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    narrative: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    supportingData: optionalKey(optionalRestJsonMember(SupportingData)),
  }).annotate({ identifier: "InvestigationRecord" }),
);

export type InvestigationRecord = typeof InvestigationRecord.Type;

export const Detection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomaly: optionalKey(optionalRestJsonMember(Anomaly)),
    sequence: optionalKey(optionalRestJsonMember(Sequence)),
  }).annotate({ identifier: "Detection" }),
);

export type Detection = typeof Detection.Type;

export const ListInvestigationRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      investigationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      status: InvestigationStatus,
      records: Schema_Array(InvestigationRecord).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListInvestigationRecordsResponseContent =
  typeof ListInvestigationRecordsResponseContent.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(optionalRestJsonMember(Action)),
    evidence: optionalKey(optionalRestJsonMember(Evidence)),
    archived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    detectorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(300)),
      ),
    ),
    eventFirstSeen: optionalKey(optionalRestJsonMember(Schema_String)),
    eventLastSeen: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRole: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
    userFeedback: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalInfo: optionalKey(optionalRestJsonMember(ServiceAdditionalInfo)),
    featureName: optionalKey(optionalRestJsonMember(Schema_String)),
    ebsVolumeScanDetails: optionalKey(
      optionalRestJsonMember(EbsVolumeScanDetails),
    ),
    runtimeDetails: optionalKey(optionalRestJsonMember(RuntimeDetails)),
    detection: optionalKey(optionalRestJsonMember(Detection)),
    malwareScanDetails: optionalKey(optionalRestJsonMember(MalwareScanDetails)),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String,
    arn: Schema_String,
    confidence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAt: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    partition: optionalKey(optionalRestJsonMember(Schema_String)),
    region: Schema_String,
    resource: Resource,
    schemaVersion: Schema_String,
    service: optionalKey(optionalRestJsonMember(Service)),
    severity: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    updatedAt: Schema_String,
    associatedAttackSequenceArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    customDetectionRuleName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const GetFindingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findings: Schema_Array(Finding).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type GetFindingsResponseContent = typeof GetFindingsResponseContent.Type;
