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
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=_\\-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_/.-]{0,63}:\\d+:detector\\/[A-Za-z0-9_/.-]{32,264}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[A-Za-z-]+:[A-Za-z0-9]+:[A-Za-z0-9-]+:\\d+:(([A-Za-z0-9-]+)[:\\/])?[A-Za-z0-9:-]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:([0-9]*|aws):.+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.\\-:/]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\\-]+\\/[a-zA-Z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT))$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+){1,3}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(([1-9][0-9]{0,7})|(DRAFT)|(ENFORCED))$", "u"),
  ),
);

export const AcceptAdministratorInvitationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      administratorId: Schema_String,
      invitationId: Schema_String,
    }),
  );

export type AcceptAdministratorInvitationRequest =
  typeof AcceptAdministratorInvitationRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const AcceptInvitationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    masterId: Schema_String,
    invitationId: Schema_String,
  }),
);

export type AcceptInvitationRequest = typeof AcceptInvitationRequest.Type;

export const ArchiveFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    findingIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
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
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(64),
      ),
    }),
);

export type CreateFilterResponseContent =
  typeof CreateFilterResponseContent.Type;

export const CreateIPSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipSetId: Schema_String,
  }),
);

export type CreateIPSetResponseContent = typeof CreateIPSetResponseContent.Type;

export const CreateInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    triggerPrompt: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
  }),
);

export type CreateInvestigationRequest = typeof CreateInvestigationRequest.Type;

export const CreateInvestigationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      investigationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type CreateInvestigationResponseContent =
  typeof CreateInvestigationResponseContent.Type;

export const CreateMalwareProtectionPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      malwareProtectionPlanId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateMalwareProtectionPlanResponseContent =
  typeof CreateMalwareProtectionPlanResponseContent.Type;

export const CreatePublishingDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationId: Schema_String,
    }),
  );

export type CreatePublishingDestinationResponseContent =
  typeof CreatePublishingDestinationResponseContent.Type;

export const CreateSampleFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      findingTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
    }),
);

export type CreateSampleFindingsRequest =
  typeof CreateSampleFindingsRequest.Type;

export const CreateThreatEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatEntitySetId: Schema_String,
    }),
  );

export type CreateThreatEntitySetResponseContent =
  typeof CreateThreatEntitySetResponseContent.Type;

export const CreateThreatIntelSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatIntelSetId: Schema_String,
    }),
  );

export type CreateThreatIntelSetResponseContent =
  typeof CreateThreatIntelSetResponseContent.Type;

export const CreateTrustedEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trustedEntitySetId: Schema_String,
    }),
  );

export type CreateTrustedEntitySetResponseContent =
  typeof CreateTrustedEntitySetResponseContent.Type;

export const DeclineInvitationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type DeclineInvitationsRequest = typeof DeclineInvitationsRequest.Type;

export const DeleteCustomDetectionRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      AssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }),
  );

export type DeleteCustomDetectionRuleAssociationRequest =
  typeof DeleteCustomDetectionRuleAssociationRequest.Type;

export const DeleteDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
  }),
);

export type DeleteDetectorRequest = typeof DeleteDetectorRequest.Type;

export const DeleteFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    FilterName: Schema_String,
  }),
);

export type DeleteFilterRequest = typeof DeleteFilterRequest.Type;

export const DeleteIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    IpSetId: Schema_String,
  }),
);

export type DeleteIPSetRequest = typeof DeleteIPSetRequest.Type;

export const DeleteInvitationsRequest = DeclineInvitationsRequest;

export type DeleteInvitationsRequest = typeof DeleteInvitationsRequest.Type;

export const DeleteMalwareProtectionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MalwareProtectionPlanId: Schema_String,
    }),
  );

export type DeleteMalwareProtectionPlanRequest =
  typeof DeleteMalwareProtectionPlanRequest.Type;

export const DeleteMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    accountIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type DeleteMembersRequest = typeof DeleteMembersRequest.Type;

export const DeletePublishingDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      DestinationId: Schema_String,
    }),
  );

export type DeletePublishingDestinationRequest =
  typeof DeletePublishingDestinationRequest.Type;

export const DeleteThreatEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      ThreatEntitySetId: Schema_String,
    }),
);

export type DeleteThreatEntitySetRequest =
  typeof DeleteThreatEntitySetRequest.Type;

export const DeleteThreatIntelSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      ThreatIntelSetId: Schema_String,
    }),
);

export type DeleteThreatIntelSetRequest =
  typeof DeleteThreatIntelSetRequest.Type;

export const DeleteTrustedEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      TrustedEntitySetId: Schema_String,
    }),
);

export type DeleteTrustedEntitySetRequest =
  typeof DeleteTrustedEntitySetRequest.Type;

export const DescribeOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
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
    Schema_Struct({
      RuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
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

export const GetInvestigationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    InvestigationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type GetInvestigationRequest = typeof GetInvestigationRequest.Type;

export const GetInvitationsCountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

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

export const GetMalwareProtectionPlanRequest =
  DeleteMalwareProtectionPlanRequest;

export type GetMalwareProtectionPlanRequest =
  typeof GetMalwareProtectionPlanRequest.Type;

export const GetMalwareScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    accountIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    disableEmailNotification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InviteMembersRequest = typeof InviteMembersRequest.Type;

export const ListDetectorsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDetectorsRequest = typeof ListDetectorsRequest.Type;

export const ListDetectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      detectorIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDetectorsResponseContent =
  typeof ListDetectorsResponseContent.Type;

export const ListFiltersRequest = DescribeOrganizationConfigurationRequest;

export type ListFiltersRequest = typeof ListFiltersRequest.Type;

export const ListFiltersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterNames: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(64),
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFiltersResponseContent = typeof ListFiltersResponseContent.Type;

export const ListFindingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFindingsResponseContent =
  typeof ListFindingsResponseContent.Type;

export const ListIPSetsRequest = DescribeOrganizationConfigurationRequest;

export type ListIPSetsRequest = typeof ListIPSetsRequest.Type;

export const ListIPSetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipSetIds: Schema_Array(Schema_String).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIPSetsResponseContent = typeof ListIPSetsResponseContent.Type;

export const ListInvitationsRequest = ListDetectorsRequest;

export type ListInvitationsRequest = typeof ListInvitationsRequest.Type;

export const ListMalwareProtectionPlansRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMalwareProtectionPlansRequest =
  typeof ListMalwareProtectionPlansRequest.Type;

export const ListMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OnlyAssociated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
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
    Schema_Struct({
      threatEntitySetIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThreatEntitySetsResponseContent =
  typeof ListThreatEntitySetsResponseContent.Type;

export const ListThreatIntelSetsRequest =
  DescribeOrganizationConfigurationRequest;

export type ListThreatIntelSetsRequest = typeof ListThreatIntelSetsRequest.Type;

export const ListThreatIntelSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      threatIntelSetIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    Schema_Struct({
      trustedEntitySetIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTrustedEntitySetsResponseContent =
  typeof ListTrustedEntitySetsResponseContent.Type;

export const StartMalwareScanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scanId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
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
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_6),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateFilterResponseContent = CreateFilterResponseContent;

export type UpdateFilterResponseContent =
  typeof UpdateFilterResponseContent.Type;

export const UpdateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    IpSetId: Schema_String,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    activate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type UpdateIPSetRequest = typeof UpdateIPSetRequest.Type;

export const UpdateThreatEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      ThreatEntitySetId: Schema_String,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      location: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateThreatEntitySetRequest =
  typeof UpdateThreatEntitySetRequest.Type;

export const UpdateThreatIntelSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      ThreatIntelSetId: Schema_String,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      location: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      activate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
          ),
        ),
      ),
    }),
);

export type UpdateThreatIntelSetRequest =
  typeof UpdateThreatIntelSetRequest.Type;

export const UpdateTrustedEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      TrustedEntitySetId: Schema_String,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      location: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "FilterAction" }),
  ),
);

export type FilterAction = typeof FilterAction.Type;

export const IpSetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "IpSetFormat" }),
  ),
);

export type IpSetFormat = typeof IpSetFormat.Type;

export const AccountDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    email: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "AccountDetail" }),
);

export type AccountDetail = typeof AccountDetail.Type;

export const UnprocessedAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    result: Schema_String,
  }).annotate({ identifier: "UnprocessedAccount" }),
);

export type UnprocessedAccount = typeof UnprocessedAccount.Type;

export const DestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "DestinationType" }),
  ),
);

export type DestinationType = typeof DestinationType.Type;

export const DestinationProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }).annotate({ identifier: "DestinationProperties" }),
);

export type DestinationProperties = typeof DestinationProperties.Type;

export const ThreatEntitySetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({
      identifier: "ThreatEntitySetFormat",
    }),
  ),
);

export type ThreatEntitySetFormat = typeof ThreatEntitySetFormat.Type;

export const ThreatIntelSetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({
      identifier: "ThreatIntelSetFormat",
    }),
  ),
);

export type ThreatIntelSetFormat = typeof ThreatIntelSetFormat.Type;

export const TrustedEntitySetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({
      identifier: "TrustedEntitySetFormat",
    }),
  ),
);

export type TrustedEntitySetFormat = typeof TrustedEntitySetFormat.Type;

export const AutoEnableMembers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoEnableMembers" }),
);

export type AutoEnableMembers = typeof AutoEnableMembers.Type;

export const PublishingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "PublishingStatus" }),
  ),
);

export type PublishingStatus = typeof PublishingStatus.Type;

export const Administrator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    invitationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    invitedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Administrator" }),
);

export type Administrator = typeof Administrator.Type;

export const CoverageStatisticsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoverageStatisticsType" }),
);

export type CoverageStatisticsType = typeof CoverageStatisticsType.Type;

export const DetectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "DetectorStatus" }),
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
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "IpSetStatus" }),
  ),
);

export type IpSetStatus = typeof IpSetStatus.Type;

export const MalwareProtectionPlanStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MalwareProtectionPlanStatus" }),
);

export type MalwareProtectionPlanStatus =
  typeof MalwareProtectionPlanStatus.Type;

export const MalwareProtectionPlanStatusReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    invitationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    invitedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Master" }),
);

export type Master = typeof Master.Type;

export const Member = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    detectorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    masterId: Schema_String,
    email: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    relationshipStatus: Schema_String,
    invitedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_String,
    administratorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Member" }),
);

export type Member = typeof Member.Type;

export const ThreatEntitySetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({
      identifier: "ThreatEntitySetStatus",
    }),
  ),
);

export type ThreatEntitySetStatus = typeof ThreatEntitySetStatus.Type;

export const ThreatIntelSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({
      identifier: "ThreatIntelSetStatus",
    }),
  ),
);

export type ThreatIntelSetStatus = typeof ThreatIntelSetStatus.Type;

export const TrustedEntitySetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({
      identifier: "TrustedEntitySetStatus",
    }),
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

export const Invitation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    invitationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    relationshipStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    invitedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Invitation" }),
);

export type Invitation = typeof Invitation.Type;

export const MalwareProtectionPlanSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      malwareProtectionPlanId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "MalwareProtectionPlanSummary" }),
);

export type MalwareProtectionPlanSummary =
  typeof MalwareProtectionPlanSummary.Type;

export const S3ObjectForSendObjectMalwareScan =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      versionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "S3ObjectForSendObjectMalwareScan" }),
  );

export type S3ObjectForSendObjectMalwareScan =
  typeof S3ObjectForSendObjectMalwareScan.Type;

export const Feedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Feedback" }),
);

export type Feedback = typeof Feedback.Type;

export const S3LogsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    bucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    objectPrefixes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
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
  Schema_Struct({
    instanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const VolumeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    deviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumeSizeInGB: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    encryptionType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    snapshotArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VolumeDetail" }),
);

export type VolumeDetail = typeof VolumeDetail.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScanType" }),
);

export type ScanType = typeof ScanType.Type;

export const OrganizationS3LogsConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CountByResourceType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CountByResourceType = typeof CountByResourceType.Type;

export const CountByCoverageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    Schema_isPropertyNames(Schema_String).annotate({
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
  Schema_Struct({
    expression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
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
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CountBySeverity",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CountBySeverity = typeof CountBySeverity.Type;

export const AccountStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastGeneratedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AccountStatistics" }),
);

export type AccountStatistics = typeof AccountStatistics.Type;

export const DateStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    date: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastGeneratedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    severity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DateStatistics" }),
);

export type DateStatistics = typeof DateStatistics.Type;

export const FindingTypeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastGeneratedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FindingTypeStatistics" }),
);

export type FindingTypeStatistics = typeof FindingTypeStatistics.Type;

export const ResourceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastGeneratedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    totalFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ResourceStatistics" }),
);

export type ResourceStatistics = typeof ResourceStatistics.Type;

export const SeverityStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastGeneratedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    severity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    totalFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SeverityStatistics" }),
);

export type SeverityStatistics = typeof SeverityStatistics.Type;

export const InvestigationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "InvestigationStatus" }),
  ),
);

export type InvestigationStatus = typeof InvestigationStatus.Type;

export const RiskLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "RiskLevel" }),
  ),
);

export type RiskLevel = typeof RiskLevel.Type;

export const Confidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "Confidence" }),
  ),
);

export type Confidence = typeof Confidence.Type;

export const IncrementalScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baselineResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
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

export const AdminStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "AdminStatus" }),
  ),
);

export type AdminStatus = typeof AdminStatus.Type;

export const UpdateS3BucketResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    objectPrefixes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateS3BucketResource" }),
);

export type UpdateS3BucketResource = typeof UpdateS3BucketResource.Type;

export const OrganizationS3LogsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autoEnable: Schema_Boolean,
    }).annotate({ identifier: "OrganizationS3LogsConfiguration" }),
);

export type OrganizationS3LogsConfiguration =
  typeof OrganizationS3LogsConfiguration.Type;

export const KubernetesAuditLogsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enable: Schema_Boolean,
    }).annotate({ identifier: "KubernetesAuditLogsConfiguration" }),
  );

export type KubernetesAuditLogsConfiguration =
  typeof KubernetesAuditLogsConfiguration.Type;

export const ScanEc2InstanceWithFindings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ebsVolumes: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Schema_Struct({
    eq: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    neq: Schema_optionalKey(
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
    equals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    notEquals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    greaterThan: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    greaterThanOrEqual: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lessThan: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lessThanOrEqual: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    matches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    notMatches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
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
  Schema_Struct({
    equalsValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    greaterThan: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lessThan: Schema_optionalKey(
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
    Schema_Struct({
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
  Schema_Struct({
    equals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    notEquals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "CoverageFilterCondition" }),
);

export type CoverageFilterCondition = typeof CoverageFilterCondition.Type;

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "DataSourceStatus" }),
  ),
);

export type DataSourceStatus = typeof DataSourceStatus.Type;

export const AccessKeyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessKeyDetails" }),
);

export type AccessKeyDetails = typeof AccessKeyDetails.Type;

export const RdsDbUserDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    application: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    database: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ssl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    authMethod: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RdsDbUserDetails" }),
);

export type RdsDbUserDetails = typeof RdsDbUserDetails.Type;

export const EbsSnapshotDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EbsSnapshotDetails" }),
);

export type EbsSnapshotDetails = typeof EbsSnapshotDetails.Type;

export const Ec2ImageDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Ec2ImageDetails" }),
);

export type Ec2ImageDetails = typeof Ec2ImageDetails.Type;

export const ModelDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ModelDetail" }),
);

export type ModelDetail = typeof ModelDetail.Type;

export const ServiceAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceAdditionalInfo" }),
);

export type ServiceAdditionalInfo = typeof ServiceAdditionalInfo.Type;

export const Product = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    feature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Product" }),
);

export type Product = typeof Product.Type;

export const CloudProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "CloudProvider" }),
  ),
);

export type CloudProvider = typeof CloudProvider.Type;

export const EbsSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "EbsSnapshot" }),
);

export type EbsSnapshot = typeof EbsSnapshot.Type;

export const ScanConfigurationContinuousScanDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      startTime: Schema_optionalKey(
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
  Schema_Struct({
    freeTrialDaysRemaining: Schema_optionalKey(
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
  Schema_Struct({
    amount: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    unit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Total" }),
);

export type Total = typeof Total.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ListMalwareScansCriterionKey = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ListMalwareScansCriterionKey" }),
);

export type ListMalwareScansCriterionKey =
  typeof ListMalwareScansCriterionKey.Type;

export const ContinuousScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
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
    Schema_Struct({
      autoEnable: Schema_Boolean,
    }).annotate({ identifier: "OrganizationKubernetesAuditLogsConfiguration" }),
  );

export type OrganizationKubernetesAuditLogsConfiguration =
  typeof OrganizationKubernetesAuditLogsConfiguration.Type;

export const OrganizationEbsVolumesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autoEnable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "OrganizationEbsVolumesResult" }),
);

export type OrganizationEbsVolumesResult =
  typeof OrganizationEbsVolumesResult.Type;

export const DetectionRuleEksRequirements = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      minAgentVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      minAgentVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
    Schema_Struct({
      minAgentVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleEcsFargateRequirements" }),
  );

export type DetectionRuleEcsFargateRequirements =
  typeof DetectionRuleEcsFargateRequirements.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Owner" }),
);

export type Owner = typeof Owner.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DefaultServerSideEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      encryptionType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      kmsMasterKeyArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "DefaultServerSideEncryption" }),
);

export type DefaultServerSideEncryption =
  typeof DefaultServerSideEncryption.Type;

export const S3ObjectDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    objectArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    eTag: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    versionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3ObjectDetail" }),
);

export type S3ObjectDetail = typeof S3ObjectDetail.Type;

export const IamInstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IamInstanceProfile" }),
);

export type IamInstanceProfile = typeof IamInstanceProfile.Type;

export const ProductCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    productCodeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    productCodeType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProductCode" }),
);

export type ProductCode = typeof ProductCode.Type;

export const VolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mountPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VolumeMount" }),
);

export type VolumeMount = typeof VolumeMount.Type;

export const SecurityContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    privileged: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    allowPrivilegeEscalation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SecurityContext" }),
);

export type SecurityContext = typeof SecurityContext.Type;

export const BedrockGuardrail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8),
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
  Schema_Struct({
    domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    protocol: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    blocked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    domainWithSuffix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcOwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }).annotate({ identifier: "DnsRequestAction" }),
);

export type DnsRequestAction = typeof DnsRequestAction.Type;

export const KubernetesPermissionCheckedDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      verb: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      allowed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "KubernetesPermissionCheckedDetails" }),
  );

export type KubernetesPermissionCheckedDetails =
  typeof KubernetesPermissionCheckedDetails.Type;

export const KubernetesRoleBindingDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      kind: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      uid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      roleRefName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      roleRefKind: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "KubernetesRoleBindingDetails" }),
);

export type KubernetesRoleBindingDetails =
  typeof KubernetesRoleBindingDetails.Type;

export const KubernetesRoleDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kind: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    uid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KubernetesRoleDetails" }),
);

export type KubernetesRoleDetails = typeof KubernetesRoleDetails.Type;

export const ThreatIntelligenceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatListName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    threatNames: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    threatFileSha256: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThreatIntelligenceDetail" }),
);

export type ThreatIntelligenceDetail = typeof ThreatIntelligenceDetail.Type;

export const AdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    versionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    deviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "AdditionalInfo" }),
);

export type AdditionalInfo = typeof AdditionalInfo.Type;

export const ScanConditionPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "ScanConditionPair" }),
);

export type ScanConditionPair = typeof ScanConditionPair.Type;

export const AddonDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addonVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    addonStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AddonDetails" }),
);

export type AddonDetails = typeof AddonDetails.Type;

export const ManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagementType" }),
);

export type ManagementType = typeof ManagementType.Type;

export const ContainerInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coveredContainerInstances: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compatibleContainerInstances: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ContainerInstanceDetails" }),
);

export type ContainerInstanceDetails = typeof ContainerInstanceDetails.Type;

export const AgentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AgentDetails" }),
);

export type AgentDetails = typeof AgentDetails.Type;

export const OrganizationEbsVolumes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoEnable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OrganizationEbsVolumes" }),
);

export type OrganizationEbsVolumes = typeof OrganizationEbsVolumes.Type;

export const PrivateIpAddressDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    privateDnsName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "PrivateIpAddressDetails" }),
);

export type PrivateIpAddressDetails = typeof PrivateIpAddressDetails.Type;

export const SecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    groupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SecurityGroup" }),
);

export type SecurityGroup = typeof SecurityGroup.Type;

export const ImpersonatedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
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
  Schema_Struct({
    domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DomainDetails" }),
);

export type DomainDetails = typeof DomainDetails.Type;

export const RemoteAccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    affiliated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    awsServiceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RemoteAccountDetails" }),
);

export type RemoteAccountDetails = typeof RemoteAccountDetails.Type;

export const AffectedResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AffectedResources",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AffectedResources = typeof AffectedResources.Type;

export const LocalPortDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    portName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LocalPortDetails" }),
);

export type LocalPortDetails = typeof LocalPortDetails.Type;

export const LocalIpDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAddressV4: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ipAddressV6: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "LocalIpDetails" }),
);

export type LocalIpDetails = typeof LocalIpDetails.Type;

export const RemotePortDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    portName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RemotePortDetails" }),
);

export type RemotePortDetails = typeof RemotePortDetails.Type;

export const LoginAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    application: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    failedLoginAttempts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    successfulLoginAttempts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "LoginAttribute" }),
);

export type LoginAttribute = typeof LoginAttribute.Type;

export const ScannedItemCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalGb: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    files: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    volumes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ScannedItemCount" }),
);

export type ScannedItemCount = typeof ScannedItemCount.Type;

export const ThreatsDetectedItemCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    files: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ThreatsDetectedItemCount" }),
);

export type ThreatsDetectedItemCount = typeof ThreatsDetectedItemCount.Type;

export const HighestSeverityThreatDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      severity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      threatName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      count: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "HighestSeverityThreatDetails" }),
);

export type HighestSeverityThreatDetails =
  typeof HighestSeverityThreatDetails.Type;

export const LineageObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    namespacePid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uuid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executablePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    euid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parentUuid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LineageObject" }),
);

export type LineageObject = typeof LineageObject.Type;

export const ItemPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nestedItemPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ItemPath" }),
);

export type ItemPath = typeof ItemPath.Type;

export const HostPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HostPath" }),
);

export type HostPath = typeof HostPath.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cityName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "City" }),
);

export type City = typeof City.Type;

export const Country = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    countryCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    countryName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Country" }),
);

export type Country = typeof Country.Type;

export const GeoLocation = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "GeoLocation" }),
);

export type GeoLocation = typeof GeoLocation.Type;

export const Organization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    asn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    asnOrg: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    org: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Organization" }),
);

export type Organization = typeof Organization.Type;

export const ActorProcess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
    ),
    path: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
    ),
    sha256: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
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
  Schema_Struct({
    city: Schema_String,
    country: Schema_String,
    lat: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    lon: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  }).annotate({ identifier: "NetworkGeoLocation" }),
);

export type NetworkGeoLocation = typeof NetworkGeoLocation.Type;

export const AutonomousSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const BlockPublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ignorePublicAcls: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    restrictPublicBuckets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    blockPublicAcls: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    blockPublicPolicy: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "BlockPublicAccess" }),
);

export type BlockPublicAccess = typeof BlockPublicAccess.Type;

export const ScanFilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScanFilePath" }),
);

export type ScanFilePath = typeof ScanFilePath.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_String,
    account: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Account" }),
);

export type Account = typeof Account.Type;

export const MfaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MfaStatus" }),
);

export type MfaStatus = typeof MfaStatus.Type;

export const AccessKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessKey" }),
);

export type AccessKey = typeof AccessKey.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eTag: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    versionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const ContainerFindingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_String,
    imageUid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ContainerFindingResource" }),
);

export type ContainerFindingResource = typeof ContainerFindingResource.Type;

export const IamInstanceProfileV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "IamInstanceProfileV2" }),
);

export type IamInstanceProfileV2 = typeof IamInstanceProfileV2.Type;

export const AutoscalingAutoScalingGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ec2InstanceUids: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
    }).annotate({ identifier: "AutoscalingAutoScalingGroup" }),
);

export type AutoscalingAutoScalingGroup =
  typeof AutoscalingAutoScalingGroup.Type;

export const Ec2LaunchTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "Ec2LaunchTemplate" }),
);

export type Ec2LaunchTemplate = typeof Ec2LaunchTemplate.Type;

export const Ec2Vpc = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "Ec2Vpc" }),
);

export type Ec2Vpc = typeof Ec2Vpc.Type;

export const Ec2Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "Ec2Image" }),
);

export type Ec2Image = typeof Ec2Image.Type;

export const CloudformationStack = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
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
  Schema_Struct({
    operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    service: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    error: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    userAgent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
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
  Schema_Struct({
    text: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    number: Schema_optionalKey(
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
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      includeAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
        ),
      ),
      excludeAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type CreateCustomDetectionRuleOrgConfigurationRequest =
  typeof CreateCustomDetectionRuleOrgConfigurationRequest.Type;

export const DeleteCustomDetectionRuleOrgConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RuleId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      Mode: Schema_optionalKey(optionalRestJsonMember(AssociationMode)),
    }),
  );

export type ListCustomDetectionRuleAssociationsRequest =
  typeof ListCustomDetectionRuleAssociationsRequest.Type;

export const UpdateCustomDetectionRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      AssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      mode: AssociationMode,
    }),
  );

export type UpdateCustomDetectionRuleAssociationRequest =
  typeof UpdateCustomDetectionRuleAssociationRequest.Type;

export const UpdateCustomDetectionRuleOrgConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      includeAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
        ),
      ),
      excludeAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
        ),
      ),
    }),
  );

export type UpdateCustomDetectionRuleOrgConfigurationRequest =
  typeof UpdateCustomDetectionRuleOrgConfigurationRequest.Type;

export const AssociationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    associationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    ruleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
    ),
    mode: AssociationMode,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    expiresAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssociationDetail" }),
);

export type AssociationDetail = typeof AssociationDetail.Type;

export const AssociationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    associationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    ruleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    mode: AssociationMode,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    expiresAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssociationSummary" }),
);

export type AssociationSummary = typeof AssociationSummary.Type;

export const CreateCustomDetectionRuleAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCustomDetectionRuleAssociationRequest =
  typeof CreateCustomDetectionRuleAssociationRequest.Type;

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
    ResourceArn: Schema_String.check(schemaPattern_6),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    format: IpSetFormat,
    location: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    activate: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type CreateIPSetRequest = typeof CreateIPSetRequest.Type;

export const CreateMembersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    accountDetails: Schema_Array(AccountDetail).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type CreateMembersRequest = typeof CreateMembersRequest.Type;

export const CreateMembersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      unprocessedAccounts: Schema_Array(UnprocessedAccount).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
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
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      destinationType: DestinationType,
      destinationProperties: DestinationProperties,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreatePublishingDestinationRequest =
  typeof CreatePublishingDestinationRequest.Type;

export const UpdatePublishingDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      DestinationId: Schema_String,
      destinationProperties: Schema_optionalKey(
        optionalRestJsonMember(DestinationProperties),
      ),
    }),
  );

export type UpdatePublishingDestinationRequest =
  typeof UpdatePublishingDestinationRequest.Type;

export const CreateThreatEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      format: ThreatEntitySetFormat,
      location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: Schema_Boolean,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateThreatEntitySetRequest =
  typeof CreateThreatEntitySetRequest.Type;

export const CreateThreatIntelSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      format: ThreatIntelSetFormat,
      location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      activate: Schema_Boolean,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
          ),
        ),
      ),
    }),
);

export type CreateThreatIntelSetRequest =
  typeof CreateThreatIntelSetRequest.Type;

export const CreateTrustedEntitySetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      format: TrustedEntitySetFormat,
      location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      activate: Schema_Boolean,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateTrustedEntitySetRequest =
  typeof CreateTrustedEntitySetRequest.Type;

export const DescribePublishingDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationId: Schema_String,
      destinationType: DestinationType,
      status: PublishingStatus,
      publishingFailureStartTimestamp: Schema_Number.check(Schema_isFinite()),
      destinationProperties: DestinationProperties,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribePublishingDestinationResponseContent =
  typeof DescribePublishingDestinationResponseContent.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationId: Schema_String,
    destinationType: DestinationType,
    status: PublishingStatus,
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const GetAdministratorAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      administrator: Administrator,
    }),
  );

export type GetAdministratorAccountResponseContent =
  typeof GetAdministratorAccountResponseContent.Type;

export const SortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "SortCriteria" }),
);

export type SortCriteria = typeof SortCriteria.Type;

export const GetIPSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    format: IpSetFormat,
    location: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    status: IpSetStatus,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    expectedBucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type GetIPSetResponseContent = typeof GetIPSetResponseContent.Type;

export const GetMasterAccountResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      master: Master,
    }),
);

export type GetMasterAccountResponseContent =
  typeof GetMasterAccountResponseContent.Type;

export const GetMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    members: Schema_Array(Member).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    unprocessedAccounts: Schema_Array(UnprocessedAccount).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type GetMembersResponseContent = typeof GetMembersResponseContent.Type;

export const ListMembersResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    members: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Member).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMembersResponseContent = typeof ListMembersResponseContent.Type;

export const GetThreatEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      format: ThreatEntitySetFormat,
      location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      status: ThreatEntitySetStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetThreatEntitySetResponseContent =
  typeof GetThreatEntitySetResponseContent.Type;

export const GetThreatIntelSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      format: ThreatIntelSetFormat,
      location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      status: ThreatIntelSetStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
          ),
        ),
      ),
    }),
  );

export type GetThreatIntelSetResponseContent =
  typeof GetThreatIntelSetResponseContent.Type;

export const GetTrustedEntitySetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      format: TrustedEntitySetFormat,
      location: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      expectedBucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      status: TrustedEntitySetStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetTrustedEntitySetResponseContent =
  typeof GetTrustedEntitySetResponseContent.Type;

export const ListCustomDetectionRuleOrgConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Status: Schema_optionalKey(
        optionalRestJsonMember(DetectionRuleConfigurationStatus),
      ),
    }),
  );

export type ListCustomDetectionRuleOrgConfigurationsRequest =
  typeof ListCustomDetectionRuleOrgConfigurationsRequest.Type;

export const DetectionRuleOrgConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      status: DetectionRuleConfigurationStatus,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      includeAccountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
      excludeAccountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      expiresAt: Schema_optionalKey(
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
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern,
      ),
      mode: AssociationMode,
      status: DetectionRuleConfigurationStatus,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      expiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DetectionRuleOrgConfigurationSummary" }),
  );

export type DetectionRuleOrgConfigurationSummary =
  typeof DetectionRuleOrgConfigurationSummary.Type;

export const ListInvitationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      invitations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Invitation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInvitationsResponseContent =
  typeof ListInvitationsResponseContent.Type;

export const ListMalwareProtectionPlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      malwareProtectionPlans: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MalwareProtectionPlanSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMalwareProtectionPlansResponseContent =
  typeof ListMalwareProtectionPlansResponseContent.Type;

export const SendObjectMalwareScanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Object: Schema_optionalKey(
        optionalRestJsonMember(S3ObjectForSendObjectMalwareScan),
      ),
    }),
);

export type SendObjectMalwareScanRequest =
  typeof SendObjectMalwareScanRequest.Type;

export const UpdateFindingsFeedbackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      findingIds: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      feedback: Feedback,
      comments: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
);

export type UpdateFindingsFeedbackRequest =
  typeof UpdateFindingsFeedbackRequest.Type;

export const CreateProtectedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_optionalKey(
      optionalRestJsonMember(CreateS3BucketResource),
    ),
  }).annotate({ identifier: "CreateProtectedResource" }),
);

export type CreateProtectedResource = typeof CreateProtectedResource.Type;

export const EbsVolumeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scannedVolumeDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeDetail)),
    ),
    skippedVolumeDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeDetail)),
    ),
  }).annotate({ identifier: "EbsVolumeDetails" }),
);

export type EbsVolumeDetails = typeof EbsVolumeDetails.Type;

export const CoverageStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    countByResourceType: Schema_optionalKey(
      optionalRestJsonMember(CountByResourceType),
    ),
    countByCoverageStatus: Schema_optionalKey(
      optionalRestJsonMember(CountByCoverageStatus),
    ),
  }).annotate({ identifier: "CoverageStatistics" }),
);

export type CoverageStatistics = typeof CoverageStatistics.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    severity: DetectionRuleSeverity,
    dataSource: DetectionRuleDataSource,
    tactic: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    technique: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    language: Schema_optionalKey(optionalRestJsonMember(RuleLanguage)),
    schema: Schema_optionalKey(optionalRestJsonMember(RuleSchema)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const FindingStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    countBySeverity: Schema_optionalKey(
      optionalRestJsonMember(CountBySeverity),
    ),
    groupedByAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AccountStatistics)),
    ),
    groupedByDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DateStatistics)),
    ),
    groupedByFindingType: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FindingTypeStatistics)),
    ),
    groupedByResource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceStatistics)),
    ),
    groupedBySeverity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SeverityStatistics)),
    ),
  }).annotate({ identifier: "FindingStatistics" }),
);

export type FindingStatistics = typeof FindingStatistics.Type;

export const InvestigationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    investigationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(InvestigationStatus)),
    triggerPrompt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    riskLevel: Schema_optionalKey(optionalRestJsonMember(RiskLevel)),
    confidence: Schema_optionalKey(optionalRestJsonMember(Confidence)),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InvestigationSummary" }),
);

export type InvestigationSummary = typeof InvestigationSummary.Type;

export const MalwareScan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionResourceType),
    ),
    scanId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    scanStatus: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionScanStatus),
    ),
    scanResultStatus: Schema_optionalKey(
      optionalRestJsonMember(ScanResultStatus),
    ),
    scanType: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionScanType),
    ),
    scanStartedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanCompletedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MalwareScan" }),
);

export type MalwareScan = typeof MalwareScan.Type;

export const UsageCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataSource)),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    features: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageFeature)),
    ),
  }).annotate({ identifier: "UsageCriteria" }),
);

export type UsageCriteria = typeof UsageCriteria.Type;

export const CoverageSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(optionalRestJsonMember(CoverageSortKey)),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "CoverageSortCriteria" }),
);

export type CoverageSortCriteria = typeof CoverageSortCriteria.Type;

export const DetectionRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FilterFieldName,
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_10,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    condition: Schema_optionalKey(
      optionalRestJsonMember(DetectionRuleFilterCondition),
    ),
  }).annotate({ identifier: "DetectionRuleFilter" }),
);

export type DetectionRuleFilter = typeof DetectionRuleFilter.Type;

export const InvestigationSortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributeName: Schema_optionalKey(
      optionalRestJsonMember(InvestigationSortField),
    ),
    orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
  }).annotate({ identifier: "InvestigationSortCriteria" }),
);

export type InvestigationSortCriteria = typeof InvestigationSortCriteria.Type;

export const AdminAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adminAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    adminStatus: Schema_optionalKey(optionalRestJsonMember(AdminStatus)),
  }).annotate({ identifier: "AdminAccount" }),
);

export type AdminAccount = typeof AdminAccount.Type;

export const UpdateProtectedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_optionalKey(
      optionalRestJsonMember(UpdateS3BucketResource),
    ),
  }).annotate({ identifier: "UpdateProtectedResource" }),
);

export type UpdateProtectedResource = typeof UpdateProtectedResource.Type;

export const KubernetesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    auditLogs: KubernetesAuditLogsConfiguration,
  }).annotate({ identifier: "KubernetesConfiguration" }),
);

export type KubernetesConfiguration = typeof KubernetesConfiguration.Type;

export const MalwareProtectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scanEc2InstanceWithFindings: Schema_optionalKey(
        optionalRestJsonMember(ScanEc2InstanceWithFindings),
      ),
    }).annotate({ identifier: "MalwareProtectionConfiguration" }),
);

export type MalwareProtectionConfiguration =
  typeof MalwareProtectionConfiguration.Type;

export const DetectorAdditionalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(FeatureAdditionalConfiguration),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
    }).annotate({ identifier: "DetectorAdditionalConfiguration" }),
);

export type DetectorAdditionalConfiguration =
  typeof DetectorAdditionalConfiguration.Type;

export const DetectorAdditionalConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(FeatureAdditionalConfiguration),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      managedBy: Schema_optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "DetectorAdditionalConfigurationResult" }),
  );

export type DetectorAdditionalConfigurationResult =
  typeof DetectorAdditionalConfigurationResult.Type;

export const Criterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Condition).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Criterion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Criterion = typeof Criterion.Type;

export const MalwareProtectionPlanTaggingAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanTaggingActionStatus),
      ),
    }).annotate({ identifier: "MalwareProtectionPlanTaggingAction" }),
  );

export type MalwareProtectionPlanTaggingAction =
  typeof MalwareProtectionPlanTaggingAction.Type;

export const FilterCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criterionKey: Schema_optionalKey(optionalRestJsonMember(CriterionKey)),
    filterCondition: Schema_optionalKey(
      optionalRestJsonMember(FilterCondition),
    ),
  }).annotate({ identifier: "FilterCriterion" }),
);

export type FilterCriterion = typeof FilterCriterion.Type;

export const TriggerDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardDutyFindingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    triggerType: Schema_optionalKey(optionalRestJsonMember(TriggerType)),
  }).annotate({ identifier: "TriggerDetails" }),
);

export type TriggerDetails = typeof TriggerDetails.Type;

export const MalwareProtectionFindingsScanConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      triggerType: Schema_optionalKey(optionalRestJsonMember(TriggerType)),
      incrementalScanDetails: Schema_optionalKey(
        optionalRestJsonMember(IncrementalScanDetails),
      ),
    }).annotate({ identifier: "MalwareProtectionFindingsScanConfiguration" }),
  );

export type MalwareProtectionFindingsScanConfiguration =
  typeof MalwareProtectionFindingsScanConfiguration.Type;

export const ScanResultDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanResult: Schema_optionalKey(optionalRestJsonMember(ScanResult)),
  }).annotate({ identifier: "ScanResultDetails" }),
);

export type ScanResultDetails = typeof ScanResultDetails.Type;

export const OrganizationKubernetesConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      auditLogs: OrganizationKubernetesAuditLogsConfigurationResult,
    }).annotate({ identifier: "OrganizationKubernetesConfigurationResult" }),
  );

export type OrganizationKubernetesConfigurationResult =
  typeof OrganizationKubernetesConfigurationResult.Type;

export const OrganizationAdditionalConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      autoEnable: Schema_optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
    }).annotate({ identifier: "OrganizationAdditionalConfigurationResult" }),
  );

export type OrganizationAdditionalConfigurationResult =
  typeof OrganizationAdditionalConfigurationResult.Type;

export const MemberAdditionalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
    }).annotate({ identifier: "MemberAdditionalConfiguration" }),
);

export type MemberAdditionalConfiguration =
  typeof MemberAdditionalConfiguration.Type;

export const OrganizationAdditionalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      autoEnable: Schema_optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
    }).annotate({ identifier: "OrganizationAdditionalConfiguration" }),
  );

export type OrganizationAdditionalConfiguration =
  typeof OrganizationAdditionalConfiguration.Type;

export const MemberAdditionalConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      managedBy: Schema_optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "MemberAdditionalConfigurationResult" }),
  );

export type MemberAdditionalConfigurationResult =
  typeof MemberAdditionalConfigurationResult.Type;

export const OrganizationFeatureStatisticsAdditionalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(OrgFeatureAdditionalConfiguration),
      ),
      enabledAccountsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "OrganizationFeatureStatisticsAdditionalConfiguration",
    }),
  );

export type OrganizationFeatureStatisticsAdditionalConfiguration =
  typeof OrganizationFeatureStatisticsAdditionalConfiguration.Type;

export const CoverageFilterCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criterionKey: Schema_optionalKey(
      optionalRestJsonMember(CoverageFilterCriterionKey),
    ),
    filterCondition: Schema_optionalKey(
      optionalRestJsonMember(CoverageFilterCondition),
    ),
  }).annotate({ identifier: "CoverageFilterCriterion" }),
);

export type CoverageFilterCriterion = typeof CoverageFilterCriterion.Type;

export const CloudTrailConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: DataSourceStatus,
    }).annotate({ identifier: "CloudTrailConfigurationResult" }),
);

export type CloudTrailConfigurationResult =
  typeof CloudTrailConfigurationResult.Type;

export const DNSLogsConfigurationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: DataSourceStatus,
  }).annotate({ identifier: "DNSLogsConfigurationResult" }),
);

export type DNSLogsConfigurationResult = typeof DNSLogsConfigurationResult.Type;

export const FlowLogsConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: DataSourceStatus,
    }).annotate({ identifier: "FlowLogsConfigurationResult" }),
);

export type FlowLogsConfigurationResult =
  typeof FlowLogsConfigurationResult.Type;

export const S3LogsConfigurationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: DataSourceStatus,
  }).annotate({ identifier: "S3LogsConfigurationResult" }),
);

export type S3LogsConfigurationResult = typeof S3LogsConfigurationResult.Type;

export const KubernetesAuditLogsConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: DataSourceStatus,
    }).annotate({ identifier: "KubernetesAuditLogsConfigurationResult" }),
  );

export type KubernetesAuditLogsConfigurationResult =
  typeof KubernetesAuditLogsConfigurationResult.Type;

export const EbsVolumesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(DataSourceStatus)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EbsVolumesResult" }),
);

export type EbsVolumesResult = typeof EbsVolumesResult.Type;

export const InvestigationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String,
    product: Product,
  }).annotate({ identifier: "InvestigationMetadata" }),
);

export type InvestigationMetadata = typeof InvestigationMetadata.Type;

export const CloudDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: CloudProvider,
    region: Schema_String,
    account: Schema_String,
  }).annotate({ identifier: "CloudDetails" }),
);

export type CloudDetails = typeof CloudDetails.Type;

export const ScannedResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ebsVolume: Schema_optionalKey(optionalRestJsonMember(VolumeDetail)),
    ebsSnapshot: Schema_optionalKey(optionalRestJsonMember(EbsSnapshot)),
  }).annotate({ identifier: "ScannedResourceDetails" }),
);

export type ScannedResourceDetails = typeof ScannedResourceDetails.Type;

export const ScanConfigurationRecoveryPoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      backupVaultName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      continuousScanDetails: Schema_optionalKey(
        optionalRestJsonMember(ScanConfigurationContinuousScanDetails),
      ),
    }).annotate({ identifier: "ScanConfigurationRecoveryPoint" }),
);

export type ScanConfigurationRecoveryPoint =
  typeof ScanConfigurationRecoveryPoint.Type;

export const RecoveryPointDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPointArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    backupVaultName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    continuousScanDetails: Schema_optionalKey(
      optionalRestJsonMember(ScanConfigurationContinuousScanDetails),
    ),
  }).annotate({ identifier: "RecoveryPointDetails" }),
);

export type RecoveryPointDetails = typeof RecoveryPointDetails.Type;

export const KubernetesDataSourceFreeTrial = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      auditLogs: Schema_optionalKey(
        optionalRestJsonMember(DataSourceFreeTrial),
      ),
    }).annotate({ identifier: "KubernetesDataSourceFreeTrial" }),
);

export type KubernetesDataSourceFreeTrial =
  typeof KubernetesDataSourceFreeTrial.Type;

export const MalwareProtectionDataSourceFreeTrial =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scanEc2InstanceWithFindings: Schema_optionalKey(
        optionalRestJsonMember(DataSourceFreeTrial),
      ),
    }).annotate({ identifier: "MalwareProtectionDataSourceFreeTrial" }),
  );

export type MalwareProtectionDataSourceFreeTrial =
  typeof MalwareProtectionDataSourceFreeTrial.Type;

export const FreeTrialFeatureConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(FreeTrialFeatureResult)),
      freeTrialDaysRemaining: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "FreeTrialFeatureConfigurationResult" }),
  );

export type FreeTrialFeatureConfigurationResult =
  typeof FreeTrialFeatureConfigurationResult.Type;

export const UsageAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    total: Schema_optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageAccountResult" }),
);

export type UsageAccountResult = typeof UsageAccountResult.Type;

export const UsageDataSourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSource: Schema_optionalKey(optionalRestJsonMember(DataSource)),
    total: Schema_optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageDataSourceResult" }),
);

export type UsageDataSourceResult = typeof UsageDataSourceResult.Type;

export const UsageResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    total: Schema_optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageResourceResult" }),
);

export type UsageResourceResult = typeof UsageResourceResult.Type;

export const UsageFeatureResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    feature: Schema_optionalKey(optionalRestJsonMember(UsageFeature)),
    total: Schema_optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageFeatureResult" }),
);

export type UsageFeatureResult = typeof UsageFeatureResult.Type;

export const UsageTopAccountResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    total: Schema_optionalKey(optionalRestJsonMember(Total)),
  }).annotate({ identifier: "UsageTopAccountResult" }),
);

export type UsageTopAccountResult = typeof UsageTopAccountResult.Type;

export const ListMalwareScansFilterCriterion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      criterionKey: Schema_optionalKey(
        optionalRestJsonMember(ListMalwareScansCriterionKey),
      ),
      filterCondition: Schema_optionalKey(
        optionalRestJsonMember(FilterCondition),
      ),
    }).annotate({ identifier: "ListMalwareScansFilterCriterion" }),
);

export type ListMalwareScansFilterCriterion =
  typeof ListMalwareScansFilterCriterion.Type;

export const RecoveryPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    backupVaultName: Schema_String,
    continuousScanDetails: Schema_optionalKey(
      optionalRestJsonMember(ContinuousScanDetails),
    ),
  }).annotate({ identifier: "RecoveryPoint" }),
);

export type RecoveryPoint = typeof RecoveryPoint.Type;

export const OrganizationKubernetesConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      auditLogs: OrganizationKubernetesAuditLogsConfiguration,
    }).annotate({ identifier: "OrganizationKubernetesConfiguration" }),
  );

export type OrganizationKubernetesConfiguration =
  typeof OrganizationKubernetesConfiguration.Type;

export const OrganizationScanEc2InstanceWithFindingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ebsVolumes: Schema_optionalKey(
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
    Schema_Struct({
      eks: Schema_optionalKey(
        optionalRestJsonMember(DetectionRuleEksRequirements),
      ),
      ec2: Schema_optionalKey(
        optionalRestJsonMember(DetectionRuleEc2Requirements),
      ),
      ecsFargate: Schema_optionalKey(
        optionalRestJsonMember(DetectionRuleEcsFargateRequirements),
      ),
    }).annotate({ identifier: "DetectionRuleRuntimePlatforms" }),
);

export type DetectionRuleRuntimePlatforms =
  typeof DetectionRuleRuntimePlatforms.Type;

export const EksClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EksClusterDetails" }),
);

export type EksClusterDetails = typeof EksClusterDetails.Type;

export const RdsDbInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbInstanceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    engine: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dbClusterIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    dbInstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dbiResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "RdsDbInstanceDetails" }),
);

export type RdsDbInstanceDetails = typeof RdsDbInstanceDetails.Type;

export const RdsLimitlessDbDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dbShardGroupIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    dbShardGroupResourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    dbShardGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    engine: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    engineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dbClusterIdentifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "RdsLimitlessDbDetails" }),
);

export type RdsLimitlessDbDetails = typeof RdsLimitlessDbDetails.Type;

export const Ec2Instance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilityZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imageDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IamInstanceProfile: Schema_optionalKey(
      optionalRestJsonMember(IamInstanceProfile),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outpostArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platform: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    productCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCode)),
    ),
    ec2NetworkInterfaceUids: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Ec2Instance" }),
);

export type Ec2Instance = typeof Ec2Instance.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerRuntime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    image: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imagePrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    volumeMounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeMount)),
    ),
    securityContext: Schema_optionalKey(
      optionalRestJsonMember(SecurityContext),
    ),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const BedrockGuardrailResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8),
          schemaPattern_15,
        ),
      ),
    ),
    guardrailAction: Schema_optionalKey(
      optionalRestJsonMember(GuardrailAction),
    ),
    guardrailSource: Schema_optionalKey(
      optionalRestJsonMember(GuardrailSource),
    ),
  }).annotate({ identifier: "BedrockGuardrailResource" }),
);

export type BedrockGuardrailResource = typeof BedrockGuardrailResource.Type;

export const Evidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threatIntelligenceDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThreatIntelligenceDetail)),
    ),
  }).annotate({ identifier: "Evidence" }),
);

export type Evidence = typeof Evidence.Type;

export const ItemDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    itemPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    hash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    additionalInfo: Schema_optionalKey(optionalRestJsonMember(AdditionalInfo)),
  }).annotate({ identifier: "ItemDetails" }),
);

export type ItemDetails = typeof ItemDetails.Type;

export const ScanCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mapEquals: Schema_Array(ScanConditionPair),
  }).annotate({ identifier: "ScanCondition" }),
);

export type ScanCondition = typeof ScanCondition.Type;

export const CoverageEksClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    coveredNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compatibleNodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    addonDetails: Schema_optionalKey(optionalRestJsonMember(AddonDetails)),
    managementType: Schema_optionalKey(optionalRestJsonMember(ManagementType)),
  }).annotate({ identifier: "CoverageEksClusterDetails" }),
);

export type CoverageEksClusterDetails = typeof CoverageEksClusterDetails.Type;

export const FargateDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    issues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    managementType: Schema_optionalKey(optionalRestJsonMember(ManagementType)),
  }).annotate({ identifier: "FargateDetails" }),
);

export type FargateDetails = typeof FargateDetails.Type;

export const CoverageEc2InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clusterArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    agentDetails: Schema_optionalKey(optionalRestJsonMember(AgentDetails)),
    managementType: Schema_optionalKey(optionalRestJsonMember(ManagementType)),
  }).annotate({ identifier: "CoverageEc2InstanceDetails" }),
);

export type CoverageEc2InstanceDetails = typeof CoverageEc2InstanceDetails.Type;

export const OrganizationScanEc2InstanceWithFindings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ebsVolumes: Schema_optionalKey(
        optionalRestJsonMember(OrganizationEbsVolumes),
      ),
    }).annotate({ identifier: "OrganizationScanEc2InstanceWithFindings" }),
  );

export type OrganizationScanEc2InstanceWithFindings =
  typeof OrganizationScanEc2InstanceWithFindings.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipv6Addresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    networkInterfaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    privateDnsName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    privateIpAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    privateIpAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PrivateIpAddressDetails)),
    ),
    publicDnsName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    publicIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroup)),
    ),
    subnetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroup)),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const Ec2NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipv6Addresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    privateIpAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PrivateIpAddressDetails)),
    ),
    publicIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SecurityGroup)),
    ),
    subNetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Ec2NetworkInterface" }),
);

export type Ec2NetworkInterface = typeof Ec2NetworkInterface.Type;

export const KubernetesUserDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    uid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    sessionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    impersonatedUser: Schema_optionalKey(
      optionalRestJsonMember(ImpersonatedUser),
    ),
  }).annotate({ identifier: "KubernetesUserDetails" }),
);

export type KubernetesUserDetails = typeof KubernetesUserDetails.Type;

export const ContentPolicyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(ContentPolicyFilterType)),
    confidence: Schema_optionalKey(optionalRestJsonMember(ConfidenceLevel)),
    action: Schema_optionalKey(
      optionalRestJsonMember(ContentPolicyFilterAction),
    ),
  }).annotate({ identifier: "ContentPolicyFilter" }),
);

export type ContentPolicyFilter = typeof ContentPolicyFilter.Type;

export const ProcessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executablePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executableSha256: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    namespacePid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pwd: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    pid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    uuid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parentUuid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    user: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    euid: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lineage: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LineageObject)),
    ),
  }).annotate({ identifier: "ProcessDetails" }),
);

export type ProcessDetails = typeof ProcessDetails.Type;

export const Volume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hostPath: Schema_optionalKey(optionalRestJsonMember(HostPath)),
  }).annotate({ identifier: "Volume" }),
);

export type Volume = typeof Volume.Type;

export const RemoteIpDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    city: Schema_optionalKey(optionalRestJsonMember(City)),
    country: Schema_optionalKey(optionalRestJsonMember(Country)),
    geoLocation: Schema_optionalKey(optionalRestJsonMember(GeoLocation)),
    ipAddressV4: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    ipAddressV6: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    organization: Schema_optionalKey(optionalRestJsonMember(Organization)),
  }).annotate({ identifier: "RemoteIpDetails" }),
);

export type RemoteIpDetails = typeof RemoteIpDetails.Type;

export const Indicator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: IndicatorType,
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(400)),
      ),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Indicator" }),
);

export type Indicator = typeof Indicator.Type;

export const BucketLevelPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessControlList: Schema_optionalKey(
      optionalRestJsonMember(AccessControlList),
    ),
    bucketPolicy: Schema_optionalKey(optionalRestJsonMember(BucketPolicy)),
    blockPublicAccess: Schema_optionalKey(
      optionalRestJsonMember(BlockPublicAccess),
    ),
  }).annotate({ identifier: "BucketLevelPermissions" }),
);

export type BucketLevelPermissions = typeof BucketLevelPermissions.Type;

export const AccountLevelPermissions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blockPublicAccess: Schema_optionalKey(
      optionalRestJsonMember(BlockPublicAccess),
    ),
  }).annotate({ identifier: "AccountLevelPermissions" }),
);

export type AccountLevelPermissions = typeof AccountLevelPermissions.Type;

export const ScanThreatName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    severity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    itemCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    filePaths: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScanFilePath)),
    ),
  }).annotate({ identifier: "ScanThreatName" }),
);

export type ScanThreatName = typeof ScanThreatName.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    uid: Schema_String,
    type: Schema_String,
    credentialUid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    account: Schema_optionalKey(optionalRestJsonMember(Account)),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mfaStatus: Schema_optionalKey(optionalRestJsonMember(MfaStatus)),
    createdTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    issuer: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const NetworkConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    direction: NetworkDirection,
  }).annotate({ identifier: "NetworkConnection" }),
);

export type NetworkConnection = typeof NetworkConnection.Type;

export const Activity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ActivityType,
    api: Schema_optionalKey(optionalRestJsonMember(ApiCall)),
  }).annotate({ identifier: "Activity" }),
);

export type Activity = typeof Activity.Type;

export const AnomalyObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileType: Schema_optionalKey(optionalRestJsonMember(ProfileType)),
    profileSubtype: Schema_optionalKey(optionalRestJsonMember(ProfileSubtype)),
    observations: Schema_optionalKey(optionalRestJsonMember(Observations)),
  }).annotate({ identifier: "AnomalyObject" }),
);

export type AnomalyObject = typeof AnomalyObject.Type;

export const EksCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ClusterStatus)),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "EksCluster" }),
);

export type EksCluster = typeof EksCluster.Type;

export const KubernetesWorkload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
    namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(KubernetesResourcesTypes)),
  }).annotate({ identifier: "KubernetesWorkload" }),
);

export type KubernetesWorkload = typeof KubernetesWorkload.Type;

export const EcsCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(EcsClusterStatus)),
    ec2InstanceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "EcsCluster" }),
);

export type EcsCluster = typeof EcsCluster.Type;

export const EcsTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    taskDefinitionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    launchType: Schema_optionalKey(optionalRestJsonMember(EcsLaunchType)),
    containerUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "EcsTask" }),
);

export type EcsTask = typeof EcsTask.Type;

export const PublicAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    publicAclAccess: Schema_optionalKey(
      optionalRestJsonMember(PublicAccessStatus),
    ),
    publicPolicyAccess: Schema_optionalKey(
      optionalRestJsonMember(PublicAccessStatus),
    ),
    publicAclIgnoreBehavior: Schema_optionalKey(
      optionalRestJsonMember(PublicAclIgnoreBehavior),
    ),
    publicBucketRestrictBehavior: Schema_optionalKey(
      optionalRestJsonMember(PublicBucketRestrictBehavior),
    ),
  }).annotate({ identifier: "PublicAccessConfiguration" }),
);

export type PublicAccessConfiguration = typeof PublicAccessConfiguration.Type;

export const CreateCustomDetectionRuleAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleAssociation: AssociationDetail,
    }),
  );

export type CreateCustomDetectionRuleAssociationResponseContent =
  typeof CreateCustomDetectionRuleAssociationResponseContent.Type;

export const GetCustomDetectionRuleAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleAssociation: AssociationDetail,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetCustomDetectionRuleAssociationResponseContent =
  typeof GetCustomDetectionRuleAssociationResponseContent.Type;

export const ListCustomDetectionRuleAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleAssociations: Schema_Array(AssociationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDetectionRuleAssociationsResponseContent =
  typeof ListCustomDetectionRuleAssociationsResponseContent.Type;

export const ListPublishingDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinations: Schema_Array(Destination),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPublishingDestinationsResponseContent =
  typeof ListPublishingDestinationsResponseContent.Type;

export const GetFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    findingIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    sortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type GetFindingsRequest = typeof GetFindingsRequest.Type;

export const GetCustomDetectionRuleOrgConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: DetectionRuleOrgConfiguration,
    }),
  );

export type GetCustomDetectionRuleOrgConfigurationResponseContent =
  typeof GetCustomDetectionRuleOrgConfigurationResponseContent.Type;

export const ListCustomDetectionRuleOrgConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurations: Schema_Array(DetectionRuleOrgConfigurationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDetectionRuleOrgConfigurationsResponseContent =
  typeof ListCustomDetectionRuleOrgConfigurationsResponseContent.Type;

export const GetCoverageStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      coverageStatistics: Schema_optionalKey(
        optionalRestJsonMember(CoverageStatistics),
      ),
    }),
  );

export type GetCoverageStatisticsResponseContent =
  typeof GetCoverageStatisticsResponseContent.Type;

export const ListCustomDetectionRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rules: Schema_Array(RuleSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomDetectionRulesResponseContent =
  typeof ListCustomDetectionRulesResponseContent.Type;

export const GetFindingsStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingStatistics: FindingStatistics,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetFindingsStatisticsResponseContent =
  typeof GetFindingsStatisticsResponseContent.Type;

export const ListInvestigationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      investigations: Schema_Array(InvestigationSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListInvestigationsResponseContent =
  typeof ListInvestigationsResponseContent.Type;

export const ListMalwareScansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scans: Schema_Array(MalwareScan),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMalwareScansResponseContent =
  typeof ListMalwareScansResponseContent.Type;

export const GetUsageStatisticsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    usageStatisticsType: UsageStatisticType,
    usageCriteria: UsageCriteria,
    unit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetUsageStatisticsRequest = typeof GetUsageStatisticsRequest.Type;

export const ListCustomDetectionRulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DetectionRuleFilter).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type ListCustomDetectionRulesRequest =
  typeof ListCustomDetectionRulesRequest.Type;

export const ListInvestigationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    sortCriteria: Schema_optionalKey(
      optionalRestJsonMember(InvestigationSortCriteria),
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type ListInvestigationsRequest = typeof ListInvestigationsRequest.Type;

export const ListOrganizationAdminAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adminAccounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AdminAccount).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOrganizationAdminAccountsResponseContent =
  typeof ListOrganizationAdminAccountsResponseContent.Type;

export const DataSourceConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Logs: Schema_optionalKey(optionalRestJsonMember(S3LogsConfiguration)),
    kubernetes: Schema_optionalKey(
      optionalRestJsonMember(KubernetesConfiguration),
    ),
    malwareProtection: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionConfiguration),
    ),
  }).annotate({ identifier: "DataSourceConfigurations" }),
);

export type DataSourceConfigurations = typeof DataSourceConfigurations.Type;

export const DetectorFeatureConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(DetectorFeature)),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
      additionalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DetectorAdditionalConfiguration)),
      ),
    }).annotate({ identifier: "DetectorFeatureConfiguration" }),
);

export type DetectorFeatureConfiguration =
  typeof DetectorFeatureConfiguration.Type;

export const DetectorFeatureConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(DetectorFeatureResult)),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      additionalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DetectorAdditionalConfigurationResult),
        ),
      ),
      managedBy: Schema_optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "DetectorFeatureConfigurationResult" }),
  );

export type DetectorFeatureConfigurationResult =
  typeof DetectorFeatureConfigurationResult.Type;

export const FindingCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criterion: Schema_optionalKey(optionalRestJsonMember(Criterion)),
  }).annotate({ identifier: "FindingCriteria" }),
);

export type FindingCriteria = typeof FindingCriteria.Type;

export const MalwareProtectionPlanActions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tagging: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanTaggingAction),
      ),
    }).annotate({ identifier: "MalwareProtectionPlanActions" }),
);

export type MalwareProtectionPlanActions =
  typeof MalwareProtectionPlanActions.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterCriterion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilterCriterion).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const Scan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    adminDetectorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    scanId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    scanStatus: Schema_optionalKey(optionalRestJsonMember(ScanStatus)),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    scanStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    triggerDetails: Schema_optionalKey(optionalRestJsonMember(TriggerDetails)),
    resourceDetails: Schema_optionalKey(
      optionalRestJsonMember(ResourceDetails),
    ),
    scanResultDetails: Schema_optionalKey(
      optionalRestJsonMember(ScanResultDetails),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    totalBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    fileCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    attachedVolumes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VolumeDetail)),
    ),
    scanType: Schema_optionalKey(optionalRestJsonMember(ScanType)),
  }).annotate({ identifier: "Scan" }),
);

export type Scan = typeof Scan.Type;

export const OrganizationFeatureConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(OrgFeature)),
      autoEnable: Schema_optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
      additionalConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(OrgFeature)),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
      additionalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberAdditionalConfiguration)),
      ),
    }).annotate({ identifier: "MemberFeaturesConfiguration" }),
);

export type MemberFeaturesConfiguration =
  typeof MemberFeaturesConfiguration.Type;

export const OrganizationFeatureConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(OrgFeature)),
      autoEnable: Schema_optionalKey(optionalRestJsonMember(OrgFeatureStatus)),
      additionalConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(OrgFeature)),
      status: Schema_optionalKey(optionalRestJsonMember(FeatureStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      additionalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MemberAdditionalConfigurationResult),
        ),
      ),
      managedBy: Schema_optionalKey(optionalRestJsonMember(ManagedBy)),
    }).annotate({ identifier: "MemberFeaturesConfigurationResult" }),
  );

export type MemberFeaturesConfigurationResult =
  typeof MemberFeaturesConfigurationResult.Type;

export const OrganizationFeatureStatistics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(optionalRestJsonMember(OrgFeature)),
      enabledAccountsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      additionalConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationFeatureStatisticsAdditionalConfiguration),
        ),
      ),
    }).annotate({ identifier: "OrganizationFeatureStatistics" }),
);

export type OrganizationFeatureStatistics =
  typeof OrganizationFeatureStatistics.Type;

export const CoverageFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterCriterion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CoverageFilterCriterion).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "CoverageFilterCriteria" }),
);

export type CoverageFilterCriteria = typeof CoverageFilterCriteria.Type;

export const KubernetesConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      auditLogs: KubernetesAuditLogsConfigurationResult,
    }).annotate({ identifier: "KubernetesConfigurationResult" }),
);

export type KubernetesConfigurationResult =
  typeof KubernetesConfigurationResult.Type;

export const ScanEc2InstanceWithFindingsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ebsVolumes: Schema_optionalKey(optionalRestJsonMember(EbsVolumesResult)),
    }).annotate({ identifier: "ScanEc2InstanceWithFindingsResult" }),
  );

export type ScanEc2InstanceWithFindingsResult =
  typeof ScanEc2InstanceWithFindingsResult.Type;

export const Investigation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    investigationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    status: InvestigationStatus,
    triggerPrompt: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    triggeredBy: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(InvestigationMetadata)),
    cloud: Schema_optionalKey(optionalRestJsonMember(CloudDetails)),
    riskLevel: Schema_optionalKey(optionalRestJsonMember(RiskLevel)),
    risk: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    confidence: Schema_optionalKey(optionalRestJsonMember(Confidence)),
    summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    error: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "Investigation" }),
);

export type Investigation = typeof Investigation.Type;

export const ScannedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scannedResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    scannedResourceType: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionResourceType),
    ),
    scannedResourceStatus: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionScanStatus),
    ),
    scanStatusReason: Schema_optionalKey(
      optionalRestJsonMember(ScanStatusReason),
    ),
    resourceDetails: Schema_optionalKey(
      optionalRestJsonMember(ScannedResourceDetails),
    ),
  }).annotate({ identifier: "ScannedResource" }),
);

export type ScannedResource = typeof ScannedResource.Type;

export const ScanConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    role: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    triggerDetails: Schema_optionalKey(optionalRestJsonMember(TriggerDetails)),
    incrementalScanDetails: Schema_optionalKey(
      optionalRestJsonMember(IncrementalScanDetails),
    ),
    recoveryPoint: Schema_optionalKey(
      optionalRestJsonMember(ScanConfigurationRecoveryPoint),
    ),
  }).annotate({ identifier: "ScanConfiguration" }),
);

export type ScanConfiguration = typeof ScanConfiguration.Type;

export const DataSourcesFreeTrial = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudTrail: Schema_optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    dnsLogs: Schema_optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    flowLogs: Schema_optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    s3Logs: Schema_optionalKey(optionalRestJsonMember(DataSourceFreeTrial)),
    kubernetes: Schema_optionalKey(
      optionalRestJsonMember(KubernetesDataSourceFreeTrial),
    ),
    malwareProtection: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionDataSourceFreeTrial),
    ),
  }).annotate({ identifier: "DataSourcesFreeTrial" }),
);

export type DataSourcesFreeTrial = typeof DataSourcesFreeTrial.Type;

export const UsageTopAccountsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    feature: Schema_optionalKey(optionalRestJsonMember(UsageFeature)),
    accounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageTopAccountResult)),
    ),
  }).annotate({ identifier: "UsageTopAccountsResult" }),
);

export type UsageTopAccountsResult = typeof UsageTopAccountsResult.Type;

export const ListMalwareScansFilterCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filterCriterion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListMalwareScansFilterCriterion).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "ListMalwareScansFilterCriteria" }),
);

export type ListMalwareScansFilterCriteria =
  typeof ListMalwareScansFilterCriteria.Type;

export const StartMalwareScanConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      role: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
      ),
      incrementalScanDetails: Schema_optionalKey(
        optionalRestJsonMember(IncrementalScanDetails),
      ),
      recoveryPoint: Schema_optionalKey(optionalRestJsonMember(RecoveryPoint)),
    }).annotate({ identifier: "StartMalwareScanConfiguration" }),
);

export type StartMalwareScanConfiguration =
  typeof StartMalwareScanConfiguration.Type;

export const OrganizationMalwareProtectionConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scanEc2InstanceWithFindings: Schema_optionalKey(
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
    Schema_Struct({
      platforms: Schema_optionalKey(
        optionalRestJsonMember(DetectionRuleRuntimePlatforms),
      ),
    }).annotate({ identifier: "DetectionRuleRuntimeMonitoringDetails" }),
  );

export type DetectionRuleRuntimeMonitoringDetails =
  typeof DetectionRuleRuntimeMonitoringDetails.Type;

export const ScanResultThreat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(DetectionSource)),
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    hash: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    itemDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ItemDetails)),
    ),
  }).annotate({ identifier: "ScanResultThreat" }),
);

export type ScanResultThreat = typeof ScanResultThreat.Type;

export const Threat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    source: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    itemPaths: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ItemPath)),
    ),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    hash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    itemDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ItemDetails)),
    ),
  }).annotate({ identifier: "Threat" }),
);

export type Threat = typeof Threat.Type;

export const ScanCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ScanCondition).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ScanCriterion",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ScanCriterion = typeof ScanCriterion.Type;

export const CoverageEcsClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fargateDetails: Schema_optionalKey(optionalRestJsonMember(FargateDetails)),
    containerInstanceDetails: Schema_optionalKey(
      optionalRestJsonMember(ContainerInstanceDetails),
    ),
  }).annotate({ identifier: "CoverageEcsClusterDetails" }),
);

export type CoverageEcsClusterDetails = typeof CoverageEcsClusterDetails.Type;

export const OrganizationMalwareProtectionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scanEc2InstanceWithFindings: Schema_optionalKey(
        optionalRestJsonMember(OrganizationScanEc2InstanceWithFindings),
      ),
    }).annotate({ identifier: "OrganizationMalwareProtectionConfiguration" }),
  );

export type OrganizationMalwareProtectionConfiguration =
  typeof OrganizationMalwareProtectionConfiguration.Type;

export const InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilityZone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    iamInstanceProfile: Schema_optionalKey(
      optionalRestJsonMember(IamInstanceProfile),
    ),
    imageDescription: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    imageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceState: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outpostArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    launchTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    networkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    productCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCode)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "InstanceDetails" }),
);

export type InstanceDetails = typeof InstanceDetails.Type;

export const LambdaDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    functionName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastModifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    revisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    functionVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    role: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "LambdaDetails" }),
);

export type LambdaDetails = typeof LambdaDetails.Type;

export const BedrockGuardrailDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    guardrailArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    guardrailVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8),
          schemaPattern_13,
        ),
      ),
    ),
    guardrails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BedrockGuardrail).check(Schema_isMaxLength(10)),
      ),
    ),
    guardrailAction: Schema_optionalKey(
      optionalRestJsonMember(GuardrailAction),
    ),
    guardrailSource: Schema_optionalKey(
      optionalRestJsonMember(GuardrailSource),
    ),
    contentPolicyFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ContentPolicyFilter).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "BedrockGuardrailDetails" }),
);

export type BedrockGuardrailDetails = typeof BedrockGuardrailDetails.Type;

export const RuntimeContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modifyingProcess: Schema_optionalKey(
      optionalRestJsonMember(ProcessDetails),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scriptPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    libraryPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ldPreloadValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    socketPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    runcBinaryPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    releaseAgentPath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mountSource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mountTarget: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileSystemType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    flags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    moduleName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    moduleFilePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    moduleSha256: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    shellHistoryFilePath: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    targetProcess: Schema_optionalKey(optionalRestJsonMember(ProcessDetails)),
    addressFamily: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ianaProtocolNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memoryRegions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    toolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    toolCategory: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    commandLineExample: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    threatFilePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileOperation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filePath: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    relatedFilePaths: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
  }).annotate({ identifier: "RuntimeContext" }),
);

export type RuntimeContext = typeof RuntimeContext.Type;

export const KubernetesWorkloadDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    uid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hostNetwork: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    serviceAccountName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Container)),
    ),
    volumes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    hostIPC: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    hostPID: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "KubernetesWorkloadDetails" }),
);

export type KubernetesWorkloadDetails = typeof KubernetesWorkloadDetails.Type;

export const EcsTaskDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    definitionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    volumes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Volume))),
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Container)),
    ),
    group: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    launchType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsTaskDetails" }),
);

export type EcsTaskDetails = typeof EcsTaskDetails.Type;

export const AwsApiCallAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    api: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    callerType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    domainDetails: Schema_optionalKey(optionalRestJsonMember(DomainDetails)),
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userAgent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteIpDetails: Schema_optionalKey(
      optionalRestJsonMember(RemoteIpDetails),
    ),
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteAccountDetails: Schema_optionalKey(
      optionalRestJsonMember(RemoteAccountDetails),
    ),
    affectedResources: Schema_optionalKey(
      optionalRestJsonMember(AffectedResources),
    ),
  }).annotate({ identifier: "AwsApiCallAction" }),
);

export type AwsApiCallAction = typeof AwsApiCallAction.Type;

export const NetworkConnectionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blocked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    connectionDirection: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    localPortDetails: Schema_optionalKey(
      optionalRestJsonMember(LocalPortDetails),
    ),
    protocol: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localIpDetails: Schema_optionalKey(optionalRestJsonMember(LocalIpDetails)),
    localNetworkInterface: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    remoteIpDetails: Schema_optionalKey(
      optionalRestJsonMember(RemoteIpDetails),
    ),
    remotePortDetails: Schema_optionalKey(
      optionalRestJsonMember(RemotePortDetails),
    ),
  }).annotate({ identifier: "NetworkConnectionAction" }),
);

export type NetworkConnectionAction = typeof NetworkConnectionAction.Type;

export const KubernetesApiCallAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestUri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    verb: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    subresource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceIPs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    userAgent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteIpDetails: Schema_optionalKey(
      optionalRestJsonMember(RemoteIpDetails),
    ),
    statusCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KubernetesApiCallAction" }),
);

export type KubernetesApiCallAction = typeof KubernetesApiCallAction.Type;

export const RdsLoginAttemptAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    remoteIpDetails: Schema_optionalKey(
      optionalRestJsonMember(RemoteIpDetails),
    ),
    LoginAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LoginAttribute)),
    ),
  }).annotate({ identifier: "RdsLoginAttemptAction" }),
);

export type RdsLoginAttemptAction = typeof RdsLoginAttemptAction.Type;

export const PortProbeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    localPortDetails: Schema_optionalKey(
      optionalRestJsonMember(LocalPortDetails),
    ),
    localIpDetails: Schema_optionalKey(optionalRestJsonMember(LocalIpDetails)),
    remoteIpDetails: Schema_optionalKey(
      optionalRestJsonMember(RemoteIpDetails),
    ),
  }).annotate({ identifier: "PortProbeDetail" }),
);

export type PortProbeDetail = typeof PortProbeDetail.Type;

export const PermissionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketLevelPermissions: Schema_optionalKey(
      optionalRestJsonMember(BucketLevelPermissions),
    ),
    accountLevelPermissions: Schema_optionalKey(
      optionalRestJsonMember(AccountLevelPermissions),
    ),
  }).annotate({ identifier: "PermissionConfiguration" }),
);

export type PermissionConfiguration = typeof PermissionConfiguration.Type;

export const ThreatDetectedByName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    uniqueThreatNameCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    shortened: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    threatNames: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScanThreatName)),
    ),
  }).annotate({ identifier: "ThreatDetectedByName" }),
);

export type ThreatDetectedByName = typeof ThreatDetectedByName.Type;

export const Actor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    user: Schema_optionalKey(optionalRestJsonMember(User)),
    session: Schema_optionalKey(optionalRestJsonMember(Session)),
    process: Schema_optionalKey(optionalRestJsonMember(ActorProcess)),
  }).annotate({ identifier: "Actor" }),
);

export type Actor = typeof Actor.Type;

export const NetworkEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    ip: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    port: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    location: Schema_optionalKey(optionalRestJsonMember(NetworkGeoLocation)),
    autonomousSystem: Schema_optionalKey(
      optionalRestJsonMember(AutonomousSystem),
    ),
    connection: Schema_optionalKey(optionalRestJsonMember(NetworkConnection)),
  }).annotate({ identifier: "NetworkEndpoint" }),
);

export type NetworkEndpoint = typeof NetworkEndpoint.Type;

export const Signal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_String,
    type: SignalType,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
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
    severity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    count: Schema_Number.check(Schema_isFinite()),
    resourceUids: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    actorIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    endpointIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    signalIndicators: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Indicator).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    activities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Activity).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "Signal" }),
);

export type Signal = typeof Signal.Type;

export const AnomalyProfileFeatures = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(AnomalyObject)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AnomalyProfileFeatures",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AnomalyProfileFeatures = typeof AnomalyProfileFeatures.Type;

export const AnomalyUnusualBehaviorFeature = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, AnomalyObject).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "AnomalyUnusualBehaviorFeature",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AnomalyUnusualBehaviorFeature =
  typeof AnomalyUnusualBehaviorFeature.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ownerId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    encryptionType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    effectivePermission: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    publicReadAccess: Schema_optionalKey(
      optionalRestJsonMember(PublicAccessStatus),
    ),
    publicWriteAccess: Schema_optionalKey(
      optionalRestJsonMember(PublicAccessStatus),
    ),
    accountPublicAccess: Schema_optionalKey(
      optionalRestJsonMember(PublicAccessConfiguration),
    ),
    bucketPublicAccess: Schema_optionalKey(
      optionalRestJsonMember(PublicAccessConfiguration),
    ),
    s3ObjectUids: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "S3Bucket" }),
);

export type S3Bucket = typeof S3Bucket.Type;

export const CreateDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enable: Schema_Boolean,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    findingPublishingFrequency: Schema_optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfigurations),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    features: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DetectorFeatureConfiguration)),
    ),
  }),
);

export type CreateDetectorRequest = typeof CreateDetectorRequest.Type;

export const UpdateDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    enable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    findingPublishingFrequency: Schema_optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfigurations),
    ),
    features: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DetectorFeatureConfiguration)),
    ),
  }),
);

export type UpdateDetectorRequest = typeof UpdateDetectorRequest.Type;

export const CreateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(64),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    action: Schema_optionalKey(optionalRestJsonMember(FilterAction)),
    rank: Schema_optionalKey(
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
    findingCriteria: FindingCriteria,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateFilterRequest = typeof CreateFilterRequest.Type;

export const GetFilterResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(64),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    action: FilterAction,
    rank: Schema_optionalKey(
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
    findingCriteria: FindingCriteria,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      findingStatisticTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FindingStatisticType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      findingCriteria: Schema_optionalKey(
        optionalRestJsonMember(FindingCriteria),
      ),
      groupBy: Schema_optionalKey(optionalRestJsonMember(GroupByType)),
      orderBy: Schema_optionalKey(optionalRestJsonMember(OrderBy)),
      maxResults: Schema_optionalKey(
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

export type GetFindingsStatisticsRequest =
  typeof GetFindingsStatisticsRequest.Type;

export const ListFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    findingCriteria: Schema_optionalKey(
      optionalRestJsonMember(FindingCriteria),
    ),
    sortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFindingsRequest = typeof ListFindingsRequest.Type;

export const UpdateFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    FilterName: Schema_String,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    action: Schema_optionalKey(optionalRestJsonMember(FilterAction)),
    rank: Schema_optionalKey(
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
    findingCriteria: Schema_optionalKey(
      optionalRestJsonMember(FindingCriteria),
    ),
  }),
);

export type UpdateFilterRequest = typeof UpdateFilterRequest.Type;

export const CreateMalwareProtectionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      role: Schema_String,
      protectedResource: CreateProtectedResource,
      actions: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanActions),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateMalwareProtectionPlanRequest =
  typeof CreateMalwareProtectionPlanRequest.Type;

export const GetMalwareProtectionPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      role: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      protectedResource: Schema_optionalKey(
        optionalRestJsonMember(CreateProtectedResource),
      ),
      actions: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanActions),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanStatus),
      ),
      statusReasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MalwareProtectionPlanStatusReason).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetMalwareProtectionPlanResponseContent =
  typeof GetMalwareProtectionPlanResponseContent.Type;

export const UpdateMalwareProtectionPlanRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MalwareProtectionPlanId: Schema_String,
      role: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      actions: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionPlanActions),
      ),
      protectedResource: Schema_optionalKey(
        optionalRestJsonMember(UpdateProtectedResource),
      ),
    }),
  );

export type UpdateMalwareProtectionPlanRequest =
  typeof UpdateMalwareProtectionPlanRequest.Type;

export const DescribeMalwareScansRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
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
      filterCriteria: Schema_optionalKey(
        optionalRestJsonMember(FilterCriteria),
      ),
      sortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
    }),
);

export type DescribeMalwareScansRequest =
  typeof DescribeMalwareScansRequest.Type;

export const DescribeMalwareScansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scans: Schema_Array(Scan),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeMalwareScansResponseContent =
  typeof DescribeMalwareScansResponseContent.Type;

export const UpdateMemberDetectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      accountIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(DataSourceConfigurations),
      ),
      features: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberFeaturesConfiguration)),
      ),
    }),
);

export type UpdateMemberDetectorsRequest =
  typeof UpdateMemberDetectorsRequest.Type;

export const OrganizationStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalAccountsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    memberAccountsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    activeAccountsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    enabledAccountsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    countByFeature: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OrganizationFeatureStatistics)),
    ),
  }).annotate({ identifier: "OrganizationStatistics" }),
);

export type OrganizationStatistics = typeof OrganizationStatistics.Type;

export const GetCoverageStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      filterCriteria: Schema_optionalKey(
        optionalRestJsonMember(CoverageFilterCriteria),
      ),
      statisticsType: Schema_Array(CoverageStatisticsType),
    }),
);

export type GetCoverageStatisticsRequest =
  typeof GetCoverageStatisticsRequest.Type;

export const ListCoverageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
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
    filterCriteria: Schema_optionalKey(
      optionalRestJsonMember(CoverageFilterCriteria),
    ),
    sortCriteria: Schema_optionalKey(
      optionalRestJsonMember(CoverageSortCriteria),
    ),
  }),
);

export type ListCoverageRequest = typeof ListCoverageRequest.Type;

export const MalwareProtectionConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scanEc2InstanceWithFindings: Schema_optionalKey(
        optionalRestJsonMember(ScanEc2InstanceWithFindingsResult),
      ),
      serviceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MalwareProtectionConfigurationResult" }),
  );

export type MalwareProtectionConfigurationResult =
  typeof MalwareProtectionConfigurationResult.Type;

export const GetInvestigationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      investigation: Investigation,
    }),
);

export type GetInvestigationResponseContent =
  typeof GetInvestigationResponseContent.Type;

export const AccountFreeTrialInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(DataSourcesFreeTrial),
    ),
    features: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FreeTrialFeatureConfigurationResult)),
    ),
  }).annotate({ identifier: "AccountFreeTrialInfo" }),
);

export type AccountFreeTrialInfo = typeof AccountFreeTrialInfo.Type;

export const UsageStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sumByAccount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageAccountResult)),
    ),
    topAccountsByFeature: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageTopAccountsResult)),
    ),
    sumByDataSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageDataSourceResult)),
    ),
    sumByResource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageResourceResult)),
    ),
    topResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageResourceResult)),
    ),
    sumByFeature: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UsageFeatureResult)),
    ),
  }).annotate({ identifier: "UsageStatistics" }),
);

export type UsageStatistics = typeof UsageStatistics.Type;

export const ListMalwareScansRequest = /* @__PURE__ */ initializeSchema(() =>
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filterCriteria: Schema_optionalKey(
      optionalRestJsonMember(ListMalwareScansFilterCriteria),
    ),
    sortCriteria: Schema_optionalKey(optionalRestJsonMember(SortCriteria)),
  }),
);

export type ListMalwareScansRequest = typeof ListMalwareScansRequest.Type;

export const StartMalwareScanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_7),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    scanConfiguration: Schema_optionalKey(
      optionalRestJsonMember(StartMalwareScanConfiguration),
    ),
  }),
);

export type StartMalwareScanRequest = typeof StartMalwareScanRequest.Type;

export const OrganizationDataSourceConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Logs: OrganizationS3LogsConfigurationResult,
      kubernetes: Schema_optionalKey(
        optionalRestJsonMember(OrganizationKubernetesConfigurationResult),
      ),
      malwareProtection: Schema_optionalKey(
        optionalRestJsonMember(
          OrganizationMalwareProtectionConfigurationResult,
        ),
      ),
    }).annotate({ identifier: "OrganizationDataSourceConfigurationsResult" }),
  );

export type OrganizationDataSourceConfigurationsResult =
  typeof OrganizationDataSourceConfigurationsResult.Type;

export const RuleDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_9,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    severity: DetectionRuleSeverity,
    dataSource: DetectionRuleDataSource,
    tactic: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    technique: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    definition: RuleDefinition,
    language: Schema_optionalKey(optionalRestJsonMember(RuleLanguage)),
    schema: Schema_optionalKey(optionalRestJsonMember(RuleSchema)),
    runtimeMonitoringDetails: Schema_optionalKey(
      optionalRestJsonMember(DetectionRuleRuntimeMonitoringDetails),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RuleDetail" }),
);

export type RuleDetail = typeof RuleDetail.Type;

export const GetMalwareScanResultDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scanResultStatus: Schema_optionalKey(
        optionalRestJsonMember(ScanResultStatus),
      ),
      skippedFileCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      failedFileCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      threatFoundFileCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      totalFileCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      totalBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      uniqueThreatCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      threats: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ScanResultThreat)),
      ),
    }).annotate({ identifier: "GetMalwareScanResultDetails" }),
);

export type GetMalwareScanResultDetails =
  typeof GetMalwareScanResultDetails.Type;

export const MalwareScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    threats: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Threat))),
    scanId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scanType: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionScanType),
    ),
    scanCategory: Schema_optionalKey(optionalRestJsonMember(ScanCategory)),
    scanConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MalwareProtectionFindingsScanConfiguration),
    ),
    uniqueThreatCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MalwareScanDetails" }),
);

export type MalwareScanDetails = typeof MalwareScanDetails.Type;

export const ScanResourceCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    include: Schema_optionalKey(optionalRestJsonMember(ScanCriterion)),
    exclude: Schema_optionalKey(optionalRestJsonMember(ScanCriterion)),
  }).annotate({ identifier: "ScanResourceCriteria" }),
);

export type ScanResourceCriteria = typeof ScanResourceCriteria.Type;

export const CoverageResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eksClusterDetails: Schema_optionalKey(
      optionalRestJsonMember(CoverageEksClusterDetails),
    ),
    ecsClusterDetails: Schema_optionalKey(
      optionalRestJsonMember(CoverageEcsClusterDetails),
    ),
    ec2InstanceDetails: Schema_optionalKey(
      optionalRestJsonMember(CoverageEc2InstanceDetails),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }).annotate({ identifier: "CoverageResourceDetails" }),
);

export type CoverageResourceDetails = typeof CoverageResourceDetails.Type;

export const OrganizationDataSourceConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Logs: Schema_optionalKey(
        optionalRestJsonMember(OrganizationS3LogsConfiguration),
      ),
      kubernetes: Schema_optionalKey(
        optionalRestJsonMember(OrganizationKubernetesConfiguration),
      ),
      malwareProtection: Schema_optionalKey(
        optionalRestJsonMember(OrganizationMalwareProtectionConfiguration),
      ),
    }).annotate({ identifier: "OrganizationDataSourceConfigurations" }),
  );

export type OrganizationDataSourceConfigurations =
  typeof OrganizationDataSourceConfigurations.Type;

export const RuntimeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    process: Schema_optionalKey(optionalRestJsonMember(ProcessDetails)),
    context: Schema_optionalKey(optionalRestJsonMember(RuntimeContext)),
  }).annotate({ identifier: "RuntimeDetails" }),
);

export type RuntimeDetails = typeof RuntimeDetails.Type;

export const KubernetesDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kubernetesUserDetails: Schema_optionalKey(
      optionalRestJsonMember(KubernetesUserDetails),
    ),
    kubernetesWorkloadDetails: Schema_optionalKey(
      optionalRestJsonMember(KubernetesWorkloadDetails),
    ),
  }).annotate({ identifier: "KubernetesDetails" }),
);

export type KubernetesDetails = typeof KubernetesDetails.Type;

export const EcsClusterDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    activeServicesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    registeredContainerInstancesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    runningTasksCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    taskDetails: Schema_optionalKey(optionalRestJsonMember(EcsTaskDetails)),
  }).annotate({ identifier: "EcsClusterDetails" }),
);

export type EcsClusterDetails = typeof EcsClusterDetails.Type;

export const PortProbeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blocked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    portProbeDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PortProbeDetail)),
    ),
  }).annotate({ identifier: "PortProbeAction" }),
);

export type PortProbeAction = typeof PortProbeAction.Type;

export const PublicAccess = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    permissionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PermissionConfiguration),
    ),
    effectivePermission: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "PublicAccess" }),
);

export type PublicAccess = typeof PublicAccess.Type;

export const ScanDetections = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scannedItemCount: Schema_optionalKey(
      optionalRestJsonMember(ScannedItemCount),
    ),
    threatsDetectedItemCount: Schema_optionalKey(
      optionalRestJsonMember(ThreatsDetectedItemCount),
    ),
    highestSeverityThreatDetails: Schema_optionalKey(
      optionalRestJsonMember(HighestSeverityThreatDetails),
    ),
    threatDetectedByName: Schema_optionalKey(
      optionalRestJsonMember(ThreatDetectedByName),
    ),
  }).annotate({ identifier: "ScanDetections" }),
);

export type ScanDetections = typeof ScanDetections.Type;

export const AnomalyProfiles = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AnomalyProfileFeatures).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AnomalyProfiles",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AnomalyProfiles = typeof AnomalyProfiles.Type;

export const Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AnomalyUnusualBehaviorFeature).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Behavior",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Behavior = typeof Behavior.Type;

export const ResourceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_optionalKey(optionalRestJsonMember(S3Bucket)),
    ec2Instance: Schema_optionalKey(optionalRestJsonMember(Ec2Instance)),
    accessKey: Schema_optionalKey(optionalRestJsonMember(AccessKey)),
    ec2NetworkInterface: Schema_optionalKey(
      optionalRestJsonMember(Ec2NetworkInterface),
    ),
    s3Object: Schema_optionalKey(optionalRestJsonMember(S3Object)),
    eksCluster: Schema_optionalKey(optionalRestJsonMember(EksCluster)),
    kubernetesWorkload: Schema_optionalKey(
      optionalRestJsonMember(KubernetesWorkload),
    ),
    container: Schema_optionalKey(
      optionalRestJsonMember(ContainerFindingResource),
    ),
    ecsCluster: Schema_optionalKey(optionalRestJsonMember(EcsCluster)),
    ecsTask: Schema_optionalKey(optionalRestJsonMember(EcsTask)),
    iamInstanceProfile: Schema_optionalKey(
      optionalRestJsonMember(IamInstanceProfileV2),
    ),
    autoscalingAutoScalingGroup: Schema_optionalKey(
      optionalRestJsonMember(AutoscalingAutoScalingGroup),
    ),
    ec2LaunchTemplate: Schema_optionalKey(
      optionalRestJsonMember(Ec2LaunchTemplate),
    ),
    ec2Vpc: Schema_optionalKey(optionalRestJsonMember(Ec2Vpc)),
    ec2Image: Schema_optionalKey(optionalRestJsonMember(Ec2Image)),
    cloudformationStack: Schema_optionalKey(
      optionalRestJsonMember(CloudformationStack),
    ),
    bedrockGuardrail: Schema_optionalKey(
      optionalRestJsonMember(BedrockGuardrailResource),
    ),
  }).annotate({ identifier: "ResourceData" }),
);

export type ResourceData = typeof ResourceData.Type;

export const OrganizationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    organizationStatistics: Schema_optionalKey(
      optionalRestJsonMember(OrganizationStatistics),
    ),
  }).annotate({ identifier: "OrganizationDetails" }),
);

export type OrganizationDetails = typeof OrganizationDetails.Type;

export const UnprocessedDataSourcesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      malwareProtection: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionConfigurationResult),
      ),
    }).annotate({ identifier: "UnprocessedDataSourcesResult" }),
);

export type UnprocessedDataSourcesResult =
  typeof UnprocessedDataSourcesResult.Type;

export const DataSourceConfigurationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      cloudTrail: CloudTrailConfigurationResult,
      dnsLogs: DNSLogsConfigurationResult,
      flowLogs: FlowLogsConfigurationResult,
      s3Logs: S3LogsConfigurationResult,
      kubernetes: Schema_optionalKey(
        optionalRestJsonMember(KubernetesConfigurationResult),
      ),
      malwareProtection: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionConfigurationResult),
      ),
    }).annotate({ identifier: "DataSourceConfigurationsResult" }),
);

export type DataSourceConfigurationsResult =
  typeof DataSourceConfigurationsResult.Type;

export const GetRemainingFreeTrialDaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccountFreeTrialInfo)),
      ),
      unprocessedAccounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnprocessedAccount).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type GetRemainingFreeTrialDaysResponseContent =
  typeof GetRemainingFreeTrialDaysResponseContent.Type;

export const GetUsageStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      usageStatistics: Schema_optionalKey(
        optionalRestJsonMember(UsageStatistics),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetUsageStatisticsResponseContent =
  typeof GetUsageStatisticsResponseContent.Type;

export const DescribeOrganizationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      autoEnable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      memberAccountLimitReached: Schema_Boolean,
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(OrganizationDataSourceConfigurationsResult),
      ),
      features: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OrganizationFeatureConfigurationResult),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      autoEnableOrganizationMembers: Schema_optionalKey(
        optionalRestJsonMember(AutoEnableMembers),
      ),
    }),
  );

export type DescribeOrganizationConfigurationResponseContent =
  typeof DescribeOrganizationConfigurationResponseContent.Type;

export const GetCustomDetectionRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rule: RuleDetail,
    }),
  );

export type GetCustomDetectionRuleResponseContent =
  typeof GetCustomDetectionRuleResponseContent.Type;

export const GetMalwareScanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scanId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      detectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      adminDetectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      resourceType: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionResourceType),
      ),
      scannedResourcesCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      skippedResourcesCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      failedResourcesCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      scannedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ScannedResource)),
      ),
      scanConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ScanConfiguration),
      ),
      scanCategory: Schema_optionalKey(optionalRestJsonMember(ScanCategory)),
      scanStatus: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionScanStatus),
      ),
      scanStatusReason: Schema_optionalKey(
        optionalRestJsonMember(ScanStatusReason),
      ),
      scanType: Schema_optionalKey(
        optionalRestJsonMember(MalwareProtectionScanType),
      ),
      scanStartedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      scanCompletedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      scanResultDetails: Schema_optionalKey(
        optionalRestJsonMember(GetMalwareScanResultDetails),
      ),
    }),
);

export type GetMalwareScanResponseContent =
  typeof GetMalwareScanResponseContent.Type;

export const GetMalwareScanSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scanResourceCriteria: Schema_optionalKey(
        optionalRestJsonMember(ScanResourceCriteria),
      ),
      ebsSnapshotPreservation: Schema_optionalKey(
        optionalRestJsonMember(EbsSnapshotPreservation),
      ),
    }),
  );

export type GetMalwareScanSettingsResponseContent =
  typeof GetMalwareScanSettingsResponseContent.Type;

export const UpdateMalwareScanSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      scanResourceCriteria: Schema_optionalKey(
        optionalRestJsonMember(ScanResourceCriteria),
      ),
      ebsSnapshotPreservation: Schema_optionalKey(
        optionalRestJsonMember(EbsSnapshotPreservation),
      ),
    }),
  );

export type UpdateMalwareScanSettingsRequest =
  typeof UpdateMalwareScanSettingsRequest.Type;

export const CoverageResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    detectorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
    resourceDetails: Schema_optionalKey(
      optionalRestJsonMember(CoverageResourceDetails),
    ),
    coverageStatus: Schema_optionalKey(optionalRestJsonMember(CoverageStatus)),
    issue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CoverageResource" }),
);

export type CoverageResource = typeof CoverageResource.Type;

export const UpdateOrganizationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(300),
      ),
      autoEnable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(OrganizationDataSourceConfigurations),
      ),
      features: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OrganizationFeatureConfiguration)),
      ),
      autoEnableOrganizationMembers: Schema_optionalKey(
        optionalRestJsonMember(AutoEnableMembers),
      ),
    }),
  );

export type UpdateOrganizationConfigurationRequest =
  typeof UpdateOrganizationConfigurationRequest.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsApiCallAction: Schema_optionalKey(
      optionalRestJsonMember(AwsApiCallAction),
    ),
    dnsRequestAction: Schema_optionalKey(
      optionalRestJsonMember(DnsRequestAction),
    ),
    networkConnectionAction: Schema_optionalKey(
      optionalRestJsonMember(NetworkConnectionAction),
    ),
    portProbeAction: Schema_optionalKey(
      optionalRestJsonMember(PortProbeAction),
    ),
    kubernetesApiCallAction: Schema_optionalKey(
      optionalRestJsonMember(KubernetesApiCallAction),
    ),
    kubernetesPermissionCheckedDetails: Schema_optionalKey(
      optionalRestJsonMember(KubernetesPermissionCheckedDetails),
    ),
    kubernetesRoleBindingDetails: Schema_optionalKey(
      optionalRestJsonMember(KubernetesRoleBindingDetails),
    ),
    kubernetesRoleDetails: Schema_optionalKey(
      optionalRestJsonMember(KubernetesRoleDetails),
    ),
    rdsLoginAttemptAction: Schema_optionalKey(
      optionalRestJsonMember(RdsLoginAttemptAction),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const S3BucketDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    owner: Schema_optionalKey(optionalRestJsonMember(Owner)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    defaultServerSideEncryption: Schema_optionalKey(
      optionalRestJsonMember(DefaultServerSideEncryption),
    ),
    publicAccess: Schema_optionalKey(optionalRestJsonMember(PublicAccess)),
    s3ObjectDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(S3ObjectDetail)),
    ),
  }).annotate({ identifier: "S3BucketDetail" }),
);

export type S3BucketDetail = typeof S3BucketDetail.Type;

export const EbsVolumeScanDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scanId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scanStartedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scanCompletedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    triggerFindingId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    scanDetections: Schema_optionalKey(optionalRestJsonMember(ScanDetections)),
    scanType: Schema_optionalKey(optionalRestJsonMember(ScanType)),
  }).annotate({ identifier: "EbsVolumeScanDetails" }),
);

export type EbsVolumeScanDetails = typeof EbsVolumeScanDetails.Type;

export const AnomalyUnusual = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    behavior: Schema_optionalKey(optionalRestJsonMember(Behavior)),
  }).annotate({ identifier: "AnomalyUnusual" }),
);

export type AnomalyUnusual = typeof AnomalyUnusual.Type;

export const ResourceV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_String,
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: FindingResourceType,
    region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    service: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cloudPartition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    data: Schema_optionalKey(optionalRestJsonMember(ResourceData)),
  }).annotate({ identifier: "ResourceV2" }),
);

export type ResourceV2 = typeof ResourceV2.Type;

export const GetOrganizationStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationDetails: Schema_optionalKey(
        optionalRestJsonMember(OrganizationDetails),
      ),
    }),
  );

export type GetOrganizationStatisticsResponseContent =
  typeof GetOrganizationStatisticsResponseContent.Type;

export const CreateDetectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      detectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      unprocessedDataSources: Schema_optionalKey(
        optionalRestJsonMember(UnprocessedDataSourcesResult),
      ),
    }),
);

export type CreateDetectorResponseContent =
  typeof CreateDetectorResponseContent.Type;

export const GetDetectorResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    findingPublishingFrequency: Schema_optionalKey(
      optionalRestJsonMember(FindingPublishingFrequency),
    ),
    serviceRole: Schema_String,
    status: DetectorStatus,
    updatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dataSources: Schema_optionalKey(
      optionalRestJsonMember(DataSourceConfigurationsResult),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    features: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DetectorFeatureConfigurationResult)),
    ),
  }),
);

export type GetDetectorResponseContent = typeof GetDetectorResponseContent.Type;

export const MemberDataSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
      ),
      dataSources: DataSourceConfigurationsResult,
      features: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MemberFeaturesConfigurationResult)),
      ),
    }).annotate({ identifier: "MemberDataSourceConfiguration" }),
);

export type MemberDataSourceConfiguration =
  typeof MemberDataSourceConfiguration.Type;

export const ListCoverageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resources: Schema_Array(CoverageResource),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCoverageResponseContent =
  typeof ListCoverageResponseContent.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessKeyDetails: Schema_optionalKey(
      optionalRestJsonMember(AccessKeyDetails),
    ),
    s3BucketDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(S3BucketDetail)),
    ),
    instanceDetails: Schema_optionalKey(
      optionalRestJsonMember(InstanceDetails),
    ),
    eksClusterDetails: Schema_optionalKey(
      optionalRestJsonMember(EksClusterDetails),
    ),
    kubernetesDetails: Schema_optionalKey(
      optionalRestJsonMember(KubernetesDetails),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ebsVolumeDetails: Schema_optionalKey(
      optionalRestJsonMember(EbsVolumeDetails),
    ),
    ecsClusterDetails: Schema_optionalKey(
      optionalRestJsonMember(EcsClusterDetails),
    ),
    containerDetails: Schema_optionalKey(optionalRestJsonMember(Container)),
    lambdaDetails: Schema_optionalKey(optionalRestJsonMember(LambdaDetails)),
    rdsDbInstanceDetails: Schema_optionalKey(
      optionalRestJsonMember(RdsDbInstanceDetails),
    ),
    rdsLimitlessDbDetails: Schema_optionalKey(
      optionalRestJsonMember(RdsLimitlessDbDetails),
    ),
    rdsDbUserDetails: Schema_optionalKey(
      optionalRestJsonMember(RdsDbUserDetails),
    ),
    ebsSnapshotDetails: Schema_optionalKey(
      optionalRestJsonMember(EbsSnapshotDetails),
    ),
    ec2ImageDetails: Schema_optionalKey(
      optionalRestJsonMember(Ec2ImageDetails),
    ),
    recoveryPointDetails: Schema_optionalKey(
      optionalRestJsonMember(RecoveryPointDetails),
    ),
    bedrockGuardrailDetails: Schema_optionalKey(
      optionalRestJsonMember(BedrockGuardrailDetails),
    ),
    modelDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModelDetail)),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profiles: Schema_optionalKey(optionalRestJsonMember(AnomalyProfiles)),
    unusual: Schema_optionalKey(optionalRestJsonMember(AnomalyUnusual)),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = typeof Anomaly.Type;

export const Sequence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uid: Schema_String,
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
    ),
    actors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Actor).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    resources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceV2).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    endpoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NetworkEndpoint).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    signals: Schema_Array(Signal).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    sequenceIndicators: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Indicator).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(400),
        ),
      ),
    ),
    additionalSequenceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "Sequence" }),
);

export type Sequence = typeof Sequence.Type;

export const GetMemberDetectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      members: Schema_Array(MemberDataSourceConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      unprocessedAccounts: Schema_Array(UnprocessedAccount).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type GetMemberDetectorsResponseContent =
  typeof GetMemberDetectorsResponseContent.Type;

export const Detection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    anomaly: Schema_optionalKey(optionalRestJsonMember(Anomaly)),
    sequence: Schema_optionalKey(optionalRestJsonMember(Sequence)),
  }).annotate({ identifier: "Detection" }),
);

export type Detection = typeof Detection.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(Action)),
    evidence: Schema_optionalKey(optionalRestJsonMember(Evidence)),
    archived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    detectorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(300)),
      ),
    ),
    eventFirstSeen: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    eventLastSeen: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userFeedback: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    additionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ServiceAdditionalInfo),
    ),
    featureName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ebsVolumeScanDetails: Schema_optionalKey(
      optionalRestJsonMember(EbsVolumeScanDetails),
    ),
    runtimeDetails: Schema_optionalKey(optionalRestJsonMember(RuntimeDetails)),
    detection: Schema_optionalKey(optionalRestJsonMember(Detection)),
    malwareScanDetails: Schema_optionalKey(
      optionalRestJsonMember(MalwareScanDetails),
    ),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    arn: Schema_String,
    confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAt: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    partition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    region: Schema_String,
    resource: Resource,
    schemaVersion: Schema_String,
    service: Schema_optionalKey(optionalRestJsonMember(Service)),
    severity: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    updatedAt: Schema_String,
    associatedAttackSequenceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    customDetectionRuleName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const GetFindingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findings: Schema_Array(Finding).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type GetFindingsResponseContent = typeof GetFindingsResponseContent.Type;
