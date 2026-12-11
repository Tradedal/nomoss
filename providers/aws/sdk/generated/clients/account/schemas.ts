import * as Schema from "effect/Schema";

export type AcceptPrimaryEmailUpdateRequestContent = {
  readonly AccountId: string;
  readonly PrimaryEmail: string;
  readonly Otp: string;
} & { readonly [x: string]: Schema.Json };

export const AcceptPrimaryEmailUpdateRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.annotate({
      description:
        '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <p>This operation can only be called from the management account or the delegated administrator account of an organization for a member account.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>.</p> </note>',
    }).check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
    PrimaryEmail: Schema.String.annotate({
      description:
        "<p>The new primary email address for use with the specified account. This must match the <code>PrimaryEmail</code> from the <code>StartPrimaryEmailUpdate</code> API call.</p>",
      format: "password",
    })
      .check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    Otp: Schema.String.annotate({
      description:
        "<p>The OTP code sent to the <code>PrimaryEmail</code> specified on the <code>StartPrimaryEmailUpdate</code> API call.</p>",
      format: "password",
    }).check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{6}$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9]{6}$" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AcceptPrimaryEmailUpdateRequestContent" });

export type PrimaryEmailUpdateStatus =
  | "PENDING"
  | "ACCEPTED"
  | "COMPLETED"
  | "FAILED";

export const PrimaryEmailUpdateStatus = Schema.Literals([
  "PENDING",
  "ACCEPTED",
  "COMPLETED",
  "FAILED",
]).annotate({ identifier: "PrimaryEmailUpdateStatus" });

export type AcceptPrimaryEmailUpdateResponseContent = {
  readonly Status?: PrimaryEmailUpdateStatus;
} & { readonly [x: string]: Schema.Json };

export const AcceptPrimaryEmailUpdateResponseContent = Schema.StructWithRest(
  Schema.Struct({ Status: Schema.optionalKey(PrimaryEmailUpdateStatus) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "AcceptPrimaryEmailUpdateResponseContent" });

export type ValidationExceptionReason =
  | "invalidRegionOptTarget"
  | "fieldValidationFailed";

export const ValidationExceptionReason = Schema.Literals([
  "invalidRegionOptTarget",
  "fieldValidationFailed",
]).annotate({ identifier: "ValidationExceptionReason" });

export type ValidationExceptionField = {
  readonly name: string;
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const ValidationExceptionField = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description:
        "<p>The field name where the invalid entry was detected.</p>",
    }),
    message: Schema.String.annotate({
      description: "<p>A message about the validation exception.</p>",
      format: "password",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The input failed to meet the constraints specified by the Amazon Web Services service in a specified field.</p>",
  identifier: "ValidationExceptionField",
});

export type ValidationExceptionResponseContent = {
  readonly message: string;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: globalThis.ReadonlyArray<ValidationExceptionField>;
} & { readonly [x: string]: Schema.Json };

export const ValidationExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({
      description:
        "<p>The message that informs you about what was invalid about the request.</p>",
      format: "password",
    }),
    reason: Schema.optionalKey(ValidationExceptionReason),
    fieldList: Schema.optionalKey(
      Schema.Array(ValidationExceptionField).annotate({
        description: "<p>The field where the invalid entry was detected.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The operation failed because one of the input parameters was invalid.</p>",
  identifier: "ValidationExceptionResponseContent",
});

export type AccessDeniedExceptionResponseContent = {
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const AccessDeniedExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The operation failed because the calling identity doesn't have the minimum required permissions.</p>",
  identifier: "AccessDeniedExceptionResponseContent",
});

export type ResourceNotFoundExceptionResponseContent = {
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const ResourceNotFoundExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The operation failed because it specified a resource that can't be found.</p>",
  identifier: "ResourceNotFoundExceptionResponseContent",
});

export type ConflictExceptionResponseContent = { readonly message: string } & {
  readonly [x: string]: Schema.Json;
};

export const ConflictExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The request could not be processed because of a conflict in the current status of the resource. For example, this happens if you try to enable a Region that is currently being disabled (in a status of DISABLING) or if you try to change an account’s root user email to an email address which is already in use.</p>",
  identifier: "ConflictExceptionResponseContent",
});

export type TooManyRequestsExceptionResponseContent = {
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const TooManyRequestsExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The operation failed because it was called too frequently and exceeded a throttle limit.</p>",
  identifier: "TooManyRequestsExceptionResponseContent",
});

export type InternalServerExceptionResponseContent = {
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const InternalServerExceptionResponseContent = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>The operation failed because of an error internal to Amazon Web Services. Try your operation again later.</p>",
  identifier: "InternalServerExceptionResponseContent",
});

export type AlternateContactType = "BILLING" | "OPERATIONS" | "SECURITY";

export const AlternateContactType = Schema.Literals([
  "BILLING",
  "OPERATIONS",
  "SECURITY",
]).annotate({ identifier: "AlternateContactType" });

export type DeleteAlternateContactRequestContent = {
  readonly AlternateContactType: AlternateContactType;
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const DeleteAlternateContactRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AlternateContactType: AlternateContactType,
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DeleteAlternateContactRequestContent" });

export type DisableRegionRequestContent = {
  readonly AccountId?: string;
  readonly RegionName: string;
} & { readonly [x: string]: Schema.Json };

export const DisableRegionRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. If you don\'t specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>. It must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, don\'t specify this parameter. Instead, call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    RegionName: Schema.String.annotate({
      description:
        "<p>Specifies the Region-code for a given Region name (for example, <code>af-south-1</code>). When you disable a Region, Amazon Web Services performs actions to deactivate that Region in your account, such as destroying IAM resources in the Region. This process takes a few minutes for most accounts, but this can take several hours. You cannot enable the Region until the disabling process is fully completed.</p>",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DisableRegionRequestContent" });

export type EnableRegionRequestContent = {
  readonly AccountId?: string;
  readonly RegionName: string;
} & { readonly [x: string]: Schema.Json };

export const EnableRegionRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. If you don\'t specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>. It must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, don\'t specify this parameter. Instead, call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    RegionName: Schema.String.annotate({
      description:
        "<p>Specifies the Region-code for a given Region name (for example, <code>af-south-1</code>). When you enable a Region, Amazon Web Services performs actions to prepare your account in that Region, such as distributing your IAM resources to the Region. This process takes a few minutes for most accounts, but it can take several hours. You cannot use the Region until this process is complete. Furthermore, you cannot disable the Region until the enabling process is fully completed.</p>",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "EnableRegionRequestContent" });

export type GetAccountInformationRequestContent = {
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountInformationRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetAccountInformationRequestContent" });

export type AccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "CLOSED";

export const AccountState = Schema.Literals([
  "PENDING_ACTIVATION",
  "ACTIVE",
  "SUSPENDED",
  "CLOSED",
]).annotate({ identifier: "AccountState" });

export type GetAccountInformationResponseContent = {
  readonly AccountId?: string;
  readonly AccountName?: string;
  readonly AccountCreatedDate?: string;
  readonly AccountState?: AccountState;
} & { readonly [x: string]: Schema.Json };

export const GetAccountInformationResponseContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <p>This operation can only be called from the management account or the delegated administrator account of an organization for a member account.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>.</p> </note>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    AccountName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The name of the account.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[ -;=?-~]+$", "u")).annotate(
            { expected: "a string matching the RegExp ^[ -;=?-~]+$" },
          ),
        ),
    ),
    AccountCreatedDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The date and time the account was created.</p>",
        format: "date-time",
      }),
    ),
    AccountState: Schema.optionalKey(AccountState),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetAccountInformationResponseContent" });

export type GetAlternateContactRequestContent = {
  readonly AlternateContactType: AlternateContactType;
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const GetAlternateContactRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AlternateContactType: AlternateContactType,
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetAlternateContactRequestContent" });

export type AlternateContact = {
  readonly Name?: string;
  readonly Title?: string;
  readonly EmailAddress?: string;
  readonly PhoneNumber?: string;
  readonly AlternateContactType?: AlternateContactType;
} & { readonly [x: string]: Schema.Json };

export const AlternateContact = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The name associated with this alternate contact.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
    ),
    Title: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The title associated with this alternate contact.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    EmailAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The email address associated with this alternate contact.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(254).annotate({
            expected: "a string with at most 254 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
          }),
        ),
    ),
    PhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The phone number associated with this alternate contact.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(25).annotate({
            expected: "a string with at most 25 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\s0-9()+-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\s0-9()+-]+$",
          }),
        ),
    ),
    AlternateContactType: Schema.optionalKey(AlternateContactType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>A structure that contains the details of an alternate contact associated with an Amazon Web Services account</p>",
  identifier: "AlternateContact",
});

export type GetAlternateContactResponseContent = {
  readonly AlternateContact?: AlternateContact;
} & { readonly [x: string]: Schema.Json };

export const GetAlternateContactResponseContent = Schema.StructWithRest(
  Schema.Struct({ AlternateContact: Schema.optionalKey(AlternateContact) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetAlternateContactResponseContent" });

export type GetContactInformationRequestContent = {
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const GetContactInformationRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. If you don\'t specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>. It must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, don\'t specify this parameter. Instead, call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetContactInformationRequestContent" });

export type ContactInformation = {
  readonly FullName: string;
  readonly AddressLine1: string;
  readonly AddressLine2?: string;
  readonly AddressLine3?: string;
  readonly City: string;
  readonly StateOrRegion?: string;
  readonly DistrictOrCounty?: string;
  readonly PostalCode: string;
  readonly CountryCode: string;
  readonly PhoneNumber: string;
  readonly CompanyName?: string;
  readonly WebsiteUrl?: string;
} & { readonly [x: string]: Schema.Json };

export const ContactInformation = Schema.StructWithRest(
  Schema.Struct({
    FullName: Schema.String.annotate({
      description: "<p>The full name of the primary contact address.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    AddressLine1: Schema.String.annotate({
      description: "<p>The first line of the primary contact address.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(60).annotate({
          expected: "a string with at most 60 code points",
        }),
      ),
    AddressLine2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The second line of the primary contact address, if any.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        ),
    ),
    AddressLine3: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The third line of the primary contact address, if any.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        ),
    ),
    City: Schema.String.annotate({
      description: "<p>The city of the primary contact address.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    StateOrRegion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The state or region of the primary contact address. If the mailing address is within the United States (US), the value in this field can be either a two character state code (for example, <code>NJ</code>) or the full state name (for example, <code>New Jersey</code>). This field is required in the following countries: <code>US</code>, <code>CA</code>, <code>GB</code>, <code>DE</code>, <code>JP</code>, <code>IN</code>, and <code>BR</code>.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    DistrictOrCounty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The district or county of the primary contact address, if any.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    PostalCode: Schema.String.annotate({
      description: "<p>The postal code of the primary contact address.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      ),
    CountryCode: Schema.String.annotate({
      description:
        "<p>The ISO-3166 two-letter country code for the primary contact address.</p>",
      format: "password",
    })
      .check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2).annotate({
          expected: "a string with at most 2 code points",
        }),
      ),
    PhoneNumber: Schema.String.annotate({
      description:
        "<p>The phone number of the primary contact information. The number will be validated and, in some countries, checked for activation.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[+][\\s0-9()-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[+][\\s0-9()-]+$",
        }),
      ),
    CompanyName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The name of the company associated with the primary contact information, if any.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    WebsiteUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The URL of the website associated with the primary contact information, if any.</p>",
        format: "password",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>Contains the details of the primary contact information associated with an Amazon Web Services account.</p>",
  identifier: "ContactInformation",
});

export type PhoneNumberVerificationStatus =
  | "PENDING"
  | "VERIFIED"
  | "UNVERIFIED"
  | "NOT_SUPPORTED";

export const PhoneNumberVerificationStatus = Schema.Literals([
  "PENDING",
  "VERIFIED",
  "UNVERIFIED",
  "NOT_SUPPORTED",
]).annotate({ identifier: "PhoneNumberVerificationStatus" });

export type GetContactInformationResponseContent = {
  readonly ContactInformation?: ContactInformation;
  readonly VerificationStatus?: PhoneNumberVerificationStatus;
} & { readonly [x: string]: Schema.Json };

export const GetContactInformationResponseContent = Schema.StructWithRest(
  Schema.Struct({
    ContactInformation: Schema.optionalKey(ContactInformation),
    VerificationStatus: Schema.optionalKey(PhoneNumberVerificationStatus),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetContactInformationResponseContent" });

export type GetGovCloudAccountInformationRequestContent = {
  readonly StandardAccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const GetGovCloudAccountInformationRequestContent =
  Schema.StructWithRest(
    Schema.Struct({
      StandardAccountId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
        }).check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "GetGovCloudAccountInformationRequestContent" });

export type AwsAccountState =
  | "PENDING_ACTIVATION"
  | "ACTIVE"
  | "SUSPENDED"
  | "CLOSED";

export const AwsAccountState = Schema.Literals([
  "PENDING_ACTIVATION",
  "ACTIVE",
  "SUSPENDED",
  "CLOSED",
]).annotate({ identifier: "AwsAccountState" });

export type GetGovCloudAccountInformationResponseContent = {
  readonly GovCloudAccountId: string;
  readonly AccountState: AwsAccountState;
} & { readonly [x: string]: Schema.Json };

export const GetGovCloudAccountInformationResponseContent =
  Schema.StructWithRest(
    Schema.Struct({
      GovCloudAccountId: Schema.String.annotate({
        description:
          "<p>The 12-digit account ID number of the linked GovCloud account.</p>",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
      AccountState: AwsAccountState,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "GetGovCloudAccountInformationResponseContent" });

export type ResourceUnavailableExceptionResponseContent = {
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const ResourceUnavailableExceptionResponseContent =
  Schema.StructWithRest(Schema.Struct({ message: Schema.String }), [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({
    description:
      "<p>The operation failed because it specified a resource that is not currently available.</p>",
    identifier: "ResourceUnavailableExceptionResponseContent",
  });

export type GetPrimaryEmailRequestContent = { readonly AccountId: string } & {
  readonly [x: string]: Schema.Json;
};

export const GetPrimaryEmailRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.annotate({
      description:
        '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <p>This operation can only be called from the management account or the delegated administrator account of an organization for a member account.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>.</p> </note>',
    }).check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetPrimaryEmailRequestContent" });

export type GetPrimaryEmailResponseContent = {
  readonly PrimaryEmail?: string;
} & { readonly [x: string]: Schema.Json };

export const GetPrimaryEmailResponseContent = Schema.StructWithRest(
  Schema.Struct({
    PrimaryEmail: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>Retrieves the primary email address associated with the specified account.</p>",
        format: "password",
      })
        .check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetPrimaryEmailResponseContent" });

export type GetPrimaryEmailUpdateStatusRequestContent = {
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const GetPrimaryEmailUpdateStatusRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <p>This operation can only be called from the management account or the delegated administrator account of an organization for a member account.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>.</p> </note>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetPrimaryEmailUpdateStatusRequestContent" });

export type GetPrimaryEmailUpdateStatusResponseContent = {
  readonly Status: PrimaryEmailUpdateStatus;
  readonly UpdatedAt?: number;
} & { readonly [x: string]: Schema.Json };

export const GetPrimaryEmailUpdateStatusResponseContent = Schema.StructWithRest(
  Schema.Struct({
    Status: PrimaryEmailUpdateStatus,
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "<p>The date and time that the most recent primary email update status was last changed.</p>",
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetPrimaryEmailUpdateStatusResponseContent" });

export type GetRegionOptStatusRequestContent = {
  readonly AccountId?: string;
  readonly RegionName: string;
} & { readonly [x: string]: Schema.Json };

export const GetRegionOptStatusRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. If you don\'t specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>. It must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, don\'t specify this parameter. Instead, call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    RegionName: Schema.String.annotate({
      description:
        "<p>Specifies the Region-code for a given Region name (for example, <code>af-south-1</code>). This function will return the status of whatever Region you pass into this parameter. </p>",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetRegionOptStatusRequestContent" });

export type RegionOptStatus =
  | "ENABLED"
  | "ENABLING"
  | "DISABLING"
  | "DISABLED"
  | "ENABLED_BY_DEFAULT";

export const RegionOptStatus = Schema.Literals([
  "ENABLED",
  "ENABLING",
  "DISABLING",
  "DISABLED",
  "ENABLED_BY_DEFAULT",
]).annotate({ identifier: "RegionOptStatus" });

export type GetRegionOptStatusResponseContent = {
  readonly RegionName?: string;
  readonly RegionOptStatus?: RegionOptStatus;
} & { readonly [x: string]: Schema.Json };

export const GetRegionOptStatusResponseContent = Schema.StructWithRest(
  Schema.Struct({
    RegionName: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The Region code that was passed in.</p>",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    RegionOptStatus: Schema.optionalKey(RegionOptStatus),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "GetRegionOptStatusResponseContent" });

export type ListRegionsRequestContent = {
  readonly AccountId?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly RegionOptStatusContains?: globalThis.ReadonlyArray<RegionOptStatus>;
} & { readonly [x: string]: Schema.Json };

export const ListRegionsRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. If you don\'t specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>. It must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, don\'t specify this parameter. Instead, call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          '<p>The total number of items to return in the command’s output. If the total number of items available is more than the value specified, a <code>NextToken</code> is provided in the command’s output. To resume pagination, provide the <code>NextToken</code> value in the <code>starting-token</code> argument of a subsequent command. Do not use the <code>NextToken</code> response element directly outside of the Amazon Web Services CLI. For usage examples, see <a href="http://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Pagination</a> in the <i>Amazon Web Services Command Line Interface User Guide</i>. </p>',
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>A token used to specify where to start paginating. This is the <code>NextToken</code> from a previously truncated response. For usage examples, see <a href="http://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Pagination</a> in the <i>Amazon Web Services Command Line Interface User Guide</i>.</p>',
      }).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    RegionOptStatusContains: Schema.optionalKey(
      Schema.Array(RegionOptStatus).annotate({
        description:
          "<p>A list of Region statuses (Enabling, Enabled, Disabling, Disabled, Enabled_by_default) to use to filter the list of Regions for a given account. For example, passing in a value of ENABLING will only return a list of Regions with a Region status of ENABLING.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ListRegionsRequestContent" });

export type Region = {
  readonly RegionName?: string;
  readonly RegionOptStatus?: RegionOptStatus;
} & { readonly [x: string]: Schema.Json };

export const Region = Schema.StructWithRest(
  Schema.Struct({
    RegionName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>The Region code of a given Region (for example, <code>us-east-1</code>).</p>",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
    ),
    RegionOptStatus: Schema.optionalKey(RegionOptStatus),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "<p>This is a structure that expresses the Region for a given account, consisting of a name and opt-in status.</p>",
  identifier: "Region",
});

export type ListRegionsResponseContent = {
  readonly NextToken?: string;
  readonly Regions?: globalThis.ReadonlyArray<Region>;
} & { readonly [x: string]: Schema.Json };

export const ListRegionsResponseContent = Schema.StructWithRest(
  Schema.Struct({
    NextToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "<p>If there is more data to be returned, this will be populated. It should be passed into the <code>next-token</code> request parameter of <code>list-regions</code>.</p>",
      }),
    ),
    Regions: Schema.optionalKey(
      Schema.Array(Region).annotate({
        description:
          "<p>This is a list of Regions for a given account, or if the filtered parameter was used, a list of Regions that match the filter criteria set in the <code>filter</code> parameter.</p>",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ListRegionsResponseContent" });

export type PutAccountNameRequestContent = {
  readonly AccountName: string;
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const PutAccountNameRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountName: Schema.String.annotate({
      description: "<p>The name of the account.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[ -;=?-~]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[ -;=?-~]+$",
        }),
      ),
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PutAccountNameRequestContent" });

export type PutAlternateContactRequestContent = {
  readonly Name: string;
  readonly Title: string;
  readonly EmailAddress: string;
  readonly PhoneNumber: string;
  readonly AlternateContactType: AlternateContactType;
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const PutAlternateContactRequestContent = Schema.StructWithRest(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "<p>Specifies a name for the alternate contact.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    Title: Schema.String.annotate({
      description: "<p>Specifies a title for the alternate contact.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    EmailAddress: Schema.String.annotate({
      description:
        "<p>Specifies an email address for the alternate contact. </p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(254).annotate({
          expected: "a string with at most 254 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\s]*[\\w+=.#|!&-]+@[\\w.-]+\\.[\\w]+[\\s]*$",
        }),
      ),
    PhoneNumber: Schema.String.annotate({
      description: "<p>Specifies a phone number for the alternate contact.</p>",
      format: "password",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(25).annotate({
          expected: "a string with at most 25 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\s0-9()+-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\s0-9()+-]+$",
        }),
      ),
    AlternateContactType: AlternateContactType,
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PutAlternateContactRequestContent" });

export type PutContactInformationRequestContent = {
  readonly ContactInformation: ContactInformation;
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const PutContactInformationRequestContent = Schema.StructWithRest(
  Schema.Struct({
    ContactInformation: ContactInformation,
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. If you don\'t specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>. It must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, don\'t specify this parameter. Instead, call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "PutContactInformationRequestContent" });

export type SendPhoneNumberVerificationRequestContent = {
  readonly AccountId?: string;
} & { readonly [x: string]: Schema.Json };

export const SendPhoneNumberVerificationRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SendPhoneNumberVerificationRequestContent" });

export type SendPhoneNumberVerificationResponseContent = {
  readonly Status?: PhoneNumberVerificationStatus;
} & { readonly [x: string]: Schema.Json };

export const SendPhoneNumberVerificationResponseContent = Schema.StructWithRest(
  Schema.Struct({ Status: Schema.optionalKey(PhoneNumberVerificationStatus) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SendPhoneNumberVerificationResponseContent" });

export type StartPrimaryEmailUpdateRequestContent = {
  readonly AccountId: string;
  readonly PrimaryEmail: string;
} & { readonly [x: string]: Schema.Json };

export const StartPrimaryEmailUpdateRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.String.annotate({
      description:
        '<p>Specifies the 12-digit account ID number of the Amazon Web Services account that you want to access or modify with this operation. To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account. The specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated admin</a> account assigned.</p> <p>This operation can only be called from the management account or the delegated administrator account of an organization for a member account.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>.</p> </note>',
    }).check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
    PrimaryEmail: Schema.String.annotate({
      description:
        "<p>The new primary email address (also known as the root user email address) to use in the specified account.</p>",
      format: "password",
    })
      .check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "StartPrimaryEmailUpdateRequestContent" });

export type StartPrimaryEmailUpdateResponseContent = {
  readonly Status?: PrimaryEmailUpdateStatus;
} & { readonly [x: string]: Schema.Json };

export const StartPrimaryEmailUpdateResponseContent = Schema.StructWithRest(
  Schema.Struct({ Status: Schema.optionalKey(PrimaryEmailUpdateStatus) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "StartPrimaryEmailUpdateResponseContent" });

export type VerifyPhoneNumberRequestContent = {
  readonly AccountId?: string;
  readonly Otp: string;
} & { readonly [x: string]: Schema.Json };

export const VerifyPhoneNumberRequestContent = Schema.StructWithRest(
  Schema.Struct({
    AccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '<p>Specifies the 12 digit account ID number of the Amazon Web Services account that you want to access or modify with this operation.</p> <p>If you do not specify this parameter, it defaults to the Amazon Web Services account of the identity used to call the operation.</p> <p>To use this parameter, the caller must be an identity in the <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#account">organization\'s management account</a> or a delegated administrator account, and the specified account ID must be a member account in the same organization. The organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features enabled</a>, and the organization must have <a href="https://docs.aws.amazon.com/organizations/latest/userguide/services-that-can-integrate-account.html">trusted access</a> enabled for the Account Management service, and optionally a <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#delegated-admin">delegated administrator</a> account assigned.</p> <note> <p>The management account can\'t specify its own <code>AccountId</code>; it must call the operation in standalone context by not including the <code>AccountId</code> parameter.</p> </note> <p>To call this operation on an account that is not a member of an organization, then don\'t specify this parameter, and call the operation using an identity belonging to the account whose contacts you wish to retrieve or modify.</p>',
      }).check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ),
    Otp: Schema.String.annotate({
      description:
        "<p>The one-time passcode sent to the phone number in the primary contact information by the <code>SendPhoneNumberVerification</code> operation.</p>",
      format: "password",
    }).check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{6}$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9]{6}$" },
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "VerifyPhoneNumberRequestContent" });

export type VerifyPhoneNumberResponseContent = {
  readonly Status?: PhoneNumberVerificationStatus;
} & { readonly [x: string]: Schema.Json };

export const VerifyPhoneNumberResponseContent = Schema.StructWithRest(
  Schema.Struct({ Status: Schema.optionalKey(PhoneNumberVerificationStatus) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "VerifyPhoneNumberResponseContent" });

export type AcceptPrimaryEmailUpdateRequestJson =
  AcceptPrimaryEmailUpdateRequestContent;

export const AcceptPrimaryEmailUpdateRequestJson =
  AcceptPrimaryEmailUpdateRequestContent;

export type AcceptPrimaryEmailUpdate200 =
  AcceptPrimaryEmailUpdateResponseContent;

export const AcceptPrimaryEmailUpdate200 =
  AcceptPrimaryEmailUpdateResponseContent;

export type AcceptPrimaryEmailUpdate400 = ValidationExceptionResponseContent;

export const AcceptPrimaryEmailUpdate400 = ValidationExceptionResponseContent;

export type AcceptPrimaryEmailUpdate403 = AccessDeniedExceptionResponseContent;

export const AcceptPrimaryEmailUpdate403 = AccessDeniedExceptionResponseContent;

export type AcceptPrimaryEmailUpdate404 =
  ResourceNotFoundExceptionResponseContent;

export const AcceptPrimaryEmailUpdate404 =
  ResourceNotFoundExceptionResponseContent;

export type AcceptPrimaryEmailUpdate409 = ConflictExceptionResponseContent;

export const AcceptPrimaryEmailUpdate409 = ConflictExceptionResponseContent;

export type AcceptPrimaryEmailUpdate429 =
  TooManyRequestsExceptionResponseContent;

export const AcceptPrimaryEmailUpdate429 =
  TooManyRequestsExceptionResponseContent;

export type AcceptPrimaryEmailUpdate500 =
  InternalServerExceptionResponseContent;

export const AcceptPrimaryEmailUpdate500 =
  InternalServerExceptionResponseContent;

export type DeleteAlternateContactRequestJson =
  DeleteAlternateContactRequestContent;

export const DeleteAlternateContactRequestJson =
  DeleteAlternateContactRequestContent;

export type DeleteAlternateContact400 = ValidationExceptionResponseContent;

export const DeleteAlternateContact400 = ValidationExceptionResponseContent;

export type DeleteAlternateContact403 = AccessDeniedExceptionResponseContent;

export const DeleteAlternateContact403 = AccessDeniedExceptionResponseContent;

export type DeleteAlternateContact404 =
  ResourceNotFoundExceptionResponseContent;

export const DeleteAlternateContact404 =
  ResourceNotFoundExceptionResponseContent;

export type DeleteAlternateContact429 = TooManyRequestsExceptionResponseContent;

export const DeleteAlternateContact429 =
  TooManyRequestsExceptionResponseContent;

export type DeleteAlternateContact500 = InternalServerExceptionResponseContent;

export const DeleteAlternateContact500 = InternalServerExceptionResponseContent;

export type DisableRegionRequestJson = DisableRegionRequestContent;

export const DisableRegionRequestJson = DisableRegionRequestContent;

export type DisableRegion400 = ValidationExceptionResponseContent;

export const DisableRegion400 = ValidationExceptionResponseContent;

export type DisableRegion403 = AccessDeniedExceptionResponseContent;

export const DisableRegion403 = AccessDeniedExceptionResponseContent;

export type DisableRegion409 = ConflictExceptionResponseContent;

export const DisableRegion409 = ConflictExceptionResponseContent;

export type DisableRegion429 = TooManyRequestsExceptionResponseContent;

export const DisableRegion429 = TooManyRequestsExceptionResponseContent;

export type DisableRegion500 = InternalServerExceptionResponseContent;

export const DisableRegion500 = InternalServerExceptionResponseContent;

export type EnableRegionRequestJson = EnableRegionRequestContent;

export const EnableRegionRequestJson = EnableRegionRequestContent;

export type EnableRegion400 = ValidationExceptionResponseContent;

export const EnableRegion400 = ValidationExceptionResponseContent;

export type EnableRegion403 = AccessDeniedExceptionResponseContent;

export const EnableRegion403 = AccessDeniedExceptionResponseContent;

export type EnableRegion409 = ConflictExceptionResponseContent;

export const EnableRegion409 = ConflictExceptionResponseContent;

export type EnableRegion429 = TooManyRequestsExceptionResponseContent;

export const EnableRegion429 = TooManyRequestsExceptionResponseContent;

export type EnableRegion500 = InternalServerExceptionResponseContent;

export const EnableRegion500 = InternalServerExceptionResponseContent;

export type GetAccountInformationRequestJson =
  GetAccountInformationRequestContent;

export const GetAccountInformationRequestJson =
  GetAccountInformationRequestContent;

export type GetAccountInformation200 = GetAccountInformationResponseContent;

export const GetAccountInformation200 = GetAccountInformationResponseContent;

export type GetAccountInformation400 = ValidationExceptionResponseContent;

export const GetAccountInformation400 = ValidationExceptionResponseContent;

export type GetAccountInformation403 = AccessDeniedExceptionResponseContent;

export const GetAccountInformation403 = AccessDeniedExceptionResponseContent;

export type GetAccountInformation429 = TooManyRequestsExceptionResponseContent;

export const GetAccountInformation429 = TooManyRequestsExceptionResponseContent;

export type GetAccountInformation500 = InternalServerExceptionResponseContent;

export const GetAccountInformation500 = InternalServerExceptionResponseContent;

export type GetAlternateContactRequestJson = GetAlternateContactRequestContent;

export const GetAlternateContactRequestJson = GetAlternateContactRequestContent;

export type GetAlternateContact200 = GetAlternateContactResponseContent;

export const GetAlternateContact200 = GetAlternateContactResponseContent;

export type GetAlternateContact400 = ValidationExceptionResponseContent;

export const GetAlternateContact400 = ValidationExceptionResponseContent;

export type GetAlternateContact403 = AccessDeniedExceptionResponseContent;

export const GetAlternateContact403 = AccessDeniedExceptionResponseContent;

export type GetAlternateContact404 = ResourceNotFoundExceptionResponseContent;

export const GetAlternateContact404 = ResourceNotFoundExceptionResponseContent;

export type GetAlternateContact429 = TooManyRequestsExceptionResponseContent;

export const GetAlternateContact429 = TooManyRequestsExceptionResponseContent;

export type GetAlternateContact500 = InternalServerExceptionResponseContent;

export const GetAlternateContact500 = InternalServerExceptionResponseContent;

export type GetContactInformationRequestJson =
  GetContactInformationRequestContent;

export const GetContactInformationRequestJson =
  GetContactInformationRequestContent;

export type GetContactInformation200 = GetContactInformationResponseContent;

export const GetContactInformation200 = GetContactInformationResponseContent;

export type GetContactInformation400 = ValidationExceptionResponseContent;

export const GetContactInformation400 = ValidationExceptionResponseContent;

export type GetContactInformation403 = AccessDeniedExceptionResponseContent;

export const GetContactInformation403 = AccessDeniedExceptionResponseContent;

export type GetContactInformation404 = ResourceNotFoundExceptionResponseContent;

export const GetContactInformation404 =
  ResourceNotFoundExceptionResponseContent;

export type GetContactInformation429 = TooManyRequestsExceptionResponseContent;

export const GetContactInformation429 = TooManyRequestsExceptionResponseContent;

export type GetContactInformation500 = InternalServerExceptionResponseContent;

export const GetContactInformation500 = InternalServerExceptionResponseContent;

export type GetGovCloudAccountInformationRequestJson =
  GetGovCloudAccountInformationRequestContent;

export const GetGovCloudAccountInformationRequestJson =
  GetGovCloudAccountInformationRequestContent;

export type GetGovCloudAccountInformation200 =
  GetGovCloudAccountInformationResponseContent;

export const GetGovCloudAccountInformation200 =
  GetGovCloudAccountInformationResponseContent;

export type GetGovCloudAccountInformation400 =
  ValidationExceptionResponseContent;

export const GetGovCloudAccountInformation400 =
  ValidationExceptionResponseContent;

export type GetGovCloudAccountInformation403 =
  AccessDeniedExceptionResponseContent;

export const GetGovCloudAccountInformation403 =
  AccessDeniedExceptionResponseContent;

export type GetGovCloudAccountInformation404 =
  ResourceNotFoundExceptionResponseContent;

export const GetGovCloudAccountInformation404 =
  ResourceNotFoundExceptionResponseContent;

export type GetGovCloudAccountInformation424 =
  ResourceUnavailableExceptionResponseContent;

export const GetGovCloudAccountInformation424 =
  ResourceUnavailableExceptionResponseContent;

export type GetGovCloudAccountInformation429 =
  TooManyRequestsExceptionResponseContent;

export const GetGovCloudAccountInformation429 =
  TooManyRequestsExceptionResponseContent;

export type GetGovCloudAccountInformation500 =
  InternalServerExceptionResponseContent;

export const GetGovCloudAccountInformation500 =
  InternalServerExceptionResponseContent;

export type GetPrimaryEmailRequestJson = GetPrimaryEmailRequestContent;

export const GetPrimaryEmailRequestJson = GetPrimaryEmailRequestContent;

export type GetPrimaryEmail200 = GetPrimaryEmailResponseContent;

export const GetPrimaryEmail200 = GetPrimaryEmailResponseContent;

export type GetPrimaryEmail400 = ValidationExceptionResponseContent;

export const GetPrimaryEmail400 = ValidationExceptionResponseContent;

export type GetPrimaryEmail403 = AccessDeniedExceptionResponseContent;

export const GetPrimaryEmail403 = AccessDeniedExceptionResponseContent;

export type GetPrimaryEmail404 = ResourceNotFoundExceptionResponseContent;

export const GetPrimaryEmail404 = ResourceNotFoundExceptionResponseContent;

export type GetPrimaryEmail429 = TooManyRequestsExceptionResponseContent;

export const GetPrimaryEmail429 = TooManyRequestsExceptionResponseContent;

export type GetPrimaryEmail500 = InternalServerExceptionResponseContent;

export const GetPrimaryEmail500 = InternalServerExceptionResponseContent;

export type GetPrimaryEmailUpdateStatusRequestJson =
  GetPrimaryEmailUpdateStatusRequestContent;

export const GetPrimaryEmailUpdateStatusRequestJson =
  GetPrimaryEmailUpdateStatusRequestContent;

export type GetPrimaryEmailUpdateStatus200 =
  GetPrimaryEmailUpdateStatusResponseContent;

export const GetPrimaryEmailUpdateStatus200 =
  GetPrimaryEmailUpdateStatusResponseContent;

export type GetPrimaryEmailUpdateStatus400 = ValidationExceptionResponseContent;

export const GetPrimaryEmailUpdateStatus400 =
  ValidationExceptionResponseContent;

export type GetPrimaryEmailUpdateStatus403 =
  AccessDeniedExceptionResponseContent;

export const GetPrimaryEmailUpdateStatus403 =
  AccessDeniedExceptionResponseContent;

export type GetPrimaryEmailUpdateStatus404 =
  ResourceNotFoundExceptionResponseContent;

export const GetPrimaryEmailUpdateStatus404 =
  ResourceNotFoundExceptionResponseContent;

export type GetPrimaryEmailUpdateStatus429 =
  TooManyRequestsExceptionResponseContent;

export const GetPrimaryEmailUpdateStatus429 =
  TooManyRequestsExceptionResponseContent;

export type GetPrimaryEmailUpdateStatus500 =
  InternalServerExceptionResponseContent;

export const GetPrimaryEmailUpdateStatus500 =
  InternalServerExceptionResponseContent;

export type GetRegionOptStatusRequestJson = GetRegionOptStatusRequestContent;

export const GetRegionOptStatusRequestJson = GetRegionOptStatusRequestContent;

export type GetRegionOptStatus200 = GetRegionOptStatusResponseContent;

export const GetRegionOptStatus200 = GetRegionOptStatusResponseContent;

export type GetRegionOptStatus400 = ValidationExceptionResponseContent;

export const GetRegionOptStatus400 = ValidationExceptionResponseContent;

export type GetRegionOptStatus403 = AccessDeniedExceptionResponseContent;

export const GetRegionOptStatus403 = AccessDeniedExceptionResponseContent;

export type GetRegionOptStatus429 = TooManyRequestsExceptionResponseContent;

export const GetRegionOptStatus429 = TooManyRequestsExceptionResponseContent;

export type GetRegionOptStatus500 = InternalServerExceptionResponseContent;

export const GetRegionOptStatus500 = InternalServerExceptionResponseContent;

export type ListRegionsRequestJson = ListRegionsRequestContent;

export const ListRegionsRequestJson = ListRegionsRequestContent;

export type ListRegions200 = ListRegionsResponseContent;

export const ListRegions200 = ListRegionsResponseContent;

export type ListRegions400 = ValidationExceptionResponseContent;

export const ListRegions400 = ValidationExceptionResponseContent;

export type ListRegions403 = AccessDeniedExceptionResponseContent;

export const ListRegions403 = AccessDeniedExceptionResponseContent;

export type ListRegions429 = TooManyRequestsExceptionResponseContent;

export const ListRegions429 = TooManyRequestsExceptionResponseContent;

export type ListRegions500 = InternalServerExceptionResponseContent;

export const ListRegions500 = InternalServerExceptionResponseContent;

export type PutAccountNameRequestJson = PutAccountNameRequestContent;

export const PutAccountNameRequestJson = PutAccountNameRequestContent;

export type PutAccountName400 = ValidationExceptionResponseContent;

export const PutAccountName400 = ValidationExceptionResponseContent;

export type PutAccountName403 = AccessDeniedExceptionResponseContent;

export const PutAccountName403 = AccessDeniedExceptionResponseContent;

export type PutAccountName429 = TooManyRequestsExceptionResponseContent;

export const PutAccountName429 = TooManyRequestsExceptionResponseContent;

export type PutAccountName500 = InternalServerExceptionResponseContent;

export const PutAccountName500 = InternalServerExceptionResponseContent;

export type PutAlternateContactRequestJson = PutAlternateContactRequestContent;

export const PutAlternateContactRequestJson = PutAlternateContactRequestContent;

export type PutAlternateContact400 = ValidationExceptionResponseContent;

export const PutAlternateContact400 = ValidationExceptionResponseContent;

export type PutAlternateContact403 = AccessDeniedExceptionResponseContent;

export const PutAlternateContact403 = AccessDeniedExceptionResponseContent;

export type PutAlternateContact429 = TooManyRequestsExceptionResponseContent;

export const PutAlternateContact429 = TooManyRequestsExceptionResponseContent;

export type PutAlternateContact500 = InternalServerExceptionResponseContent;

export const PutAlternateContact500 = InternalServerExceptionResponseContent;

export type PutContactInformationRequestJson =
  PutContactInformationRequestContent;

export const PutContactInformationRequestJson =
  PutContactInformationRequestContent;

export type PutContactInformation400 = ValidationExceptionResponseContent;

export const PutContactInformation400 = ValidationExceptionResponseContent;

export type PutContactInformation403 = AccessDeniedExceptionResponseContent;

export const PutContactInformation403 = AccessDeniedExceptionResponseContent;

export type PutContactInformation429 = TooManyRequestsExceptionResponseContent;

export const PutContactInformation429 = TooManyRequestsExceptionResponseContent;

export type PutContactInformation500 = InternalServerExceptionResponseContent;

export const PutContactInformation500 = InternalServerExceptionResponseContent;

export type SendPhoneNumberVerificationRequestJson =
  SendPhoneNumberVerificationRequestContent;

export const SendPhoneNumberVerificationRequestJson =
  SendPhoneNumberVerificationRequestContent;

export type SendPhoneNumberVerification200 =
  SendPhoneNumberVerificationResponseContent;

export const SendPhoneNumberVerification200 =
  SendPhoneNumberVerificationResponseContent;

export type SendPhoneNumberVerification400 = ValidationExceptionResponseContent;

export const SendPhoneNumberVerification400 =
  ValidationExceptionResponseContent;

export type SendPhoneNumberVerification403 =
  AccessDeniedExceptionResponseContent;

export const SendPhoneNumberVerification403 =
  AccessDeniedExceptionResponseContent;

export type SendPhoneNumberVerification404 =
  ResourceNotFoundExceptionResponseContent;

export const SendPhoneNumberVerification404 =
  ResourceNotFoundExceptionResponseContent;

export type SendPhoneNumberVerification409 = ConflictExceptionResponseContent;

export const SendPhoneNumberVerification409 = ConflictExceptionResponseContent;

export type SendPhoneNumberVerification429 =
  TooManyRequestsExceptionResponseContent;

export const SendPhoneNumberVerification429 =
  TooManyRequestsExceptionResponseContent;

export type SendPhoneNumberVerification500 =
  InternalServerExceptionResponseContent;

export const SendPhoneNumberVerification500 =
  InternalServerExceptionResponseContent;

export type StartPrimaryEmailUpdateRequestJson =
  StartPrimaryEmailUpdateRequestContent;

export const StartPrimaryEmailUpdateRequestJson =
  StartPrimaryEmailUpdateRequestContent;

export type StartPrimaryEmailUpdate200 = StartPrimaryEmailUpdateResponseContent;

export const StartPrimaryEmailUpdate200 =
  StartPrimaryEmailUpdateResponseContent;

export type StartPrimaryEmailUpdate400 = ValidationExceptionResponseContent;

export const StartPrimaryEmailUpdate400 = ValidationExceptionResponseContent;

export type StartPrimaryEmailUpdate403 = AccessDeniedExceptionResponseContent;

export const StartPrimaryEmailUpdate403 = AccessDeniedExceptionResponseContent;

export type StartPrimaryEmailUpdate404 =
  ResourceNotFoundExceptionResponseContent;

export const StartPrimaryEmailUpdate404 =
  ResourceNotFoundExceptionResponseContent;

export type StartPrimaryEmailUpdate409 = ConflictExceptionResponseContent;

export const StartPrimaryEmailUpdate409 = ConflictExceptionResponseContent;

export type StartPrimaryEmailUpdate429 =
  TooManyRequestsExceptionResponseContent;

export const StartPrimaryEmailUpdate429 =
  TooManyRequestsExceptionResponseContent;

export type StartPrimaryEmailUpdate500 = InternalServerExceptionResponseContent;

export const StartPrimaryEmailUpdate500 =
  InternalServerExceptionResponseContent;

export type VerifyPhoneNumberRequestJson = VerifyPhoneNumberRequestContent;

export const VerifyPhoneNumberRequestJson = VerifyPhoneNumberRequestContent;

export type VerifyPhoneNumber200 = VerifyPhoneNumberResponseContent;

export const VerifyPhoneNumber200 = VerifyPhoneNumberResponseContent;

export type VerifyPhoneNumber400 = ValidationExceptionResponseContent;

export const VerifyPhoneNumber400 = ValidationExceptionResponseContent;

export type VerifyPhoneNumber403 = AccessDeniedExceptionResponseContent;

export const VerifyPhoneNumber403 = AccessDeniedExceptionResponseContent;

export type VerifyPhoneNumber404 = ResourceNotFoundExceptionResponseContent;

export const VerifyPhoneNumber404 = ResourceNotFoundExceptionResponseContent;

export type VerifyPhoneNumber409 = ConflictExceptionResponseContent;

export const VerifyPhoneNumber409 = ConflictExceptionResponseContent;

export type VerifyPhoneNumber429 = TooManyRequestsExceptionResponseContent;

export const VerifyPhoneNumber429 = TooManyRequestsExceptionResponseContent;

export type VerifyPhoneNumber500 = InternalServerExceptionResponseContent;

export const VerifyPhoneNumber500 = InternalServerExceptionResponseContent;
