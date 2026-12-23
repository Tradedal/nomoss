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
  Json,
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
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:certificate\\/[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-_]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}\\p{Z}$]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([^:/?#]+):)?(\\/\\/([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(.+)@(.+)$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-[a-z-]+):ses:[a-z]{2,4}-[a-z-]+-[0-9]:[0-9]{1,20}:mailmanager-archive\\/a-[a-z0-9]{24,62}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?(\\.[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+\\/]+={0,2}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^s3:\\/\\/([^\\/]+)\\/(.*?([^\\/]+)\\/?)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([A-Za-z0-9]([A-Za-z0-9_-]*[A-Za-z0-9])?)?$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp('^[^\\r\\n"\\\\]*$', "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-[a-z-]+):ses:[a-z]{2,4}-[a-z-]+-[0-9]:[0-9]{1,20}:mailmanager-rule-set\\/rs-[a-z0-9]{24,62}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-9;-@A-~]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]*$", "u")),
);

export const AssociateEmailIdentityCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      FromAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      CertificateArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type AssociateEmailIdentityCertificateRequest =
  typeof AssociateEmailIdentityCertificateRequest.Type;

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    JobId: Schema_String.check(isMinLength(1)),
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

export const DnsSetupNotSupportedException = AlreadyExistsException;

export type DnsSetupNotSupportedException =
  typeof DnsSetupNotSupportedException.Type;

export const CreateEmailIdentityPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      PolicyName: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      Policy: Schema_String.check(isMinLength(1)),
    }),
  );

export type CreateEmailIdentityPolicyRequest =
  typeof CreateEmailIdentityPolicyRequest.Type;

export const CreateExportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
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
    Struct({
      TenantName: Schema_String.check(isMinLength(1)),
      ResourceArn: Schema_String.check(isMinLength(1)),
    }),
  );

export type CreateTenantResourceAssociationRequest =
  typeof CreateTenantResourceAssociationRequest.Type;

export const DeleteConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: Schema_String,
    }),
);

export type DeleteConfigurationSetRequest =
  typeof DeleteConfigurationSetRequest.Type;

export const DeleteConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      EventDestinationName: Schema_String,
    }),
  );

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequest.Type;

export const DeleteContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    EmailAddress: Schema_String,
  }),
);

export type DeleteContactRequest = typeof DeleteContactRequest.Type;

export const DeleteContactListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
  }),
);

export type DeleteContactListRequest = typeof DeleteContactListRequest.Type;

export const DeleteCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateName: Schema_String.check(isMinLength(1)),
    }),
  );

export type DeleteCustomVerificationEmailTemplateRequest =
  typeof DeleteCustomVerificationEmailTemplateRequest.Type;

export const DeleteDedicatedIpPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PoolName: Schema_String,
    }),
);

export type DeleteDedicatedIpPoolRequest =
  typeof DeleteDedicatedIpPoolRequest.Type;

export const DeleteEmailIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailIdentity: Schema_String.check(isMinLength(1)),
  }),
);

export type DeleteEmailIdentityRequest = typeof DeleteEmailIdentityRequest.Type;

export const DeleteEmailIdentityPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      PolicyName: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type DeleteEmailIdentityPolicyRequest =
  typeof DeleteEmailIdentityPolicyRequest.Type;

export const DeleteEmailTemplateRequest =
  DeleteCustomVerificationEmailTemplateRequest;

export type DeleteEmailTemplateRequest = typeof DeleteEmailTemplateRequest.Type;

export const DeleteMultiRegionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteMultiRegionEndpointRequest =
  typeof DeleteMultiRegionEndpointRequest.Type;

export const DeleteSuppressedDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailAddress: Schema_String,
      TenantName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
    }),
  );

export type DeleteSuppressedDestinationRequest =
  typeof DeleteSuppressedDestinationRequest.Type;

export const DeleteTenantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantName: Schema_String.check(isMinLength(1)),
  }),
);

export type DeleteTenantRequest = typeof DeleteTenantRequest.Type;

export const DeleteTenantResourceAssociationRequest =
  CreateTenantResourceAssociationRequest;

export type DeleteTenantResourceAssociationRequest =
  typeof DeleteTenantResourceAssociationRequest.Type;

export const DisassociateEmailIdentityCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      FromAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DisassociateEmailIdentityCertificateRequest =
  typeof DisassociateEmailIdentityCertificateRequest.Type;

export const GetAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAccountRequest = typeof GetAccountRequest.Type;

export const GetBlacklistReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    Ip: Schema_String,
  }),
);

export type GetDedicatedIpRequest = typeof GetDedicatedIpRequest.Type;

export const GetDedicatedIpPoolRequest = DeleteDedicatedIpPoolRequest;

export type GetDedicatedIpPoolRequest = typeof GetDedicatedIpPoolRequest.Type;

export const GetDedicatedIpsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolName: optionalKey(optionalRestJsonMember(Schema_String)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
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
    Struct({
      ReportId: Schema_String,
    }),
  );

export type GetDeliverabilityTestReportRequest =
  typeof GetDeliverabilityTestReportRequest.Type;

export const GetDomainDeliverabilityCampaignRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CampaignId: Schema_String,
    }),
  );

export type GetDomainDeliverabilityCampaignRequest =
  typeof GetDomainDeliverabilityCampaignRequest.Type;

export const GetDomainStatisticsReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Domain: Schema_String.check(isMinLength(1)),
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
    Struct({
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

export const GetHealthRequest = GetAccountRequest;

export type GetHealthRequest = typeof GetHealthRequest.Type;

export const GetImportJobRequest = CancelExportJobRequest;

export type GetImportJobRequest = typeof GetImportJobRequest.Type;

export const GetMessageInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageId: Schema_String,
  }),
);

export type GetMessageInsightsRequest = typeof GetMessageInsightsRequest.Type;

export const GetMultiRegionEndpointRequest = DeleteMultiRegionEndpointRequest;

export type GetMultiRegionEndpointRequest =
  typeof GetMultiRegionEndpointRequest.Type;

export const GetRecommendationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommendationId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type GetRecommendationRequest = typeof GetRecommendationRequest.Type;

export const GetSuppressedDestinationRequest =
  DeleteSuppressedDestinationRequest;

export type GetSuppressedDestinationRequest =
  typeof GetSuppressedDestinationRequest.Type;

export const GetTenantRequest = DeleteTenantRequest;

export type GetTenantRequest = typeof GetTenantRequest.Type;

export const ListConfigurationSetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSets: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationSetsResponseContent =
  typeof ListConfigurationSetsResponseContent.Type;

export const ListContactListsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListContactListsRequest = typeof ListContactListsRequest.Type;

export const ListCustomVerificationEmailTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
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
    Struct({
      DedicatedIpPools: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      StartDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SubscribedDomain: Schema_String,
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListDomainDeliverabilityCampaignsRequest =
  typeof ListDomainDeliverabilityCampaignsRequest.Type;

export const ListEmailIdentityCertificatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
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
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5000),
            schemaPattern_4,
          ),
        ),
      ),
      PageSize: optionalKey(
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
    }),
);

export type ListMultiRegionEndpointsRequest =
  typeof ListMultiRegionEndpointsRequest.Type;

export const ListResourceTenantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListResourceTenantsRequest = typeof ListResourceTenantsRequest.Type;

export const InvalidNextTokenException = AlreadyExistsException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAccountDedicatedIpWarmupAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutoWarmupEnabled: optionalKey(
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
    Struct({
      SendingEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutAccountSendingAttributesRequest =
  typeof PutAccountSendingAttributesRequest.Type;

export const PutConfigurationSetArchivingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      ArchiveArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type PutConfigurationSetArchivingOptionsRequest =
  typeof PutConfigurationSetArchivingOptionsRequest.Type;

export const PutConfigurationSetReputationOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      ReputationMetricsEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutConfigurationSetReputationOptionsRequest =
  typeof PutConfigurationSetReputationOptionsRequest.Type;

export const PutConfigurationSetSendingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      SendingEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutConfigurationSetSendingOptionsRequest =
  typeof PutConfigurationSetSendingOptionsRequest.Type;

export const PutDedicatedIpInPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Ip: Schema_String,
      DestinationPoolName: Schema_String,
    }),
);

export type PutDedicatedIpInPoolRequest =
  typeof PutDedicatedIpInPoolRequest.Type;

export const PutDedicatedIpWarmupAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Ip: Schema_String,
      WarmupPercentage: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type PutDedicatedIpWarmupAttributesRequest =
  typeof PutDedicatedIpWarmupAttributesRequest.Type;

export const PutEmailIdentityConfigurationSetAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PutEmailIdentityConfigurationSetAttributesRequest =
  typeof PutEmailIdentityConfigurationSetAttributesRequest.Type;

export const PutEmailIdentityDkimAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      SigningEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutEmailIdentityDkimAttributesRequest =
  typeof PutEmailIdentityDkimAttributesRequest.Type;

export const PutEmailIdentityFeedbackAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      EmailForwardingEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type PutEmailIdentityFeedbackAttributesRequest =
  typeof PutEmailIdentityFeedbackAttributesRequest.Type;

export const SendCustomVerificationEmailRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailAddress: Schema_String,
      TemplateName: Schema_String.check(isMinLength(1)),
      ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SendCustomVerificationEmailRequest =
  typeof SendCustomVerificationEmailRequest.Type;

export const SendCustomVerificationEmailResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MessageId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SendCustomVerificationEmailResponseContent =
  typeof SendCustomVerificationEmailResponseContent.Type;

export const SendEmailResponseContent =
  SendCustomVerificationEmailResponseContent;

export type SendEmailResponseContent = typeof SendEmailResponseContent.Type;

export const TestRenderEmailTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateName: Schema_String.check(isMinLength(1)),
      TemplateData: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(262144),
      ),
    }),
);

export type TestRenderEmailTemplateRequest =
  typeof TestRenderEmailTemplateRequest.Type;

export const TestRenderEmailTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RenderedTemplate: Schema_String,
    }),
  );

export type TestRenderEmailTemplateResponseContent =
  typeof TestRenderEmailTemplateResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1)),
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateName: Schema_String.check(isMinLength(1)),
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
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Timestamps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    Values: optionalKey(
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
  Struct({
    ReputationMetricsEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    LastFreshStart: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ReputationOptions" }),
);

export type ReputationOptions = typeof ReputationOptions.Type;

export const SendingOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SendingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SendingOptions" }),
);

export type SendingOptions = typeof SendingOptions.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ArchivingOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchiveArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ArchivingOptions" }),
);

export type ArchivingOptions = typeof ArchivingOptions.Type;

export const DefaultContactSubscriptionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DefaultContactSubscriptionStatus" }),
  );

export type DefaultContactSubscriptionStatus =
  typeof DefaultContactSubscriptionStatus.Type;

export const ScalingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScalingMode" }),
);

export type ScalingMode = typeof ScalingMode.Type;

export const DeliverabilityTestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliverabilityTestStatus" }),
);

export type DeliverabilityTestStatus = typeof DeliverabilityTestStatus.Type;

export const DnsSetupDkim = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DnsSetupDkim" }),
);

export type DnsSetupDkim = typeof DnsSetupDkim.Type;

export const DnsSetupMailFrom = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DnsSetupMailFrom" }),
);

export type DnsSetupMailFrom = typeof DnsSetupMailFrom.Type;

export const DnsSetupDmarc = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DnsSetupDmarc" }),
);

export type DnsSetupDmarc = typeof DnsSetupDmarc.Type;

export const DnsSetupTracking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubdomainPrefix: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "DnsSetupTracking" }),
);

export type DnsSetupTracking = typeof DnsSetupTracking.Type;

export const DnsSetupBimi = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogoUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    CertificateUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "DnsSetupBimi" }),
);

export type DnsSetupBimi = typeof DnsSetupBimi.Type;

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof IdentityType.Type;

export const EmailTemplateContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subject: optionalKey(optionalRestJsonMember(Schema_String)),
    Text: optionalKey(optionalRestJsonMember(Schema_String)),
    Html: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    Max24HourSend: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    MaxSendRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    SentLast24Hours: optionalKey(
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
  Struct({
    InboxPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpamPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MissingPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpfPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DkimPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlacementStatistics" }),
);

export type PlacementStatistics = typeof PlacementStatistics.Type;

export const DomainDeliverabilityCampaign = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CampaignId: optionalKey(optionalRestJsonMember(Schema_String)),
      ImageUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      Subject: optionalKey(optionalRestJsonMember(Schema_String)),
      FromAddress: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      SendingIps: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      FirstSeenDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastSeenDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InboxCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SpamCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ReadRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DeleteRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ReadDeleteRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProjectedVolume: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Esps: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    }).annotate({ identifier: "DomainDeliverabilityCampaign" }),
);

export type DomainDeliverabilityCampaign =
  typeof DomainDeliverabilityCampaign.Type;

export const PolicyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMinLength(1))).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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
  Struct({
    FailedRecordsS3Url: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailureInfo" }),
);

export type FailureInfo = typeof FailureInfo.Type;

export const ExportStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProcessedRecordsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExportedRecordsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExportStatistics" }),
);

export type ExportStatistics = typeof ExportStatistics.Type;

export const HealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthStatus" }),
);

export type HealthStatus = typeof HealthStatus.Type;

export const MessageTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "MessageTag" }),
);

export type MessageTag = typeof MessageTag.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String,
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const ReputationEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReputationEntityType" }),
);

export type ReputationEntityType = typeof ReputationEntityType.Type;

export const ConfigurationSetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMinLength(1))).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ConfigurationSetFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConfigurationSetFilter = typeof ConfigurationSetFilter.Type;

export const ContactList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ContactList" }),
);

export type ContactList = typeof ContactList.Type;

export const CustomVerificationEmailTemplateMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      FromEmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      TemplateSubject: optionalKey(optionalRestJsonMember(Schema_String)),
      SuccessRedirectionURL: optionalKey(optionalRestJsonMember(Schema_String)),
      FailureRedirectionURL: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CustomVerificationEmailTemplateMetadata" }),
  );

export type CustomVerificationEmailTemplateMetadata =
  typeof CustomVerificationEmailTemplateMetadata.Type;

export const IdentityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMinLength(1))).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "IdentityFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IdentityFilter = typeof IdentityFilter.Type;

export const EmailTemplateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    CreatedTimestamp: optionalKey(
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

export const RecommendationEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationEventType" }),
);

export type RecommendationEventType = typeof RecommendationEventType.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ListRecommendationsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(2).annotate({ expected: "a value with at most 2 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "ListRecommendationsFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListRecommendationsFilter = typeof ListRecommendationsFilter.Type;

export const ReputationEntityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ReputationEntityFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReputationEntityFilter = typeof ReputationEntityFilter.Type;

export const ResourceTenantMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    TenantId: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    AssociatedTimestamp: optionalKey(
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
    Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ListTenantResourcesFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListTenantResourcesFilter = typeof ListTenantResourcesFilter.Type;

export const ListTenantsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMinLength(1))).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ListTenantsFilter",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ListTenantsFilter = typeof ListTenantsFilter.Type;

export const AccountSharedPoolDeliveryMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AccountSharedPoolDeliveryMode" }),
);

export type AccountSharedPoolDeliveryMode =
  typeof AccountSharedPoolDeliveryMode.Type;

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

export const SharedPoolDeliveryMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharedPoolDeliveryMode" }),
);

export type SharedPoolDeliveryMode = typeof SharedPoolDeliveryMode.Type;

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
  Struct({
    ToAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    CcAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    BccAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ListManagementOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    TopicName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ListManagementOptions" }),
);

export type ListManagementOptions = typeof ListManagementOptions.Type;

export const RecommendationDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationDecision" }),
);

export type RecommendationDecision = typeof RecommendationDecision.Type;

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
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(3).annotate({ expected: "a value with at most 3 entries" }),
    isPropertyNames(Schema_String).annotate({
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

export const NoContactListOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoContactListOptions" }),
);

export type NoContactListOptions = typeof NoContactListOptions.Type;

export const ConfigurationSetListManagementOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContactListName: Schema_String,
      TopicName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ConfigurationSetListManagementOptions" }),
  );

export type ConfigurationSetListManagementOptions =
  typeof ConfigurationSetListManagementOptions.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IamRoleArn: Schema_String.check(isMinLength(1)),
    DeliveryStreamArn: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const SnsDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicArn: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "SnsDestination" }),
);

export type SnsDestination = typeof SnsDestination.Type;

export const EventBridgeDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "EventBridgeDestination" }),
);

export type EventBridgeDestination = typeof EventBridgeDestination.Type;

export const PinpointDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "PinpointDestination" }),
);

export type PinpointDestination = typeof PinpointDestination.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const FeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureStatus" }),
);

export type FeatureStatus = typeof FeatureStatus.Type;

export const ContactAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactAttributeType" }),
);

export type ContactAttributeType = typeof ContactAttributeType.Type;

export const RawMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    Region: Schema_String,
  }).annotate({ identifier: "RouteDetails" }),
);

export type RouteDetails = typeof RouteDetails.Type;

export const BlacklistEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RblName: optionalKey(optionalRestJsonMember(Schema_String)),
    ListingTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BlacklistEntry" }),
);

export type BlacklistEntry = typeof BlacklistEntry.Type;

export const WarmupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WarmupStatus" }),
);

export type WarmupStatus = typeof WarmupStatus.Type;

export const InboxPlacementTrackingOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Global: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      TrackedIsps: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "InboxPlacementTrackingOption" }),
);

export type InboxPlacementTrackingOption =
  typeof InboxPlacementTrackingOption.Type;

export const VolumeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InboxRawCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpamRawCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ProjectedInbox: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ProjectedSpam: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VolumeStatistics" }),
);

export type VolumeStatistics = typeof VolumeStatistics.Type;

export const DomainIspPlacement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IspName: optionalKey(optionalRestJsonMember(Schema_String)),
    InboxRawCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SpamRawCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InboxPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SpamPercentage: optionalKey(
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
  Struct({
    PrimaryNameServer: optionalKey(optionalRestJsonMember(Schema_String)),
    AdminEmail: optionalKey(optionalRestJsonMember(Schema_String)),
    SerialNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SOARecord" }),
);

export type SOARecord = typeof SOARecord.Type;

export const HealthVitalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthVitalName" }),
);

export type HealthVitalName = typeof HealthVitalName.Type;

export const HealthStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthStatusReason" }),
);

export type HealthStatusReason = typeof HealthStatusReason.Type;

export const HealthIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Points: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    RecommendationIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).check(isMinLength(0), isMaxLength(100)),
  }).annotate({ identifier: "HealthIssue" }),
);

export type HealthIssue = typeof HealthIssue.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof RecommendationType.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof RecommendationStatus.Type;

export const RecommendationImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationImpact" }),
);

export type RecommendationImpact = typeof RecommendationImpact.Type;

export const SuppressedDestinationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MessageId: optionalKey(optionalRestJsonMember(Schema_String)),
      FeedbackId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SuppressedDestinationAttributes" }),
);

export type SuppressedDestinationAttributes =
  typeof SuppressedDestinationAttributes.Type;

export const TopicFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicName: optionalKey(optionalRestJsonMember(Schema_String)),
    UseDefaultIfPreferenceUnavailable: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "TopicFilter" }),
);

export type TopicFilter = typeof TopicFilter.Type;

export const IdentityCertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityCertificateStatus" }),
);

export type IdentityCertificateStatus = typeof IdentityCertificateStatus.Type;

export const RecommendationEventMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(Schema_String.annotate({ format: "password" })).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).annotate({
        identifier: "RecommendationEventMetadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RecommendationEventMetadata =
  typeof RecommendationEventMetadata.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const MessageHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(126),
      schemaPattern_15,
    ),
    Value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(995),
      schemaPattern_16,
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
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DefaultSigningScheme" }),
);

export type DefaultSigningScheme = typeof DefaultSigningScheme.Type;

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Data: Schema_String,
    Charset: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Content" }),
);

export type Content = typeof Content.Type;

export const DnsSetupRecordsOutcome = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsSetupRecordsOutcome" }),
);

export type DnsSetupRecordsOutcome = typeof DnsSetupRecordsOutcome.Type;

export const DnsSetupSkipReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsSetupSkipReason" }),
);

export type DnsSetupSkipReason = typeof DnsSetupSkipReason.Type;

export const ExportDimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(3).annotate({ expected: "a value with at most 3 entries" }),
    isPropertyNames(Schema_String).annotate({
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

export const RecommendationActionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationActionMode" }),
);

export type RecommendationActionMode = typeof RecommendationActionMode.Type;

export const ContactAttributesSchemaStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContactAttributesSchemaStatus" }),
);

export type ContactAttributesSchemaStatus =
  typeof ContactAttributesSchemaStatus.Type;

export const EmailAddressInsightsConfidenceVerdict =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EmailAddressInsightsConfidenceVerdict",
    }),
  );

export type EmailAddressInsightsConfidenceVerdict =
  typeof EmailAddressInsightsConfidenceVerdict.Type;

export const RecommendationActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationActionType" }),
);

export type RecommendationActionType = typeof RecommendationActionType.Type;

export const RecommendationActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationActionStatus" }),
);

export type RecommendationActionStatus = typeof RecommendationActionStatus.Type;

export const RecommendationActionReversibility =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "RecommendationActionReversibility" }),
  );

export type RecommendationActionReversibility =
  typeof RecommendationActionReversibility.Type;

export const ContactAttributeLogicalOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ContactAttributeLogicalOperator" }),
);

export type ContactAttributeLogicalOperator =
  typeof ContactAttributeLogicalOperator.Type;

export const ReplacementTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplacementTemplateData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(262144)),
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

export const EmailAddressValidationConfidenceVerdictThreshold =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EmailAddressValidationConfidenceVerdictThreshold",
    }),
  );

export type EmailAddressValidationConfidenceVerdictThreshold =
  typeof EmailAddressValidationConfidenceVerdictThreshold.Type;

export const Complaint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplaintSubType: optionalKey(optionalRestJsonMember(Schema_String)),
    ComplaintFeedbackType: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ContactAttributeStringOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ContactAttributeStringOperator" }),
);

export type ContactAttributeStringOperator =
  typeof ContactAttributeStringOperator.Type;

export const ContactAttributeNumberOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ContactAttributeNumberOperator" }),
);

export type ContactAttributeNumberOperator =
  typeof ContactAttributeNumberOperator.Type;

export const ContactAttributeBooleanOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ContactAttributeBooleanOperator" }),
);

export type ContactAttributeBooleanOperator =
  typeof ContactAttributeBooleanOperator.Type;

export const ContactAttributeDateOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContactAttributeDateOperator" }),
);

export type ContactAttributeDateOperator =
  typeof ContactAttributeDateOperator.Type;

export const ContactAttributeExistenceOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ContactAttributeExistenceOperator" }),
  );

export type ContactAttributeExistenceOperator =
  typeof ContactAttributeExistenceOperator.Type;

export const CreateCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateName: Schema_String.check(isMinLength(1)),
      FromEmailAddress: Schema_String,
      TemplateSubject: Schema_String,
      TemplateContent: Schema_String,
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuccessRedirectionURL: Schema_String,
      FailureRedirectionURL: Schema_String,
    }),
  );

export type CreateCustomVerificationEmailTemplateRequest =
  typeof CreateCustomVerificationEmailTemplateRequest.Type;

export const GetCustomVerificationEmailTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      FromEmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      TemplateSubject: optionalKey(optionalRestJsonMember(Schema_String)),
      TemplateContent: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuccessRedirectionURL: optionalKey(optionalRestJsonMember(Schema_String)),
      FailureRedirectionURL: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetCustomVerificationEmailTemplateResponseContent =
  typeof GetCustomVerificationEmailTemplateResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: Schema_Array(Tag),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1)),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDedicatedIpPoolRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PoolName: Schema_String,
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ScalingMode: optionalKey(optionalRestJsonMember(ScalingMode)),
    }),
);

export type CreateDedicatedIpPoolRequest =
  typeof CreateDedicatedIpPoolRequest.Type;

export const PutDedicatedIpPoolScalingAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoolName: Schema_String,
      ScalingMode: ScalingMode,
    }),
  );

export type PutDedicatedIpPoolScalingAttributesRequest =
  typeof PutDedicatedIpPoolScalingAttributesRequest.Type;

export const DedicatedIpPool = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PoolName: Schema_String,
    ScalingMode: ScalingMode,
  }).annotate({ identifier: "DedicatedIpPool" }),
);

export type DedicatedIpPool = typeof DedicatedIpPool.Type;

export const CreateDeliverabilityTestReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportId: Schema_String,
      DeliverabilityTestStatus: DeliverabilityTestStatus,
    }),
  );

export type CreateDeliverabilityTestReportResponseContent =
  typeof CreateDeliverabilityTestReportResponseContent.Type;

export const DeliverabilityTestReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportId: optionalKey(optionalRestJsonMember(Schema_String)),
    ReportName: optionalKey(optionalRestJsonMember(Schema_String)),
    Subject: optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    CreateDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeliverabilityTestStatus: optionalKey(
      optionalRestJsonMember(DeliverabilityTestStatus),
    ),
  }).annotate({ identifier: "DeliverabilityTestReport" }),
);

export type DeliverabilityTestReport = typeof DeliverabilityTestReport.Type;

export const CreateDnsSetupUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailIdentity: Schema_String.check(isMinLength(1)),
    Dkim: optionalKey(optionalRestJsonMember(DnsSetupDkim)),
    MailFrom: optionalKey(optionalRestJsonMember(DnsSetupMailFrom)),
    Dmarc: optionalKey(optionalRestJsonMember(DnsSetupDmarc)),
    Tracking: optionalKey(optionalRestJsonMember(DnsSetupTracking)),
    Bimi: optionalKey(optionalRestJsonMember(DnsSetupBimi)),
  }),
);

export type CreateDnsSetupUrlRequest = typeof CreateDnsSetupUrlRequest.Type;

export const CreateEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: Schema_String.check(isMinLength(1)),
    TemplateContent: EmailTemplateContent,
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateEmailTemplateRequest = typeof CreateEmailTemplateRequest.Type;

export const GetEmailTemplateResponseContent = CreateEmailTemplateRequest;

export type GetEmailTemplateResponseContent =
  typeof GetEmailTemplateResponseContent.Type;

export const UpdateEmailTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: Schema_String.check(isMinLength(1)),
    TemplateContent: EmailTemplateContent,
  }),
);

export type UpdateEmailTemplateRequest = typeof UpdateEmailTemplateRequest.Type;

export const CreateMultiRegionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(Status)),
      EndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateMultiRegionEndpointResponseContent =
  typeof CreateMultiRegionEndpointResponseContent.Type;

export const DeleteMultiRegionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(Status)),
    }),
  );

export type DeleteMultiRegionEndpointResponseContent =
  typeof DeleteMultiRegionEndpointResponseContent.Type;

export const MultiRegionEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(Status)),
    EndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
    Regions: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MultiRegionEndpoint" }),
);

export type MultiRegionEndpoint = typeof MultiRegionEndpoint.Type;

export const TenantInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    TenantId: optionalKey(optionalRestJsonMember(Schema_String)),
    TenantArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SendingStatus: optionalKey(optionalRestJsonMember(SendingStatus)),
  }).annotate({ identifier: "TenantInfo" }),
);

export type TenantInfo = typeof TenantInfo.Type;

export const StatusRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(SendingStatus)),
    Cause: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StatusRecord" }),
);

export type StatusRecord = typeof StatusRecord.Type;

export const IspPlacement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IspName: optionalKey(optionalRestJsonMember(Schema_String)),
    PlacementStatistics: optionalKey(
      optionalRestJsonMember(PlacementStatistics),
    ),
  }).annotate({ identifier: "IspPlacement" }),
);

export type IspPlacement = typeof IspPlacement.Type;

export const GetDomainDeliverabilityCampaignResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainDeliverabilityCampaign: DomainDeliverabilityCampaign,
    }),
  );

export type GetDomainDeliverabilityCampaignResponseContent =
  typeof GetDomainDeliverabilityCampaignResponseContent.Type;

export const ListDomainDeliverabilityCampaignsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainDeliverabilityCampaigns: Schema_Array(DomainDeliverabilityCampaign),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDomainDeliverabilityCampaignsResponseContent =
  typeof ListDomainDeliverabilityCampaignsResponseContent.Type;

export const GetEmailIdentityPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Policies: optionalKey(optionalRestJsonMember(PolicyMap)),
    }),
  );

export type GetEmailIdentityPoliciesResponseContent =
  typeof GetEmailIdentityPoliciesResponseContent.Type;

export const IdentityInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityType: optionalKey(optionalRestJsonMember(IdentityType)),
    IdentityName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    SendingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    VerificationStatus: optionalKey(optionalRestJsonMember(VerificationStatus)),
  }).annotate({ identifier: "IdentityInfo" }),
);

export type IdentityInfo = typeof IdentityInfo.Type;

export const ListExportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExportSourceType: optionalKey(optionalRestJsonMember(ExportSourceType)),
    JobStatus: optionalKey(optionalRestJsonMember(JobStatus)),
  }),
);

export type ListExportJobsRequest = typeof ListExportJobsRequest.Type;

export const ExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ExportSourceType: optionalKey(optionalRestJsonMember(ExportSourceType)),
    JobStatus: optionalKey(optionalRestJsonMember(JobStatus)),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExportJobSummary" }),
);

export type ExportJobSummary = typeof ExportJobSummary.Type;

export const GetMultiRegionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      EndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
      Routes: optionalKey(optionalRestJsonMember(Schema_Array(Route))),
      Status: optionalKey(optionalRestJsonMember(Status)),
      CreatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetMultiRegionEndpointResponseContent =
  typeof GetMultiRegionEndpointResponseContent.Type;

export const GetReputationEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReputationEntityReference: Schema_String.check(isMinLength(1)),
    ReputationEntityType: ReputationEntityType,
  }),
);

export type GetReputationEntityRequest = typeof GetReputationEntityRequest.Type;

export const UpdateReputationEntityCustomerManagedStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReputationEntityType: ReputationEntityType,
      ReputationEntityReference: Schema_String.check(isMinLength(1)),
      SendingStatus: SendingStatus,
    }),
  );

export type UpdateReputationEntityCustomerManagedStatusRequest =
  typeof UpdateReputationEntityCustomerManagedStatusRequest.Type;

export const UpdateReputationEntityPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReputationEntityType: ReputationEntityType,
      ReputationEntityReference: Schema_String.check(isMinLength(1)),
      ReputationEntityPolicy: Schema_String.check(isMinLength(1)),
    }),
  );

export type UpdateReputationEntityPolicyRequest =
  typeof UpdateReputationEntityPolicyRequest.Type;

export const ListConfigurationSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(optionalRestJsonMember(ConfigurationSetFilter)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListConfigurationSetsRequest =
  typeof ListConfigurationSetsRequest.Type;

export const ListContactListsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContactLists: optionalKey(
        optionalRestJsonMember(Schema_Array(ContactList)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactListsResponseContent =
  typeof ListContactListsResponseContent.Type;

export const ListCustomVerificationEmailTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomVerificationEmailTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CustomVerificationEmailTemplateMetadata),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomVerificationEmailTemplatesResponseContent =
  typeof ListCustomVerificationEmailTemplatesResponseContent.Type;

export const ListEmailIdentitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(optionalRestJsonMember(IdentityFilter)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListEmailIdentitiesRequest = typeof ListEmailIdentitiesRequest.Type;

export const ListEmailTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplatesMetadata: optionalKey(
        optionalRestJsonMember(Schema_Array(EmailTemplateMetadata)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailTemplatesResponseContent =
  typeof ListEmailTemplatesResponseContent.Type;

export const ListImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportDestinationType: optionalKey(
      optionalRestJsonMember(ImportDestinationType),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListImportJobsRequest = typeof ListImportJobsRequest.Type;

export const ListRecommendationEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecommendationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Type: optionalKey(optionalRestJsonMember(RecommendationEventType)),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListRecommendationEventsRequest =
  typeof ListRecommendationEventsRequest.Type;

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(optionalRestJsonMember(ListRecommendationsFilter)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListRecommendationsRequest = typeof ListRecommendationsRequest.Type;

export const ListReputationEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(optionalRestJsonMember(ReputationEntityFilter)),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListReputationEntitiesRequest =
  typeof ListReputationEntitiesRequest.Type;

export const ListResourceTenantsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceTenants: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceTenantMetadata)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceTenantsResponseContent =
  typeof ListResourceTenantsResponseContent.Type;

export const ListSuppressedDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TenantName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      Reasons: optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      StartDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      PageSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type ListSuppressedDestinationsRequest =
  typeof ListSuppressedDestinationsRequest.Type;

export const PutSuppressedDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EmailAddress: Schema_String,
      Reason: SuppressionListReason,
      TenantName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
    }),
);

export type PutSuppressedDestinationRequest =
  typeof PutSuppressedDestinationRequest.Type;

export const SuppressedDestinationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    TenantName: Schema_String.check(isMinLength(1)),
    Filter: optionalKey(optionalRestJsonMember(ListTenantResourcesFilter)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTenantResourcesRequest = typeof ListTenantResourcesRequest.Type;

export const ListTenantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(optionalRestJsonMember(ListTenantsFilter)),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListTenantsRequest = typeof ListTenantsRequest.Type;

export const PutAccountDeliveryAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SharedPoolDeliveryMode: AccountSharedPoolDeliveryMode,
    }),
  );

export type PutAccountDeliveryAttributesRequest =
  typeof PutAccountDeliveryAttributesRequest.Type;

export const DeliveryAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SharedPoolDeliveryMode: optionalKey(
      optionalRestJsonMember(AccountSharedPoolDeliveryMode),
    ),
  }).annotate({ identifier: "DeliveryAttributes" }),
);

export type DeliveryAttributes = typeof DeliveryAttributes.Type;

export const PutAccountDetailsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MailType: MailType,
    WebsiteURL: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_5,
    ),
    ContactLanguage: optionalKey(optionalRestJsonMember(ContactLanguage)),
    UseCaseDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(5000),
        ),
      ),
    ),
    AdditionalContactEmailAddresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(6),
            isMaxCodePoints(254),
            schemaPattern_6,
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(4)),
      ),
    ),
    ProductionAccessEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type PutAccountDetailsRequest = typeof PutAccountDetailsRequest.Type;

export const PutAccountPricingAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Plan: PricingPlan,
    }),
  );

export type PutAccountPricingAttributesRequest =
  typeof PutAccountPricingAttributesRequest.Type;

export const PricingAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CurrentPlan: optionalKey(optionalRestJsonMember(PricingPlan)),
    NextPlan: optionalKey(optionalRestJsonMember(PricingPlan)),
  }).annotate({ identifier: "PricingAttributes" }),
);

export type PricingAttributes = typeof PricingAttributes.Type;

export const PutConfigurationSetDeliveryOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      TlsPolicy: optionalKey(optionalRestJsonMember(TlsPolicy)),
      SendingPoolName: optionalKey(optionalRestJsonMember(Schema_String)),
      MaxDeliverySeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(300).annotate({
              expected: "a value greater than or equal to 300",
            }),
            isLessThanOrEqualTo(50400).annotate({
              expected: "a value less than or equal to 50400",
            }),
          ),
        ),
      ),
      SharedPoolDeliveryMode: optionalKey(
        optionalRestJsonMember(SharedPoolDeliveryMode),
      ),
    }),
  );

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequest.Type;

export const DeliveryOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TlsPolicy: optionalKey(optionalRestJsonMember(TlsPolicy)),
    SendingPoolName: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxDeliverySeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
          isLessThanOrEqualTo(50400).annotate({
            expected: "a value less than or equal to 50400",
          }),
        ),
      ),
    ),
    SharedPoolDeliveryMode: optionalKey(
      optionalRestJsonMember(SharedPoolDeliveryMode),
    ),
  }).annotate({ identifier: "DeliveryOptions" }),
);

export type DeliveryOptions = typeof DeliveryOptions.Type;

export const PutTenantSuppressionAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TenantName: Schema_String.check(isMinLength(1)),
      SuppressedReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      SuppressionScope: optionalKey(
        optionalRestJsonMember(SuppressionListScope),
      ),
    }),
  );

export type PutTenantSuppressionAttributesRequest =
  typeof PutTenantSuppressionAttributesRequest.Type;

export const TenantSuppressionAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SuppressedReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      SuppressionScope: optionalKey(
        optionalRestJsonMember(SuppressionListScope),
      ),
    }).annotate({ identifier: "TenantSuppressionAttributes" }),
);

export type TenantSuppressionAttributes =
  typeof TenantSuppressionAttributes.Type;

export const PutConfigurationSetTrackingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      CustomRedirectDomain: optionalKey(optionalRestJsonMember(Schema_String)),
      HttpsPolicy: optionalKey(optionalRestJsonMember(HttpsPolicy)),
    }),
  );

export type PutConfigurationSetTrackingOptionsRequest =
  typeof PutConfigurationSetTrackingOptionsRequest.Type;

export const PutEmailIdentityDkimSigningAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DkimStatus: optionalKey(optionalRestJsonMember(DkimStatus)),
      DkimTokens: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      SigningHostedZone: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PutEmailIdentityDkimSigningAttributesResponseContent =
  typeof PutEmailIdentityDkimSigningAttributesResponseContent.Type;

export const PutEmailIdentityMailFromAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      MailFromDomain: optionalKey(optionalRestJsonMember(Schema_String)),
      BehaviorOnMxFailure: optionalKey(
        optionalRestJsonMember(BehaviorOnMxFailure),
      ),
    }),
  );

export type PutEmailIdentityMailFromAttributesRequest =
  typeof PutEmailIdentityMailFromAttributesRequest.Type;

export const UpdateRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecommendationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Status: optionalKey(optionalRestJsonMember(RecommendationDecision)),
    }),
);

export type UpdateRecommendationRequest =
  typeof UpdateRecommendationRequest.Type;

export const BatchGetMetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Namespace: MetricNamespace,
    Metric: Metric,
    Dimensions: optionalKey(optionalRestJsonMember(Dimensions)),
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
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Code: optionalKey(optionalRestJsonMember(QueryErrorCode)),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MetricDataError" }),
);

export type MetricDataError = typeof MetricDataError.Type;

export const ContactListOptions = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        NoContactListOptions: NoContactListOptions,
      }).annotate({ title: "NoContactListOptions" }),
      Struct({
        ListManagementOptions: ConfigurationSetListManagementOptions,
      }).annotate({ title: "ListManagementOptions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContactListOptions" }),
);

export type ContactListOptions = typeof ContactListOptions.Type;

export const TopicPreference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicName: Schema_String,
    SubscriptionStatus: SubscriptionStatus,
  }).annotate({ identifier: "TopicPreference" }),
);

export type TopicPreference = typeof TopicPreference.Type;

export const Topic = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicName: Schema_String,
    DisplayName: Schema_String,
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultSubscriptionStatus: SubscriptionStatus,
    SubscriptionManagement: optionalKey(optionalRestJsonMember(FeatureStatus)),
  }).annotate({ identifier: "Topic" }),
);

export type Topic = typeof Topic.Type;

export const MessageThreading = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(FeatureStatus)),
    ReplyToLocalPartPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(16),
          schemaPattern_12,
        ),
      ),
    ),
    ReplyToDisplayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    ReplyRuleSetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "MessageThreading" }),
);

export type MessageThreading = typeof MessageThreading.Type;

export const DashboardOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngagementMetrics: optionalKey(optionalRestJsonMember(FeatureStatus)),
  }).annotate({ identifier: "DashboardOptions" }),
);

export type DashboardOptions = typeof DashboardOptions.Type;

export const GuardianOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptimizedSharedDelivery: optionalKey(optionalRestJsonMember(FeatureStatus)),
  }).annotate({ identifier: "GuardianOptions" }),
);

export type GuardianOptions = typeof GuardianOptions.Type;

export const DashboardAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngagementMetrics: optionalKey(optionalRestJsonMember(FeatureStatus)),
  }).annotate({ identifier: "DashboardAttributes" }),
);

export type DashboardAttributes = typeof DashboardAttributes.Type;

export const TrackingConfigurationOverrides = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OpenTrackingEnabled: optionalKey(optionalRestJsonMember(FeatureStatus)),
      ClickTrackingEnabled: optionalKey(optionalRestJsonMember(FeatureStatus)),
    }).annotate({ identifier: "TrackingConfigurationOverrides" }),
);

export type TrackingConfigurationOverrides =
  typeof TrackingConfigurationOverrides.Type;

export const ContactAttributesSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ContactAttributeType).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_3),
    ).annotate({
      identifier: "ContactAttributesSchema",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContactAttributesSchema = typeof ContactAttributesSchema.Type;

export const DkimSigningAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainSigningSelector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_9,
        ),
      ),
    ),
    DomainSigningPrivateKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(20480),
          schemaPattern_10,
        ),
      ),
    ),
    NextSigningKeyLength: optionalKey(
      optionalRestJsonMember(DkimSigningKeyLength),
    ),
    DomainSigningAttributesOrigin: optionalKey(
      optionalRestJsonMember(DkimSigningAttributesOrigin),
    ),
  }).annotate({ identifier: "DkimSigningAttributes" }),
);

export type DkimSigningAttributes = typeof DkimSigningAttributes.Type;

export const DkimAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SigningEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Status: optionalKey(optionalRestJsonMember(DkimStatus)),
    Tokens: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    SigningHostedZone: optionalKey(optionalRestJsonMember(Schema_String)),
    SigningAttributesOrigin: optionalKey(
      optionalRestJsonMember(DkimSigningAttributesOrigin),
    ),
    NextSigningKeyLength: optionalKey(
      optionalRestJsonMember(DkimSigningKeyLength),
    ),
    CurrentSigningKeyLength: optionalKey(
      optionalRestJsonMember(DkimSigningKeyLength),
    ),
    LastKeyGenerationTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DkimAttributes" }),
);

export type DkimAttributes = typeof DkimAttributes.Type;

export const ExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataFormat: DataFormat,
    S3Url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }).annotate({ identifier: "ExportDestination" }),
);

export type ExportDestination = typeof ExportDestination.Type;

export const ImportDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Url: Schema_String.check(schemaPattern_11),
    DataFormat: DataFormat,
  }).annotate({ identifier: "ImportDataSource" }),
);

export type ImportDataSource = typeof ImportDataSource.Type;

export const Details = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoutesDetails: Schema_Array(RouteDetails),
  }).annotate({ identifier: "Details" }),
);

export type Details = typeof Details.Type;

export const BlacklistReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(BlacklistEntry)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "BlacklistReport",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BlacklistReport = typeof BlacklistReport.Type;

export const DedicatedIp = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ip: Schema_String,
    WarmupStatus: WarmupStatus,
    WarmupPercentage: Schema_Number.check(Schema_isFinite()),
    PoolName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DedicatedIp" }),
);

export type DedicatedIp = typeof DedicatedIp.Type;

export const DomainDeliverabilityTrackingOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Domain: optionalKey(optionalRestJsonMember(Schema_String)),
      SubscriptionStartDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      InboxPlacementTrackingOption: optionalKey(
        optionalRestJsonMember(InboxPlacementTrackingOption),
      ),
    }).annotate({ identifier: "DomainDeliverabilityTrackingOption" }),
  );

export type DomainDeliverabilityTrackingOption =
  typeof DomainDeliverabilityTrackingOption.Type;

export const OverallVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VolumeStatistics: optionalKey(optionalRestJsonMember(VolumeStatistics)),
    ReadRatePercent: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DomainIspPlacements: optionalKey(
      optionalRestJsonMember(Schema_Array(DomainIspPlacement)),
    ),
  }).annotate({ identifier: "OverallVolume" }),
);

export type OverallVolume = typeof OverallVolume.Type;

export const DailyVolume = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    VolumeStatistics: optionalKey(optionalRestJsonMember(VolumeStatistics)),
    DomainIspPlacements: optionalKey(
      optionalRestJsonMember(Schema_Array(DomainIspPlacement)),
    ),
  }).annotate({ identifier: "DailyVolume" }),
);

export type DailyVolume = typeof DailyVolume.Type;

export const MailFromAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MailFromDomain: Schema_String,
    MailFromDomainStatus: MailFromDomainStatus,
    BehaviorOnMxFailure: BehaviorOnMxFailure,
  }).annotate({ identifier: "MailFromAttributes" }),
);

export type MailFromAttributes = typeof MailFromAttributes.Type;

export const VerificationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastCheckedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastSuccessTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ErrorType: optionalKey(optionalRestJsonMember(VerificationError)),
    SOARecord: optionalKey(optionalRestJsonMember(SOARecord)),
  }).annotate({ identifier: "VerificationInfo" }),
);

export type VerificationInfo = typeof VerificationInfo.Type;

export const HealthVital = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VitalName: HealthVitalName,
    Status: HealthStatus,
    Reason: optionalKey(optionalRestJsonMember(HealthStatusReason)),
    Score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    MaxScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Issues: Schema_Array(HealthIssue).check(isMinLength(0), isMaxLength(50)),
  }).annotate({ identifier: "HealthVital" }),
);

export type HealthVital = typeof HealthVital.Type;

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Type: optionalKey(optionalRestJsonMember(RecommendationType)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(RecommendationStatus)),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Impact: optionalKey(optionalRestJsonMember(RecommendationImpact)),
    RecommendationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Vital: optionalKey(optionalRestJsonMember(HealthVitalName)),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = typeof Recommendation.Type;

export const SuppressedDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailAddress: Schema_String,
    Reason: SuppressionListReason,
    LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Attributes: optionalKey(
      optionalRestJsonMember(SuppressedDestinationAttributes),
    ),
    TenantName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "SuppressedDestination" }),
);

export type SuppressedDestination = typeof SuppressedDestination.Type;

export const IdentityCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(IdentityCertificateStatus)),
    CertificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    CertificateExpiryTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IdentityCertificate" }),
);

export type IdentityCertificate = typeof IdentityCertificate.Type;

export const RecommendationEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: Schema_String,
    Type: RecommendationEventType,
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Description: Schema_String,
    Metadata: optionalKey(optionalRestJsonMember(RecommendationEventMetadata)),
  }).annotate({ identifier: "RecommendationEvent" }),
);

export type RecommendationEvent = typeof RecommendationEvent.Type;

export const TenantResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(optionalRestJsonMember(ResourceType)),
    ResourceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
  }).annotate({ identifier: "TenantResource" }),
);

export type TenantResource = typeof TenantResource.Type;

export const BulkEmailEntryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(BulkEmailStatus)),
    Error: optionalKey(optionalRestJsonMember(Schema_String)),
    MessageId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BulkEmailEntryResult" }),
);

export type BulkEmailEntryResult = typeof BulkEmailEntryResult.Type;

export const Body = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(optionalRestJsonMember(Content)),
    Html: optionalKey(optionalRestJsonMember(Content)),
  }).annotate({ identifier: "Body" }),
);

export type Body = typeof Body.Type;

export const DnsSetupRecordsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Outcome: DnsSetupRecordsOutcome,
    Reason: optionalKey(optionalRestJsonMember(DnsSetupSkipReason)),
  }).annotate({ identifier: "DnsSetupRecordsResult" }),
);

export type DnsSetupRecordsResult = typeof DnsSetupRecordsResult.Type;

export const SuppressionListDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SuppressionListImportAction: SuppressionListImportAction,
  }).annotate({ identifier: "SuppressionListDestination" }),
);

export type SuppressionListDestination = typeof SuppressionListDestination.Type;

export const ReviewDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(ReviewStatus)),
    CaseId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ReviewDetails" }),
);

export type ReviewDetails = typeof ReviewDetails.Type;

export const GuardianAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OptimizedSharedDelivery: optionalKey(optionalRestJsonMember(FeatureStatus)),
    ActionMode: optionalKey(optionalRestJsonMember(RecommendationActionMode)),
  }).annotate({ identifier: "GuardianAttributes" }),
);

export type GuardianAttributes = typeof GuardianAttributes.Type;

export const ContactAttributesSchemaDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: ContactAttributeType,
      Status: ContactAttributesSchemaStatus,
    }).annotate({ identifier: "ContactAttributesSchemaDetail" }),
);

export type ContactAttributesSchemaDetail =
  typeof ContactAttributesSchemaDetail.Type;

export const EmailAddressInsightsVerdict = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfidenceVerdict: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsConfidenceVerdict),
      ),
    }).annotate({ identifier: "EmailAddressInsightsVerdict" }),
);

export type EmailAddressInsightsVerdict =
  typeof EmailAddressInsightsVerdict.Type;

export const RecommendationAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: Schema_String,
    ActionType: RecommendationActionType,
    Status: RecommendationActionStatus,
    Reversibility: optionalKey(
      optionalRestJsonMember(RecommendationActionReversibility),
    ),
  }).annotate({ identifier: "RecommendationAction" }),
);

export type RecommendationAction = typeof RecommendationAction.Type;

export const ReplacementEmailContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplacementTemplate: optionalKey(
      optionalRestJsonMember(ReplacementTemplate),
    ),
  }).annotate({ identifier: "ReplacementEmailContent" }),
);

export type ReplacementEmailContent = typeof ReplacementEmailContent.Type;

export const SmimeSigningScheme = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SignatureFormat: optionalKey(optionalRestJsonMember(SignatureFormat)),
  }).annotate({ identifier: "SmimeSigningScheme" }),
);

export type SmimeSigningScheme = typeof SmimeSigningScheme.Type;

export const CloudWatchDimensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DimensionName: Schema_String,
      DimensionValueSource: DimensionValueSource,
      DefaultDimensionValue: Schema_String,
    }).annotate({ identifier: "CloudWatchDimensionConfiguration" }),
  );

export type CloudWatchDimensionConfiguration =
  typeof CloudWatchDimensionConfiguration.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RawContent: Schema_String,
    ContentDisposition: optionalKey(
      optionalRestJsonMember(AttachmentContentDisposition),
    ),
    FileName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ContentDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
    ContentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(78)),
      ),
    ),
    ContentTransferEncoding: optionalKey(
      optionalRestJsonMember(AttachmentContentTransferEncoding),
    ),
    ContentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(78)),
      ),
    ),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const ExportMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Metric)),
    Aggregation: optionalKey(optionalRestJsonMember(MetricAggregation)),
  }).annotate({ identifier: "ExportMetric" }),
);

export type ExportMetric = typeof ExportMetric.Type;

export const MessageInsightsFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromEmailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(320),
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    Destination: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(320),
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    Subject: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(998),
          ),
        ).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
    Isp: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    TenantName: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
    LastDeliveryEvent: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeliveryEventType).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    LastEngagementEvent: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EngagementEventType).check(isMinLength(0), isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "MessageInsightsFilters" }),
);

export type MessageInsightsFilters = typeof MessageInsightsFilters.Type;

export const EmailAddressValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: FeatureStatus,
    ConfidenceVerdictThreshold: optionalKey(
      optionalRestJsonMember(EmailAddressValidationConfidenceVerdictThreshold),
    ),
  }).annotate({ identifier: "EmailAddressValidation" }),
);

export type EmailAddressValidation = typeof EmailAddressValidation.Type;

export const SuppressionConfidenceThreshold = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfidenceVerdictThreshold: SuppressionConfidenceVerdictThreshold,
    }).annotate({ identifier: "SuppressionConfidenceThreshold" }),
);

export type SuppressionConfidenceThreshold =
  typeof SuppressionConfidenceThreshold.Type;

export const Bounce = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BounceType: optionalKey(optionalRestJsonMember(BounceType)),
    BounceSubType: optionalKey(optionalRestJsonMember(Schema_String)),
    DiagnosticCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Bounce" }),
);

export type Bounce = typeof Bounce.Type;

export const ContactAttributeStringExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Operator: ContactAttributeStringOperator,
      Values: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ).check(isMinLength(1), isMaxLength(10)),
    }).annotate({ identifier: "ContactAttributeStringExpression" }),
  );

export type ContactAttributeStringExpression =
  typeof ContactAttributeStringExpression.Type;

export const ContactAttributeNumberExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Operator: ContactAttributeNumberOperator,
      Values: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ContactAttributeNumberExpression" }),
  );

export type ContactAttributeNumberExpression =
  typeof ContactAttributeNumberExpression.Type;

export const ContactAttributeBooleanExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Operator: ContactAttributeBooleanOperator,
    }).annotate({ identifier: "ContactAttributeBooleanExpression" }),
  );

export type ContactAttributeBooleanExpression =
  typeof ContactAttributeBooleanExpression.Type;

export const ContactAttributeDateExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Operator: ContactAttributeDateOperator,
      Value: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ContactAttributeDateExpression" }),
);

export type ContactAttributeDateExpression =
  typeof ContactAttributeDateExpression.Type;

export const ContactAttributeExistenceExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      Operator: ContactAttributeExistenceOperator,
    }).annotate({ identifier: "ContactAttributeExistenceExpression" }),
  );

export type ContactAttributeExistenceExpression =
  typeof ContactAttributeExistenceExpression.Type;

export const GetDedicatedIpPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DedicatedIpPool: optionalKey(optionalRestJsonMember(DedicatedIpPool)),
    }),
  );

export type GetDedicatedIpPoolResponseContent =
  typeof GetDedicatedIpPoolResponseContent.Type;

export const ListDeliverabilityTestReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliverabilityTestReports: Schema_Array(DeliverabilityTestReport),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDeliverabilityTestReportsResponseContent =
  typeof ListDeliverabilityTestReportsResponseContent.Type;

export const ListMultiRegionEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MultiRegionEndpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(MultiRegionEndpoint)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5000),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ListMultiRegionEndpointsResponseContent =
  typeof ListMultiRegionEndpointsResponseContent.Type;

export const ListTenantsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tenants: optionalKey(optionalRestJsonMember(Schema_Array(TenantInfo))),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTenantsResponseContent = typeof ListTenantsResponseContent.Type;

export const ReputationEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReputationEntityReference: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ReputationEntityType: optionalKey(
      optionalRestJsonMember(ReputationEntityType),
    ),
    ReputationManagementPolicy: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    CustomerManagedStatus: optionalKey(optionalRestJsonMember(StatusRecord)),
    AwsSesManagedStatus: optionalKey(optionalRestJsonMember(StatusRecord)),
    SendingStatusAggregate: optionalKey(optionalRestJsonMember(SendingStatus)),
    ReputationImpact: optionalKey(optionalRestJsonMember(RecommendationImpact)),
  }).annotate({ identifier: "ReputationEntity" }),
);

export type ReputationEntity = typeof ReputationEntity.Type;

export const GetDeliverabilityTestReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliverabilityTestReport: DeliverabilityTestReport,
      OverallPlacement: PlacementStatistics,
      IspPlacements: Schema_Array(IspPlacement),
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type GetDeliverabilityTestReportResponseContent =
  typeof GetDeliverabilityTestReportResponseContent.Type;

export const ListEmailIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentities: optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityInfo)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailIdentitiesResponseContent =
  typeof ListEmailIdentitiesResponseContent.Type;

export const ListExportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExportJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(ExportJobSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListExportJobsResponseContent =
  typeof ListExportJobsResponseContent.Type;

export const ListSuppressedDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SuppressedDestinationSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressedDestinationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSuppressedDestinationsResponseContent =
  typeof ListSuppressedDestinationsResponseContent.Type;

export const CreateTenantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantName: Schema_String.check(isMinLength(1)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SuppressionAttributes: optionalKey(
      optionalRestJsonMember(TenantSuppressionAttributes),
    ),
  }),
);

export type CreateTenantRequest = typeof CreateTenantRequest.Type;

export const CreateTenantResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TenantName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      TenantId: optionalKey(optionalRestJsonMember(Schema_String)),
      TenantArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      CreatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SendingStatus: optionalKey(optionalRestJsonMember(SendingStatus)),
      SuppressionAttributes: optionalKey(
        optionalRestJsonMember(TenantSuppressionAttributes),
      ),
    }),
);

export type CreateTenantResponseContent =
  typeof CreateTenantResponseContent.Type;

export const Tenant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    TenantId: optionalKey(optionalRestJsonMember(Schema_String)),
    TenantArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SendingStatus: optionalKey(optionalRestJsonMember(SendingStatus)),
    SuppressionAttributes: optionalKey(
      optionalRestJsonMember(TenantSuppressionAttributes),
    ),
  }).annotate({ identifier: "Tenant" }),
);

export type Tenant = typeof Tenant.Type;

export const BatchGetMetricDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Queries: Schema_Array(BatchGetMetricDataQuery).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }),
);

export type BatchGetMetricDataRequest = typeof BatchGetMetricDataRequest.Type;

export const BatchGetMetricDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataResult)),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataError)),
      ),
    }),
  );

export type BatchGetMetricDataResponseContent =
  typeof BatchGetMetricDataResponseContent.Type;

export const CreateContactRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    EmailAddress: Schema_String,
    TopicPreferences: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    UnsubscribeAll: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AttributesData: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    DefaultSubscriptionStatus: optionalKey(
      optionalRestJsonMember(DefaultContactSubscriptionStatus),
    ),
  }),
);

export type CreateContactRequest = typeof CreateContactRequest.Type;

export const GetContactResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: optionalKey(optionalRestJsonMember(Schema_String)),
    EmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicPreferences: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    TopicDefaultPreferences: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    UnsubscribeAll: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AttributesData: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContactExpiryTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DefaultSubscriptionStatus: optionalKey(
      optionalRestJsonMember(DefaultContactSubscriptionStatus),
    ),
  }),
);

export type GetContactResponseContent = typeof GetContactResponseContent.Type;

export const UpdateContactRequest = CreateContactRequest;

export type UpdateContactRequest = typeof UpdateContactRequest.Type;

export const Contact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicPreferences: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    TopicDefaultPreferences: optionalKey(
      optionalRestJsonMember(Schema_Array(TopicPreference)),
    ),
    UnsubscribeAll: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AttributesData: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ContactExpiryTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DefaultSubscriptionStatus: optionalKey(
      optionalRestJsonMember(DefaultContactSubscriptionStatus),
    ),
  }).annotate({ identifier: "Contact" }),
);

export type Contact = typeof Contact.Type;

export const TrackingOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomRedirectDomain: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ default: "" })),
    ),
    HttpsPolicy: optionalKey(optionalRestJsonMember(HttpsPolicy)),
    MessageThreading: optionalKey(optionalRestJsonMember(MessageThreading)),
  }).annotate({ identifier: "TrackingOptions" }),
);

export type TrackingOptions = typeof TrackingOptions.Type;

export const VdmOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardOptions: optionalKey(optionalRestJsonMember(DashboardOptions)),
    GuardianOptions: optionalKey(optionalRestJsonMember(GuardianOptions)),
  }).annotate({ identifier: "VdmOptions" }),
);

export type VdmOptions = typeof VdmOptions.Type;

export const ConfigurationOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tracking: optionalKey(
      optionalRestJsonMember(TrackingConfigurationOverrides),
    ),
  }).annotate({ identifier: "ConfigurationOverrides" }),
);

export type ConfigurationOverrides = typeof ConfigurationOverrides.Type;

export const CreateContactListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    Topics: optionalKey(optionalRestJsonMember(Schema_Array(Topic))),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    AttributesSchema: optionalKey(
      optionalRestJsonMember(ContactAttributesSchema),
    ),
  }),
);

export type CreateContactListRequest = typeof CreateContactListRequest.Type;

export const UpdateContactListRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    Topics: optionalKey(optionalRestJsonMember(Schema_Array(Topic))),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    AttributesSchema: optionalKey(
      optionalRestJsonMember(ContactAttributesSchema),
    ),
  }),
);

export type UpdateContactListRequest = typeof UpdateContactListRequest.Type;

export const CreateEmailIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EmailIdentity: Schema_String.check(isMinLength(1)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    DkimSigningAttributes: optionalKey(
      optionalRestJsonMember(DkimSigningAttributes),
    ),
    ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateEmailIdentityRequest = typeof CreateEmailIdentityRequest.Type;

export const PutEmailIdentityDkimSigningAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EmailIdentity: Schema_String.check(isMinLength(1)),
      SigningAttributesOrigin: DkimSigningAttributesOrigin,
      SigningAttributes: optionalKey(
        optionalRestJsonMember(DkimSigningAttributes),
      ),
    }),
  );

export type PutEmailIdentityDkimSigningAttributesRequest =
  typeof PutEmailIdentityDkimSigningAttributesRequest.Type;

export const CreateEmailIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IdentityType: optionalKey(optionalRestJsonMember(IdentityType)),
      VerifiedForSendingStatus: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DkimAttributes: optionalKey(optionalRestJsonMember(DkimAttributes)),
    }),
  );

export type CreateEmailIdentityResponseContent =
  typeof CreateEmailIdentityResponseContent.Type;

export const CreateMultiRegionEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Details: Details,
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateMultiRegionEndpointRequest =
  typeof CreateMultiRegionEndpointRequest.Type;

export const GetBlacklistReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BlacklistReport: BlacklistReport,
    }),
  );

export type GetBlacklistReportsResponseContent =
  typeof GetBlacklistReportsResponseContent.Type;

export const GetDedicatedIpResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DedicatedIp: optionalKey(optionalRestJsonMember(DedicatedIp)),
    }),
);

export type GetDedicatedIpResponseContent =
  typeof GetDedicatedIpResponseContent.Type;

export const GetDedicatedIpsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DedicatedIps: optionalKey(
        optionalRestJsonMember(Schema_Array(DedicatedIp)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDedicatedIpsResponseContent =
  typeof GetDedicatedIpsResponseContent.Type;

export const GetDeliverabilityDashboardOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DashboardEnabled: Schema_Boolean.annotate({ default: false }),
      SubscriptionExpiryDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AccountStatus: optionalKey(
        optionalRestJsonMember(DeliverabilityDashboardAccountStatus),
      ),
      ActiveSubscribedDomains: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DomainDeliverabilityTrackingOption),
        ),
      ),
      PendingExpirationSubscribedDomains: optionalKey(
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
    Struct({
      DashboardEnabled: Schema_Boolean.annotate({ default: false }),
      SubscribedDomains: optionalKey(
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
    Struct({
      OverallVolume: OverallVolume,
      DailyVolumes: Schema_Array(DailyVolume),
    }),
  );

export type GetDomainStatisticsReportResponseContent =
  typeof GetDomainStatisticsReportResponseContent.Type;

export const GetEmailIdentityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdentityType: optionalKey(optionalRestJsonMember(IdentityType)),
      FeedbackForwardingStatus: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      VerifiedForSendingStatus: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DkimAttributes: optionalKey(optionalRestJsonMember(DkimAttributes)),
      MailFromAttributes: optionalKey(
        optionalRestJsonMember(MailFromAttributes),
      ),
      Policies: optionalKey(optionalRestJsonMember(PolicyMap)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
      VerificationStatus: optionalKey(
        optionalRestJsonMember(VerificationStatus),
      ),
      VerificationInfo: optionalKey(optionalRestJsonMember(VerificationInfo)),
    }),
);

export type GetEmailIdentityResponseContent =
  typeof GetEmailIdentityResponseContent.Type;

export const GetHealthResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Status: HealthStatus,
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Vitals: Schema_Array(HealthVital).check(isMinLength(0), isMaxLength(3)),
  }),
);

export type GetHealthResponseContent = typeof GetHealthResponseContent.Type;

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Recommendations: optionalKey(
        optionalRestJsonMember(Schema_Array(Recommendation)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecommendationsResponseContent =
  typeof ListRecommendationsResponseContent.Type;

export const GetSuppressedDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SuppressedDestination: SuppressedDestination,
    }),
  );

export type GetSuppressedDestinationResponseContent =
  typeof GetSuppressedDestinationResponseContent.Type;

export const ListEmailIdentityCertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Certificates: optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityCertificate)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEmailIdentityCertificatesResponseContent =
  typeof ListEmailIdentityCertificatesResponseContent.Type;

export const ListRecommendationEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Events: Schema_Array(RecommendationEvent),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecommendationEventsResponseContent =
  typeof ListRecommendationEventsResponseContent.Type;

export const ListTenantResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TenantResources: optionalKey(
        optionalRestJsonMember(Schema_Array(TenantResource)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTenantResourcesResponseContent =
  typeof ListTenantResourcesResponseContent.Type;

export const SendBulkEmailResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BulkEmailEntryResults: Schema_Array(BulkEmailEntryResult),
    }),
);

export type SendBulkEmailResponseContent =
  typeof SendBulkEmailResponseContent.Type;

export const DnsSetupRecords = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Dkim: optionalKey(optionalRestJsonMember(DnsSetupRecordsResult)),
    MailFrom: optionalKey(optionalRestJsonMember(DnsSetupRecordsResult)),
    Dmarc: optionalKey(optionalRestJsonMember(DnsSetupRecordsResult)),
    Tracking: optionalKey(optionalRestJsonMember(DnsSetupRecordsResult)),
    Bimi: optionalKey(optionalRestJsonMember(DnsSetupRecordsResult)),
  }).annotate({ identifier: "DnsSetupRecords" }),
);

export type DnsSetupRecords = typeof DnsSetupRecords.Type;

export const AccountDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MailType: optionalKey(optionalRestJsonMember(MailType)),
    WebsiteURL: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    ContactLanguage: optionalKey(optionalRestJsonMember(ContactLanguage)),
    UseCaseDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(5000),
        ),
      ),
    ),
    AdditionalContactEmailAddresses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(6),
            isMaxCodePoints(254),
            schemaPattern_6,
          ),
        )
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(4)),
      ),
    ),
    ReviewDetails: optionalKey(optionalRestJsonMember(ReviewDetails)),
  }).annotate({ identifier: "AccountDetails" }),
);

export type AccountDetails = typeof AccountDetails.Type;

export const VdmAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VdmEnabled: FeatureStatus,
    DashboardAttributes: optionalKey(
      optionalRestJsonMember(DashboardAttributes),
    ),
    GuardianAttributes: optionalKey(optionalRestJsonMember(GuardianAttributes)),
  }).annotate({ identifier: "VdmAttributes" }),
);

export type VdmAttributes = typeof VdmAttributes.Type;

export const ContactAttributesSchemaDetailsMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, ContactAttributesSchemaDetail).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "ContactAttributesSchemaDetailsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ContactAttributesSchemaDetailsMap =
  typeof ContactAttributesSchemaDetailsMap.Type;

export const EmailAddressInsightsMailboxEvaluations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HasValidSyntax: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      HasValidDnsRecords: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      MailboxExists: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      IsRoleAddress: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      IsDisposable: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
      IsRandomInput: optionalKey(
        optionalRestJsonMember(EmailAddressInsightsVerdict),
      ),
    }).annotate({ identifier: "EmailAddressInsightsMailboxEvaluations" }),
  );

export type EmailAddressInsightsMailboxEvaluations =
  typeof EmailAddressInsightsMailboxEvaluations.Type;

export const RecommendationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommendationId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Type: optionalKey(optionalRestJsonMember(RecommendationType)),
    Description: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: RecommendationStatus,
    Impact: optionalKey(optionalRestJsonMember(RecommendationImpact)),
    Vital: optionalKey(optionalRestJsonMember(HealthVitalName)),
    SuccessCondition: optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Action: optionalKey(optionalRestJsonMember(RecommendationAction)),
  }).annotate({ identifier: "RecommendationDetails" }),
);

export type RecommendationDetails = typeof RecommendationDetails.Type;

export const BulkEmailEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: Destination,
    ReplacementTags: optionalKey(
      optionalRestJsonMember(Schema_Array(MessageTag)),
    ),
    ReplacementEmailContent: optionalKey(
      optionalRestJsonMember(ReplacementEmailContent),
    ),
    ReplacementHeaders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageHeader).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
  }).annotate({ identifier: "BulkEmailEntry" }),
);

export type BulkEmailEntry = typeof BulkEmailEntry.Type;

export const SigningScheme = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        DefaultScheme: DefaultSigningScheme,
      }).annotate({ title: "DefaultScheme" }),
      Struct({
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
  Struct({
    DimensionConfigurations: Schema_Array(CloudWatchDimensionConfiguration),
  }).annotate({ identifier: "CloudWatchDestination" }),
);

export type CloudWatchDestination = typeof CloudWatchDestination.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subject: Content,
    Body: Body,
    Headers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageHeader).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
    Attachments: optionalKey(optionalRestJsonMember(Schema_Array(Attachment))),
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    TemplateArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    TemplateContent: optionalKey(optionalRestJsonMember(EmailTemplateContent)),
    TemplateData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(262144)),
      ),
    ),
    Headers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MessageHeader).check(isMinLength(0), isMaxLength(15)),
      ),
    ),
    Attachments: optionalKey(optionalRestJsonMember(Schema_Array(Attachment))),
  }).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const MetricsDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Dimensions: ExportDimensions,
    Namespace: MetricNamespace,
    Metrics: Schema_Array(ExportMetric).check(isMinLength(1), isMaxLength(10)),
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
  Struct({
    StartDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Include: optionalKey(optionalRestJsonMember(MessageInsightsFilters)),
    Exclude: optionalKey(optionalRestJsonMember(MessageInsightsFilters)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MessageInsightsDataSource" }),
);

export type MessageInsightsDataSource = typeof MessageInsightsDataSource.Type;

export const ContactListDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    ContactListImportAction: ContactListImportAction,
    EmailAddressValidation: optionalKey(
      optionalRestJsonMember(EmailAddressValidation),
    ),
  }).annotate({ identifier: "ContactListDestination" }),
);

export type ContactListDestination = typeof ContactListDestination.Type;

export const SuppressionConditionThreshold = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConditionThresholdEnabled: FeatureStatus,
      OverallConfidenceThreshold: optionalKey(
        optionalRestJsonMember(SuppressionConfidenceThreshold),
      ),
    }).annotate({ identifier: "SuppressionConditionThreshold" }),
);

export type SuppressionConditionThreshold =
  typeof SuppressionConditionThreshold.Type;

export const EventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bounce: optionalKey(optionalRestJsonMember(Bounce)),
    Complaint: optionalKey(optionalRestJsonMember(Complaint)),
  }).annotate({ identifier: "EventDetails" }),
);

export type EventDetails = typeof EventDetails.Type;

export const ContactAttributeExpression = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StringExpression: ContactAttributeStringExpression,
      }).annotate({ title: "StringExpression" }),
      Struct({
        NumberExpression: ContactAttributeNumberExpression,
      }).annotate({ title: "NumberExpression" }),
      Struct({
        BooleanExpression: ContactAttributeBooleanExpression,
      }).annotate({ title: "BooleanExpression" }),
      Struct({
        DateExpression: ContactAttributeDateExpression,
      }).annotate({ title: "DateExpression" }),
      Struct({
        ExistenceExpression: ContactAttributeExistenceExpression,
      }).annotate({ title: "ExistenceExpression" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContactAttributeExpression" }),
);

export type ContactAttributeExpression = typeof ContactAttributeExpression.Type;

export const GetReputationEntityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReputationEntity: optionalKey(optionalRestJsonMember(ReputationEntity)),
    }),
  );

export type GetReputationEntityResponseContent =
  typeof GetReputationEntityResponseContent.Type;

export const ListReputationEntitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReputationEntities: optionalKey(
        optionalRestJsonMember(Schema_Array(ReputationEntity)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListReputationEntitiesResponseContent =
  typeof ListReputationEntitiesResponseContent.Type;

export const GetTenantResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tenant: optionalKey(optionalRestJsonMember(Tenant)),
  }),
);

export type GetTenantResponseContent = typeof GetTenantResponseContent.Type;

export const ListContactsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Contacts: optionalKey(optionalRestJsonMember(Schema_Array(Contact))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListContactsResponseContent =
  typeof ListContactsResponseContent.Type;

export const PutConfigurationSetVdmOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      VdmOptions: optionalKey(optionalRestJsonMember(VdmOptions)),
    }),
  );

export type PutConfigurationSetVdmOptionsRequest =
  typeof PutConfigurationSetVdmOptionsRequest.Type;

export const CreateDnsSetupUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SetupUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(8000),
          ),
        ),
      ),
      SetupRecords: DnsSetupRecords,
      DnsProvider: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateDnsSetupUrlResponseContent =
  typeof CreateDnsSetupUrlResponseContent.Type;

export const PutAccountVdmAttributesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VdmAttributes: VdmAttributes,
    }),
);

export type PutAccountVdmAttributesRequest =
  typeof PutAccountVdmAttributesRequest.Type;

export const GetContactListResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContactListName: optionalKey(optionalRestJsonMember(Schema_String)),
      Topics: optionalKey(optionalRestJsonMember(Schema_Array(Topic))),
      Description: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      AttributesSchemaDetails: optionalKey(
        optionalRestJsonMember(ContactAttributesSchemaDetailsMap),
      ),
    }),
);

export type GetContactListResponseContent =
  typeof GetContactListResponseContent.Type;

export const MailboxValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IsValid: optionalKey(optionalRestJsonMember(EmailAddressInsightsVerdict)),
    Evaluations: optionalKey(
      optionalRestJsonMember(EmailAddressInsightsMailboxEvaluations),
    ),
  }).annotate({ identifier: "MailboxValidation" }),
);

export type MailboxValidation = typeof MailboxValidation.Type;

export const GetRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Recommendation: RecommendationDetails,
    }),
  );

export type GetRecommendationResponseContent =
  typeof GetRecommendationResponseContent.Type;

export const MessageSecurityOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SigningScheme: optionalKey(optionalRestJsonMember(SigningScheme)),
  }).annotate({ identifier: "MessageSecurityOptions" }),
);

export type MessageSecurityOptions = typeof MessageSecurityOptions.Type;

export const EventDestinationDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    MatchingEventTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(EventType)),
    ),
    KinesisFirehoseDestination: optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    CloudWatchDestination: optionalKey(
      optionalRestJsonMember(CloudWatchDestination),
    ),
    SnsDestination: optionalKey(optionalRestJsonMember(SnsDestination)),
    EventBridgeDestination: optionalKey(
      optionalRestJsonMember(EventBridgeDestination),
    ),
    PinpointDestination: optionalKey(
      optionalRestJsonMember(PinpointDestination),
    ),
  }).annotate({ identifier: "EventDestinationDefinition" }),
);

export type EventDestinationDefinition = typeof EventDestinationDefinition.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Enabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    MatchingEventTypes: Schema_Array(EventType),
    KinesisFirehoseDestination: optionalKey(
      optionalRestJsonMember(KinesisFirehoseDestination),
    ),
    CloudWatchDestination: optionalKey(
      optionalRestJsonMember(CloudWatchDestination),
    ),
    SnsDestination: optionalKey(optionalRestJsonMember(SnsDestination)),
    EventBridgeDestination: optionalKey(
      optionalRestJsonMember(EventBridgeDestination),
    ),
    PinpointDestination: optionalKey(
      optionalRestJsonMember(PinpointDestination),
    ),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const EmailContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Simple: optionalKey(optionalRestJsonMember(Message)),
    Raw: optionalKey(optionalRestJsonMember(RawMessage)),
    Template: optionalKey(optionalRestJsonMember(Template)),
  }).annotate({ identifier: "EmailContent" }),
);

export type EmailContent = typeof EmailContent.Type;

export const BulkEmailContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Template: optionalKey(optionalRestJsonMember(Template)),
  }).annotate({ identifier: "BulkEmailContent" }),
);

export type BulkEmailContent = typeof BulkEmailContent.Type;

export const ExportDataSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricsDataSource: optionalKey(optionalRestJsonMember(MetricsDataSource)),
    MessageInsightsDataSource: optionalKey(
      optionalRestJsonMember(MessageInsightsDataSource),
    ),
  }).annotate({ identifier: "ExportDataSource" }),
);

export type ExportDataSource = typeof ExportDataSource.Type;

export const ImportDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SuppressionListDestination: optionalKey(
      optionalRestJsonMember(SuppressionListDestination),
    ),
    ContactListDestination: optionalKey(
      optionalRestJsonMember(ContactListDestination),
    ),
  }).annotate({ identifier: "ImportDestination" }),
);

export type ImportDestination = typeof ImportDestination.Type;

export const SuppressionValidationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConditionThreshold: SuppressionConditionThreshold,
    }).annotate({ identifier: "SuppressionValidationAttributes" }),
);

export type SuppressionValidationAttributes =
  typeof SuppressionValidationAttributes.Type;

export const SuppressionValidationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConditionThreshold: SuppressionConditionThreshold,
    }).annotate({ identifier: "SuppressionValidationOptions" }),
);

export type SuppressionValidationOptions =
  typeof SuppressionValidationOptions.Type;

export const InsightsEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Type: optionalKey(optionalRestJsonMember(EventType)),
    Details: optionalKey(optionalRestJsonMember(EventDetails)),
  }).annotate({ identifier: "InsightsEvent" }),
);

export type InsightsEvent = typeof InsightsEvent.Type;

export const ContactAttributeFilterGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LogicalOperator: ContactAttributeLogicalOperator,
      Expressions: Schema_Array(ContactAttributeExpression).check(
        isMinLength(1),
        isMaxLength(30),
      ),
    }).annotate({ identifier: "ContactAttributeFilterGroup" }),
);

export type ContactAttributeFilterGroup =
  typeof ContactAttributeFilterGroup.Type;

export const GetEmailAddressInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MailboxValidation: optionalKey(optionalRestJsonMember(MailboxValidation)),
    }),
  );

export type GetEmailAddressInsightsResponseContent =
  typeof GetEmailAddressInsightsResponseContent.Type;

export const UpdateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: Schema_String,
      MessageSecurityOptions: optionalKey(
        optionalRestJsonMember(MessageSecurityOptions),
      ),
      TrackingOptions: optionalKey(optionalRestJsonMember(TrackingOptions)),
      ContactListOptions: optionalKey(
        optionalRestJsonMember(ContactListOptions),
      ),
    }),
);

export type UpdateConfigurationSetRequest =
  typeof UpdateConfigurationSetRequest.Type;

export const CreateConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      EventDestinations: optionalKey(
        optionalRestJsonMember(Schema_Array(EventDestination)),
      ),
    }),
  );

export type GetConfigurationSetEventDestinationsResponseContent =
  typeof GetConfigurationSetEventDestinationsResponseContent.Type;

export const CreateDeliverabilityTestReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportName: optionalKey(optionalRestJsonMember(Schema_String)),
      FromEmailAddress: Schema_String,
      Content: EmailContent,
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateDeliverabilityTestReportRequest =
  typeof CreateDeliverabilityTestReportRequest.Type;

export const SendEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromEmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddressIdentityArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Destination: optionalKey(optionalRestJsonMember(Destination)),
    ReplyToAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    FeedbackForwardingEmailAddress: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FeedbackForwardingEmailAddressIdentityArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    Content: EmailContent,
    EmailTags: optionalKey(optionalRestJsonMember(Schema_Array(MessageTag))),
    ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
    TenantName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ListManagementOptions: optionalKey(
      optionalRestJsonMember(ListManagementOptions),
    ),
    ConfigurationOverrides: optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
  }),
);

export type SendEmailRequest = typeof SendEmailRequest.Type;

export const SendBulkEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FromEmailAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    FromEmailAddressIdentityArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ReplyToAddresses: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    FeedbackForwardingEmailAddress: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    FeedbackForwardingEmailAddressIdentityArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    DefaultEmailTags: optionalKey(
      optionalRestJsonMember(Schema_Array(MessageTag)),
    ),
    DefaultContent: BulkEmailContent,
    BulkEmailEntries: Schema_Array(BulkEmailEntry),
    ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
    EndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
    TenantName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ConfigurationOverrides: optionalKey(
      optionalRestJsonMember(ConfigurationOverrides),
    ),
  }),
);

export type SendBulkEmailRequest = typeof SendBulkEmailRequest.Type;

export const CreateExportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportDataSource: ExportDataSource,
    ExportDestination: ExportDestination,
  }),
);

export type CreateExportJobRequest = typeof CreateExportJobRequest.Type;

export const GetExportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      ExportSourceType: optionalKey(optionalRestJsonMember(ExportSourceType)),
      JobStatus: optionalKey(optionalRestJsonMember(JobStatus)),
      ExportDestination: optionalKey(optionalRestJsonMember(ExportDestination)),
      ExportDataSource: optionalKey(optionalRestJsonMember(ExportDataSource)),
      CreatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      FailureInfo: optionalKey(optionalRestJsonMember(FailureInfo)),
      Statistics: optionalKey(optionalRestJsonMember(ExportStatistics)),
    }),
);

export type GetExportJobResponseContent =
  typeof GetExportJobResponseContent.Type;

export const CreateImportJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportDestination: ImportDestination,
    ImportDataSource: ImportDataSource,
  }),
);

export type CreateImportJobRequest = typeof CreateImportJobRequest.Type;

export const GetImportJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMinLength(1))),
      ),
      ImportDestination: optionalKey(optionalRestJsonMember(ImportDestination)),
      ImportDataSource: optionalKey(optionalRestJsonMember(ImportDataSource)),
      FailureInfo: optionalKey(optionalRestJsonMember(FailureInfo)),
      JobStatus: optionalKey(optionalRestJsonMember(JobStatus)),
      CreatedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CompletedTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ProcessedRecordsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FailedRecordsCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type GetImportJobResponseContent =
  typeof GetImportJobResponseContent.Type;

export const ImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    ImportDestination: optionalKey(optionalRestJsonMember(ImportDestination)),
    JobStatus: optionalKey(optionalRestJsonMember(JobStatus)),
    CreatedTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ProcessedRecordsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FailedRecordsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ImportJobSummary" }),
);

export type ImportJobSummary = typeof ImportJobSummary.Type;

export const PutAccountSuppressionAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SuppressedReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      ValidationAttributes: optionalKey(
        optionalRestJsonMember(SuppressionValidationAttributes),
      ),
    }),
  );

export type PutAccountSuppressionAttributesRequest =
  typeof PutAccountSuppressionAttributesRequest.Type;

export const SuppressionAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SuppressedReasons: optionalKey(
      optionalRestJsonMember(Schema_Array(SuppressionListReason)),
    ),
    ValidationAttributes: optionalKey(
      optionalRestJsonMember(SuppressionValidationAttributes),
    ),
  }).annotate({ identifier: "SuppressionAttributes" }),
);

export type SuppressionAttributes = typeof SuppressionAttributes.Type;

export const PutConfigurationSetSuppressionOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: Schema_String,
      SuppressionScope: optionalKey(
        optionalRestJsonMember(SuppressionListScope),
      ),
      SuppressedReasons: optionalKey(
        optionalRestJsonMember(Schema_Array(SuppressionListReason)),
      ),
      ValidationOptions: optionalKey(
        optionalRestJsonMember(SuppressionValidationOptions),
      ),
    }),
  );

export type PutConfigurationSetSuppressionOptionsRequest =
  typeof PutConfigurationSetSuppressionOptionsRequest.Type;

export const SuppressionOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SuppressedReasons: optionalKey(
      optionalRestJsonMember(Schema_Array(SuppressionListReason)),
    ),
    SuppressionScope: optionalKey(optionalRestJsonMember(SuppressionListScope)),
    ValidationOptions: optionalKey(
      optionalRestJsonMember(SuppressionValidationOptions),
    ),
  }).annotate({ identifier: "SuppressionOptions" }),
);

export type SuppressionOptions = typeof SuppressionOptions.Type;

export const EmailInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(320),
        ),
      ),
    ),
    Isp: optionalKey(optionalRestJsonMember(Schema_String)),
    Events: optionalKey(optionalRestJsonMember(Schema_Array(InsightsEvent))),
  }).annotate({ identifier: "EmailInsights" }),
);

export type EmailInsights = typeof EmailInsights.Type;

export const ContactAttributeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogicalOperator: ContactAttributeLogicalOperator,
    FilterGroups: Schema_Array(ContactAttributeFilterGroup).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "ContactAttributeFilter" }),
);

export type ContactAttributeFilter = typeof ContactAttributeFilter.Type;

export const ListImportJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ImportJobs: optionalKey(
        optionalRestJsonMember(Schema_Array(ImportJobSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListImportJobsResponseContent =
  typeof ListImportJobsResponseContent.Type;

export const GetAccountResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DedicatedIpAutoWarmupEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    EnforcementStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    ProductionAccessEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SendQuota: optionalKey(optionalRestJsonMember(SendQuota)),
    SendingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SuppressionAttributes: optionalKey(
      optionalRestJsonMember(SuppressionAttributes),
    ),
    Details: optionalKey(optionalRestJsonMember(AccountDetails)),
    VdmAttributes: optionalKey(optionalRestJsonMember(VdmAttributes)),
    PricingAttributes: optionalKey(optionalRestJsonMember(PricingAttributes)),
    DeliveryAttributes: optionalKey(optionalRestJsonMember(DeliveryAttributes)),
  }),
);

export type GetAccountResponseContent = typeof GetAccountResponseContent.Type;

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationSetName: Schema_String,
      TrackingOptions: optionalKey(optionalRestJsonMember(TrackingOptions)),
      DeliveryOptions: optionalKey(optionalRestJsonMember(DeliveryOptions)),
      ReputationOptions: optionalKey(optionalRestJsonMember(ReputationOptions)),
      SendingOptions: optionalKey(optionalRestJsonMember(SendingOptions)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuppressionOptions: optionalKey(
        optionalRestJsonMember(SuppressionOptions),
      ),
      VdmOptions: optionalKey(optionalRestJsonMember(VdmOptions)),
      ArchivingOptions: optionalKey(optionalRestJsonMember(ArchivingOptions)),
      MessageSecurityOptions: optionalKey(
        optionalRestJsonMember(MessageSecurityOptions),
      ),
      ContactListOptions: optionalKey(
        optionalRestJsonMember(ContactListOptions),
      ),
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const GetConfigurationSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationSetName: optionalKey(optionalRestJsonMember(Schema_String)),
      TrackingOptions: optionalKey(optionalRestJsonMember(TrackingOptions)),
      DeliveryOptions: optionalKey(optionalRestJsonMember(DeliveryOptions)),
      ReputationOptions: optionalKey(optionalRestJsonMember(ReputationOptions)),
      SendingOptions: optionalKey(optionalRestJsonMember(SendingOptions)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      SuppressionOptions: optionalKey(
        optionalRestJsonMember(SuppressionOptions),
      ),
      VdmOptions: optionalKey(optionalRestJsonMember(VdmOptions)),
      ArchivingOptions: optionalKey(optionalRestJsonMember(ArchivingOptions)),
      MessageSecurityOptions: optionalKey(
        optionalRestJsonMember(MessageSecurityOptions),
      ),
      ContactListOptions: optionalKey(
        optionalRestJsonMember(ContactListOptions),
      ),
    }),
  );

export type GetConfigurationSetResponseContent =
  typeof GetConfigurationSetResponseContent.Type;

export const GetMessageInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MessageId: optionalKey(optionalRestJsonMember(Schema_String)),
      FromEmailAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(320),
          ),
        ),
      ),
      Subject: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(998),
          ),
        ),
      ),
      EmailTags: optionalKey(optionalRestJsonMember(Schema_Array(MessageTag))),
      Insights: optionalKey(
        optionalRestJsonMember(Schema_Array(EmailInsights)),
      ),
    }),
  );

export type GetMessageInsightsResponseContent =
  typeof GetMessageInsightsResponseContent.Type;

export const ListContactsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilteredStatus: optionalKey(optionalRestJsonMember(SubscriptionStatus)),
    TopicFilter: optionalKey(optionalRestJsonMember(TopicFilter)),
    AttributeFilter: optionalKey(
      optionalRestJsonMember(ContactAttributeFilter),
    ),
  }).annotate({ identifier: "ListContactsFilter" }),
);

export type ListContactsFilter = typeof ListContactsFilter.Type;

export const ListContactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContactListName: Schema_String,
    Filter: optionalKey(optionalRestJsonMember(ListContactsFilter)),
    PageSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    AttributesToGet: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }),
);

export type ListContactsRequest = typeof ListContactsRequest.Type;
