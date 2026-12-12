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
  Never as Schema_Never,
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
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:certificate\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-_]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([^:/?#]+):)?(\\/\\/([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.+)@(.+)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-[a-z-]+):ses:[a-z]{2,4}-[a-z-]+-[0-9]:[0-9]{1,20}:mailmanager-archive\\/a-[a-z0-9]{24,62}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+\\/]+={0,2}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^s3:\\/\\/([^\\/]+)\\/(.*?([^\\/]+)\\/?)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-9;-@A-~]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]*$", "u")),
);

export const AssociateEmailIdentityCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CertificateArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type AssociateEmailIdentityCertificateRequest =
  typeof AssociateEmailIdentityCertificateRequest.Type;

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const BadRequestException = AlreadyExistsException;

export type BadRequestException = typeof BadRequestException.Type;

export const NotFoundException = AlreadyExistsException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = AlreadyExistsException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const InternalServiceErrorException = AlreadyExistsException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const CancelExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type CancelExportJobRequest = typeof CancelExportJobRequest.Type;

export const ConcurrentModificationException = AlreadyExistsException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const LimitExceededException = AlreadyExistsException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const AccountSuspendedException = AlreadyExistsException;

export type AccountSuspendedException = typeof AccountSuspendedException.Type;

export const MailFromDomainNotVerifiedException = AlreadyExistsException;

export type MailFromDomainNotVerifiedException =
  typeof MailFromDomainNotVerifiedException.Type;

export const MessageRejected = AlreadyExistsException;

export type MessageRejected = typeof MessageRejected.Type;

export const SendingPausedException = AlreadyExistsException;

export type SendingPausedException = typeof SendingPausedException.Type;

export const CreateEmailIdentityPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      PolicyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Policy: Schema_String.check(Schema_isMinLength(1)),
    }),
  );

export type CreateEmailIdentityPolicyRequest =
  typeof CreateEmailIdentityPolicyRequest.Type;

export const CreateExportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }),
);

export type CreateExportJobResponseContent =
  typeof CreateExportJobResponseContent.Type;

export const CreateImportJobResponseContent = CreateExportJobResponseContent;

export type CreateImportJobResponseContent =
  typeof CreateImportJobResponseContent.Type;

export const CreateTenantResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TenantName: Schema_String.check(Schema_isMinLength(1)),
      ResourceArn: Schema_String.check(Schema_isMinLength(1)),
    }),
  );

export type CreateTenantResourceAssociationRequest =
  typeof CreateTenantResourceAssociationRequest.Type;

export const DeleteConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
    }),
);

export type DeleteConfigurationSetRequest =
  typeof DeleteConfigurationSetRequest.Type;

export const DeleteConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestinationName: Schema_String,
    }),
  );

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequest.Type;

export const DeleteContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    EmailAddress: Schema_String,
  }),
);

export type DeleteContactRequest = typeof DeleteContactRequest.Type;

export const DeleteContactListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
  }),
);

export type DeleteContactListRequest = typeof DeleteContactListRequest.Type;

export const DeleteCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_String.check(Schema_isMinLength(1)),
    }),
  );

export type DeleteCustomVerificationEmailTemplateRequest =
  typeof DeleteCustomVerificationEmailTemplateRequest.Type;

export const DeleteDedicatedIpPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolName: Schema_String,
    }),
);

export type DeleteDedicatedIpPoolRequest =
  typeof DeleteDedicatedIpPoolRequest.Type;

export const DeleteEmailIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type DeleteEmailIdentityRequest = typeof DeleteEmailIdentityRequest.Type;

export const DeleteEmailIdentityPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      PolicyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
  );

export type DeleteEmailIdentityPolicyRequest =
  typeof DeleteEmailIdentityPolicyRequest.Type;

export const DeleteEmailTemplateRequest =
  DeleteCustomVerificationEmailTemplateRequest;

export type DeleteEmailTemplateRequest = typeof DeleteEmailTemplateRequest.Type;

export const DeleteMultiRegionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteMultiRegionEndpointRequest =
  typeof DeleteMultiRegionEndpointRequest.Type;

export const DeleteSuppressedDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailAddress: Schema_String,
      TenantName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }),
  );

export type DeleteSuppressedDestinationRequest =
  typeof DeleteSuppressedDestinationRequest.Type;

export const DeleteTenantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantName: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type DeleteTenantRequest = typeof DeleteTenantRequest.Type;

export const DeleteTenantResourceAssociationRequest =
  CreateTenantResourceAssociationRequest;

export type DeleteTenantResourceAssociationRequest =
  typeof DeleteTenantResourceAssociationRequest.Type;

export const DisassociateEmailIdentityCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DisassociateEmailIdentityCertificateRequest =
  typeof DisassociateEmailIdentityCertificateRequest.Type;

export const GetAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountRequest = typeof GetAccountRequest.Type;

export const GetBlacklistReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlacklistItemNames: Schema_Array(Schema_String),
  }),
);

export type GetBlacklistReportsRequest = typeof GetBlacklistReportsRequest.Type;

export const GetConfigurationSetRequest = DeleteConfigurationSetRequest;

export type GetConfigurationSetRequest = typeof GetConfigurationSetRequest.Type;

export const GetConfigurationSetEventDestinationsRequest =
  DeleteConfigurationSetRequest;

export type GetConfigurationSetEventDestinationsRequest =
  typeof GetConfigurationSetEventDestinationsRequest.Type;

export const GetContactRequest = DeleteContactRequest;

export type GetContactRequest = typeof GetContactRequest.Type;

export const GetContactListRequest = DeleteContactListRequest;

export type GetContactListRequest = typeof GetContactListRequest.Type;

export const GetCustomVerificationEmailTemplateRequest =
  DeleteCustomVerificationEmailTemplateRequest;

export type GetCustomVerificationEmailTemplateRequest =
  typeof GetCustomVerificationEmailTemplateRequest.Type;

export const GetDedicatedIpRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ip: Schema_String,
  }),
);

export type GetDedicatedIpRequest = typeof GetDedicatedIpRequest.Type;

export const GetDedicatedIpPoolRequest = DeleteDedicatedIpPoolRequest;

export type GetDedicatedIpPoolRequest = typeof GetDedicatedIpPoolRequest.Type;

export const GetDedicatedIpsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetDedicatedIpsRequest = typeof GetDedicatedIpsRequest.Type;

export const GetDeliverabilityDashboardOptionsRequest = GetAccountRequest;

export type GetDeliverabilityDashboardOptionsRequest =
  typeof GetDeliverabilityDashboardOptionsRequest.Type;

export const GetDeliverabilityTestReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: Schema_String,
    }),
  );

export type GetDeliverabilityTestReportRequest =
  typeof GetDeliverabilityTestReportRequest.Type;

export const GetDomainDeliverabilityCampaignRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CampaignId: Schema_String,
    }),
  );

export type GetDomainDeliverabilityCampaignRequest =
  typeof GetDomainDeliverabilityCampaignRequest.Type;

export const GetDomainStatisticsReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Domain: Schema_String.check(Schema_isMinLength(1)),
      StartDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetDomainStatisticsReportRequest =
  typeof GetDomainStatisticsReportRequest.Type;

export const GetEmailAddressInsightsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EmailAddress: Schema_String,
    }),
);

export type GetEmailAddressInsightsRequest =
  typeof GetEmailAddressInsightsRequest.Type;

export const GetEmailIdentityRequest = DeleteEmailIdentityRequest;

export type GetEmailIdentityRequest = typeof GetEmailIdentityRequest.Type;

export const GetEmailIdentityPoliciesRequest = DeleteEmailIdentityRequest;

export type GetEmailIdentityPoliciesRequest =
  typeof GetEmailIdentityPoliciesRequest.Type;

export const GetEmailTemplateRequest =
  DeleteCustomVerificationEmailTemplateRequest;

export type GetEmailTemplateRequest = typeof GetEmailTemplateRequest.Type;

export const GetExportJobRequest = CancelExportJobRequest;

export type GetExportJobRequest = typeof GetExportJobRequest.Type;

export const GetImportJobRequest = CancelExportJobRequest;

export type GetImportJobRequest = typeof GetImportJobRequest.Type;

export const GetMessageInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_String,
  }),
);

export type GetMessageInsightsRequest = typeof GetMessageInsightsRequest.Type;

export const GetMultiRegionEndpointRequest = DeleteMultiRegionEndpointRequest;

export type GetMultiRegionEndpointRequest =
  typeof GetMultiRegionEndpointRequest.Type;

export const GetSuppressedDestinationRequest =
  DeleteSuppressedDestinationRequest;

export type GetSuppressedDestinationRequest =
  typeof GetSuppressedDestinationRequest.Type;

export const GetTenantRequest = DeleteTenantRequest;

export type GetTenantRequest = typeof GetTenantRequest.Type;

export const ListConfigurationSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationSetsResponseContent =
  typeof ListConfigurationSetsResponseContent.Type;

export const ListContactListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListContactListsRequest = typeof ListContactListsRequest.Type;

export const ListCustomVerificationEmailTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListCustomVerificationEmailTemplatesRequest =
  typeof ListCustomVerificationEmailTemplatesRequest.Type;

export const ListDedicatedIpPoolsRequest =
  ListCustomVerificationEmailTemplatesRequest;

export type ListDedicatedIpPoolsRequest =
  typeof ListDedicatedIpPoolsRequest.Type;

export const ListDedicatedIpPoolsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DedicatedIpPools: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDedicatedIpPoolsResponseContent =
  typeof ListDedicatedIpPoolsResponseContent.Type;

export const ListDeliverabilityTestReportsRequest =
  ListCustomVerificationEmailTemplatesRequest;

export type ListDeliverabilityTestReportsRequest =
  typeof ListDeliverabilityTestReportsRequest.Type;

export const ListDomainDeliverabilityCampaignsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SubscribedDomain: Schema_String,
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListDomainDeliverabilityCampaignsRequest =
  typeof ListDomainDeliverabilityCampaignsRequest.Type;

export const ListEmailIdentityCertificatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListEmailIdentityCertificatesRequest =
  typeof ListEmailIdentityCertificatesRequest.Type;

export const ListEmailTemplatesRequest =
  ListCustomVerificationEmailTemplatesRequest;

export type ListEmailTemplatesRequest = typeof ListEmailTemplatesRequest.Type;

export const ListMultiRegionEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5000),
            schemaPattern_3,
          ),
        ),
      ),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListMultiRegionEndpointsRequest =
  typeof ListMultiRegionEndpointsRequest.Type;

export const ListResourceTenantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMinLength(1)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListResourceTenantsRequest = typeof ListResourceTenantsRequest.Type;

export const InvalidNextTokenException = AlreadyExistsException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAccountDedicatedIpWarmupAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoWarmupEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutAccountDedicatedIpWarmupAttributesRequest =
  typeof PutAccountDedicatedIpWarmupAttributesRequest.Type;

export const ConflictException = AlreadyExistsException;

export type ConflictException = typeof ConflictException.Type;

export const PutAccountSendingAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SendingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutAccountSendingAttributesRequest =
  typeof PutAccountSendingAttributesRequest.Type;

export const PutConfigurationSetArchivingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      ArchiveArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(1011),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type PutConfigurationSetArchivingOptionsRequest =
  typeof PutConfigurationSetArchivingOptionsRequest.Type;

export const PutConfigurationSetReputationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      ReputationMetricsEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutConfigurationSetReputationOptionsRequest =
  typeof PutConfigurationSetReputationOptionsRequest.Type;

export const PutConfigurationSetSendingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      SendingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutConfigurationSetSendingOptionsRequest =
  typeof PutConfigurationSetSendingOptionsRequest.Type;

export const PutDedicatedIpInPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Ip: Schema_String,
      DestinationPoolName: Schema_String,
    }),
);

export type PutDedicatedIpInPoolRequest =
  typeof PutDedicatedIpInPoolRequest.Type;

export const PutDedicatedIpWarmupAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Ip: Schema_String,
      WarmupPercentage: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type PutDedicatedIpWarmupAttributesRequest =
  typeof PutDedicatedIpWarmupAttributesRequest.Type;

export const PutEmailIdentityConfigurationSetAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      ConfigurationSetName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type PutEmailIdentityConfigurationSetAttributesRequest =
  typeof PutEmailIdentityConfigurationSetAttributesRequest.Type;

export const PutEmailIdentityDkimAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      SigningEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutEmailIdentityDkimAttributesRequest =
  typeof PutEmailIdentityDkimAttributesRequest.Type;

export const PutEmailIdentityFeedbackAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      EmailForwardingEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutEmailIdentityFeedbackAttributesRequest =
  typeof PutEmailIdentityFeedbackAttributesRequest.Type;

export const SendCustomVerificationEmailRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailAddress: Schema_String,
      TemplateName: Schema_String.check(Schema_isMinLength(1)),
      ConfigurationSetName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type SendCustomVerificationEmailRequest =
  typeof SendCustomVerificationEmailRequest.Type;

export const SendCustomVerificationEmailResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SendCustomVerificationEmailResponseContent =
  typeof SendCustomVerificationEmailResponseContent.Type;

export const SendEmailResponseContent =
  SendCustomVerificationEmailResponseContent;

export type SendEmailResponseContent = typeof SendEmailResponseContent.Type;

export const TestRenderEmailTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TemplateName: Schema_String.check(Schema_isMinLength(1)),
      TemplateData: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(262144),
      ),
    }),
);

export type TestRenderEmailTemplateRequest =
  typeof TestRenderEmailTemplateRequest.Type;

export const TestRenderEmailTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RenderedTemplate: Schema_String,
    }),
  );

export type TestRenderEmailTemplateResponseContent =
  typeof TestRenderEmailTemplateResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMinLength(1)),
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_String.check(Schema_isMinLength(1)),
      FromEmailAddress: Schema_String,
      TemplateSubject: Schema_String,
      TemplateContent: Schema_String,
      SuccessRedirectionURL: Schema_String,
      FailureRedirectionURL: Schema_String,
    }),
  );

export type UpdateCustomVerificationEmailTemplateRequest =
  typeof UpdateCustomVerificationEmailTemplateRequest.Type;

export const UpdateEmailIdentityPolicyRequest =
  CreateEmailIdentityPolicyRequest;

export type UpdateEmailIdentityPolicyRequest =
  typeof UpdateEmailIdentityPolicyRequest.Type;

export const MetricDataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    Timestamps: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    Values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    ),
  }).annotate({ identifier: "MetricDataResult" }),
);

export type MetricDataResult = typeof MetricDataResult.Type;

export const ReputationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReputationMetricsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LastFreshStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ReputationOptions" }),
);

export type ReputationOptions = typeof ReputationOptions.Type;

export const SendingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SendingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SendingOptions" }),
);

export type SendingOptions = typeof SendingOptions.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ArchivingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "ArchivingOptions" }),
);

export type ArchivingOptions = typeof ArchivingOptions.Type;

export const ScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScalingMode" }),
);

export type ScalingMode = typeof ScalingMode.Type;

export const DeliverabilityTestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliverabilityTestStatus" }),
);

export type DeliverabilityTestStatus = typeof DeliverabilityTestStatus.Type;

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof IdentityType.Type;

export const EmailTemplateContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Html: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EmailTemplateContent" }),
);

export type EmailTemplateContent = typeof EmailTemplateContent.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const SendingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SendingStatus" }),
);

export type SendingStatus = typeof SendingStatus.Type;

export const SendQuota = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Max24HourSend: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    MaxSendRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    SentLast24Hours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "SendQuota" }),
);

export type SendQuota = typeof SendQuota.Type;

export const DeliverabilityDashboardAccountStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DeliverabilityDashboardAccountStatus",
    }),
  );

export type DeliverabilityDashboardAccountStatus =
  typeof DeliverabilityDashboardAccountStatus.Type;

export const PlacementStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboxPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpamPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MissingPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpfPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DkimPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlacementStatistics" }),
);

export type PlacementStatistics = typeof PlacementStatistics.Type;

export const DomainDeliverabilityCampaign = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CampaignId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ImageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FromAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      SendingIps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      FirstSeenDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastSeenDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InboxCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpamCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReadRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DeleteRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ReadDeleteRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProjectedVolume: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Esps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "DomainDeliverabilityCampaign" }),
);

export type DomainDeliverabilityCampaign =
  typeof DomainDeliverabilityCampaign.Type;

export const PolicyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ).annotate({
      identifier: "PolicyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PolicyMap = typeof PolicyMap.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const ExportSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportSourceType" }),
);

export type ExportSourceType = typeof ExportSourceType.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const FailureInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedRecordsS3Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailureInfo" }),
);

export type FailureInfo = typeof FailureInfo.Type;

export const ExportStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProcessedRecordsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExportedRecordsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExportStatistics" }),
);

export type ExportStatistics = typeof ExportStatistics.Type;

export const MessageTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "MessageTag" }),
);

export type MessageTag = typeof MessageTag.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_String,
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const ReputationEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReputationEntityType" }),
);

export type ReputationEntityType = typeof ReputationEntityType.Type;

export const ConfigurationSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ConfigurationSetFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConfigurationSetFilter = typeof ConfigurationSetFilter.Type;

export const ContactList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ContactList" }),
);

export type ContactList = typeof ContactList.Type;

export const CustomVerificationEmailTemplateMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      FromEmailAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TemplateSubject: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      SuccessRedirectionURL: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      FailureRedirectionURL: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "CustomVerificationEmailTemplateMetadata" }),
  );

export type CustomVerificationEmailTemplateMetadata =
  typeof CustomVerificationEmailTemplateMetadata.Type;

export const IdentityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "IdentityFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IdentityFilter = typeof IdentityFilter.Type;

export const EmailTemplateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EmailTemplateMetadata" }),
);

export type EmailTemplateMetadata = typeof EmailTemplateMetadata.Type;

export const ImportDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportDestinationType" }),
);

export type ImportDestinationType = typeof ImportDestinationType.Type;

export const ListRecommendationsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(2).annotate({
      expected: "a value with at most 2 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ListRecommendationsFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListRecommendationsFilter = typeof ListRecommendationsFilter.Type;

export const ReputationEntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ReputationEntityFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReputationEntityFilter = typeof ReputationEntityFilter.Type;

export const ResourceTenantMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    TenantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    AssociatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ResourceTenantMetadata" }),
);

export type ResourceTenantMetadata = typeof ResourceTenantMetadata.Type;

export const SuppressionListReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuppressionListReason" }),
);

export type SuppressionListReason = typeof SuppressionListReason.Type;

export const ListTenantResourcesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ListTenantResourcesFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListTenantResourcesFilter = typeof ListTenantResourcesFilter.Type;

export const ListTenantsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ListTenantsFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListTenantsFilter = typeof ListTenantsFilter.Type;

export const MailType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MailType" }),
);

export type MailType = typeof MailType.Type;

export const ContactLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactLanguage" }),
);

export type ContactLanguage = typeof ContactLanguage.Type;

export const PricingPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingPlan" }),
);

export type PricingPlan = typeof PricingPlan.Type;

export const TlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TlsPolicy" }),
);

export type TlsPolicy = typeof TlsPolicy.Type;

export const SuppressionListScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuppressionListScope" }),
);

export type SuppressionListScope = typeof SuppressionListScope.Type;

export const HttpsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HttpsPolicy" }),
);

export type HttpsPolicy = typeof HttpsPolicy.Type;

export const DkimSigningAttributesOrigin = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DkimSigningAttributesOrigin" }),
);

export type DkimSigningAttributesOrigin =
  typeof DkimSigningAttributesOrigin.Type;

export const DkimStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DkimStatus" }),
);

export type DkimStatus = typeof DkimStatus.Type;

export const BehaviorOnMxFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BehaviorOnMxFailure" }),
);

export type BehaviorOnMxFailure = typeof BehaviorOnMxFailure.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ToAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    CcAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    BccAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ListManagementOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    TopicName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListManagementOptions" }),
);

export type ListManagementOptions = typeof ListManagementOptions.Type;

export const MetricNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricNamespace" }),
);

export type MetricNamespace = typeof MetricNamespace.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const Dimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Dimensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Dimensions = typeof Dimensions.Type;

export const QueryErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryErrorCode" }),
);

export type QueryErrorCode = typeof QueryErrorCode.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: Schema_String.check(Schema_isMinLength(1)),
    DeliveryStreamArn: Schema_String.check(Schema_isMinLength(1)),
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const SnsDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_String.check(Schema_isMinLength(1)),
  }).annotate({ identifier: "SnsDestination" }),
);

export type SnsDestination = typeof SnsDestination.Type;

export const EventBridgeDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_String.check(Schema_isMinLength(1)),
  }).annotate({ identifier: "EventBridgeDestination" }),
);

export type EventBridgeDestination = typeof EventBridgeDestination.Type;

export const PinpointDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "PinpointDestination" }),
);

export type PinpointDestination = typeof PinpointDestination.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const RawMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_String,
  }).annotate({ identifier: "RawMessage" }),
);

export type RawMessage = typeof RawMessage.Type;

export const DkimSigningKeyLength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DkimSigningKeyLength" }),
);

export type DkimSigningKeyLength = typeof DkimSigningKeyLength.Type;

export const DataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataFormat" }),
);

export type DataFormat = typeof DataFormat.Type;

export const RouteDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_String,
  }).annotate({ identifier: "RouteDetails" }),
);

export type RouteDetails = typeof RouteDetails.Type;

export const FeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureStatus" }),
);

export type FeatureStatus = typeof FeatureStatus.Type;

export const BlacklistEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RblName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ListingTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BlacklistEntry" }),
);

export type BlacklistEntry = typeof BlacklistEntry.Type;

export const WarmupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WarmupStatus" }),
);

export type WarmupStatus = typeof WarmupStatus.Type;

export const InboxPlacementTrackingOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Global: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      TrackedIsps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InboxPlacementTrackingOption" }),
);

export type InboxPlacementTrackingOption =
  typeof InboxPlacementTrackingOption.Type;

export const VolumeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboxRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpamRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ProjectedInbox: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ProjectedSpam: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VolumeStatistics" }),
);

export type VolumeStatistics = typeof VolumeStatistics.Type;

export const DomainIspPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IspName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InboxRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpamRawCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InboxPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpamPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DomainIspPlacement" }),
);

export type DomainIspPlacement = typeof DomainIspPlacement.Type;

export const MailFromDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MailFromDomainStatus" }),
);

export type MailFromDomainStatus = typeof MailFromDomainStatus.Type;

export const VerificationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationError" }),
);

export type VerificationError = typeof VerificationError.Type;

export const SOARecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrimaryNameServer: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AdminEmail: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SOARecord" }),
);

export type SOARecord = typeof SOARecord.Type;

export const RecommendationImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationImpact" }),
);

export type RecommendationImpact = typeof RecommendationImpact.Type;

export const SuppressedDestinationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FeedbackId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SuppressedDestinationAttributes" }),
);

export type SuppressedDestinationAttributes =
  typeof SuppressedDestinationAttributes.Type;

export const TopicFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    UseDefaultIfPreferenceUnavailable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "TopicFilter" }),
);

export type TopicFilter = typeof TopicFilter.Type;

export const IdentityCertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityCertificateStatus" }),
);

export type IdentityCertificateStatus = typeof IdentityCertificateStatus.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof RecommendationStatus.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const MessageHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(126),
      schemaPattern_10,
    ),
    Value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(995),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "MessageHeader" }),
);

export type MessageHeader = typeof MessageHeader.Type;

export const BulkEmailStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BulkEmailStatus" }),
);

export type BulkEmailStatus = typeof BulkEmailStatus.Type;

export const DefaultSigningScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DefaultSigningScheme" }),
);

export type DefaultSigningScheme = typeof DefaultSigningScheme.Type;

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_String,
    Charset: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Content" }),
);

export type Content = typeof Content.Type;

export const ExportDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ExportDimensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExportDimensions = typeof ExportDimensions.Type;

export const SuppressionListImportAction = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SuppressionListImportAction" }),
);

export type SuppressionListImportAction =
  typeof SuppressionListImportAction.Type;

export const ContactListImportAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactListImportAction" }),
);

export type ContactListImportAction = typeof ContactListImportAction.Type;

export const ReviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewStatus" }),
);

export type ReviewStatus = typeof ReviewStatus.Type;

export const EmailAddressInsightsConfidenceVerdict =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EmailAddressInsightsConfidenceVerdict",
    }),
  );

export type EmailAddressInsightsConfidenceVerdict =
  typeof EmailAddressInsightsConfidenceVerdict.Type;

export const ReplacementTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplacementTemplateData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(262144),
        ),
      ),
    ),
  }).annotate({ identifier: "ReplacementTemplate" }),
);

export type ReplacementTemplate = typeof ReplacementTemplate.Type;

export const SignatureFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SignatureFormat" }),
);

export type SignatureFormat = typeof SignatureFormat.Type;

export const DimensionValueSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionValueSource" }),
);

export type DimensionValueSource = typeof DimensionValueSource.Type;

export const AttachmentContentDisposition = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AttachmentContentDisposition" }),
);

export type AttachmentContentDisposition =
  typeof AttachmentContentDisposition.Type;

export const AttachmentContentTransferEncoding =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AttachmentContentTransferEncoding" }),
  );

export type AttachmentContentTransferEncoding =
  typeof AttachmentContentTransferEncoding.Type;

export const MetricAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricAggregation" }),
);

export type MetricAggregation = typeof MetricAggregation.Type;

export const DeliveryEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryEventType" }),
);

export type DeliveryEventType = typeof DeliveryEventType.Type;

export const EngagementEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EngagementEventType" }),
);

export type EngagementEventType = typeof EngagementEventType.Type;

export const Complaint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComplaintSubType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ComplaintFeedbackType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Complaint" }),
);

export type Complaint = typeof Complaint.Type;

export const SuppressionConfidenceVerdictThreshold =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SuppressionConfidenceVerdictThreshold",
    }),
  );

export type SuppressionConfidenceVerdictThreshold =
  typeof SuppressionConfidenceVerdictThreshold.Type;

export const BounceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BounceType" }),
);

export type BounceType = typeof BounceType.Type;

export const CreateCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_String.check(Schema_isMinLength(1)),
      FromEmailAddress: Schema_String,
      TemplateSubject: Schema_String,
      TemplateContent: Schema_String,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuccessRedirectionURL: Schema_String,
      FailureRedirectionURL: Schema_String,
    }),
  );

export type CreateCustomVerificationEmailTemplateRequest =
  typeof CreateCustomVerificationEmailTemplateRequest.Type;

export const GetCustomVerificationEmailTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      FromEmailAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TemplateSubject: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TemplateContent: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuccessRedirectionURL: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      FailureRedirectionURL: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetCustomVerificationEmailTemplateResponseContent =
  typeof GetCustomVerificationEmailTemplateResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_Array(Tag),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(Schema_isMinLength(1)),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDedicatedIpPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PoolName: Schema_String,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ScalingMode: Schema_optionalKey(optionalRestJsonMember(ScalingMode)),
    }),
);

export type CreateDedicatedIpPoolRequest =
  typeof CreateDedicatedIpPoolRequest.Type;

export const PutDedicatedIpPoolScalingAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PoolName: Schema_String,
      ScalingMode: ScalingMode,
    }),
  );

export type PutDedicatedIpPoolScalingAttributesRequest =
  typeof PutDedicatedIpPoolScalingAttributesRequest.Type;

export const DedicatedIpPool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PoolName: Schema_String,
    ScalingMode: ScalingMode,
  }).annotate({ identifier: "DedicatedIpPool" }),
);

export type DedicatedIpPool = typeof DedicatedIpPool.Type;

export const CreateDeliverabilityTestReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportId: Schema_String,
      DeliverabilityTestStatus: DeliverabilityTestStatus,
    }),
  );

export type CreateDeliverabilityTestReportResponseContent =
  typeof CreateDeliverabilityTestReportResponseContent.Type;

export const DeliverabilityTestReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ReportName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Subject: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeliverabilityTestStatus: Schema_optionalKey(
      optionalRestJsonMember(DeliverabilityTestStatus),
    ),
  }).annotate({ identifier: "DeliverabilityTestReport" }),
);

export type DeliverabilityTestReport = typeof DeliverabilityTestReport.Type;

export const CreateEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String.check(Schema_isMinLength(1)),
    TemplateContent: EmailTemplateContent,
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateEmailTemplateRequest = typeof CreateEmailTemplateRequest.Type;

export const GetEmailTemplateResponseContent = CreateEmailTemplateRequest;

export type GetEmailTemplateResponseContent =
  typeof GetEmailTemplateResponseContent.Type;

export const UpdateEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String.check(Schema_isMinLength(1)),
    TemplateContent: EmailTemplateContent,
  }),
);

export type UpdateEmailTemplateRequest = typeof UpdateEmailTemplateRequest.Type;

export const CreateMultiRegionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
      EndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateMultiRegionEndpointResponseContent =
  typeof CreateMultiRegionEndpointResponseContent.Type;

export const DeleteMultiRegionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    }),
  );

export type DeleteMultiRegionEndpointResponseContent =
  typeof DeleteMultiRegionEndpointResponseContent.Type;

export const MultiRegionEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    EndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Regions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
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
  }).annotate({ identifier: "MultiRegionEndpoint" }),
);

export type MultiRegionEndpoint = typeof MultiRegionEndpoint.Type;

export const TenantInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    TenantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TenantArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SendingStatus: Schema_optionalKey(optionalRestJsonMember(SendingStatus)),
  }).annotate({ identifier: "TenantInfo" }),
);

export type TenantInfo = typeof TenantInfo.Type;

export const StatusRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(SendingStatus)),
    Cause: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StatusRecord" }),
);

export type StatusRecord = typeof StatusRecord.Type;

export const IspPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IspName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PlacementStatistics: Schema_optionalKey(
      optionalRestJsonMember(PlacementStatistics),
    ),
  }).annotate({ identifier: "IspPlacement" }),
);

export type IspPlacement = typeof IspPlacement.Type;

export const GetDomainDeliverabilityCampaignResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainDeliverabilityCampaign: DomainDeliverabilityCampaign,
    }),
  );

export type GetDomainDeliverabilityCampaignResponseContent =
  typeof GetDomainDeliverabilityCampaignResponseContent.Type;

export const ListDomainDeliverabilityCampaignsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainDeliverabilityCampaigns: Schema_Array(DomainDeliverabilityCampaign),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainDeliverabilityCampaignsResponseContent =
  typeof ListDomainDeliverabilityCampaignsResponseContent.Type;

export const GetEmailIdentityPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policies: Schema_optionalKey(optionalRestJsonMember(PolicyMap)),
    }),
  );

export type GetEmailIdentityPoliciesResponseContent =
  typeof GetEmailIdentityPoliciesResponseContent.Type;

export const IdentityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
    IdentityName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    SendingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    VerificationStatus: Schema_optionalKey(
      optionalRestJsonMember(VerificationStatus),
    ),
  }).annotate({ identifier: "IdentityInfo" }),
);

export type IdentityInfo = typeof IdentityInfo.Type;

export const ListExportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExportSourceType: Schema_optionalKey(
      optionalRestJsonMember(ExportSourceType),
    ),
    JobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
  }),
);

export type ListExportJobsRequest = typeof ListExportJobsRequest.Type;

export const ExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    ExportSourceType: Schema_optionalKey(
      optionalRestJsonMember(ExportSourceType),
    ),
    JobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExportJobSummary" }),
);

export type ExportJobSummary = typeof ExportJobSummary.Type;

export const GetMultiRegionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      EndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Routes: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Route))),
      Status: Schema_optionalKey(optionalRestJsonMember(Status)),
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
    }),
  );

export type GetMultiRegionEndpointResponseContent =
  typeof GetMultiRegionEndpointResponseContent.Type;

export const GetReputationEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReputationEntityReference: Schema_String.check(Schema_isMinLength(1)),
    ReputationEntityType: ReputationEntityType,
  }),
);

export type GetReputationEntityRequest = typeof GetReputationEntityRequest.Type;

export const UpdateReputationEntityCustomerManagedStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReputationEntityType: ReputationEntityType,
      ReputationEntityReference: Schema_String.check(Schema_isMinLength(1)),
      SendingStatus: SendingStatus,
    }),
  );

export type UpdateReputationEntityCustomerManagedStatusRequest =
  typeof UpdateReputationEntityCustomerManagedStatusRequest.Type;

export const UpdateReputationEntityPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReputationEntityType: ReputationEntityType,
      ReputationEntityReference: Schema_String.check(Schema_isMinLength(1)),
      ReputationEntityPolicy: Schema_String.check(Schema_isMinLength(1)),
    }),
  );

export type UpdateReputationEntityPolicyRequest =
  typeof UpdateReputationEntityPolicyRequest.Type;

export const ListConfigurationSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationSetFilter),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListConfigurationSetsRequest =
  typeof ListConfigurationSetsRequest.Type;

export const ListContactListsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactLists: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactList)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactListsResponseContent =
  typeof ListContactListsResponseContent.Type;

export const ListCustomVerificationEmailTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomVerificationEmailTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CustomVerificationEmailTemplateMetadata),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomVerificationEmailTemplatesResponseContent =
  typeof ListCustomVerificationEmailTemplatesResponseContent.Type;

export const ListEmailIdentitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_optionalKey(optionalRestJsonMember(IdentityFilter)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListEmailIdentitiesRequest = typeof ListEmailIdentitiesRequest.Type;

export const ListEmailTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplatesMetadata: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EmailTemplateMetadata)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailTemplatesResponseContent =
  typeof ListEmailTemplatesResponseContent.Type;

export const ListImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImportDestinationType: Schema_optionalKey(
      optionalRestJsonMember(ImportDestinationType),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListImportJobsRequest = typeof ListImportJobsRequest.Type;

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_optionalKey(
      optionalRestJsonMember(ListRecommendationsFilter),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListRecommendationsRequest = typeof ListRecommendationsRequest.Type;

export const ListReputationEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(
        optionalRestJsonMember(ReputationEntityFilter),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListReputationEntitiesRequest =
  typeof ListReputationEntitiesRequest.Type;

export const ListResourceTenantsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceTenants: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceTenantMetadata)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceTenantsResponseContent =
  typeof ListResourceTenantsResponseContent.Type;

export const ListSuppressedDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TenantName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      Reasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      StartDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListSuppressedDestinationsRequest =
  typeof ListSuppressedDestinationsRequest.Type;

export const PutSuppressedDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EmailAddress: Schema_String,
      Reason: SuppressionListReason,
      TenantName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }),
);

export type PutSuppressedDestinationRequest =
  typeof PutSuppressedDestinationRequest.Type;

export const SuppressedDestinationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EmailAddress: Schema_String,
      Reason: SuppressionListReason,
      LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "SuppressedDestinationSummary" }),
);

export type SuppressedDestinationSummary =
  typeof SuppressedDestinationSummary.Type;

export const ListTenantResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantName: Schema_String.check(Schema_isMinLength(1)),
    Filter: Schema_optionalKey(
      optionalRestJsonMember(ListTenantResourcesFilter),
    ),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTenantResourcesRequest = typeof ListTenantResourcesRequest.Type;

export const ListTenantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_optionalKey(optionalRestJsonMember(ListTenantsFilter)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListTenantsRequest = typeof ListTenantsRequest.Type;

export const PutAccountDetailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MailType: MailType,
    WebsiteURL: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_4,
    ),
    ContactLanguage: Schema_optionalKey(
      optionalRestJsonMember(ContactLanguage),
    ),
    UseCaseDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    ),
    AdditionalContactEmailAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(6),
            Schema_isMaxCodePoints(254),
            schemaPattern_5,
          ),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(4)),
      ),
    ),
    ProductionAccessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type PutAccountDetailsRequest = typeof PutAccountDetailsRequest.Type;

export const PutAccountPricingAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Plan: PricingPlan,
    }),
  );

export type PutAccountPricingAttributesRequest =
  typeof PutAccountPricingAttributesRequest.Type;

export const PricingAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CurrentPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
    NextPlan: Schema_optionalKey(optionalRestJsonMember(PricingPlan)),
  }).annotate({ identifier: "PricingAttributes" }),
);

export type PricingAttributes = typeof PricingAttributes.Type;

export const PutConfigurationSetDeliveryOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      TlsPolicy: Schema_optionalKey(optionalRestJsonMember(TlsPolicy)),
      SendingPoolName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      MaxDeliverySeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(300).annotate({
              expected: "a value greater than or equal to 300",
            }),
            Schema_isLessThanOrEqualTo(50400).annotate({
              expected: "a value less than or equal to 50400",
            }),
          ),
        ),
      ),
    }),
  );

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequest.Type;

export const DeliveryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TlsPolicy: Schema_optionalKey(optionalRestJsonMember(TlsPolicy)),
    SendingPoolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxDeliverySeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
          Schema_isLessThanOrEqualTo(50400).annotate({
            expected: "a value less than or equal to 50400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DeliveryOptions" }),
);

export type DeliveryOptions = typeof DeliveryOptions.Type;

export const PutTenantSuppressionAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TenantName: Schema_String.check(Schema_isMinLength(1)),
      SuppressedReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      SuppressionScope: Schema_optionalKey(
        optionalRestJsonMember(SuppressionListScope),
      ),
    }),
  );

export type PutTenantSuppressionAttributesRequest =
  typeof PutTenantSuppressionAttributesRequest.Type;

export const TenantSuppressionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SuppressedReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      SuppressionScope: Schema_optionalKey(
        optionalRestJsonMember(SuppressionListScope),
      ),
    }).annotate({ identifier: "TenantSuppressionAttributes" }),
);

export type TenantSuppressionAttributes =
  typeof TenantSuppressionAttributes.Type;

export const PutConfigurationSetTrackingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      CustomRedirectDomain: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      HttpsPolicy: Schema_optionalKey(optionalRestJsonMember(HttpsPolicy)),
    }),
  );

export type PutConfigurationSetTrackingOptionsRequest =
  typeof PutConfigurationSetTrackingOptionsRequest.Type;

export const TrackingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomRedirectDomain: Schema_String,
    HttpsPolicy: Schema_optionalKey(optionalRestJsonMember(HttpsPolicy)),
  }).annotate({ identifier: "TrackingOptions" }),
);

export type TrackingOptions = typeof TrackingOptions.Type;

export const PutEmailIdentityDkimSigningAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DkimStatus: Schema_optionalKey(optionalRestJsonMember(DkimStatus)),
      DkimTokens: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      SigningHostedZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type PutEmailIdentityDkimSigningAttributesResponseContent =
  typeof PutEmailIdentityDkimSigningAttributesResponseContent.Type;

export const PutEmailIdentityMailFromAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      MailFromDomain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      BehaviorOnMxFailure: Schema_optionalKey(
        optionalRestJsonMember(BehaviorOnMxFailure),
      ),
    }),
  );

export type PutEmailIdentityMailFromAttributesRequest =
  typeof PutEmailIdentityMailFromAttributesRequest.Type;

export const BatchGetMetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    Namespace: MetricNamespace,
    Metric: Metric,
    Dimensions: Schema_optionalKey(optionalRestJsonMember(Dimensions)),
    StartDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "BatchGetMetricDataQuery" }),
);

export type BatchGetMetricDataQuery = typeof BatchGetMetricDataQuery.Type;

export const MetricDataError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    Code: Schema_optionalKey(optionalRestJsonMember(QueryErrorCode)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MetricDataError" }),
);

export type MetricDataError = typeof MetricDataError.Type;

export const TopicPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicName: Schema_String,
    SubscriptionStatus: SubscriptionStatus,
  }).annotate({ identifier: "TopicPreference" }),
);

export type TopicPreference = typeof TopicPreference.Type;

export const Topic = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicName: Schema_String,
    DisplayName: Schema_String,
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultSubscriptionStatus: SubscriptionStatus,
  }).annotate({ identifier: "Topic" }),
);

export type Topic = typeof Topic.Type;

export const DkimSigningAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainSigningSelector: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_7,
        ),
      ),
    ),
    DomainSigningPrivateKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20480),
          schemaPattern_8,
        ),
      ),
    ),
    NextSigningKeyLength: Schema_optionalKey(
      optionalRestJsonMember(DkimSigningKeyLength),
    ),
    DomainSigningAttributesOrigin: Schema_optionalKey(
      optionalRestJsonMember(DkimSigningAttributesOrigin),
    ),
  }).annotate({ identifier: "DkimSigningAttributes" }),
);

export type DkimSigningAttributes = typeof DkimSigningAttributes.Type;

export const DkimAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SigningEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(DkimStatus)),
    Tokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    SigningHostedZone: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SigningAttributesOrigin: Schema_optionalKey(
      optionalRestJsonMember(DkimSigningAttributesOrigin),
    ),
    NextSigningKeyLength: Schema_optionalKey(
      optionalRestJsonMember(DkimSigningKeyLength),
    ),
    CurrentSigningKeyLength: Schema_optionalKey(
      optionalRestJsonMember(DkimSigningKeyLength),
    ),
    LastKeyGenerationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DkimAttributes" }),
);

export type DkimAttributes = typeof DkimAttributes.Type;

export const ExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataFormat: DataFormat,
    S3Url: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "ExportDestination" }),
);

export type ExportDestination = typeof ExportDestination.Type;

export const ImportDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Url: Schema_String.check(schemaPattern_9),
    DataFormat: DataFormat,
  }).annotate({ identifier: "ImportDataSource" }),
);

export type ImportDataSource = typeof ImportDataSource.Type;

export const Details = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoutesDetails: Schema_Array(RouteDetails),
  }).annotate({ identifier: "Details" }),
);

export type Details = typeof Details.Type;

export const DashboardOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementMetrics: Schema_optionalKey(
      optionalRestJsonMember(FeatureStatus),
    ),
  }).annotate({ identifier: "DashboardOptions" }),
);

export type DashboardOptions = typeof DashboardOptions.Type;

export const GuardianOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptimizedSharedDelivery: Schema_optionalKey(
      optionalRestJsonMember(FeatureStatus),
    ),
  }).annotate({ identifier: "GuardianOptions" }),
);

export type GuardianOptions = typeof GuardianOptions.Type;

export const DashboardAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngagementMetrics: Schema_optionalKey(
      optionalRestJsonMember(FeatureStatus),
    ),
  }).annotate({ identifier: "DashboardAttributes" }),
);

export type DashboardAttributes = typeof DashboardAttributes.Type;

export const GuardianAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OptimizedSharedDelivery: Schema_optionalKey(
      optionalRestJsonMember(FeatureStatus),
    ),
  }).annotate({ identifier: "GuardianAttributes" }),
);

export type GuardianAttributes = typeof GuardianAttributes.Type;

export const TrackingConfigurationOverrides = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OpenTrackingEnabled: Schema_optionalKey(
        optionalRestJsonMember(FeatureStatus),
      ),
      ClickTrackingEnabled: Schema_optionalKey(
        optionalRestJsonMember(FeatureStatus),
      ),
    }).annotate({ identifier: "TrackingConfigurationOverrides" }),
);

export type TrackingConfigurationOverrides =
  typeof TrackingConfigurationOverrides.Type;

export const BlacklistReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(BlacklistEntry)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "BlacklistReport",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BlacklistReport = typeof BlacklistReport.Type;

export const DedicatedIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ip: Schema_String,
    WarmupStatus: WarmupStatus,
    WarmupPercentage: Schema_Number.check(Schema_isFinite()),
    PoolName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DedicatedIp" }),
);

export type DedicatedIp = typeof DedicatedIp.Type;

export const DomainDeliverabilityTrackingOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SubscriptionStartDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InboxPlacementTrackingOption: Schema_optionalKey(
        optionalRestJsonMember(InboxPlacementTrackingOption),
      ),
    }).annotate({ identifier: "DomainDeliverabilityTrackingOption" }),
  );

export type DomainDeliverabilityTrackingOption =
  typeof DomainDeliverabilityTrackingOption.Type;

export const OverallVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VolumeStatistics: Schema_optionalKey(
      optionalRestJsonMember(VolumeStatistics),
    ),
    ReadRatePercent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DomainIspPlacements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DomainIspPlacement)),
    ),
  }).annotate({ identifier: "OverallVolume" }),
);

export type OverallVolume = typeof OverallVolume.Type;

export const DailyVolume = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    VolumeStatistics: Schema_optionalKey(
      optionalRestJsonMember(VolumeStatistics),
    ),
    DomainIspPlacements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DomainIspPlacement)),
    ),
  }).annotate({ identifier: "DailyVolume" }),
);

export type DailyVolume = typeof DailyVolume.Type;

export const MailFromAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MailFromDomain: Schema_String,
    MailFromDomainStatus: MailFromDomainStatus,
    BehaviorOnMxFailure: BehaviorOnMxFailure,
  }).annotate({ identifier: "MailFromAttributes" }),
);

export type MailFromAttributes = typeof MailFromAttributes.Type;

export const VerificationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastCheckedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastSuccessTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ErrorType: Schema_optionalKey(optionalRestJsonMember(VerificationError)),
    SOARecord: Schema_optionalKey(optionalRestJsonMember(SOARecord)),
  }).annotate({ identifier: "VerificationInfo" }),
);

export type VerificationInfo = typeof VerificationInfo.Type;

export const SuppressedDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailAddress: Schema_String,
    Reason: SuppressionListReason,
    LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Attributes: Schema_optionalKey(
      optionalRestJsonMember(SuppressedDestinationAttributes),
    ),
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "SuppressedDestination" }),
);

export type SuppressedDestination = typeof SuppressedDestination.Type;

export const ListContactsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilteredStatus: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionStatus),
    ),
    TopicFilter: Schema_optionalKey(optionalRestJsonMember(TopicFilter)),
  }).annotate({ identifier: "ListContactsFilter" }),
);

export type ListContactsFilter = typeof ListContactsFilter.Type;

export const IdentityCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(
      optionalRestJsonMember(IdentityCertificateStatus),
    ),
    CertificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    CertificateExpiryTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IdentityCertificate" }),
);

export type IdentityCertificate = typeof IdentityCertificate.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(RecommendationType)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(RecommendationStatus)),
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
    Impact: Schema_optionalKey(optionalRestJsonMember(RecommendationImpact)),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const TenantResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "TenantResource" }),
);

export type TenantResource = typeof TenantResource.Type;

export const BulkEmailEntryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(BulkEmailStatus)),
    Error: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BulkEmailEntryResult" }),
);

export type BulkEmailEntryResult = typeof BulkEmailEntryResult.Type;

export const Body = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(optionalRestJsonMember(Content)),
    Html: Schema_optionalKey(optionalRestJsonMember(Content)),
  }).annotate({ identifier: "Body" }),
);

export type Body = typeof Body.Type;

export const SuppressionListDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuppressionListImportAction: SuppressionListImportAction,
  }).annotate({ identifier: "SuppressionListDestination" }),
);

export type SuppressionListDestination = typeof SuppressionListDestination.Type;

export const ContactListDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    ContactListImportAction: ContactListImportAction,
  }).annotate({ identifier: "ContactListDestination" }),
);

export type ContactListDestination = typeof ContactListDestination.Type;

export const ReviewDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(ReviewStatus)),
    CaseId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReviewDetails" }),
);

export type ReviewDetails = typeof ReviewDetails.Type;

export const EmailAddressInsightsVerdict = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfidenceVerdict: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsConfidenceVerdict),
      ),
    }).annotate({ identifier: "EmailAddressInsightsVerdict" }),
);

export type EmailAddressInsightsVerdict =
  typeof EmailAddressInsightsVerdict.Type;

export const ReplacementEmailContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplacementTemplate: Schema_optionalKey(
      optionalRestJsonMember(ReplacementTemplate),
    ),
  }).annotate({ identifier: "ReplacementEmailContent" }),
);

export type ReplacementEmailContent = typeof ReplacementEmailContent.Type;

export const SmimeSigningScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SignatureFormat: Schema_optionalKey(
      optionalRestJsonMember(SignatureFormat),
    ),
  }).annotate({ identifier: "SmimeSigningScheme" }),
);

export type SmimeSigningScheme = typeof SmimeSigningScheme.Type;

export const CloudWatchDimensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DimensionName: Schema_String,
      DimensionValueSource: DimensionValueSource,
      DefaultDimensionValue: Schema_String,
    }).annotate({ identifier: "CloudWatchDimensionConfiguration" }),
  );

export type CloudWatchDimensionConfiguration =
  typeof CloudWatchDimensionConfiguration.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RawContent: Schema_String,
    ContentDisposition: Schema_optionalKey(
      optionalRestJsonMember(AttachmentContentDisposition),
    ),
    FileName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
    ),
    ContentDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    ContentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(78)),
      ),
    ),
    ContentTransferEncoding: Schema_optionalKey(
      optionalRestJsonMember(AttachmentContentTransferEncoding),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(78)),
      ),
    ),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const ExportMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Metric)),
    Aggregation: Schema_optionalKey(optionalRestJsonMember(MetricAggregation)),
  }).annotate({ identifier: "ExportMetric" }),
);

export type ExportMetric = typeof ExportMetric.Type;

export const MessageInsightsFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromEmailAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(320),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    Destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(320),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    Subject: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(998),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
    Isp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    LastDeliveryEvent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeliveryEventType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    LastEngagementEvent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EngagementEventType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "MessageInsightsFilters" }),
);

export type MessageInsightsFilters = typeof MessageInsightsFilters.Type;

export const SuppressionConfidenceThreshold = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfidenceVerdictThreshold: SuppressionConfidenceVerdictThreshold,
    }).annotate({ identifier: "SuppressionConfidenceThreshold" }),
);

export type SuppressionConfidenceThreshold =
  typeof SuppressionConfidenceThreshold.Type;

export const Bounce = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BounceType: Schema_optionalKey(optionalRestJsonMember(BounceType)),
    BounceSubType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DiagnosticCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Bounce" }),
);

export type Bounce = typeof Bounce.Type;

export const GetDedicatedIpPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DedicatedIpPool: Schema_optionalKey(
        optionalRestJsonMember(DedicatedIpPool),
      ),
    }),
  );

export type GetDedicatedIpPoolResponseContent =
  typeof GetDedicatedIpPoolResponseContent.Type;

export const ListDeliverabilityTestReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeliverabilityTestReports: Schema_Array(DeliverabilityTestReport),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDeliverabilityTestReportsResponseContent =
  typeof ListDeliverabilityTestReportsResponseContent.Type;

export const ListMultiRegionEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MultiRegionEndpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MultiRegionEndpoint)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5000),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListMultiRegionEndpointsResponseContent =
  typeof ListMultiRegionEndpointsResponseContent.Type;

export const ListTenantsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tenants: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TenantInfo)),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTenantsResponseContent = typeof ListTenantsResponseContent.Type;

export const ReputationEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReputationEntityReference: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    ReputationEntityType: Schema_optionalKey(
      optionalRestJsonMember(ReputationEntityType),
    ),
    ReputationManagementPolicy: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    CustomerManagedStatus: Schema_optionalKey(
      optionalRestJsonMember(StatusRecord),
    ),
    AwsSesManagedStatus: Schema_optionalKey(
      optionalRestJsonMember(StatusRecord),
    ),
    SendingStatusAggregate: Schema_optionalKey(
      optionalRestJsonMember(SendingStatus),
    ),
    ReputationImpact: Schema_optionalKey(
      optionalRestJsonMember(RecommendationImpact),
    ),
  }).annotate({ identifier: "ReputationEntity" }),
);

export type ReputationEntity = typeof ReputationEntity.Type;

export const GetDeliverabilityTestReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeliverabilityTestReport: DeliverabilityTestReport,
      OverallPlacement: PlacementStatistics,
      IspPlacements: Schema_Array(IspPlacement),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type GetDeliverabilityTestReportResponseContent =
  typeof GetDeliverabilityTestReportResponseContent.Type;

export const ListEmailIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityInfo)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailIdentitiesResponseContent =
  typeof ListEmailIdentitiesResponseContent.Type;

export const ListExportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExportJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExportJobSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListExportJobsResponseContent =
  typeof ListExportJobsResponseContent.Type;

export const ListSuppressedDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuppressedDestinationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressedDestinationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSuppressedDestinationsResponseContent =
  typeof ListSuppressedDestinationsResponseContent.Type;

export const CreateTenantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantName: Schema_String.check(Schema_isMinLength(1)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SuppressionAttributes: Schema_optionalKey(
      optionalRestJsonMember(TenantSuppressionAttributes),
    ),
  }),
);

export type CreateTenantRequest = typeof CreateTenantRequest.Type;

export const CreateTenantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TenantName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      TenantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TenantArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      CreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SendingStatus: Schema_optionalKey(optionalRestJsonMember(SendingStatus)),
      SuppressionAttributes: Schema_optionalKey(
        optionalRestJsonMember(TenantSuppressionAttributes),
      ),
    }),
);

export type CreateTenantResponseContent =
  typeof CreateTenantResponseContent.Type;

export const Tenant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    TenantId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TenantArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SendingStatus: Schema_optionalKey(optionalRestJsonMember(SendingStatus)),
    SuppressionAttributes: Schema_optionalKey(
      optionalRestJsonMember(TenantSuppressionAttributes),
    ),
  }).annotate({ identifier: "Tenant" }),
);

export type Tenant = typeof Tenant.Type;

export const BatchGetMetricDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Queries: Schema_Array(BatchGetMetricDataQuery).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchGetMetricDataRequest = typeof BatchGetMetricDataRequest.Type;

export const BatchGetMetricDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Results: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataResult)),
      ),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataError)),
      ),
    }),
  );

export type BatchGetMetricDataResponseContent =
  typeof BatchGetMetricDataResponseContent.Type;

export const CreateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    EmailAddress: Schema_String,
    TopicPreferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    UnsubscribeAll: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AttributesData: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateContactRequest = typeof CreateContactRequest.Type;

export const GetContactResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TopicPreferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    TopicDefaultPreferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    UnsubscribeAll: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AttributesData: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  }),
);

export type GetContactResponseContent = typeof GetContactResponseContent.Type;

export const UpdateContactRequest = CreateContactRequest;

export type UpdateContactRequest = typeof UpdateContactRequest.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TopicPreferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    TopicDefaultPreferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    UnsubscribeAll: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LastUpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Contact" }),
);

export type Contact = typeof Contact.Type;

export const CreateContactListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    Topics: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Topic))),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateContactListRequest = typeof CreateContactListRequest.Type;

export const GetContactListResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ContactListName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Topics: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Topic))),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type GetContactListResponseContent =
  typeof GetContactListResponseContent.Type;

export const UpdateContactListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    Topics: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Topic))),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateContactListRequest = typeof UpdateContactListRequest.Type;

export const CreateEmailIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    DkimSigningAttributes: Schema_optionalKey(
      optionalRestJsonMember(DkimSigningAttributes),
    ),
    ConfigurationSetName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type CreateEmailIdentityRequest = typeof CreateEmailIdentityRequest.Type;

export const PutEmailIdentityDkimSigningAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailIdentity: Schema_String.check(Schema_isMinLength(1)),
      SigningAttributesOrigin: DkimSigningAttributesOrigin,
      SigningAttributes: Schema_optionalKey(
        optionalRestJsonMember(DkimSigningAttributes),
      ),
    }),
  );

export type PutEmailIdentityDkimSigningAttributesRequest =
  typeof PutEmailIdentityDkimSigningAttributesRequest.Type;

export const CreateEmailIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
      VerifiedForSendingStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DkimAttributes: Schema_optionalKey(
        optionalRestJsonMember(DkimAttributes),
      ),
    }),
  );

export type CreateEmailIdentityResponseContent =
  typeof CreateEmailIdentityResponseContent.Type;

export const CreateMultiRegionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Details: Details,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateMultiRegionEndpointRequest =
  typeof CreateMultiRegionEndpointRequest.Type;

export const VdmOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DashboardOptions: Schema_optionalKey(
      optionalRestJsonMember(DashboardOptions),
    ),
    GuardianOptions: Schema_optionalKey(
      optionalRestJsonMember(GuardianOptions),
    ),
  }).annotate({ identifier: "VdmOptions" }),
);

export type VdmOptions = typeof VdmOptions.Type;

export const VdmAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VdmEnabled: FeatureStatus,
    DashboardAttributes: Schema_optionalKey(
      optionalRestJsonMember(DashboardAttributes),
    ),
    GuardianAttributes: Schema_optionalKey(
      optionalRestJsonMember(GuardianAttributes),
    ),
  }).annotate({ identifier: "VdmAttributes" }),
);

export type VdmAttributes = typeof VdmAttributes.Type;

export const ConfigurationOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tracking: Schema_optionalKey(
      optionalRestJsonMember(TrackingConfigurationOverrides),
    ),
  }).annotate({ identifier: "ConfigurationOverrides" }),
);

export type ConfigurationOverrides = typeof ConfigurationOverrides.Type;

export const GetBlacklistReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlacklistReport: BlacklistReport,
    }),
  );

export type GetBlacklistReportsResponseContent =
  typeof GetBlacklistReportsResponseContent.Type;

export const GetDedicatedIpResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DedicatedIp: Schema_optionalKey(optionalRestJsonMember(DedicatedIp)),
    }),
);

export type GetDedicatedIpResponseContent =
  typeof GetDedicatedIpResponseContent.Type;

export const GetDedicatedIpsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DedicatedIps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DedicatedIp)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDedicatedIpsResponseContent =
  typeof GetDedicatedIpsResponseContent.Type;

export const GetDeliverabilityDashboardOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardEnabled: Schema_Boolean.annotate({ default: false }),
      SubscriptionExpiryDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AccountStatus: Schema_optionalKey(
        optionalRestJsonMember(DeliverabilityDashboardAccountStatus),
      ),
      ActiveSubscribedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
      PendingExpirationSubscribedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
    }),
  );

export type GetDeliverabilityDashboardOptionsResponseContent =
  typeof GetDeliverabilityDashboardOptionsResponseContent.Type;

export const PutDeliverabilityDashboardOptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardEnabled: Schema_Boolean.annotate({ default: false }),
      SubscribedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
    }),
  );

export type PutDeliverabilityDashboardOptionRequest =
  typeof PutDeliverabilityDashboardOptionRequest.Type;

export const GetDomainStatisticsReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OverallVolume: OverallVolume,
      DailyVolumes: Schema_Array(DailyVolume),
    }),
  );

export type GetDomainStatisticsReportResponseContent =
  typeof GetDomainStatisticsReportResponseContent.Type;

export const GetEmailIdentityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
      FeedbackForwardingStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      VerifiedForSendingStatus: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DkimAttributes: Schema_optionalKey(
        optionalRestJsonMember(DkimAttributes),
      ),
      MailFromAttributes: Schema_optionalKey(
        optionalRestJsonMember(MailFromAttributes),
      ),
      Policies: Schema_optionalKey(optionalRestJsonMember(PolicyMap)),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ConfigurationSetName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VerificationStatus: Schema_optionalKey(
        optionalRestJsonMember(VerificationStatus),
      ),
      VerificationInfo: Schema_optionalKey(
        optionalRestJsonMember(VerificationInfo),
      ),
    }),
);

export type GetEmailIdentityResponseContent =
  typeof GetEmailIdentityResponseContent.Type;

export const GetSuppressedDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuppressedDestination: SuppressedDestination,
    }),
  );

export type GetSuppressedDestinationResponseContent =
  typeof GetSuppressedDestinationResponseContent.Type;

export const ListContactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContactListName: Schema_String,
    Filter: Schema_optionalKey(optionalRestJsonMember(ListContactsFilter)),
    PageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListContactsRequest = typeof ListContactsRequest.Type;

export const ListEmailIdentityCertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Certificates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityCertificate)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailIdentityCertificatesResponseContent =
  typeof ListEmailIdentityCertificatesResponseContent.Type;

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Recommendations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Recommendation)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecommendationsResponseContent =
  typeof ListRecommendationsResponseContent.Type;

export const ListTenantResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TenantResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TenantResource)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTenantResourcesResponseContent =
  typeof ListTenantResourcesResponseContent.Type;

export const SendBulkEmailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BulkEmailEntryResults: Schema_Array(BulkEmailEntryResult),
    }),
);

export type SendBulkEmailResponseContent =
  typeof SendBulkEmailResponseContent.Type;

export const ImportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuppressionListDestination: Schema_optionalKey(
      optionalRestJsonMember(SuppressionListDestination),
    ),
    ContactListDestination: Schema_optionalKey(
      optionalRestJsonMember(ContactListDestination),
    ),
  }).annotate({ identifier: "ImportDestination" }),
);

export type ImportDestination = typeof ImportDestination.Type;

export const AccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MailType: Schema_optionalKey(optionalRestJsonMember(MailType)),
    WebsiteURL: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_4,
        ),
      ),
    ),
    ContactLanguage: Schema_optionalKey(
      optionalRestJsonMember(ContactLanguage),
    ),
    UseCaseDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    ),
    AdditionalContactEmailAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(6),
            Schema_isMaxCodePoints(254),
            schemaPattern_5,
          ),
        )
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(4)),
      ),
    ),
    ReviewDetails: Schema_optionalKey(optionalRestJsonMember(ReviewDetails)),
  }).annotate({ identifier: "AccountDetails" }),
);

export type AccountDetails = typeof AccountDetails.Type;

export const EmailAddressInsightsMailboxEvaluations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HasValidSyntax: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      HasValidDnsRecords: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      MailboxExists: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      IsRoleAddress: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      IsDisposable: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      IsRandomInput: Schema_optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
    }).annotate({ identifier: "EmailAddressInsightsMailboxEvaluations" }),
  );

export type EmailAddressInsightsMailboxEvaluations =
  typeof EmailAddressInsightsMailboxEvaluations.Type;

export const BulkEmailEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Destination: Destination,
    ReplacementTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageTag)),
    ),
    ReplacementEmailContent: Schema_optionalKey(
      optionalRestJsonMember(ReplacementEmailContent),
    ),
    ReplacementHeaders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageHeader).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(15),
        ),
      ),
    ),
  }).annotate({ identifier: "BulkEmailEntry" }),
);

export type BulkEmailEntry = typeof BulkEmailEntry.Type;

export const SigningScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        DefaultScheme: DefaultSigningScheme,
      }).annotate({ title: "DefaultScheme" }),
      Schema_Struct({
        SmimeScheme: SmimeSigningScheme,
      }).annotate({ title: "SmimeScheme" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SigningScheme" }),
);

export type SigningScheme = typeof SigningScheme.Type;

export const CloudWatchDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DimensionConfigurations: Schema_Array(CloudWatchDimensionConfiguration),
  }).annotate({ identifier: "CloudWatchDestination" }),
);

export type CloudWatchDestination = typeof CloudWatchDestination.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subject: Content,
    Body: Body,
    Headers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageHeader).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(15),
        ),
      ),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Attachment)),
    ),
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    TemplateArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    TemplateContent: Schema_optionalKey(
      optionalRestJsonMember(EmailTemplateContent),
    ),
    TemplateData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(262144),
        ),
      ),
    ),
    Headers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageHeader).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(15),
        ),
      ),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Attachment)),
    ),
  }).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const MetricsDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Dimensions: ExportDimensions,
    Namespace: MetricNamespace,
    Metrics: Schema_Array(ExportMetric).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    StartDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MetricsDataSource" }),
);

export type MetricsDataSource = typeof MetricsDataSource.Type;

export const MessageInsightsDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Include: Schema_optionalKey(optionalRestJsonMember(MessageInsightsFilters)),
    Exclude: Schema_optionalKey(optionalRestJsonMember(MessageInsightsFilters)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MessageInsightsDataSource" }),
);

export type MessageInsightsDataSource = typeof MessageInsightsDataSource.Type;

export const SuppressionConditionThreshold = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConditionThresholdEnabled: FeatureStatus,
      OverallConfidenceThreshold: Schema_optionalKey(
        optionalRestJsonMember(SuppressionConfidenceThreshold),
      ),
    }).annotate({ identifier: "SuppressionConditionThreshold" }),
);

export type SuppressionConditionThreshold =
  typeof SuppressionConditionThreshold.Type;

export const EventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bounce: Schema_optionalKey(optionalRestJsonMember(Bounce)),
    Complaint: Schema_optionalKey(optionalRestJsonMember(Complaint)),
  }).annotate({ identifier: "EventDetails" }),
);

export type EventDetails = typeof EventDetails.Type;

export const GetReputationEntityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReputationEntity: Schema_optionalKey(
        optionalRestJsonMember(ReputationEntity),
      ),
    }),
  );

export type GetReputationEntityResponseContent =
  typeof GetReputationEntityResponseContent.Type;

export const ListReputationEntitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReputationEntities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReputationEntity)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListReputationEntitiesResponseContent =
  typeof ListReputationEntitiesResponseContent.Type;

export const GetTenantResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tenant: Schema_optionalKey(optionalRestJsonMember(Tenant)),
  }),
);

export type GetTenantResponseContent = typeof GetTenantResponseContent.Type;

export const ListContactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Contacts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Contact)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactsResponseContent =
  typeof ListContactsResponseContent.Type;

export const PutConfigurationSetVdmOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      VdmOptions: Schema_optionalKey(optionalRestJsonMember(VdmOptions)),
    }),
  );

export type PutConfigurationSetVdmOptionsRequest =
  typeof PutConfigurationSetVdmOptionsRequest.Type;

export const PutAccountVdmAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VdmAttributes: VdmAttributes,
    }),
);

export type PutAccountVdmAttributesRequest =
  typeof PutAccountVdmAttributesRequest.Type;

export const CreateImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImportDestination: ImportDestination,
    ImportDataSource: ImportDataSource,
  }),
);

export type CreateImportJobRequest = typeof CreateImportJobRequest.Type;

export const GetImportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      ImportDestination: Schema_optionalKey(
        optionalRestJsonMember(ImportDestination),
      ),
      ImportDataSource: Schema_optionalKey(
        optionalRestJsonMember(ImportDataSource),
      ),
      FailureInfo: Schema_optionalKey(optionalRestJsonMember(FailureInfo)),
      JobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      CreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProcessedRecordsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FailedRecordsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type GetImportJobResponseContent =
  typeof GetImportJobResponseContent.Type;

export const ImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    ImportDestination: Schema_optionalKey(
      optionalRestJsonMember(ImportDestination),
    ),
    JobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ProcessedRecordsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FailedRecordsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ImportJobSummary" }),
);

export type ImportJobSummary = typeof ImportJobSummary.Type;

export const MailboxValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsValid: Schema_optionalKey(
      optionalRestJsonMember(EmailAddressInsightsVerdict),
    ),
    Evaluations: Schema_optionalKey(
      optionalRestJsonMember(EmailAddressInsightsMailboxEvaluations),
    ),
  }).annotate({ identifier: "MailboxValidation" }),
);

export type MailboxValidation = typeof MailboxValidation.Type;

export const MessageSecurityOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SigningScheme: Schema_optionalKey(optionalRestJsonMember(SigningScheme)),
  }).annotate({ identifier: "MessageSecurityOptions" }),
);

export type MessageSecurityOptions = typeof MessageSecurityOptions.Type;

export const EventDestinationDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    MatchingEventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EventType)),
    ),
    KinesisFirehoseDestination: Schema_optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    CloudWatchDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchDestination),
    ),
    SnsDestination: Schema_optionalKey(optionalRestJsonMember(SnsDestination)),
    EventBridgeDestination: Schema_optionalKey(
      optionalRestJsonMember(EventBridgeDestination),
    ),
    PinpointDestination: Schema_optionalKey(
      optionalRestJsonMember(PinpointDestination),
    ),
  }).annotate({ identifier: "EventDestinationDefinition" }),
);

export type EventDestinationDefinition = typeof EventDestinationDefinition.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    MatchingEventTypes: Schema_Array(EventType),
    KinesisFirehoseDestination: Schema_optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    CloudWatchDestination: Schema_optionalKey(
      optionalRestJsonMember(CloudWatchDestination),
    ),
    SnsDestination: Schema_optionalKey(optionalRestJsonMember(SnsDestination)),
    EventBridgeDestination: Schema_optionalKey(
      optionalRestJsonMember(EventBridgeDestination),
    ),
    PinpointDestination: Schema_optionalKey(
      optionalRestJsonMember(PinpointDestination),
    ),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const EmailContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Simple: Schema_optionalKey(optionalRestJsonMember(Message)),
    Raw: Schema_optionalKey(optionalRestJsonMember(RawMessage)),
    Template: Schema_optionalKey(optionalRestJsonMember(Template)),
  }).annotate({ identifier: "EmailContent" }),
);

export type EmailContent = typeof EmailContent.Type;

export const BulkEmailContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Template: Schema_optionalKey(optionalRestJsonMember(Template)),
  }).annotate({ identifier: "BulkEmailContent" }),
);

export type BulkEmailContent = typeof BulkEmailContent.Type;

export const ExportDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricsDataSource: Schema_optionalKey(
      optionalRestJsonMember(MetricsDataSource),
    ),
    MessageInsightsDataSource: Schema_optionalKey(
      optionalRestJsonMember(MessageInsightsDataSource),
    ),
  }).annotate({ identifier: "ExportDataSource" }),
);

export type ExportDataSource = typeof ExportDataSource.Type;

export const SuppressionValidationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConditionThreshold: SuppressionConditionThreshold,
    }).annotate({ identifier: "SuppressionValidationAttributes" }),
);

export type SuppressionValidationAttributes =
  typeof SuppressionValidationAttributes.Type;

export const SuppressionValidationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConditionThreshold: SuppressionConditionThreshold,
    }).annotate({ identifier: "SuppressionValidationOptions" }),
);

export type SuppressionValidationOptions =
  typeof SuppressionValidationOptions.Type;

export const InsightsEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(EventType)),
    Details: Schema_optionalKey(optionalRestJsonMember(EventDetails)),
  }).annotate({ identifier: "InsightsEvent" }),
);

export type InsightsEvent = typeof InsightsEvent.Type;

export const ListImportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ImportJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportJobSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListImportJobsResponseContent =
  typeof ListImportJobsResponseContent.Type;

export const GetEmailAddressInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MailboxValidation: Schema_optionalKey(
        optionalRestJsonMember(MailboxValidation),
      ),
    }),
  );

export type GetEmailAddressInsightsResponseContent =
  typeof GetEmailAddressInsightsResponseContent.Type;

export const UpdateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      MessageSecurityOptions: Schema_optionalKey(
        optionalRestJsonMember(MessageSecurityOptions),
      ),
    }),
);

export type UpdateConfigurationSetRequest =
  typeof UpdateConfigurationSetRequest.Type;

export const CreateConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestinationName: Schema_String,
      EventDestination: EventDestinationDefinition,
    }),
  );

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequest.Type;

export const UpdateConfigurationSetEventDestinationRequest =
  CreateConfigurationSetEventDestinationRequest;

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequest.Type;

export const GetConfigurationSetEventDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventDestinations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventDestination)),
      ),
    }),
  );

export type GetConfigurationSetEventDestinationsResponseContent =
  typeof GetConfigurationSetEventDestinationsResponseContent.Type;

export const CreateDeliverabilityTestReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FromEmailAddress: Schema_String,
      Content: EmailContent,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateDeliverabilityTestReportRequest =
  typeof CreateDeliverabilityTestReportRequest.Type;

export const SendEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromEmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddressIdentityArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Destination: Schema_optionalKey(optionalRestJsonMember(Destination)),
    ReplyToAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    FeedbackForwardingEmailAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FeedbackForwardingEmailAddressIdentityArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    Content: EmailContent,
    EmailTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageTag)),
    ),
    ConfigurationSetName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    EndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    ListManagementOptions: Schema_optionalKey(
      optionalRestJsonMember(ListManagementOptions),
    ),
    ConfigurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
  }),
);

export type SendEmailRequest = typeof SendEmailRequest.Type;

export const SendBulkEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FromEmailAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddressIdentityArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    ReplyToAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    FeedbackForwardingEmailAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FeedbackForwardingEmailAddressIdentityArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    DefaultEmailTags: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MessageTag)),
    ),
    DefaultContent: BulkEmailContent,
    BulkEmailEntries: Schema_Array(BulkEmailEntry),
    ConfigurationSetName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    EndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TenantName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    ConfigurationOverrides: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
  }),
);

export type SendBulkEmailRequest = typeof SendBulkEmailRequest.Type;

export const CreateExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExportDataSource: ExportDataSource,
    ExportDestination: ExportDestination,
  }),
);

export type CreateExportJobRequest = typeof CreateExportJobRequest.Type;

export const GetExportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      ExportSourceType: Schema_optionalKey(
        optionalRestJsonMember(ExportSourceType),
      ),
      JobStatus: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
      ExportDestination: Schema_optionalKey(
        optionalRestJsonMember(ExportDestination),
      ),
      ExportDataSource: Schema_optionalKey(
        optionalRestJsonMember(ExportDataSource),
      ),
      CreatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FailureInfo: Schema_optionalKey(optionalRestJsonMember(FailureInfo)),
      Statistics: Schema_optionalKey(optionalRestJsonMember(ExportStatistics)),
    }),
);

export type GetExportJobResponseContent =
  typeof GetExportJobResponseContent.Type;

export const PutAccountSuppressionAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuppressedReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      ValidationAttributes: Schema_optionalKey(
        optionalRestJsonMember(SuppressionValidationAttributes),
      ),
    }),
  );

export type PutAccountSuppressionAttributesRequest =
  typeof PutAccountSuppressionAttributesRequest.Type;

export const SuppressionAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuppressedReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SuppressionListReason)),
    ),
    ValidationAttributes: Schema_optionalKey(
      optionalRestJsonMember(SuppressionValidationAttributes),
    ),
  }).annotate({ identifier: "SuppressionAttributes" }),
);

export type SuppressionAttributes = typeof SuppressionAttributes.Type;

export const PutConfigurationSetSuppressionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      SuppressionScope: Schema_optionalKey(
        optionalRestJsonMember(SuppressionListScope),
      ),
      SuppressedReasons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      ValidationOptions: Schema_optionalKey(
        optionalRestJsonMember(SuppressionValidationOptions),
      ),
    }),
  );

export type PutConfigurationSetSuppressionOptionsRequest =
  typeof PutConfigurationSetSuppressionOptionsRequest.Type;

export const SuppressionOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuppressedReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SuppressionListReason)),
    ),
    SuppressionScope: Schema_optionalKey(
      optionalRestJsonMember(SuppressionListScope),
    ),
    ValidationOptions: Schema_optionalKey(
      optionalRestJsonMember(SuppressionValidationOptions),
    ),
  }).annotate({ identifier: "SuppressionOptions" }),
);

export type SuppressionOptions = typeof SuppressionOptions.Type;

export const EmailInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Destination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(320),
        ),
      ),
    ),
    Isp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Events: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InsightsEvent)),
    ),
  }).annotate({ identifier: "EmailInsights" }),
);

export type EmailInsights = typeof EmailInsights.Type;

export const GetAccountResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DedicatedIpAutoWarmupEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    EnforcementStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ProductionAccessEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SendQuota: Schema_optionalKey(optionalRestJsonMember(SendQuota)),
    SendingEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SuppressionAttributes: Schema_optionalKey(
      optionalRestJsonMember(SuppressionAttributes),
    ),
    Details: Schema_optionalKey(optionalRestJsonMember(AccountDetails)),
    VdmAttributes: Schema_optionalKey(optionalRestJsonMember(VdmAttributes)),
    PricingAttributes: Schema_optionalKey(
      optionalRestJsonMember(PricingAttributes),
    ),
  }),
);

export type GetAccountResponseContent = typeof GetAccountResponseContent.Type;

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      TrackingOptions: Schema_optionalKey(
        optionalRestJsonMember(TrackingOptions),
      ),
      DeliveryOptions: Schema_optionalKey(
        optionalRestJsonMember(DeliveryOptions),
      ),
      ReputationOptions: Schema_optionalKey(
        optionalRestJsonMember(ReputationOptions),
      ),
      SendingOptions: Schema_optionalKey(
        optionalRestJsonMember(SendingOptions),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuppressionOptions: Schema_optionalKey(
        optionalRestJsonMember(SuppressionOptions),
      ),
      VdmOptions: Schema_optionalKey(optionalRestJsonMember(VdmOptions)),
      ArchivingOptions: Schema_optionalKey(
        optionalRestJsonMember(ArchivingOptions),
      ),
      MessageSecurityOptions: Schema_optionalKey(
        optionalRestJsonMember(MessageSecurityOptions),
      ),
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const GetConfigurationSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      TrackingOptions: Schema_optionalKey(
        optionalRestJsonMember(TrackingOptions),
      ),
      DeliveryOptions: Schema_optionalKey(
        optionalRestJsonMember(DeliveryOptions),
      ),
      ReputationOptions: Schema_optionalKey(
        optionalRestJsonMember(ReputationOptions),
      ),
      SendingOptions: Schema_optionalKey(
        optionalRestJsonMember(SendingOptions),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuppressionOptions: Schema_optionalKey(
        optionalRestJsonMember(SuppressionOptions),
      ),
      VdmOptions: Schema_optionalKey(optionalRestJsonMember(VdmOptions)),
      ArchivingOptions: Schema_optionalKey(
        optionalRestJsonMember(ArchivingOptions),
      ),
      MessageSecurityOptions: Schema_optionalKey(
        optionalRestJsonMember(MessageSecurityOptions),
      ),
    }),
  );

export type GetConfigurationSetResponseContent =
  typeof GetConfigurationSetResponseContent.Type;

export const GetMessageInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MessageId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FromEmailAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(320),
          ),
        ),
      ),
      Subject: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(998),
          ),
        ),
      ),
      EmailTags: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MessageTag)),
      ),
      Insights: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EmailInsights)),
      ),
    }),
  );

export type GetMessageInsightsResponseContent =
  typeof GetMessageInsightsResponseContent.Type;
