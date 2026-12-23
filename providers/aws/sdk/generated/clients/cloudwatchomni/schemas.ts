// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Date as Schema_Date,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{32}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^exp-[0-9A-Z]{26}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^d-[0-9a-z]{1,25}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+@-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.@~()-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z_][a-z0-9_]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/(mrk-)?[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N} _.,:/=+\\-@%~()]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^view\\.[a-z0-9][a-z0-9._-]{0,250}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):kms:[a-z0-9-]+:[0-9]{12}:key\\/(?:(?:mrk-)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32})$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9:/_+=,.@-]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_-]+|\\/aws\\/[a-zA-Z0-9_-]+(\\/[a-zA-Z0-9_-]+)?)$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9][a-z0-9-]*:[A-Za-z][A-Za-z0-9]*$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}'\\\\]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws[a-z-]*:.*$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_:/.@-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000-\\u001F\\u007F-\\u009F]+(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.:/=+@-]+(?![\\s\\S])", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sso:::instance\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sha256:[0-9a-f]{64}$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:/-]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._:/-]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S(?:[\\s\\S]*\\S)?$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]{32}$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F-\\x9F<>]*$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    errorCode: optionalKey(Schema_String),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceType: optionalKey(Schema_String),
    resourceId: optionalKey(Schema_String),
    errorCode: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const InternalServerException = ValidationException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const CompleteExperimentRunInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    runId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
  }),
);

export type CompleteExperimentRunInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    conflictType: optionalKey(Schema_String),
    resourceId: optionalKey(Schema_String),
    resourceType: optionalKey(Schema_String),
    errorCode: optionalKey(Schema_String),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly conflictType?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateLookupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }),
);

export type CreateLookupResponse = {
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
};

export const CreateOneTimeDeepLinkCodeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainId: Schema_String.check(schemaPattern_5),
      ttlSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      redirectUrl: optionalKey(Schema_String),
    }),
);

export type CreateOneTimeDeepLinkCodeInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly ttlSeconds?: typeof Schema_Number.Type;
  readonly redirectUrl?: typeof Schema_String.Type;
};

export const CreateOneTimeDeepLinkCodeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      code: Schema_String.annotate({ format: "password" }),
      deepLinkUrl: Schema_String.annotate({ format: "password" }),
      expiresAt: Schema_Date.annotate({ expected: "a valid Date" }),
    }),
);

export type CreateOneTimeDeepLinkCodeOutput = {
  readonly code: typeof Schema_String.Type;
  readonly deepLinkUrl: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_Date.Type;
};

export const DeleteAccessGrantInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    grantId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAccessGrantInput = {
  readonly grantId: typeof Schema_String.Type;
};

export const DeleteAccessGrantOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type DeleteAccessGrantOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteAccessProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
  }),
);

export type DeleteAccessProfileInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
};

export const DeleteAccessProfileOutput = DeleteAccessGrantOutput;

export type DeleteAccessProfileOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteAlertInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    alertId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
  }),
);

export type DeleteAlertInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly alertId: typeof Schema_String.Type;
};

export const DeleteAlertOutput = DeleteAccessGrantOutput;

export type DeleteAlertOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
  }),
);

export type DeleteDomainInput = {
  readonly domainId: typeof Schema_String.Type;
};

export const DeleteDomainOutput = DeleteAccessGrantOutput;

export type DeleteDomainOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteDomainAccessGrantForOrganizationInput =
  DeleteAccessGrantInput;

export type DeleteDomainAccessGrantForOrganizationInput = {
  readonly grantId: typeof Schema_String.Type;
};

export const DeleteDomainAccessGrantForOrganizationOutput =
  DeleteAccessGrantOutput;

export type DeleteDomainAccessGrantForOrganizationOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteDomainForOrganizationInput = DeleteDomainInput;

export type DeleteDomainForOrganizationInput = {
  readonly domainId: typeof Schema_String.Type;
};

export const DeleteDomainForOrganizationOutput = DeleteAccessGrantOutput;

export type DeleteDomainForOrganizationOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteExperimentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
  }),
);

export type DeleteExperimentInput = {
  readonly experimentId: typeof Schema_String.Type;
};

export const DeleteExperimentOutput = DeleteAccessGrantOutput;

export type DeleteExperimentOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteExperimentRunInput = CompleteExperimentRunInput;

export type DeleteExperimentRunInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
};

export const DeleteExperimentRunOutput = DeleteAccessGrantOutput;

export type DeleteExperimentRunOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteIntegrationOutput = DeleteAccessGrantOutput;

export type DeleteIntegrationOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteLookupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(isMinCodePoints(25), isMaxCodePoints(25)),
  }),
);

export type DeleteLookupRequest = {
  readonly identifier: typeof Schema_String.Type;
};

export const DeleteLookupResponse = DeleteAccessGrantOutput;

export type DeleteLookupResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteOmniDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    dashboardId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteOmniDashboardInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly dashboardId: typeof Schema_String.Type;
};

export const DeleteOmniDashboardOutput = DeleteAccessGrantOutput;

export type DeleteOmniDashboardOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteOmniSloInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    force: optionalKey(Schema_Boolean),
  }),
);

export type DeleteOmniSloInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly sloId: typeof Schema_String.Type;
  readonly force?: typeof Schema_Boolean.Type;
};

export const DeleteOmniSloOutput = DeleteAccessGrantOutput;

export type DeleteOmniSloOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteSpaceInput = {
  readonly spaceId: typeof Schema_String.Type;
};

export const DeleteSpaceOutput = DeleteAccessGrantOutput;

export type DeleteSpaceOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DeleteViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(256),
      schemaPattern_19,
    ),
  }),
);

export type DeleteViewRequest = {
  readonly name: typeof Schema_String.Type;
};

export const DeleteViewResponse = DeleteAccessGrantOutput;

export type DeleteViewResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const GetAccessGrantInput = DeleteAccessGrantInput;

export type GetAccessGrantInput = {
  readonly grantId: typeof Schema_String.Type;
};

export const GetAccessProfileInput = DeleteAccessProfileInput;

export type GetAccessProfileInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
};

export const GetAlertInput = DeleteAlertInput;

export type GetAlertInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly alertId: typeof Schema_String.Type;
};

export const GetDomainInput = DeleteDomainInput;

export type GetDomainInput = {
  readonly domainId: typeof Schema_String.Type;
};

export const GetDomainAccessGrantForOrganizationInput = DeleteAccessGrantInput;

export type GetDomainAccessGrantForOrganizationInput = {
  readonly grantId: typeof Schema_String.Type;
};

export const GetDomainForOrganizationInput = DeleteDomainInput;

export type GetDomainForOrganizationInput = {
  readonly domainId: typeof Schema_String.Type;
};

export const GetExperimentInput = DeleteExperimentInput;

export type GetExperimentInput = {
  readonly experimentId: typeof Schema_String.Type;
};

export const GetExperimentRunInput = CompleteExperimentRunInput;

export type GetExperimentRunInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
};

export const GetIntelligenceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type GetIntelligenceConfigurationInput = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetLookupRequest = DeleteLookupRequest;

export type GetLookupRequest = {
  readonly identifier: typeof Schema_String.Type;
};

export const GetLookupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    columns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
    ).check(isMaxLength(100)),
    rowCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    sizeBytes: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    kmsKeyArn: optionalKey(Schema_String.check(schemaPattern_16)),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }),
);

export type GetLookupResponse = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly columns: ReadonlyArray<typeof Schema_String.Type>;
  readonly rowCount: typeof Schema_Number.Type;
  readonly sizeBytes: typeof Schema_Number.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const GetLookupDataRequest = DeleteLookupRequest;

export type GetLookupDataRequest = {
  readonly identifier: typeof Schema_String.Type;
};

export const GetLookupDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rows: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(10485760),
    ),
  }),
);

export type GetLookupDataResponse = {
  readonly rows: typeof Schema_String.Type;
};

export const GetOmniDashboardInput = DeleteOmniDashboardInput;

export type GetOmniDashboardInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly dashboardId: typeof Schema_String.Type;
};

export const GetOmniSloInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
  }),
);

export type GetOmniSloInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly sloId: typeof Schema_String.Type;
};

export const GetSpaceInput = DeleteSpaceInput;

export type GetSpaceInput = {
  readonly spaceId: typeof Schema_String.Type;
};

export const PolicyTooLargeException = ServiceQuotaExceededException;

export type PolicyTooLargeException = {
  readonly message: typeof Schema_String.Type;
};

export const GetTelemetryQueryResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_21,
      ),
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type GetTelemetryQueryResultsRequest = {
  readonly queryId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const GetViewRequest = DeleteViewRequest;

export type GetViewRequest = {
  readonly name: typeof Schema_String.Type;
};

export const ListAccessProfilesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAccessProfilesInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListDomainsInput = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListExperimentRunsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 50 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListExperimentRunsInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListLookupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListLookupsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListOmniDashboardsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    namePrefix: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListOmniDashboardsInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly namePrefix?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSpacesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(Schema_String.check(schemaPattern_5)),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListSpacesInput = {
  readonly domainId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSpacesForOrganizationInput = ListDomainsInput;

export type ListSpacesForOrganizationInput = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTelemetryQuerySessionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(Schema_String),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListTelemetryQuerySessionsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const SearchPrincipalsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
    searchQuery: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type SearchPrincipalsInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly searchQuery: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartTelemetryQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryString: Schema_String.check(isMinLength(1), isMaxCodePoints(64000)),
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_21,
    ),
  }),
);

export type StartTelemetryQueryRequest = {
  readonly queryString: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const StartTelemetryQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      queryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_21,
      ),
      sessionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_21,
      ),
    }),
);

export type StartTelemetryQueryResponse = {
  readonly queryId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const StartTelemetryQuerySessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionName: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_25,
        ),
      ),
    }),
  );

export type StartTelemetryQuerySessionRequest = {
  readonly sessionName?: typeof Schema_String.Type;
};

export const StartTelemetryQuerySessionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_21,
      ),
    }),
  );

export type StartTelemetryQuerySessionResponse = {
  readonly sessionId: typeof Schema_String.Type;
};

export const StopExperimentRunInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    runId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    detail: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
    ),
  }),
);

export type StopExperimentRunInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
  readonly detail?: typeof Schema_String.Type;
};

export const StopTelemetryQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_21,
    ),
  }),
);

export type StopTelemetryQueryRequest = {
  readonly queryId: typeof Schema_String.Type;
};

export const StopTelemetryQueryResponse = DeleteAccessGrantOutput;

export type StopTelemetryQueryResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const StopTelemetryQuerySessionRequest =
  StartTelemetryQuerySessionResponse;

export type StopTelemetryQuerySessionRequest = {
  readonly sessionId: typeof Schema_String.Type;
};

export const StopTelemetryQuerySessionResponse = DeleteAccessGrantOutput;

export type StopTelemetryQuerySessionResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const SubmitFeedbackInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(8192),
    ),
  }),
);

export type SubmitFeedbackInput = {
  readonly text: typeof Schema_String.Type;
};

export const SubmitFeedbackOutput = DeleteAccessGrantOutput;

export type SubmitFeedbackOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const UpdateAccessProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
  }),
);

export type UpdateAccessProfileInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateAlertOutput = DeleteAccessGrantOutput;

export type UpdateAlertOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const UpdateLookupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(isMinCodePoints(25), isMaxCodePoints(25)),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    body: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(10485760),
      ),
    ),
    queryId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    kmsKeyArn: optionalKey(Schema_String.check(schemaPattern_16)),
  }),
);

export type UpdateLookupRequest = {
  readonly identifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly body?: typeof Schema_String.Type;
  readonly queryId?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const UpdateLookupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }),
);

export type UpdateLookupResponse = {
  readonly arn: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const UpdateOmniDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    dashboardId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    body: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1048576)),
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    ),
    description: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
  }),
);

export type UpdateOmniDashboardInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly dashboardId: typeof Schema_String.Type;
  readonly body?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateOmniSloOutput = DeleteAccessGrantOutput;

export type UpdateOmniSloOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const UpdateViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(256),
      schemaPattern_19,
    ),
    definition: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
  }),
);

export type UpdateViewRequest = {
  readonly name: typeof Schema_String.Type;
  readonly definition?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const SloReportBurnRateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    windowMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 60 }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(10080).annotate({
          expected: "a value less than or equal to 10080",
        }),
      ),
    ),
  }).annotate({ identifier: "SloReportBurnRateInput" }),
);

export type SloReportBurnRateInput = {
  readonly windowMinutes?: typeof Schema_Number.Type;
};

export const AccessGrantPermission = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SPACE_ADMIN"),
    Literal("READ"),
    Literal("READ_WRITE_DELETE"),
    Literal("CUSTOM"),
  ]).annotate({ identifier: "AccessGrantPermission" }),
);

export type AccessGrantPermission =
  | "SPACE_ADMIN"
  | "READ"
  | "READ_WRITE_DELETE"
  | "CUSTOM";

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const IdentityProvider = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IAM"), Literal("IDC")]).annotate({
    identifier: "IdentityProvider",
  }),
);

export type IdentityProvider = "IAM" | "IDC";

export const OrganizationGrantPermission = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("ADMIN").annotate({ identifier: "OrganizationGrantPermission" }),
);

export type OrganizationGrantPermission = "ADMIN";

export const ExperimentType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DATASET").annotate({ identifier: "ExperimentType" }),
);

export type ExperimentType = "DATASET";

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS_CONFIG_SLREC"),
    Literal("AWS_CONFIG_AZURE_SLREC"),
    Literal("GITHUB"),
    Literal("SLACK"),
    Literal("EXTERNAL_AGENT"),
    Literal("AWS_INTEGRATION"),
    Literal("PAGERDUTY"),
    Literal("GITHUB_ENTERPRISE"),
  ]).annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType =
  | "AWS_CONFIG_SLREC"
  | "AWS_CONFIG_AZURE_SLREC"
  | "GITHUB"
  | "SLACK"
  | "EXTERNAL_AGENT"
  | "AWS_INTEGRATION"
  | "PAGERDUTY"
  | "GITHUB_ENTERPRISE";

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(4096)),
  ).check(
    isPropertyNames(Schema_String.check(isMaxCodePoints(128))).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SloServiceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_31,
    ),
    serviceNamespace: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_31,
      ),
    ),
    cloudProvider: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_31,
      ),
    ),
    cloudAccountId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_31,
      ),
    ),
    cloudRegion: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_31,
      ),
    ),
    deploymentEnvironmentName: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_31,
      ),
    ),
  }).annotate({ identifier: "SloServiceAttributes" }),
);

export type SloServiceAttributes = {
  readonly serviceName: typeof Schema_String.Type;
  readonly serviceNamespace?: typeof Schema_String.Type;
  readonly cloudProvider?: typeof Schema_String.Type;
  readonly cloudAccountId?: typeof Schema_String.Type;
  readonly cloudRegion?: typeof Schema_String.Type;
  readonly deploymentEnvironmentName?: typeof Schema_String.Type;
};

export const AgentCoreEvaluationRoleConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AgentCoreEvaluationRoleConfiguration" }),
  );

export type AgentCoreEvaluationRoleConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ProvisioningRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "ProvisioningRole" }),
);

export type ProvisioningRole = {
  readonly arn: typeof Schema_String.Type;
};

export const SpaceDataAccessRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "SpaceDataAccessRole" }),
);

export type SpaceDataAccessRole = {
  readonly arn: typeof Schema_String.Type;
};

export const DatasetIntegrationRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "DatasetIntegrationRole" }),
);

export type DatasetIntegrationRole = {
  readonly arn: typeof Schema_String.Type;
};

export const AgentCoreEvaluationRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "AgentCoreEvaluationRole" }),
);

export type AgentCoreEvaluationRole = {
  readonly arn: typeof Schema_String.Type;
};

export const SpaceIdentityCenterConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      region: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }).annotate({ identifier: "SpaceIdentityCenterConfiguration" }),
  );

export type SpaceIdentityCenterConfiguration = {
  readonly region: typeof Schema_String.Type;
};

export const ViewType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("MANAGED")]).annotate({
    identifier: "ViewType",
  }),
);

export type ViewType = "USER" | "MANAGED";

export const IntegrationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        integrationId: Schema_String,
      }).annotate({ title: "integrationId" }),
      Struct({
        integrationArn: Schema_String,
      }).annotate({ title: "integrationArn" }),
      Struct({
        integrationName: Schema_String,
      }).annotate({ title: "integrationName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationIdentifier" }),
);

export type IntegrationIdentifier =
  | {
      readonly integrationId: typeof Schema_String.Type;
    }
  | {
      readonly integrationArn: typeof Schema_String.Type;
    }
  | {
      readonly integrationName: typeof Schema_String.Type;
    };

export const SpaceCredentialRequestContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      spaceId: optionalKey(Schema_String.check(schemaPattern)),
      domainId: optionalKey(Schema_String.check(schemaPattern_5)),
      targetAccountId: optionalKey(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_18,
        ),
      ),
    }).annotate({ identifier: "SpaceCredentialRequestContext" }),
);

export type SpaceCredentialRequestContext = {
  readonly spaceId?: typeof Schema_String.Type;
  readonly domainId?: typeof Schema_String.Type;
  readonly targetAccountId?: typeof Schema_String.Type;
};

export const OrganizationCredentialType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SPACE_OPERATION"), Literal("PROVISIONING")]).annotate({
    identifier: "OrganizationCredentialType",
  }),
);

export type OrganizationCredentialType = "SPACE_OPERATION" | "PROVISIONING";

export const AwsCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessKeyId: Schema_String.annotate({ format: "password" }),
    secretAccessKey: Schema_String.annotate({ format: "password" }),
    sessionToken: Schema_String.annotate({ format: "password" }),
    expiration: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "AwsCredentials", format: "password" }),
);

export type AwsCredentials = {
  readonly accessKeyId: typeof Schema_String.Type;
  readonly secretAccessKey: typeof Schema_String.Type;
  readonly sessionToken: typeof Schema_String.Type;
  readonly expiration: typeof Schema_Date.Type;
};

export const DataAccessTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actions: Schema_Array(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(256),
        schemaPattern_27,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "DataAccessTarget" }),
);

export type DataAccessTarget = {
  readonly actions: ReadonlyArray<typeof Schema_String.Type>;
};

export const DataAccessAuditContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern_33),
  ).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_34,
      ),
    ).annotate({
      identifier: "DataAccessAuditContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DataAccessAuditContext = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Running"),
    Literal("Failed"),
    Literal("Complete"),
    Literal("Cancelled"),
  ]).annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = "Running" | "Failed" | "Complete" | "Cancelled";

export const Row = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Row",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Row = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AccessGrantPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IDC_USER"),
    Literal("IDC_GROUP"),
    Literal("IAM_USER"),
    Literal("IAM_ROLE"),
    Literal("IAM_ROOT"),
    Literal("ACCESS_PROFILE"),
    Literal("ALERT"),
    Literal("AGENT"),
    Literal("SLO"),
  ]).annotate({ identifier: "AccessGrantPrincipalType" }),
);

export type AccessGrantPrincipalType =
  | "IDC_USER"
  | "IDC_GROUP"
  | "IAM_USER"
  | "IAM_ROLE"
  | "IAM_ROOT"
  | "ACCESS_PROFILE"
  | "ALERT"
  | "AGENT"
  | "SLO";

export const AlertSortField = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NAME"), Literal("STATE")]).annotate({
    identifier: "AlertSortField",
  }),
);

export type AlertSortField = "NAME" | "STATE";

export const AlertSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "AlertSortOrder",
  }),
);

export type AlertSortOrder = "ASC" | "DESC";

export const IntelligenceTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    start: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    end: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "IntelligenceTimeRange" }),
);

export type IntelligenceTimeRange = {
  readonly start?: typeof Schema_Date.Type;
  readonly end?: typeof Schema_Date.Type;
};

export const AnomalySignalType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("logs"), Literal("metrics"), Literal("traces")]).annotate({
    identifier: "AnomalySignalType",
  }),
);

export type AnomalySignalType = "logs" | "metrics" | "traces";

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("info"),
    Literal("low"),
    Literal("medium"),
    Literal("high"),
    Literal("critical"),
  ]).annotate({ identifier: "Severity" }),
);

export type Severity = "info" | "low" | "medium" | "high" | "critical";

export const OrganizationGrantPrincipalType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("IDC_USER"),
      Literal("IDC_GROUP"),
      Literal("IAM_USER"),
      Literal("IAM_ROLE"),
      Literal("IAM_ROOT"),
    ]).annotate({ identifier: "OrganizationGrantPrincipalType" }),
);

export type OrganizationGrantPrincipalType =
  | "IDC_USER"
  | "IDC_GROUP"
  | "IAM_USER"
  | "IAM_ROLE"
  | "IAM_ROOT";

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DELETED"),
    Literal("PENDING"),
    Literal("PENDING_OAUTH"),
    Literal("ERROR"),
    Literal("FAILED"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus =
  | "ACTIVE"
  | "DELETED"
  | "PENDING"
  | "PENDING_OAUTH"
  | "ERROR"
  | "FAILED";

export const LookupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    columns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
    ).check(isMaxLength(100)),
    rowCount: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    sizeBytes: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "LookupSummary" }),
);

export type LookupSummary = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly columns: ReadonlyArray<typeof Schema_String.Type>;
  readonly rowCount: typeof Schema_Number.Type;
  readonly sizeBytes: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const SloSortField = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NAME"), Literal("STATE")]).annotate({
    identifier: "SloSortField",
  }),
);

export type SloSortField = "NAME" | "STATE";

export const SloSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "SloSortOrder",
  }),
);

export type SloSortOrder = "ASC" | "DESC";

export const TelemetryType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOGS"), Literal("TRACES")]).annotate({
    identifier: "TelemetryType",
  }),
);

export type TelemetryType = "LOGS" | "TRACES";

export const Field: Codec<Field> = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    children: optionalKey(
      Schema_Array(suspend((): Codec<Field> => Field)).check(isMaxLength(1000)),
    ),
  }).annotate({ identifier: "Field" }),
);

export type Field = {
  readonly name: typeof Schema_String.Type;
  readonly children?: ReadonlyArray<Field>;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String,
    createdAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    lastActivityAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    sessionName: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_25,
      ),
    ),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Date.Type;
  readonly lastActivityAt?: typeof Schema_Date.Type;
  readonly sessionName?: typeof Schema_String.Type;
};

export const RunMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_37,
      ),
    ).annotate({
      identifier: "RunMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RunMetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SloReportBurnRate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    windowMinutes: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    value: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    estimatedExhaustionTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "SloReportBurnRate" }),
);

export type SloReportBurnRate = {
  readonly windowMinutes: typeof Schema_Number.Type;
  readonly value?: typeof Schema_Number.Type;
  readonly estimatedExhaustionTime?: typeof Schema_Date.Type;
};

export const SloReportErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("NOT_FOUND").annotate({ identifier: "SloReportErrorCode" }),
);

export type SloReportErrorCode = "NOT_FOUND";

export const ExperimentRunSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REPORTED"), Literal("HOSTED")]).annotate({
    identifier: "ExperimentRunSource",
  }),
);

export type ExperimentRunSource = "REPORTED" | "HOSTED";

export const ExperimentRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RUNNING"),
    Literal("STOPPING"),
    Literal("COMPLETED"),
    Literal("DID_NOT_FINISH"),
  ]).annotate({ identifier: "ExperimentRunStatus" }),
);

export type ExperimentRunStatus =
  | "RUNNING"
  | "STOPPING"
  | "COMPLETED"
  | "DID_NOT_FINISH";

export const ExperimentRunStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STOPPED"),
    Literal("RUNNER_FAILED"),
    Literal("RESULTS_WRITE_DENIED"),
    Literal("INTERNAL_ERROR"),
    Literal("RESULTS_WRITE_FAILED"),
  ]).annotate({ identifier: "ExperimentRunStatusReason" }),
);

export type ExperimentRunStatusReason =
  | "STOPPED"
  | "RUNNER_FAILED"
  | "RESULTS_WRITE_DENIED"
  | "INTERNAL_ERROR"
  | "RESULTS_WRITE_FAILED";

export const RunRole = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TARGET"), Literal("CONTROL")]).annotate({
    identifier: "RunRole",
  }),
);

export type RunRole = "TARGET" | "CONTROL";

export const BatchEvaluationProgress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchEvaluationArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_30,
      ),
    ),
    totalSessions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sessionsCompleted: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sessionsInProgress: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sessionsFailed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sessionsIgnored: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "BatchEvaluationProgress" }),
);

export type BatchEvaluationProgress = {
  readonly batchEvaluationArn?: typeof Schema_String.Type;
  readonly totalSessions?: typeof Schema_Number.Type;
  readonly sessionsCompleted?: typeof Schema_Number.Type;
  readonly sessionsInProgress?: typeof Schema_Number.Type;
  readonly sessionsFailed?: typeof Schema_Number.Type;
  readonly sessionsIgnored?: typeof Schema_Number.Type;
};

export const ExperimentCaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    casesTotal: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    casesReported: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    casesDone: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    passed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    failed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    completed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    targetError: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    timedOut: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    notScored: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    notRun: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    passRate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    notScoredRate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ExperimentCaseSummary" }),
);

export type ExperimentCaseSummary = {
  readonly casesTotal?: typeof Schema_Number.Type;
  readonly casesReported?: typeof Schema_Number.Type;
  readonly casesDone?: typeof Schema_Number.Type;
  readonly passed?: typeof Schema_Number.Type;
  readonly failed?: typeof Schema_Number.Type;
  readonly completed?: typeof Schema_Number.Type;
  readonly targetError?: typeof Schema_Number.Type;
  readonly timedOut?: typeof Schema_Number.Type;
  readonly notScored?: typeof Schema_Number.Type;
  readonly notRun?: typeof Schema_Number.Type;
  readonly passRate?: typeof Schema_Number.Type;
  readonly notScoredRate?: typeof Schema_Number.Type;
};

export const Verdict = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASSED"),
    Literal("FAILED"),
    Literal("DID_NOT_FINISH"),
  ]).annotate({ identifier: "Verdict" }),
);

export type Verdict = "PASSED" | "FAILED" | "DID_NOT_FINISH";

export const VerdictReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASSED"),
    Literal("NOT_SCORED_RATE_ABOVE_MAX"),
    Literal("PASS_RATE_BELOW_MIN"),
    Literal("AVERAGE_BELOW_MIN"),
    Literal("AVERAGE_ABOVE_MAX"),
    Literal("STOPPED"),
    Literal("RUNNER_FAILED"),
    Literal("RESULTS_WRITE_DENIED"),
    Literal("INTERNAL_ERROR"),
    Literal("BELOW_CONTROL"),
    Literal("REGRESSED_CASES_ABOVE_MAX"),
    Literal("FIXED_CASES_BELOW_MIN"),
    Literal("UNPAIRED_CASE_RATE_ABOVE_MAX"),
    Literal("SCORE_REGRESSED"),
    Literal("CONTROL_DID_NOT_FINISH"),
    Literal("RESULTS_WRITE_FAILED"),
  ]).annotate({ identifier: "VerdictReasonCode" }),
);

export type VerdictReasonCode =
  | "PASSED"
  | "NOT_SCORED_RATE_ABOVE_MAX"
  | "PASS_RATE_BELOW_MIN"
  | "AVERAGE_BELOW_MIN"
  | "AVERAGE_ABOVE_MAX"
  | "STOPPED"
  | "RUNNER_FAILED"
  | "RESULTS_WRITE_DENIED"
  | "INTERNAL_ERROR"
  | "BELOW_CONTROL"
  | "REGRESSED_CASES_ABOVE_MAX"
  | "FIXED_CASES_BELOW_MIN"
  | "UNPAIRED_CASE_RATE_ABOVE_MAX"
  | "SCORE_REGRESSED"
  | "CONTROL_DID_NOT_FINISH"
  | "RESULTS_WRITE_FAILED";

export const AccessGrantPrincipalAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      value: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    }).annotate({ identifier: "AccessGrantPrincipalAttribute" }),
);

export type AccessGrantPrincipalAttribute = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const ContextConditionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "ContextConditionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextConditionsMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const AccessGrantType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SERVICE_MANAGED"), Literal("CUSTOMER_MANAGED")]).annotate({
    identifier: "AccessGrantType",
  }),
);

export type AccessGrantType = "SERVICE_MANAGED" | "CUSTOMER_MANAGED";

export const AssumeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOWED"), Literal("DENIED")]).annotate({
    identifier: "AssumeStatus",
  }),
);

export type AssumeStatus = "ALLOWED" | "DENIED";

export const AccessProfileType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SERVICE_MANAGED"), Literal("CUSTOMER_MANAGED")]).annotate({
    identifier: "AccessProfileType",
  }),
);

export type AccessProfileType = "SERVICE_MANAGED" | "CUSTOMER_MANAGED";

export const NotificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "NotificationStatus",
  }),
);

export type NotificationStatus = "ENABLED" | "DISABLED";

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Literal("ACTIVE").annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = "ACTIVE";

export const DatasetExperimentConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionRoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_39,
    ),
    resultsLogGroup: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_40,
    ),
    traceLogGroups: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_40,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
    ),
    collectTraceStats: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "DatasetExperimentConfig" }),
);

export type DatasetExperimentConfig = {
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly resultsLogGroup: typeof Schema_String.Type;
  readonly traceLogGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly collectTraceStats?: typeof Schema_Boolean.Type;
};

export const OAuthCodeCredential = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authCode: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "OAuthCodeCredential", format: "password" }),
);

export type OAuthCodeCredential = {
  readonly authCode: typeof Schema_String.Type;
};

export const OAuthClientCredential = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientId: Schema_String,
    clientSecret: Schema_String.annotate({ format: "password" }),
    providerId: optionalKey(Schema_String),
  }).annotate({ identifier: "OAuthClientCredential", format: "password" }),
);

export type OAuthClientCredential = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret: typeof Schema_String.Type;
  readonly providerId?: typeof Schema_String.Type;
};

export const ApiKeyCredential = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKeyValue: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
    ),
  }).annotate({ identifier: "ApiKeyCredential", format: "password" }),
);

export type ApiKeyCredential = {
  readonly apiKeyValue: typeof Schema_String.Type;
};

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("OAUTH2"), Literal("API_KEY")]).annotate({
    identifier: "AuthType",
  }),
);

export type AuthType = "NONE" | "OAUTH2" | "API_KEY";

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("ORGANIZATION")]).annotate({
    identifier: "Scope",
  }),
);

export type Scope = "ACCOUNT" | "ORGANIZATION";

export const SpaceDataAccessRoleManagedPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("MODEL_INFERENCE"),
      Literal("DEVOPS_AGENT"),
      Literal("AWS_INTEGRATION"),
    ]).annotate({ identifier: "SpaceDataAccessRoleManagedPolicy" }),
  );

export type SpaceDataAccessRoleManagedPolicy =
  | "MODEL_INFERENCE"
  | "DEVOPS_AGENT"
  | "AWS_INTEGRATION";

export const EncryptionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS_OWNED"), Literal("CUSTOMER_MANAGED")]).annotate({
    identifier: "EncryptionStrategy",
  }),
);

export type EncryptionStrategy = "AWS_OWNED" | "CUSTOMER_MANAGED";

export const SpaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("SUSPENDED"), Literal("MOVING")]).annotate({
    identifier: "SpaceStatus",
  }),
);

export type SpaceStatus = "ACTIVE" | "SUSPENDED" | "MOVING";

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SERVICE"),
    Literal("RESOURCE"),
    Literal("REMOTE_SERVICE"),
  ]).annotate({ identifier: "NodeType" }),
);

export type NodeType = "SERVICE" | "RESOURCE" | "REMOTE_SERVICE";

export const KeyFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    values: optionalKey(
      Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(259)),
      ).check(isMinLength(0), isMaxLength(50)),
    ),
  }).annotate({ identifier: "KeyFilter" }),
);

export type KeyFilter = {
  readonly key: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const NodeCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GEN_AI_AGENT"),
    Literal("GEN_AI_MODEL"),
    Literal("DATABASE"),
    Literal("MESSAGING_QUEUE"),
    Literal("COMPUTE"),
    Literal("STORAGE"),
    Literal("NETWORK"),
  ]).annotate({ identifier: "NodeCategory" }),
);

export type NodeCategory =
  | "GEN_AI_AGENT"
  | "GEN_AI_MODEL"
  | "DATABASE"
  | "MESSAGING_QUEUE"
  | "COMPUTE"
  | "STORAGE"
  | "NETWORK";

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VPC_FLOW_LOG"),
    Literal("CLOUDTRAIL"),
    Literal("IAM_POLICY"),
    Literal("CODE_SEMANTICS"),
    Literal("TELEMETRY"),
    Literal("AZURE_VNET_FLOW_LOG"),
    Literal("ELB_ACCESS_LOG"),
    Literal("CLOUDFRONT_ACCESS_LOG"),
    Literal("S3_ACCESS_LOG"),
    Literal("WAF_ACCESS_LOG"),
    Literal("AWS_INTEGRATION"),
    Literal("CONFIG"),
  ]).annotate({ identifier: "Source" }),
);

export type Source =
  | "VPC_FLOW_LOG"
  | "CLOUDTRAIL"
  | "IAM_POLICY"
  | "CODE_SEMANTICS"
  | "TELEMETRY"
  | "AZURE_VNET_FLOW_LOG"
  | "ELB_ACCESS_LOG"
  | "CLOUDFRONT_ACCESS_LOG"
  | "S3_ACCESS_LOG"
  | "WAF_ACCESS_LOG"
  | "AWS_INTEGRATION"
  | "CONFIG";

export const EdgeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CALLS"), Literal("ACCESSES"), Literal("RUNS_ON")]).annotate({
    identifier: "EdgeType",
  }),
);

export type EdgeType = "CALLS" | "ACCESSES" | "RUNS_ON";

export const IntelligenceTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "IntelligenceTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IntelligenceTagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ContextGraphAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "ContextGraphAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextGraphAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Signal = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LOGS"),
    Literal("METRICS"),
    Literal("TRACES"),
    Literal("CONFIG"),
    Literal("UNKNOWN"),
    Literal("PROFILES"),
  ]).annotate({ identifier: "Signal" }),
);

export type Signal =
  | "LOGS"
  | "METRICS"
  | "TRACES"
  | "CONFIG"
  | "UNKNOWN"
  | "PROFILES";

export const ObservationSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOW"), Literal("MEDIUM"), Literal("HIGH")]).annotate({
    identifier: "ObservationSeverity",
  }),
);

export type ObservationSeverity = "LOW" | "MEDIUM" | "HIGH";

export const PartialResults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partialResultsDetected: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "PartialResults" }),
);

export type PartialResults = {
  readonly partialResultsDetected?: typeof Schema_Boolean.Type;
};

export const AlertState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OK"),
    Literal("WARNING"),
    Literal("CRITICAL"),
    Literal("NODATA"),
  ]).annotate({ identifier: "AlertState" }),
);

export type AlertState = "OK" | "WARNING" | "CRITICAL" | "NODATA";

export const AnomalyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "AnomalyDetails",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AnomalyDetails = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ProducerKind = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SDK"), Literal("CUSTOM")]).annotate({
    identifier: "ProducerKind",
  }),
);

export type ProducerKind = "SDK" | "CUSTOM";

export const DatasetSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AGENTCORE"), Literal("FILE"), Literal("OTHER")]).annotate({
    identifier: "DatasetSourceType",
  }),
);

export type DatasetSourceType = "AGENTCORE" | "FILE" | "OTHER";

export const ObservationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("INACTIVE")]).annotate({
    identifier: "ObservationStatus",
  }),
);

export type ObservationStatus = "ACTIVE" | "INACTIVE";

export const SloState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OK"),
    Literal("WARNING"),
    Literal("CRITICAL"),
    Literal("NODATA"),
  ]).annotate({ identifier: "SloState" }),
);

export type SloState = "OK" | "WARNING" | "CRITICAL" | "NODATA";

export const CaseExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETED"),
    Literal("TARGET_ERROR"),
    Literal("TIMED_OUT"),
    Literal("NOT_RUN"),
  ]).annotate({ identifier: "CaseExecutionStatus" }),
);

export type CaseExecutionStatus =
  | "COMPLETED"
  | "TARGET_ERROR"
  | "TIMED_OUT"
  | "NOT_RUN";

export const CaseStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TARGET_INVOKE_ERROR"),
    Literal("TARGET_RESPONSE_INVALID"),
    Literal("TURN_TIME_LIMIT"),
    Literal("RUN_STOPPED"),
    Literal("SCORING_THROTTLED"),
    Literal("SCORING_ERROR"),
    Literal("EVALUATOR_ERROR"),
    Literal("SPANS_MISSING"),
  ]).annotate({ identifier: "CaseStatusReason" }),
);

export type CaseStatusReason =
  | "TARGET_INVOKE_ERROR"
  | "TARGET_RESPONSE_INVALID"
  | "TURN_TIME_LIMIT"
  | "RUN_STOPPED"
  | "SCORING_THROTTLED"
  | "SCORING_ERROR"
  | "EVALUATOR_ERROR"
  | "SPANS_MISSING";

export const CaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASSED"),
    Literal("FAILED"),
    Literal("COMPLETED"),
    Literal("TARGET_ERROR"),
    Literal("TIMED_OUT"),
    Literal("NOT_SCORED"),
    Literal("NOT_RUN"),
  ]).annotate({ identifier: "CaseStatus" }),
);

export type CaseStatus =
  | "PASSED"
  | "FAILED"
  | "COMPLETED"
  | "TARGET_ERROR"
  | "TIMED_OUT"
  | "NOT_SCORED"
  | "NOT_RUN";

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("GROUP")]).annotate({
    identifier: "PrincipalType",
  }),
);

export type PrincipalType = "USER" | "GROUP";

export const RuleSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FILE"), Literal("INLINE")]).annotate({
    identifier: "RuleSource",
  }),
);

export type RuleSource = "FILE" | "INLINE";

export const RatingScale = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NUMERIC"), Literal("CATEGORICAL")]).annotate({
    identifier: "RatingScale",
  }),
);

export type RatingScale = "NUMERIC" | "CATEGORICAL";

export const ScoreDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HIGHER_IS_BETTER"), Literal("LOWER_IS_BETTER")]).annotate({
    identifier: "ScoreDirection",
  }),
);

export type ScoreDirection = "HIGHER_IS_BETTER" | "LOWER_IS_BETTER";

export const AgentCoreRuntimeTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpointArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    requestTemplate: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(10240),
      ),
    ),
    version: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
    ),
  }).annotate({ identifier: "AgentCoreRuntimeTarget" }),
);

export type AgentCoreRuntimeTarget = {
  readonly endpointArn: typeof Schema_String.Type;
  readonly requestTemplate?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const HttpsEndpointTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    version: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
    ),
  }).annotate({ identifier: "HttpsEndpointTarget" }),
);

export type HttpsEndpointTarget = {
  readonly url?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const CustomTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
    ),
    endpoint: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
    ),
  }).annotate({ identifier: "CustomTarget" }),
);

export type CustomTarget = {
  readonly version?: typeof Schema_String.Type;
  readonly endpoint?: typeof Schema_String.Type;
};

export const LatestPassedFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpointArn: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }).annotate({ identifier: "LatestPassedFilter" }),
);

export type LatestPassedFilter = {
  readonly endpointArn?: typeof Schema_String.Type;
};

export const TraceStatsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("AVAILABLE"),
    Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "TraceStatsStatus" }),
);

export type TraceStatsStatus = "PENDING" | "AVAILABLE" | "UNAVAILABLE";

export const TraceStatsStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_TRACES"),
    Literal("SPANS_NOT_FOUND"),
    Literal("ACCESS_DENIED"),
    Literal("SCAN_LIMIT"),
    Literal("QUERY_FAILED"),
    Literal("INTERNAL_ERROR"),
  ]).annotate({ identifier: "TraceStatsStatusReason" }),
);

export type TraceStatsStatusReason =
  | "NO_TRACES"
  | "SPANS_NOT_FOUND"
  | "ACCESS_DENIED"
  | "SCAN_LIMIT"
  | "QUERY_FAILED"
  | "INTERNAL_ERROR";

export const LabelCountMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(isInt()),
  ).check(
    isMaxProperties(17).annotate({
      expected: "a value with at most 17 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "LabelCountMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LabelCountMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const EvaluatorCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_38,
    ),
    count: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }).annotate({ identifier: "EvaluatorCount" }),
);

export type EvaluatorCount = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly count: typeof Schema_Number.Type;
};

export const ResourceScopeTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMaxProperties(3).annotate({ expected: "a value with at most 3 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "ResourceScopeTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceScopeTagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SignalType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOGS"), Literal("TRACES")]).annotate({
    identifier: "SignalType",
  }),
);

export type SignalType = "LOGS" | "TRACES";

export const AlertEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    intervalSeconds: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    pendingDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    recoveryDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "AlertEvaluation" }),
);

export type AlertEvaluation = {
  readonly intervalSeconds: typeof Schema_Number.Type;
  readonly pendingDurationSeconds?: typeof Schema_Number.Type;
  readonly recoveryDurationSeconds?: typeof Schema_Number.Type;
};

export const NotificationTargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("sns"),
    Literal("slack"),
    Literal("pagerduty"),
    Literal("investigation"),
  ]).annotate({ identifier: "NotificationTargetType" }),
);

export type NotificationTargetType =
  | "sns"
  | "slack"
  | "pagerduty"
  | "investigation";

export const NotificationTargetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(1024)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "NotificationTargetMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NotificationTargetMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ContributorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    warningCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    criticalCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ContributorSummary" }),
);

export type ContributorSummary = {
  readonly warningCount?: typeof Schema_Number.Type;
  readonly criticalCount?: typeof Schema_Number.Type;
};

export const AlertStateData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    thresholdBreached: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AlertStateData" }),
);

export type AlertStateData = {
  readonly thresholdBreached?: typeof Schema_Number.Type;
};

export const IdentityCenterCrossRegionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      enabled: Schema_Boolean,
    }).annotate({ identifier: "IdentityCenterCrossRegionConfiguration" }),
  );

export type IdentityCenterCrossRegionConfiguration = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const AgentCoreRuntimeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimeArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "AgentCoreRuntimeDefinition" }),
);

export type AgentCoreRuntimeDefinition = {
  readonly runtimeArn: typeof Schema_String.Type;
};

export const HttpsEndpointDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "HttpsEndpointDefinition" }),
);

export type HttpsEndpointDefinition = {
  readonly baseUrl: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const SloRollingWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    days: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }).annotate({ identifier: "SloRollingWindow" }),
);

export type SloRollingWindow = {
  readonly days: typeof Schema_Number.Type;
};

export const OperationIdentifierSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "OperationIdentifierSet",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OperationIdentifierSet = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const NodeSemantics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    purpose: optionalKey(Schema_String),
    language: optionalKey(Schema_String),
    framework: optionalKey(Schema_String),
    kind: optionalKey(Schema_String),
    repository: optionalKey(Schema_String),
  }).annotate({ identifier: "NodeSemantics" }),
);

export type NodeSemantics = {
  readonly purpose?: typeof Schema_String.Type;
  readonly language?: typeof Schema_String.Type;
  readonly framework?: typeof Schema_String.Type;
  readonly kind?: typeof Schema_String.Type;
  readonly repository?: typeof Schema_String.Type;
};

export const IntelligenceNotificationTargetType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("sns"), Literal("slack"), Literal("pagerduty")]).annotate({
      identifier: "IntelligenceNotificationTargetType",
    }),
  );

export type IntelligenceNotificationTargetType = "sns" | "slack" | "pagerduty";

export const IntelligenceNotificationTargetMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(isMaxCodePoints(1024), schemaPattern_43),
    ).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_44,
        ),
      ).annotate({
        identifier: "IntelligenceNotificationTargetMetadata",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type IntelligenceNotificationTargetMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EvidenceMeasurement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    quantity: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    statistic: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    unit: optionalKey(Schema_String.check(isMinLength(1), isMaxCodePoints(32))),
    transform: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    ),
    currentValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expectedValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expectedLower: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expectedUpper: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    sampleCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    periodMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    baselineIsNew: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EvidenceMeasurement" }),
);

export type EvidenceMeasurement = {
  readonly quantity?: typeof Schema_String.Type;
  readonly statistic?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly transform?: typeof Schema_String.Type;
  readonly currentValue?: typeof Schema_Number.Type;
  readonly expectedValue?: typeof Schema_Number.Type;
  readonly expectedLower?: typeof Schema_Number.Type;
  readonly expectedUpper?: typeof Schema_Number.Type;
  readonly threshold?: typeof Schema_Number.Type;
  readonly sampleCount?: typeof Schema_Number.Type;
  readonly periodMinutes?: typeof Schema_Number.Type;
  readonly baselineIsNew?: typeof Schema_Boolean.Type;
};

export const TopContributor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimension: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    name: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    ),
    share: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "TopContributor" }),
);

export type TopContributor = {
  readonly dimension?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly share?: typeof Schema_Number.Type;
};

export const TelemetrySample = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    message: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1500),
    ),
  }).annotate({ identifier: "TelemetrySample" }),
);

export type TelemetrySample = {
  readonly recordedAt?: typeof Schema_Date.Type;
  readonly message: typeof Schema_String.Type;
};

export const RelatedChangeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DEPLOY"), Literal("CONFIG_CHANGE")]).annotate({
    identifier: "RelatedChangeType",
  }),
);

export type RelatedChangeType = "DEPLOY" | "CONFIG_CHANGE";

export const TruncatedField = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("input"), Literal("output")]).annotate({
    identifier: "TruncatedField",
  }),
);

export type TruncatedField = "input" | "output";

export const TraceAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MODEL"),
    Literal("TOOL_NAME"),
    Literal("SYSTEM_INSTRUCTIONS"),
  ]).annotate({ identifier: "TraceAttributeName" }),
);

export type TraceAttributeName = "MODEL" | "TOOL_NAME" | "SYSTEM_INSTRUCTIONS";

export const TraceAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    cases: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "TraceAttributeValue" }),
);

export type TraceAttributeValue = {
  readonly value: typeof Schema_String.Type;
  readonly cases: typeof Schema_Number.Type;
};

export const TraceMetricName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MODEL_CALLS"),
    Literal("TOOL_CALLS"),
    Literal("INPUT_TOKENS"),
    Literal("OUTPUT_TOKENS"),
    Literal("TURN_LATENCY_MS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "TraceMetricName" }),
);

export type TraceMetricName =
  | "MODEL_CALLS"
  | "TOOL_CALLS"
  | "INPUT_TOKENS"
  | "OUTPUT_TOKENS"
  | "TURN_LATENCY_MS"
  | "FAILED";

export const EvaluatorRef = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_38,
    ),
  }).annotate({ identifier: "EvaluatorRef" }),
);

export type EvaluatorRef = {
  readonly evaluatorId: typeof Schema_String.Type;
};

export const RowScopeOperator = /* @__PURE__ */ initializeSchema(() =>
  Literal("IN").annotate({ identifier: "RowScopeOperator" }),
);

export type RowScopeOperator = "IN";

export const QueryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SQL"), Literal("PROMQL")]).annotate({
    identifier: "QueryLanguage",
  }),
);

export type QueryLanguage = "SQL" | "PROMQL";

export const ThresholdMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COUNT_OF_RESULTS"), Literal("FIELD_VALUE")]).annotate({
    identifier: "ThresholdMode",
  }),
);

export type ThresholdMode = "COUNT_OF_RESULTS" | "FIELD_VALUE";

export const Comparator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GT"),
    Literal("LT"),
    Literal("GTE"),
    Literal("LTE"),
  ]).annotate({ identifier: "Comparator" }),
);

export type Comparator = "GT" | "LT" | "GTE" | "LTE";

export const SloBurnRateCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    windowMinutes: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
      isLessThanOrEqualTo(10080).annotate({
        expected: "a value less than or equal to 10080",
      }),
    ),
    shortWindowMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        isLessThanOrEqualTo(10080).annotate({
          expected: "a value less than or equal to 10080",
        }),
      ),
    ),
    warningThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    criticalThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SloBurnRateCondition" }),
);

export type SloBurnRateCondition = {
  readonly windowMinutes: typeof Schema_Number.Type;
  readonly shortWindowMinutes?: typeof Schema_Number.Type;
  readonly warningThreshold?: typeof Schema_Number.Type;
  readonly criticalThreshold?: typeof Schema_Number.Type;
};

export const SloErrorBudgetCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    warningThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    criticalThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SloErrorBudgetCondition" }),
);

export type SloErrorBudgetCondition = {
  readonly warningThreshold?: typeof Schema_Number.Type;
  readonly criticalThreshold?: typeof Schema_Number.Type;
};

export const SloCalendarUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("WEEK"), Literal("MONTH")]).annotate({
    identifier: "SloCalendarUnit",
  }),
);

export type SloCalendarUnit = "WEEK" | "MONTH";

export const SloWeekDay = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MONDAY"),
    Literal("TUESDAY"),
    Literal("WEDNESDAY"),
    Literal("THURSDAY"),
    Literal("FRIDAY"),
    Literal("SATURDAY"),
    Literal("SUNDAY"),
  ]).annotate({ identifier: "SloWeekDay" }),
);

export type SloWeekDay =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export const MetadataAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "MetadataAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MetricSemantics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(Schema_String),
    unit: optionalKey(Schema_String),
  }).annotate({ identifier: "MetricSemantics" }),
);

export type MetricSemantics = {
  readonly description?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
};

export const MetricAggregationTemporality = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("delta"), Literal("cumulative")]).annotate({
      identifier: "MetricAggregationTemporality",
    }),
);

export type MetricAggregationTemporality = "delta" | "cumulative";

export const MetricMonotonicity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("monotonic"), Literal("non_monotonic")]).annotate({
    identifier: "MetricMonotonicity",
  }),
);

export type MetricMonotonicity = "monotonic" | "non_monotonic";

export const LogMetadataAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "LogMetadataAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogMetadataAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TraceMetadataAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "TraceMetadataAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TraceMetadataAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ProfileMetadataAttributeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ).annotate({
        identifier: "ProfileMetadataAttributeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ProfileMetadataAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EdgeTrafficStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    packets: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    flows: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    sentBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    receivedBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "EdgeTrafficStats" }),
);

export type EdgeTrafficStats = {
  readonly bytes?: typeof Schema_Number.Type;
  readonly packets?: typeof Schema_Number.Type;
  readonly flows?: typeof Schema_Number.Type;
  readonly sentBytes?: typeof Schema_Number.Type;
  readonly receivedBytes?: typeof Schema_Number.Type;
};

export const LogEvidenceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusClass: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
    ),
    statusCodeField: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
  }).annotate({ identifier: "LogEvidenceDetails", format: "password" }),
);

export type LogEvidenceDetails = {
  readonly statusClass?: typeof Schema_String.Type;
  readonly statusCodeField?: typeof Schema_String.Type;
};

export const TraceEvidenceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    alarmedTools: optionalKey(
      Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      )
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(5)),
    ),
    alarmedToolsOmitted: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "TraceEvidenceDetails", format: "password" }),
);

export type TraceEvidenceDetails = {
  readonly errorCount?: typeof Schema_Number.Type;
  readonly alarmedTools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly alarmedToolsOmitted?: typeof Schema_Number.Type;
};

export const ScoringErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SCORING_THROTTLED"),
    Literal("SCORING_ERROR"),
    Literal("EVALUATOR_ERROR"),
    Literal("SPANS_MISSING"),
  ]).annotate({ identifier: "ScoringErrorCode" }),
);

export type ScoringErrorCode =
  | "SCORING_THROTTLED"
  | "SCORING_ERROR"
  | "EVALUATOR_ERROR"
  | "SPANS_MISSING";

export const RuleThreshold = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        minScore: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "minScore" }),
      Struct({
        maxScore: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "maxScore" }),
      Struct({
        passLabels: Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_28,
          ),
        ).check(isMinLength(1), isMaxLength(16)),
      }).annotate({ title: "passLabels" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleThreshold" }),
);

export type RuleThreshold =
  | {
      readonly minScore: typeof Schema_Number.Type;
    }
  | {
      readonly maxScore: typeof Schema_Number.Type;
    }
  | {
      readonly passLabels: ReadonlyArray<typeof Schema_String.Type>;
    };

export const DeltaMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ABSOLUTE"), Literal("RATIO")]).annotate({
    identifier: "DeltaMode",
  }),
);

export type DeltaMode = "ABSOLUTE" | "RATIO";

export const SloBudgetUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EVENTS"), Literal("PERIODS")]).annotate({
    identifier: "SloBudgetUnit",
  }),
);

export type SloBudgetUnit = "EVENTS" | "PERIODS";

export const MetricSignalLoss = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastReportedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    missingMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    lastValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MetricSignalLoss" }),
);

export type MetricSignalLoss = {
  readonly lastReportedAt?: typeof Schema_Date.Type;
  readonly missingMinutes?: typeof Schema_Number.Type;
  readonly lastValue?: typeof Schema_Number.Type;
};

export const MetricSignalOnset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    absentMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "MetricSignalOnset" }),
);

export type MetricSignalOnset = {
  readonly firstValue?: typeof Schema_Number.Type;
  readonly absentMinutes?: typeof Schema_Number.Type;
};

export const MetricCountDrop = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    zeroCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    tailProbability: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "MetricCountDrop" }),
);

export type MetricCountDrop = {
  readonly zeroCount?: typeof Schema_Number.Type;
  readonly tailProbability?: typeof Schema_Number.Type;
};

export const BatchGetOmniSloReportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    sloIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
    ).check(
      isMinLength(1),
      isMaxLength(50),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    burnRate: optionalKey(SloReportBurnRateInput),
  }),
);

export type BatchGetOmniSloReportInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly sloIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly burnRate?: SloReportBurnRateInput;
};

export const CreateAccessProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_8,
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateAccessProfileInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateLookupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    body: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(10485760),
      ),
    ),
    queryId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    kmsKeyArn: optionalKey(Schema_String.check(schemaPattern_16)),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateLookupRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly body?: typeof Schema_String.Type;
  readonly queryId?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateOmniDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    body: Schema_String.check(isMinLength(1), isMaxCodePoints(1048576)),
    description: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateOmniDashboardInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly body: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(256),
      schemaPattern_19,
    ),
    definition: Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateViewRequest = {
  readonly name: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const OmniDashboard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dashboardId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: Schema_String,
    body: Schema_String,
    createdBy: Schema_String,
    description: optionalKey(Schema_String),
    tags: optionalKey(TagMap),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "OmniDashboard" }),
);

export type OmniDashboard = {
  readonly dashboardId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly body: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const OmniDashboardSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dashboardId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: Schema_String,
    createdBy: Schema_String,
    description: optionalKey(Schema_String),
    tags: optionalKey(TagMap),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "OmniDashboardSummary" }),
);

export type OmniDashboardSummary = {
  readonly dashboardId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdBy: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const ListExperimentsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 50 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    experimentType: optionalKey(ExperimentType),
    targetServiceName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    createdAfter: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    createdBefore: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type ListExperimentsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly experimentType?: ExperimentType;
  readonly targetServiceName?: typeof Schema_String.Type;
  readonly createdAfter?: typeof Schema_Date.Type;
  readonly createdBefore?: typeof Schema_Date.Type;
};

export const CreateProvisioningRolesForOrganizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      provisioningRole: ProvisioningRole,
      spaceDataAccessRole: SpaceDataAccessRole,
      datasetIntegrationRole: DatasetIntegrationRole,
      agentCoreEvaluationRole: optionalKey(AgentCoreEvaluationRole),
    }),
  );

export type CreateProvisioningRolesForOrganizationOutput = {
  readonly provisioningRole: ProvisioningRole;
  readonly spaceDataAccessRole: SpaceDataAccessRole;
  readonly datasetIntegrationRole: DatasetIntegrationRole;
  readonly agentCoreEvaluationRole?: AgentCoreEvaluationRole;
};

export const CreateViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    type: ViewType,
    description: optionalKey(Schema_String),
    definition: Schema_String,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    arn: Schema_String,
  }),
);

export type CreateViewResponse = {
  readonly name: typeof Schema_String.Type;
  readonly type: ViewType;
  readonly description?: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly arn: typeof Schema_String.Type;
};

export const GetViewResponse = CreateViewResponse;

export type GetViewResponse = {
  readonly name: typeof Schema_String.Type;
  readonly type: ViewType;
  readonly description?: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly arn: typeof Schema_String.Type;
};

export const ListViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(ViewType),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListViewsRequest = {
  readonly type?: ViewType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateViewResponse = CreateViewResponse;

export type UpdateViewResponse = {
  readonly name: typeof Schema_String.Type;
  readonly type: ViewType;
  readonly description?: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly arn: typeof Schema_String.Type;
};

export const ViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    type: ViewType,
    description: optionalKey(Schema_String),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "ViewSummary" }),
);

export type ViewSummary = {
  readonly name: typeof Schema_String.Type;
  readonly type: ViewType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const DeleteIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: IntegrationIdentifier,
  }),
);

export type DeleteIntegrationInput = {
  readonly identifier: IntegrationIdentifier;
};

export const GetIntegrationInput = DeleteIntegrationInput;

export type GetIntegrationInput = {
  readonly identifier: IntegrationIdentifier;
};

export const GetSpaceCredentialsForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      context: SpaceCredentialRequestContext,
      credentialType: OrganizationCredentialType,
    }),
  );

export type GetSpaceCredentialsForOrganizationInput = {
  readonly context: SpaceCredentialRequestContext;
  readonly credentialType: OrganizationCredentialType;
};

export const GetSpaceCredentialsForOrganizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentials: AwsCredentials,
    }),
  );

export type GetSpaceCredentialsForOrganizationOutput = {
  readonly credentials: AwsCredentials;
};

export const GetSpaceDataAccessOutput =
  GetSpaceCredentialsForOrganizationOutput;

export type GetSpaceDataAccessOutput = {
  readonly credentials: AwsCredentials;
};

export const GetSpaceDataAccessInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    targetScopes: Schema_Array(DataAccessTarget).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    durationSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    auditContext: optionalKey(DataAccessAuditContext),
  }),
);

export type GetSpaceDataAccessInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly targetScopes: ReadonlyArray<DataAccessTarget>;
  readonly durationSeconds?: typeof Schema_Number.Type;
  readonly auditContext?: DataAccessAuditContext;
};

export const ListAccessGrantsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: optionalKey(Schema_String.check(schemaPattern_5)),
    spaceId: optionalKey(Schema_String.check(schemaPattern)),
    principalId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_22,
      ),
    ),
    principalType: optionalKey(AccessGrantPrincipalType),
    permission: optionalKey(AccessGrantPermission),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAccessGrantsInput = {
  readonly domainId?: typeof Schema_String.Type;
  readonly spaceId?: typeof Schema_String.Type;
  readonly principalId?: typeof Schema_String.Type;
  readonly principalType?: AccessGrantPrincipalType;
  readonly permission?: AccessGrantPermission;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAnomaliesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timeRange: optionalKey(IntelligenceTimeRange),
    services: optionalKey(
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ).check(isMinLength(0), isMaxLength(50)),
    ),
    signalTypes: optionalKey(
      Schema_Array(AnomalySignalType).check(isMinLength(0), isMaxLength(3)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    severity: optionalKey(Severity),
    sourceAccountId: optionalKey(
      Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(100),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    anomalyIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(64),
          isMaxCodePoints(64),
          schemaPattern_23,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type ListAnomaliesInput = {
  readonly timeRange?: IntelligenceTimeRange;
  readonly services?: ReadonlyArray<typeof Schema_String.Type>;
  readonly signalTypes?: ReadonlyArray<AnomalySignalType>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly severity?: Severity;
  readonly sourceAccountId?: ReadonlyArray<typeof Schema_String.Type>;
  readonly anomalyIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListDomainAccessGrantsForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: optionalKey(Schema_String.check(schemaPattern_5)),
      principalId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
      principalType: optionalKey(OrganizationGrantPrincipalType),
      permission: optionalKey(OrganizationGrantPermission),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListDomainAccessGrantsForOrganizationInput = {
  readonly domainId?: typeof Schema_String.Type;
  readonly principalId?: typeof Schema_String.Type;
  readonly principalType?: OrganizationGrantPrincipalType;
  readonly permission?: OrganizationGrantPermission;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListIntegrationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationType: optionalKey(IntegrationType),
    status: optionalKey(IntegrationStatus),
    name: optionalKey(Schema_String),
    nextToken: optionalKey(Schema_String),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListIntegrationsInput = {
  readonly integrationType?: IntegrationType;
  readonly status?: IntegrationStatus;
  readonly name?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListLookupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(LookupSummary),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListLookupsResponse = {
  readonly items: ReadonlyArray<LookupSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTelemetryFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSetName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    telemetryType: optionalKey(TelemetryType),
    startTime: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    endTime: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListTelemetryFieldsRequest = {
  readonly dataSetName: typeof Schema_String.Type;
  readonly telemetryType?: TelemetryType;
  readonly startTime?: typeof Schema_Date.Type;
  readonly endTime?: typeof Schema_Date.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTelemetryFieldsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fields: Schema_Array(Field),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListTelemetryFieldsResponse = {
  readonly fields: ReadonlyArray<Field>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTelemetryQuerySessionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessions: Schema_Array(SessionSummary),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type ListTelemetryQuerySessionsResponse = {
  readonly sessions: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SloReportError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    errorCode: SloReportErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "SloReportError" }),
);

export type SloReportError = {
  readonly sloId: typeof Schema_String.Type;
  readonly errorCode: SloReportErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const AccessGrantPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalType: AccessGrantPrincipalType,
    principalId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_22,
      ),
    ),
    principalAttributes: optionalKey(
      Schema_Array(AccessGrantPrincipalAttribute).check(isMaxLength(10)),
    ),
  }).annotate({ identifier: "AccessGrantPrincipal" }),
);

export type AccessGrantPrincipal = {
  readonly principalType: AccessGrantPrincipalType;
  readonly principalId?: typeof Schema_String.Type;
  readonly principalAttributes?: ReadonlyArray<AccessGrantPrincipalAttribute>;
};

export const OrganizationAccessGrantPrincipal =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      principalType: OrganizationGrantPrincipalType,
      principalId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_22,
        ),
      ),
      principalAttributes: optionalKey(
        Schema_Array(AccessGrantPrincipalAttribute).check(isMaxLength(10)),
      ),
    }).annotate({ identifier: "OrganizationAccessGrantPrincipal" }),
  );

export type OrganizationAccessGrantPrincipal = {
  readonly principalType: OrganizationGrantPrincipalType;
  readonly principalId?: typeof Schema_String.Type;
  readonly principalAttributes?: ReadonlyArray<AccessGrantPrincipalAttribute>;
};

export const AccessProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    spaceId: Schema_String.check(schemaPattern),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: Schema_String,
    description: optionalKey(Schema_String),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    assumeStatus: optionalKey(AssumeStatus),
    profileType: optionalKey(AccessProfileType),
  }).annotate({ identifier: "AccessProfile" }),
);

export type AccessProfile = {
  readonly profileId: typeof Schema_String.Type;
  readonly spaceId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly assumeStatus?: AssumeStatus;
  readonly profileType?: AccessProfileType;
};

export const AccessProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: Schema_String,
    description: optionalKey(Schema_String),
    profileType: optionalKey(AccessProfileType),
  }).annotate({ identifier: "AccessProfileSummary" }),
);

export type AccessProfileSummary = {
  readonly profileId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly profileType?: AccessProfileType;
};

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
    domainArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    name: optionalKey(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_12,
      ),
    ),
    identityCenterInstanceArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_35,
      ),
    ),
    region: optionalKey(Schema_String),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    status: DomainStatus,
  }).annotate({ identifier: "DomainSummary" }),
);

export type DomainSummary = {
  readonly domainId: typeof Schema_String.Type;
  readonly domainArn?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly status: DomainStatus;
};

export const ExperimentConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        dataset: DatasetExperimentConfig,
      }).annotate({ title: "dataset" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExperimentConfig" }),
);

export type ExperimentConfig = {
  readonly dataset: DatasetExperimentConfig;
};

export const IntegrationCredential = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        oauthCodeCredential: OAuthCodeCredential,
      }).annotate({ title: "oauthCodeCredential" }),
      Struct({
        oauthClientCredential: OAuthClientCredential,
      }).annotate({ title: "oauthClientCredential" }),
      Struct({
        apiKeyCredential: ApiKeyCredential,
      }).annotate({ title: "apiKeyCredential" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IntegrationCredential" }),
);

export type IntegrationCredential =
  | {
      readonly oauthCodeCredential: OAuthCodeCredential;
    }
  | {
      readonly oauthClientCredential: OAuthClientCredential;
    }
  | {
      readonly apiKeyCredential: ApiKeyCredential;
    };

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationId: Schema_String,
    integrationArn: optionalKey(Schema_String),
    integrationType: IntegrationType,
    name: Schema_String,
    status: IntegrationStatus,
    authType: optionalKey(AuthType),
    credentialArn: optionalKey(Schema_String),
    roleArn: optionalKey(Schema_String),
    integrationAttributes: optionalKey(StringMap),
    authorizationUrl: optionalKey(Schema_String),
    errorMessage: optionalKey(Schema_String),
    createdAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    updatedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    scope: optionalKey(Scope),
  }).annotate({ identifier: "Integration" }),
);

export type Integration = {
  readonly integrationId: typeof Schema_String.Type;
  readonly integrationArn?: typeof Schema_String.Type;
  readonly integrationType: IntegrationType;
  readonly name: typeof Schema_String.Type;
  readonly status: IntegrationStatus;
  readonly authType?: AuthType;
  readonly credentialArn?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly integrationAttributes?: StringMap;
  readonly authorizationUrl?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Date.Type;
  readonly updatedAt?: typeof Schema_Date.Type;
  readonly scope?: Scope;
};

export const SpaceDataAccessRoleConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      includePolicies: optionalKey(
        Schema_Array(SpaceDataAccessRoleManagedPolicy).check(
          isMaxLength(3),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    }).annotate({ identifier: "SpaceDataAccessRoleConfiguration" }),
  );

export type SpaceDataAccessRoleConfiguration = {
  readonly includePolicies?: ReadonlyArray<SpaceDataAccessRoleManagedPolicy>;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionStrategy: EncryptionStrategy,
    kmsKeyArn: optionalKey(Schema_String.check(schemaPattern_16)),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly encryptionStrategy: EncryptionStrategy;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const SpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    name: Schema_String,
    spaceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    domainArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    region: Schema_String,
    ownerAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    status: SpaceStatus,
    statusReason: optionalKey(Schema_String),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "SpaceSummary" }),
);

export type SpaceSummary = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly spaceArn: typeof Schema_String.Type;
  readonly domainArn?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly status: SpaceStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const ObservationNode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    nodeType: NodeType,
    accountId: Schema_String,
    sourceAccountId: optionalKey(Schema_String),
    region: Schema_String,
    cloudProvider: Schema_String,
    nodeId: optionalKey(Schema_String),
  }).annotate({ identifier: "ObservationNode" }),
);

export type ObservationNode = {
  readonly name: typeof Schema_String.Type;
  readonly nodeType: NodeType;
  readonly accountId: typeof Schema_String.Type;
  readonly sourceAccountId?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly cloudProvider: typeof Schema_String.Type;
  readonly nodeId?: typeof Schema_String.Type;
};

export const NodeProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: optionalKey(Schema_String),
    cloudProvider: optionalKey(Schema_String),
    sourceAccountId: optionalKey(Schema_String),
    namespace: optionalKey(Schema_String),
    category: optionalKey(NodeCategory),
    stage: optionalKey(Schema_String),
  }).annotate({ identifier: "NodeProperties" }),
);

export type NodeProperties = {
  readonly region?: typeof Schema_String.Type;
  readonly cloudProvider?: typeof Schema_String.Type;
  readonly sourceAccountId?: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly category?: NodeCategory;
  readonly stage?: typeof Schema_String.Type;
};

export const NodeFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    nodeType: optionalKey(NodeType),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    ),
    tags: optionalKey(
      Schema_Array(KeyFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    telemetryAttributes: optionalKey(
      Schema_Array(KeyFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    region: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    cloudProvider: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    sourceAccountId: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    namespace: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    category: optionalKey(
      Schema_Array(NodeCategory).check(isMinLength(0), isMaxLength(4)),
    ),
    stage: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    sources: optionalKey(
      Schema_Array(Source).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "NodeFilters" }),
);

export type NodeFilters = {
  readonly nodeId?: typeof Schema_String.Type;
  readonly nodeType?: NodeType;
  readonly name?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<KeyFilter>;
  readonly telemetryAttributes?: ReadonlyArray<KeyFilter>;
  readonly region?: ReadonlyArray<typeof Schema_String.Type>;
  readonly cloudProvider?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sourceAccountId?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespace?: ReadonlyArray<typeof Schema_String.Type>;
  readonly category?: ReadonlyArray<NodeCategory>;
  readonly stage?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sources?: ReadonlyArray<Source>;
};

export const EdgeFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    edgeId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    from: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    to: optionalKey(Schema_String.check(isMinLength(1), isMaxCodePoints(256))),
    edgeType: optionalKey(EdgeType),
    operations: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    telemetryAttributes: optionalKey(
      Schema_Array(KeyFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    sources: optionalKey(
      Schema_Array(Source).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "EdgeFilters" }),
);

export type EdgeFilters = {
  readonly edgeId?: typeof Schema_String.Type;
  readonly from?: typeof Schema_String.Type;
  readonly to?: typeof Schema_String.Type;
  readonly edgeType?: EdgeType;
  readonly operations?: ReadonlyArray<typeof Schema_String.Type>;
  readonly telemetryAttributes?: ReadonlyArray<KeyFilter>;
  readonly sources?: ReadonlyArray<Source>;
};

export const AutoInvestigationEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_11,
    ),
    minimumSeverity: optionalKey(ObservationSeverity),
  }).annotate({ identifier: "AutoInvestigationEntry" }),
);

export type AutoInvestigationEntry = {
  readonly integrationArn: typeof Schema_String.Type;
  readonly minimumSeverity?: ObservationSeverity;
};

export const IntelligenceNotificationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      services: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_41,
          ),
        ).check(isMinLength(0), isMaxLength(20)),
      ),
      minimumSeverity: optionalKey(ObservationSeverity),
    }).annotate({ identifier: "IntelligenceNotificationFilter" }),
);

export type IntelligenceNotificationFilter = {
  readonly services?: ReadonlyArray<typeof Schema_String.Type>;
  readonly minimumSeverity?: ObservationSeverity;
};

export const QueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bytesScanned: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    percentComplete: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    recordsScanned: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    recordsMatched: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    partialResults: optionalKey(PartialResults),
  }).annotate({ identifier: "QueryStatistics" }),
);

export type QueryStatistics = {
  readonly bytesScanned?: typeof Schema_Number.Type;
  readonly percentComplete?: typeof Schema_Number.Type;
  readonly recordsScanned?: typeof Schema_Number.Type;
  readonly recordsMatched?: typeof Schema_Number.Type;
  readonly partialResults?: PartialResults;
};

export const AlertFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    names: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    ),
    namePrefix: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    ),
    ids: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    ),
    stateValue: optionalKey(Schema_Array(AlertState).check(isMaxLength(4))),
    notificationsEnabled: optionalKey(Schema_Boolean),
    sloIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "AlertFilterCriteria" }),
);

export type AlertFilterCriteria = {
  readonly names?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namePrefix?: typeof Schema_String.Type;
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
  readonly stateValue?: ReadonlyArray<AlertState>;
  readonly notificationsEnabled?: typeof Schema_Boolean.Type;
  readonly sloIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const NotificationTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stateValues: optionalKey(Schema_Array(AlertState).check(isMaxLength(4))),
  }).annotate({ identifier: "NotificationTrigger" }),
);

export type NotificationTrigger = {
  readonly stateValues?: ReadonlyArray<AlertState>;
};

export const NoData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    treatAs: AlertState,
  }).annotate({ identifier: "NoData" }),
);

export type NoData = {
  readonly treatAs: AlertState;
};

export const ExperimentProducer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kind: ProducerKind,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_28,
    ),
    version: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_28,
      ),
    ),
    externalId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ),
  }).annotate({ identifier: "ExperimentProducer" }),
);

export type ExperimentProducer = {
  readonly kind: ProducerKind;
  readonly name: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
};

export const ExperimentRunDataset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: DatasetSourceType,
    id: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_38,
      ),
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ),
    version: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
    ),
    caseCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
    ),
    contentHash: optionalKey(Schema_String.check(schemaPattern_36)),
  }).annotate({ identifier: "ExperimentRunDataset" }),
);

export type ExperimentRunDataset = {
  readonly source: DatasetSourceType;
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
  readonly caseCount?: typeof Schema_Number.Type;
  readonly contentHash?: typeof Schema_String.Type;
};

export const ObservationFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(
      Schema_Array(ObservationStatus).check(isMinLength(0), isMaxLength(2)),
    ),
    severity: optionalKey(
      Schema_Array(ObservationSeverity).check(isMinLength(0), isMaxLength(3)),
    ),
    services: optionalKey(
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ).check(isMinLength(0), isMaxLength(50)),
    ),
    timeRange: optionalKey(IntelligenceTimeRange),
  }).annotate({ identifier: "ObservationFilters" }),
);

export type ObservationFilters = {
  readonly status?: ReadonlyArray<ObservationStatus>;
  readonly severity?: ReadonlyArray<ObservationSeverity>;
  readonly services?: ReadonlyArray<typeof Schema_String.Type>;
  readonly timeRange?: IntelligenceTimeRange;
};

export const SloFilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namePrefix: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    ),
    names: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    ),
    ids: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    ),
    stateValue: optionalKey(
      Schema_Array(SloState).check(isMinLength(1), isMaxLength(4)),
    ),
  }).annotate({ identifier: "SloFilterCriteria" }),
);

export type SloFilterCriteria = {
  readonly namePrefix?: typeof Schema_String.Type;
  readonly names?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
  readonly stateValue?: ReadonlyArray<SloState>;
};

export const SloReportState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: SloState,
    noDataReason: optionalKey(Schema_String),
    transitionedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "SloReportState" }),
);

export type SloReportState = {
  readonly value: SloState;
  readonly noDataReason?: typeof Schema_String.Type;
  readonly transitionedAt?: typeof Schema_Date.Type;
};

export const CaseWriteResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_37,
    ),
    status: CaseStatus,
    statusReason: optionalKey(CaseStatusReason),
  }).annotate({ identifier: "CaseWriteResult" }),
);

export type CaseWriteResult = {
  readonly caseId: typeof Schema_String.Type;
  readonly status: CaseStatus;
  readonly statusReason?: CaseStatusReason;
};

export const PrincipalSearchResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_22,
    ),
    principalType: PrincipalType,
    displayName: Schema_String,
    userName: optionalKey(Schema_String),
    description: optionalKey(Schema_String),
  }).annotate({ identifier: "PrincipalSearchResult" }),
);

export type PrincipalSearchResult = {
  readonly principalId: typeof Schema_String.Type;
  readonly principalType: PrincipalType;
  readonly displayName: typeof Schema_String.Type;
  readonly userName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const ExperimentEvaluator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_38,
    ),
    ratingScale: optionalKey(RatingScale),
    scoreDirection: optionalKey(ScoreDirection),
  }).annotate({ identifier: "ExperimentEvaluator" }),
);

export type ExperimentEvaluator = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly ratingScale?: RatingScale;
  readonly scoreDirection?: ScoreDirection;
};

export const TargetConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentCoreRuntime: AgentCoreRuntimeTarget,
      }).annotate({ title: "agentCoreRuntime" }),
      Struct({
        httpsEndpoint: HttpsEndpointTarget,
      }).annotate({ title: "httpsEndpoint" }),
      Struct({
        custom: CustomTarget,
      }).annotate({ title: "custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetConfig" }),
);

export type TargetConfig =
  | {
      readonly agentCoreRuntime: AgentCoreRuntimeTarget;
    }
  | {
      readonly httpsEndpoint: HttpsEndpointTarget;
    }
  | {
      readonly custom: CustomTarget;
    };

export const EvaluatorMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_38,
    ),
    average: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    min: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    labelCounts: optionalKey(LabelCountMap),
    scoredCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    passedCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "EvaluatorMetric" }),
);

export type EvaluatorMetric = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly average?: typeof Schema_Number.Type;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
  readonly labelCounts?: LabelCountMap;
  readonly scoredCount?: typeof Schema_Number.Type;
  readonly passedCount?: typeof Schema_Number.Type;
};

export const NotificationTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: NotificationTargetType,
    arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_11,
    ),
    metadata: optionalKey(NotificationTargetMetadata),
  }).annotate({ identifier: "NotificationTarget" }),
);

export type NotificationTarget = {
  readonly type: NotificationTargetType;
  readonly arn: typeof Schema_String.Type;
  readonly metadata?: NotificationTargetMetadata;
};

export const AlertStateInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: AlertState,
    transitionedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    contributorSummary: optionalKey(ContributorSummary),
    data: optionalKey(AlertStateData),
  }).annotate({ identifier: "AlertStateInfo" }),
);

export type AlertStateInfo = {
  readonly value: AlertState;
  readonly transitionedAt?: typeof Schema_Date.Type;
  readonly contributorSummary?: ContributorSummary;
  readonly data?: AlertStateData;
};

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identityCenterInstanceArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_35,
        ),
      ),
      crossRegionConfiguration: optionalKey(
        IdentityCenterCrossRegionConfiguration,
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration = {
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
  readonly crossRegionConfiguration?: IdentityCenterCrossRegionConfiguration;
};

export const TargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentCoreRuntime: AgentCoreRuntimeDefinition,
      }).annotate({ title: "agentCoreRuntime" }),
      Struct({
        httpsEndpoint: HttpsEndpointDefinition,
      }).annotate({ title: "httpsEndpoint" }),
      Struct({
        custom: Unit,
      }).annotate({ title: "custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetDefinition" }),
);

export type TargetDefinition =
  | {
      readonly agentCoreRuntime: AgentCoreRuntimeDefinition;
    }
  | {
      readonly httpsEndpoint: HttpsEndpointDefinition;
    }
  | {
      readonly custom: Unit;
    };

export const OperationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(OperationIdentifierSet).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "OperationDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OperationDetails = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<OperationIdentifierSet>>
>;

export const IntelligenceNotificationTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: IntelligenceNotificationTargetType,
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_11,
      ),
      metadata: optionalKey(IntelligenceNotificationTargetMetadata),
    }).annotate({ identifier: "IntelligenceNotificationTarget" }),
);

export type IntelligenceNotificationTarget = {
  readonly type: IntelligenceNotificationTargetType;
  readonly arn: typeof Schema_String.Type;
  readonly metadata?: IntelligenceNotificationTargetMetadata;
};

export const CaseTurn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    traceId: optionalKey(Schema_String.check(schemaPattern_42)),
    input: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(262144),
      ),
    ),
    output: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(262144),
      ),
    ),
    truncated: optionalKey(
      Schema_Array(TruncatedField).check(
        isMaxLength(2),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "CaseTurn" }),
);

export type CaseTurn = {
  readonly traceId?: typeof Schema_String.Type;
  readonly input?: typeof Schema_String.Type;
  readonly output?: typeof Schema_String.Type;
  readonly truncated?: ReadonlyArray<TruncatedField>;
};

export const TraceAttributeStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: TraceAttributeName,
    version: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    distinct: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    valuesHash: Schema_String.check(schemaPattern_36),
    values: Schema_Array(TraceAttributeValue).check(isMaxLength(10)),
  }).annotate({ identifier: "TraceAttributeStats" }),
);

export type TraceAttributeStats = {
  readonly name: TraceAttributeName;
  readonly version: typeof Schema_Number.Type;
  readonly distinct: typeof Schema_Number.Type;
  readonly valuesHash: typeof Schema_String.Type;
  readonly values: ReadonlyArray<TraceAttributeValue>;
};

export const TraceMetricStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: TraceMetricName,
    version: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    count: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    mean: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    p50: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    p90: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TraceMetricStats" }),
);

export type TraceMetricStats = {
  readonly name: TraceMetricName;
  readonly version: typeof Schema_Number.Type;
  readonly count: typeof Schema_Number.Type;
  readonly mean?: typeof Schema_Number.Type;
  readonly p50?: typeof Schema_Number.Type;
  readonly p90?: typeof Schema_Number.Type;
};

export const RunMetric = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        passRate: Unit,
      }).annotate({ title: "passRate" }),
      Struct({
        notScoredRate: Unit,
      }).annotate({ title: "notScoredRate" }),
      Struct({
        evaluatorAverage: EvaluatorRef,
      }).annotate({ title: "evaluatorAverage" }),
      Struct({
        regressedCases: Unit,
      }).annotate({ title: "regressedCases" }),
      Struct({
        fixedCases: Unit,
      }).annotate({ title: "fixedCases" }),
      Struct({
        regressedScores: Unit,
      }).annotate({ title: "regressedScores" }),
      Struct({
        unpairedCaseRate: Unit,
      }).annotate({ title: "unpairedCaseRate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RunMetric" }),
);

export type RunMetric =
  | {
      readonly passRate: Unit;
    }
  | {
      readonly notScoredRate: Unit;
    }
  | {
      readonly evaluatorAverage: EvaluatorRef;
    }
  | {
      readonly regressedCases: Unit;
    }
  | {
      readonly fixedCases: Unit;
    }
  | {
      readonly regressedScores: Unit;
    }
  | {
      readonly unpairedCaseRate: Unit;
    };

export const RowScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    operator: RowScopeOperator,
    values: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(
      isMinLength(1),
      isMaxLength(100),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "RowScope" }),
);

export type RowScope = {
  readonly field: typeof Schema_String.Type;
  readonly operator: RowScopeOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const AlertRuleQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    language: QueryLanguage,
    expression: Schema_String.check(isMinLength(1), isMaxCodePoints(10000)),
  }).annotate({ identifier: "AlertRuleQuery" }),
);

export type AlertRuleQuery = {
  readonly language: QueryLanguage;
  readonly expression: typeof Schema_String.Type;
};

export const AlertCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    thresholdMode: optionalKey(ThresholdMode),
    thresholdField: optionalKey(Schema_String.check(isMaxCodePoints(256))),
    comparator: optionalKey(Comparator),
    warningThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    criticalThreshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AlertCondition" }),
);

export type AlertCondition = {
  readonly thresholdMode?: ThresholdMode;
  readonly thresholdField?: typeof Schema_String.Type;
  readonly comparator?: Comparator;
  readonly warningThreshold?: typeof Schema_Number.Type;
  readonly criticalThreshold?: typeof Schema_Number.Type;
};

export const SliPeriodCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparator: Comparator,
    threshold: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SliPeriodCondition" }),
);

export type SliPeriodCondition = {
  readonly comparator: Comparator;
  readonly threshold: typeof Schema_Number.Type;
};

export const SloAlertCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        burnRate: SloBurnRateCondition,
      }).annotate({ title: "burnRate" }),
      Struct({
        errorBudget: SloErrorBudgetCondition,
      }).annotate({ title: "errorBudget" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SloAlertCondition" }),
);

export type SloAlertCondition =
  | {
      readonly burnRate: SloBurnRateCondition;
    }
  | {
      readonly errorBudget: SloErrorBudgetCondition;
    };

export const SloCalendarWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    unit: SloCalendarUnit,
    weekStartDay: optionalKey(SloWeekDay),
    timeZone: optionalKey(Schema_String),
  }).annotate({ identifier: "SloCalendarWindow" }),
);

export type SloCalendarWindow = {
  readonly unit: SloCalendarUnit;
  readonly weekStartDay?: SloWeekDay;
  readonly timeZone?: typeof Schema_String.Type;
};

export const MetricMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    preferredStat: optionalKey(Schema_String),
    metricType: optionalKey(Schema_String),
    attributes: optionalKey(MetadataAttributeMap),
    semantics: optionalKey(MetricSemantics),
    aggregationTemporality: optionalKey(MetricAggregationTemporality),
    monotonicity: optionalKey(MetricMonotonicity),
    operations: optionalKey(
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMinLength(0), isMaxLength(50)),
    ),
  }).annotate({ identifier: "MetricMetadata" }),
);

export type MetricMetadata = {
  readonly name?: typeof Schema_String.Type;
  readonly preferredStat?: typeof Schema_String.Type;
  readonly metricType?: typeof Schema_String.Type;
  readonly attributes?: MetadataAttributeMap;
  readonly semantics?: MetricSemantics;
  readonly aggregationTemporality?: MetricAggregationTemporality;
  readonly monotonicity?: MetricMonotonicity;
  readonly operations?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(LogMetadataAttributeMap),
  }).annotate({ identifier: "LogMetadata" }),
);

export type LogMetadata = {
  readonly attributes?: LogMetadataAttributeMap;
};

export const TraceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(TraceMetadataAttributeMap),
  }).annotate({ identifier: "TraceMetadata" }),
);

export type TraceMetadata = {
  readonly attributes?: TraceMetadataAttributeMap;
};

export const ProfileMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributes: optionalKey(ProfileMetadataAttributeMap),
  }).annotate({ identifier: "ProfileMetadata" }),
);

export type ProfileMetadata = {
  readonly attributes?: ProfileMetadataAttributeMap;
};

export const EdgeProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocol: optionalKey(Schema_String),
    sourcePort: optionalKey(Schema_String),
    destinationPort: optionalKey(Schema_String),
    blocked: optionalKey(Schema_Boolean),
    errorCode: optionalKey(Schema_String),
    httpStatusCode: optionalKey(Schema_String),
    httpMethod: optionalKey(Schema_String),
    serviceInitiated: optionalKey(Schema_Boolean),
    trafficStats: optionalKey(EdgeTrafficStats),
  }).annotate({ identifier: "EdgeProperties" }),
);

export type EdgeProperties = {
  readonly protocol?: typeof Schema_String.Type;
  readonly sourcePort?: typeof Schema_String.Type;
  readonly destinationPort?: typeof Schema_String.Type;
  readonly blocked?: typeof Schema_Boolean.Type;
  readonly errorCode?: typeof Schema_String.Type;
  readonly httpStatusCode?: typeof Schema_String.Type;
  readonly httpMethod?: typeof Schema_String.Type;
  readonly serviceInitiated?: typeof Schema_Boolean.Type;
  readonly trafficStats?: EdgeTrafficStats;
};

export const ScoringError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: ScoringErrorCode,
  }).annotate({ identifier: "ScoringError" }),
);

export type ScoringError = {
  readonly code: ScoringErrorCode;
};

export const EvaluatorCriterion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_38,
    ),
    threshold: RuleThreshold,
  }).annotate({ identifier: "EvaluatorCriterion" }),
);

export type EvaluatorCriterion = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly threshold: RuleThreshold;
};

export const ControlBound = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minDelta: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    mode: DeltaMode,
  }).annotate({ identifier: "ControlBound" }),
);

export type ControlBound = {
  readonly minDelta: typeof Schema_Number.Type;
  readonly mode: DeltaMode;
};

export const SloErrorBudget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    unit: SloBudgetUnit,
    total: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    consumed: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SloErrorBudget" }),
);

export type SloErrorBudget = {
  readonly unit: SloBudgetUnit;
  readonly total?: typeof Schema_Number.Type;
  readonly consumed?: typeof Schema_Number.Type;
};

export const MetricEvidenceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    signalLoss: optionalKey(MetricSignalLoss),
    signalOnset: optionalKey(MetricSignalOnset),
    countDrop: optionalKey(MetricCountDrop),
  }).annotate({ identifier: "MetricEvidenceDetails", format: "password" }),
);

export type MetricEvidenceDetails = {
  readonly signalLoss?: MetricSignalLoss;
  readonly signalOnset?: MetricSignalOnset;
  readonly countDrop?: MetricCountDrop;
};

export const CreateOmniDashboardOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    omniDashboard: OmniDashboard,
  }),
);

export type CreateOmniDashboardOutput = {
  readonly omniDashboard: OmniDashboard;
};

export const GetOmniDashboardOutput = CreateOmniDashboardOutput;

export type GetOmniDashboardOutput = {
  readonly omniDashboard: OmniDashboard;
};

export const UpdateOmniDashboardOutput = CreateOmniDashboardOutput;

export type UpdateOmniDashboardOutput = {
  readonly omniDashboard: OmniDashboard;
};

export const ListOmniDashboardsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(OmniDashboardSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListOmniDashboardsOutput = {
  readonly items: ReadonlyArray<OmniDashboardSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListViewsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ViewSummary),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListViewsResponse = {
  readonly items: ReadonlyArray<ViewSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AccessGrantSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    grantId: Schema_String.check(schemaPattern),
    grantArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    domainId: Schema_String.check(schemaPattern_5),
    principal: AccessGrantPrincipal,
    permission: AccessGrantPermission,
    grantType: AccessGrantType,
    spaceId: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "AccessGrantSummary" }),
);

export type AccessGrantSummary = {
  readonly grantId: typeof Schema_String.Type;
  readonly grantArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly principal: AccessGrantPrincipal;
  readonly permission: AccessGrantPermission;
  readonly grantType: AccessGrantType;
  readonly spaceId: typeof Schema_String.Type;
};

export const CreateDomainAccessGrantForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern_5),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      principal: OrganizationAccessGrantPrincipal,
      permission: OrganizationGrantPermission,
      tags: optionalKey(TagMap),
      clientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    }),
  );

export type CreateDomainAccessGrantForOrganizationInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly principal: OrganizationAccessGrantPrincipal;
  readonly permission: OrganizationGrantPermission;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const OrganizationAccessGrant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    grantId: Schema_String.check(schemaPattern),
    grantArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    domainId: Schema_String.check(schemaPattern_5),
    principal: OrganizationAccessGrantPrincipal,
    permission: OrganizationGrantPermission,
    grantType: AccessGrantType,
    createdBy: Schema_String,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "OrganizationAccessGrant" }),
);

export type OrganizationAccessGrant = {
  readonly grantId: typeof Schema_String.Type;
  readonly grantArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly principal: OrganizationAccessGrantPrincipal;
  readonly permission: OrganizationGrantPermission;
  readonly grantType: AccessGrantType;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const OrganizationAccessGrantSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      grantId: Schema_String.check(schemaPattern),
      grantArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
      name: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_6,
        ),
      ),
      domainId: Schema_String.check(schemaPattern_5),
      principal: OrganizationAccessGrantPrincipal,
      permission: OrganizationGrantPermission,
      grantType: AccessGrantType,
      createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
      updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    }).annotate({ identifier: "OrganizationAccessGrantSummary" }),
);

export type OrganizationAccessGrantSummary = {
  readonly grantId: typeof Schema_String.Type;
  readonly grantArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly principal: OrganizationAccessGrantPrincipal;
  readonly permission: OrganizationGrantPermission;
  readonly grantType: AccessGrantType;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const CreateAccessProfileOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessProfile: AccessProfile,
  }),
);

export type CreateAccessProfileOutput = {
  readonly accessProfile: AccessProfile;
};

export const GetAccessProfileOutput = CreateAccessProfileOutput;

export type GetAccessProfileOutput = {
  readonly accessProfile: AccessProfile;
};

export const UpdateAccessProfileOutput = CreateAccessProfileOutput;

export type UpdateAccessProfileOutput = {
  readonly accessProfile: AccessProfile;
};

export const ListAccessProfilesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(AccessProfileSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAccessProfilesOutput = {
  readonly items: ReadonlyArray<AccessProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDomainsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(DomainSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListDomainsOutput = {
  readonly items: ReadonlyArray<DomainSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateExperimentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
    experimentConfig: optionalKey(ExperimentConfig),
    baselineRunId: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
    ),
  }),
);

export type UpdateExperimentInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly experimentConfig?: ExperimentConfig;
  readonly baselineRunId?: typeof Schema_String.Type;
};

export const CreateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationType: IntegrationType,
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    credential: optionalKey(IntegrationCredential),
    integrationAttributes: optionalKey(StringMap),
    roleArn: optionalKey(Schema_String),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateIntegrationInput = {
  readonly integrationType: IntegrationType;
  readonly name: typeof Schema_String.Type;
  readonly credential?: IntegrationCredential;
  readonly integrationAttributes?: StringMap;
  readonly roleArn?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: IntegrationIdentifier,
    credential: optionalKey(IntegrationCredential),
    integrationAttributes: optionalKey(StringMap),
    roleArn: optionalKey(Schema_String),
  }),
);

export type UpdateIntegrationInput = {
  readonly identifier: IntegrationIdentifier;
  readonly credential?: IntegrationCredential;
  readonly integrationAttributes?: StringMap;
  readonly roleArn?: typeof Schema_String.Type;
};

export const CreateIntegrationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integration: Integration,
  }),
);

export type CreateIntegrationOutput = {
  readonly integration: Integration;
};

export const GetIntegrationOutput = CreateIntegrationOutput;

export type GetIntegrationOutput = {
  readonly integration: Integration;
};

export const ListIntegrationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(Integration),
    nextToken: optionalKey(Schema_String),
  }),
);

export type ListIntegrationsOutput = {
  readonly items: ReadonlyArray<Integration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateIntegrationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integration: optionalKey(Integration),
  }),
);

export type UpdateIntegrationOutput = {
  readonly integration?: Integration;
};

export const CreateProvisioningRolesForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainId: Schema_String.check(schemaPattern_5),
      targetAccountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_18,
      ),
      spaceDataAccessRoleConfiguration: optionalKey(
        SpaceDataAccessRoleConfiguration,
      ),
      agentCoreEvaluationRoleConfiguration: optionalKey(
        AgentCoreEvaluationRoleConfiguration,
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    }),
  );

export type CreateProvisioningRolesForOrganizationInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly targetAccountId: typeof Schema_String.Type;
  readonly spaceDataAccessRoleConfiguration?: SpaceDataAccessRoleConfiguration;
  readonly agentCoreEvaluationRoleConfiguration?: AgentCoreEvaluationRoleConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(64),
      schemaPattern_12,
    ),
    domainId: Schema_String.check(schemaPattern_5),
    identityCenterConfiguration: optionalKey(SpaceIdentityCenterConfiguration),
    dataAccessRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    agentCoreEvaluationRoleArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateSpaceInput = {
  readonly name: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly identityCenterConfiguration?: SpaceIdentityCenterConfiguration;
  readonly dataAccessRoleArn: typeof Schema_String.Type;
  readonly agentCoreEvaluationRoleArn?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    identityCenterConfiguration: optionalKey(SpaceIdentityCenterConfiguration),
    name: optionalKey(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(64),
        schemaPattern_12,
      ),
    ),
    agentCoreEvaluationRoleArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateSpaceInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly identityCenterConfiguration?: SpaceIdentityCenterConfiguration;
  readonly name?: typeof Schema_String.Type;
  readonly agentCoreEvaluationRoleArn?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const Space = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    name: Schema_String,
    spaceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    domainArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    region: Schema_String,
    identityCenterConfiguration: optionalKey(SpaceIdentityCenterConfiguration),
    ownerAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    dataAccessRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    agentCoreEvaluationRoleArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    status: SpaceStatus,
    statusReason: optionalKey(Schema_String),
    encryptionConfiguration: optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "Space" }),
);

export type Space = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly spaceArn: typeof Schema_String.Type;
  readonly domainArn?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly identityCenterConfiguration?: SpaceIdentityCenterConfiguration;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly dataAccessRoleArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly agentCoreEvaluationRoleArn?: typeof Schema_String.Type;
  readonly status: SpaceStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const ListSpacesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(SpaceSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListSpacesOutput = {
  readonly items: ReadonlyArray<SpaceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSpacesForOrganizationOutput = ListSpacesOutput;

export type ListSpacesForOrganizationOutput = {
  readonly items: ReadonlyArray<SpaceSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RelatedChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    changeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_24,
    ),
    changedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    type: RelatedChangeType,
    source: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    summary: Schema_String.annotate({ format: "password" }),
    node: ObservationNode,
  }).annotate({ identifier: "RelatedChange" }),
);

export type RelatedChange = {
  readonly changeId: typeof Schema_String.Type;
  readonly changedAt: typeof Schema_Date.Type;
  readonly type: RelatedChangeType;
  readonly source: typeof Schema_String.Type;
  readonly summary: typeof Schema_String.Type;
  readonly node: ObservationNode;
};

export const GetContextGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeFilters: optionalKey(NodeFilters),
    edgeFilters: optionalKey(EdgeFilters),
    startTime: Schema_Date.annotate({ expected: "a valid Date" }),
    endTime: Schema_Date.annotate({ expected: "a valid Date" }),
    depth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(3).annotate({
          expected: "a value less than or equal to 3",
        }),
      ),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    maxEdgesPerNode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    includeMetadata: optionalKey(Schema_Boolean),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type GetContextGraphInput = {
  readonly nodeFilters?: NodeFilters;
  readonly edgeFilters?: EdgeFilters;
  readonly startTime: typeof Schema_Date.Type;
  readonly endTime: typeof Schema_Date.Type;
  readonly depth?: typeof Schema_Number.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly maxEdgesPerNode?: typeof Schema_Number.Type;
  readonly includeMetadata?: typeof Schema_Boolean.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetTelemetryQueryResultsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: QueryStatus,
      rows: optionalKey(Schema_Array(Row)),
      nextToken: optionalKey(Schema_String),
      statistics: optionalKey(QueryStatistics),
    }),
  );

export type GetTelemetryQueryResultsResponse = {
  readonly status: QueryStatus;
  readonly rows?: ReadonlyArray<Row>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly statistics?: QueryStatistics;
};

export const ListAlertsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    filterCriteria: optionalKey(AlertFilterCriteria),
    sortBy: optionalKey(AlertSortField),
    sortOrder: optionalKey(AlertSortOrder),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAlertsInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly filterCriteria?: AlertFilterCriteria;
  readonly sortBy?: AlertSortField;
  readonly sortOrder?: AlertSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListObservationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(ObservationFilters),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    observationIds: optionalKey(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_24,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type ListObservationsInput = {
  readonly filters?: ObservationFilters;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly observationIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListOmniSlosInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    filterCriteria: optionalKey(SloFilterCriteria),
    sortBy: optionalKey(SloSortField),
    sortOrder: optionalKey(SloSortOrder),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListOmniSlosInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly filterCriteria?: SloFilterCriteria;
  readonly sortBy?: SloSortField;
  readonly sortOrder?: SloSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const SloReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    state: SloReportState,
    measuredAt: Schema_Date.annotate({ expected: "a valid Date" }),
    attainment: optionalKey(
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
    errorBudgetConsumedRatio: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    burnRate: optionalKey(SloReportBurnRate),
  }).annotate({ identifier: "SloReport" }),
);

export type SloReport = {
  readonly sloId: typeof Schema_String.Type;
  readonly state: SloReportState;
  readonly measuredAt: typeof Schema_Date.Type;
  readonly attainment?: typeof Schema_Number.Type;
  readonly errorBudgetConsumedRatio?: typeof Schema_Number.Type;
  readonly burnRate?: SloReportBurnRate;
};

export const PutExperimentRunResultsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      experimentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_3,
      ),
      runId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
      caseWrites: Schema_Array(CaseWriteResult).check(isMaxLength(25)),
      runCreated: Schema_Boolean,
    }),
);

export type PutExperimentRunResultsOutput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
  readonly caseWrites: ReadonlyArray<CaseWriteResult>;
  readonly runCreated: typeof Schema_Boolean.Type;
};

export const SearchPrincipalsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    results: Schema_Array(PrincipalSearchResult),
    nextToken: optionalKey(Schema_String),
  }),
);

export type SearchPrincipalsOutput = {
  readonly results: ReadonlyArray<PrincipalSearchResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ControlSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        target: TargetConfig,
      }).annotate({ title: "target" }),
      Struct({
        runId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      }).annotate({ title: "runId" }),
      Struct({
        latestPassed: LatestPassedFilter,
      }).annotate({ title: "latestPassed" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ControlSource" }),
);

export type ControlSource =
  | {
      readonly target: TargetConfig;
    }
  | {
      readonly runId: typeof Schema_String.Type;
    }
  | {
      readonly latestPassed: LatestPassedFilter;
    };

export const NotificationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trigger: NotificationTrigger,
    target: NotificationTarget,
  }).annotate({ identifier: "NotificationRule" }),
);

export type NotificationRule = {
  readonly trigger: NotificationTrigger;
  readonly target: NotificationTarget;
};

export const AlertSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    alertId: optionalKey(
      Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
    ),
    spaceId: optionalKey(Schema_String.check(schemaPattern)),
    sloId: optionalKey(
      Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
    ),
    profileId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    notificationStatus: optionalKey(NotificationStatus),
    state: AlertStateInfo,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    alertArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "AlertSummary" }),
);

export type AlertSummary = {
  readonly name: typeof Schema_String.Type;
  readonly alertId?: typeof Schema_String.Type;
  readonly spaceId?: typeof Schema_String.Type;
  readonly sloId?: typeof Schema_String.Type;
  readonly profileId?: typeof Schema_String.Type;
  readonly notificationStatus?: NotificationStatus;
  readonly state: AlertStateInfo;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly alertArn: typeof Schema_String.Type;
};

export const IdentityProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identityCenterConfiguration: optionalKey(IdentityCenterConfiguration),
    }).annotate({ identifier: "IdentityProviderConfiguration" }),
);

export type IdentityProviderConfiguration = {
  readonly identityCenterConfiguration?: IdentityCenterConfiguration;
};

export const ExperimentTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ),
    serviceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_29,
    ),
    environment: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_29,
    ),
    definition: TargetDefinition,
  }).annotate({ identifier: "ExperimentTarget" }),
);

export type ExperimentTarget = {
  readonly name?: typeof Schema_String.Type;
  readonly serviceName: typeof Schema_String.Type;
  readonly environment: typeof Schema_String.Type;
  readonly definition: TargetDefinition;
};

export const IntelligenceNotificationTargetEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targetId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_32,
        ),
      ),
      target: IntelligenceNotificationTarget,
      filter: optionalKey(IntelligenceNotificationFilter),
    }).annotate({ identifier: "IntelligenceNotificationTargetEntry" }),
  );

export type IntelligenceNotificationTargetEntry = {
  readonly targetId?: typeof Schema_String.Type;
  readonly target: IntelligenceNotificationTarget;
  readonly filter?: IntelligenceNotificationFilter;
};

export const RunTraceStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: TraceStatsStatus,
    statusReason: optionalKey(TraceStatsStatusReason),
    casesRead: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    sampled: optionalKey(Schema_Boolean),
    casesWithSpans: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    attributes: optionalKey(
      Schema_Array(TraceAttributeStats).check(isMaxLength(20)),
    ),
    metrics: optionalKey(Schema_Array(TraceMetricStats).check(isMaxLength(20))),
    computedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "RunTraceStats" }),
);

export type RunTraceStats = {
  readonly status: TraceStatsStatus;
  readonly statusReason?: TraceStatsStatusReason;
  readonly casesRead?: typeof Schema_Number.Type;
  readonly sampled?: typeof Schema_Boolean.Type;
  readonly casesWithSpans?: typeof Schema_Number.Type;
  readonly attributes?: ReadonlyArray<TraceAttributeStats>;
  readonly metrics?: ReadonlyArray<TraceMetricStats>;
  readonly computedAt?: typeof Schema_Date.Type;
};

export const ResourceScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: Schema_String,
    resourceArns: optionalKey(
      Schema_Array(Schema_String).check(isMaxLength(5)),
    ),
    tags: optionalKey(ResourceScopeTagMap),
    signalTypes: optionalKey(
      Schema_Array(SignalType).check(
        isMinLength(1),
        isMaxLength(3),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    rowScopeGroups: optionalKey(
      Schema_Array(
        Schema_Array(RowScope).check(isMinLength(1), isMaxLength(20)),
      ).check(isMinLength(1), isMaxLength(20)),
    ),
  }).annotate({ identifier: "ResourceScope" }),
);

export type ResourceScope = {
  readonly resourceType: typeof Schema_String.Type;
  readonly resourceArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: ResourceScopeTagMap;
  readonly signalTypes?: ReadonlyArray<SignalType>;
  readonly rowScopeGroups?: ReadonlyArray<ReadonlyArray<RowScope>>;
};

export const SliEvents = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bad: optionalKey(AlertRuleQuery),
    good: optionalKey(AlertRuleQuery),
    total: AlertRuleQuery,
  }).annotate({ identifier: "SliEvents" }),
);

export type SliEvents = {
  readonly bad?: AlertRuleQuery;
  readonly good?: AlertRuleQuery;
  readonly total: AlertRuleQuery;
};

export const TelemetryRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    query: optionalKey(AlertRuleQuery),
    condition: optionalKey(AlertCondition),
    evaluation: optionalKey(AlertEvaluation),
    noData: optionalKey(NoData),
  }).annotate({ identifier: "TelemetryRule" }),
);

export type TelemetryRule = {
  readonly query?: AlertRuleQuery;
  readonly condition?: AlertCondition;
  readonly evaluation?: AlertEvaluation;
  readonly noData?: NoData;
};

export const SliPeriods = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    periodMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    query: AlertRuleQuery,
    good: optionalKey(SliPeriodCondition),
    bad: optionalKey(SliPeriodCondition),
  }).annotate({ identifier: "SliPeriods" }),
);

export type SliPeriods = {
  readonly periodMinutes?: typeof Schema_Number.Type;
  readonly query: AlertRuleQuery;
  readonly good?: SliPeriodCondition;
  readonly bad?: SliPeriodCondition;
};

export const SloRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sloId: optionalKey(
      Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
    ),
    condition: optionalKey(SloAlertCondition),
    evaluation: optionalKey(AlertEvaluation),
    noData: optionalKey(NoData),
  }).annotate({ identifier: "SloRule" }),
);

export type SloRule = {
  readonly sloId?: typeof Schema_String.Type;
  readonly condition?: SloAlertCondition;
  readonly evaluation?: AlertEvaluation;
  readonly noData?: NoData;
};

export const SloTimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        rolling: SloRollingWindow,
      }).annotate({ title: "rolling" }),
      Struct({
        calendar: SloCalendarWindow,
      }).annotate({ title: "calendar" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SloTimeWindow" }),
);

export type SloTimeWindow =
  | {
      readonly rolling: SloRollingWindow;
    }
  | {
      readonly calendar: SloCalendarWindow;
    };

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metrics: optionalKey(
      Schema_Array(MetricMetadata).check(isMinLength(0), isMaxLength(50)),
    ),
    semantics: optionalKey(NodeSemantics),
    logs: optionalKey(
      Schema_Array(LogMetadata).check(isMinLength(0), isMaxLength(10)),
    ),
    traces: optionalKey(
      Schema_Array(TraceMetadata).check(isMinLength(0), isMaxLength(10)),
    ),
    profiles: optionalKey(
      Schema_Array(ProfileMetadata).check(isMinLength(0), isMaxLength(10)),
    ),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = {
  readonly metrics?: ReadonlyArray<MetricMetadata>;
  readonly semantics?: NodeSemantics;
  readonly logs?: ReadonlyArray<LogMetadata>;
  readonly traces?: ReadonlyArray<TraceMetadata>;
  readonly profiles?: ReadonlyArray<ProfileMetadata>;
};

export const CaseEvaluatorResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_38,
    ),
    score: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    label: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ),
    explanation: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(262144),
      ),
    ),
    explanationTruncated: optionalKey(Schema_Boolean),
    error: optionalKey(ScoringError),
  }).annotate({ identifier: "CaseEvaluatorResult" }),
);

export type CaseEvaluatorResult = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly score?: typeof Schema_Number.Type;
  readonly label?: typeof Schema_String.Type;
  readonly explanation?: typeof Schema_String.Type;
  readonly explanationTruncated?: typeof Schema_Boolean.Type;
  readonly error?: ScoringError;
};

export const CaseCriterion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        evaluator: EvaluatorCriterion,
      }).annotate({ title: "evaluator" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CaseCriterion" }),
);

export type CaseCriterion = {
  readonly evaluator: EvaluatorCriterion;
};

export const GateBound = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        min: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "min" }),
      Struct({
        max: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "max" }),
      Struct({
        vsControl: ControlBound,
      }).annotate({ title: "vsControl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GateBound" }),
);

export type GateBound =
  | {
      readonly min: typeof Schema_Number.Type;
    }
  | {
      readonly max: typeof Schema_Number.Type;
    }
  | {
      readonly vsControl: ControlBound;
    };

export const SloStateTransitionMeasurement = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      attainment: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      errorBudgetConsumedRatio: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      errorBudget: optionalKey(SloErrorBudget),
    }).annotate({ identifier: "SloStateTransitionMeasurement" }),
);

export type SloStateTransitionMeasurement = {
  readonly attainment?: typeof Schema_Number.Type;
  readonly errorBudgetConsumedRatio?: typeof Schema_Number.Type;
  readonly errorBudget?: SloErrorBudget;
};

export const EvidenceDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        log: LogEvidenceDetails,
      }).annotate({ title: "log" }),
      Struct({
        metric: MetricEvidenceDetails,
      }).annotate({ title: "metric" }),
      Struct({
        trace: TraceEvidenceDetails,
      }).annotate({ title: "trace" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvidenceDetails" }),
);

export type EvidenceDetails =
  | {
      readonly log: LogEvidenceDetails;
    }
  | {
      readonly metric: MetricEvidenceDetails;
    }
  | {
      readonly trace: TraceEvidenceDetails;
    };

export const ListAccessGrantsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(AccessGrantSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAccessGrantsOutput = {
  readonly items: ReadonlyArray<AccessGrantSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDomainAccessGrantForOrganizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessGrant: OrganizationAccessGrant,
    }),
  );

export type CreateDomainAccessGrantForOrganizationOutput = {
  readonly accessGrant: OrganizationAccessGrant;
};

export const GetDomainAccessGrantForOrganizationOutput =
  CreateDomainAccessGrantForOrganizationOutput;

export type GetDomainAccessGrantForOrganizationOutput = {
  readonly accessGrant: OrganizationAccessGrant;
};

export const ListDomainAccessGrantsForOrganizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(OrganizationAccessGrantSummary),
      nextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    }),
  );

export type ListDomainAccessGrantsForOrganizationOutput = {
  readonly items: ReadonlyArray<OrganizationAccessGrantSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateSpaceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    space: Space,
  }),
);

export type CreateSpaceOutput = {
  readonly space: Space;
};

export const GetSpaceOutput = CreateSpaceOutput;

export type GetSpaceOutput = {
  readonly space: Space;
};

export const UpdateSpaceOutput = CreateSpaceOutput;

export type UpdateSpaceOutput = {
  readonly space: Space;
};

export const Observation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    observationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_24,
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    title: Schema_String.annotate({ format: "password" }),
    summary: Schema_String.annotate({ format: "password" }),
    severity: ObservationSeverity,
    status: ObservationStatus,
    reasoning: Schema_String.annotate({ format: "password" }),
    anomalies: Schema_Array(Schema_String)
      .annotate({ format: "password" })
      .check(isMinLength(0), isMaxLength(100)),
    affectedNodes: optionalKey(
      Schema_Array(ObservationNode)
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(100)),
    ),
    relatedChanges: optionalKey(
      Schema_Array(RelatedChange)
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(50)),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "Observation" }),
);

export type Observation = {
  readonly observationId: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly summary: typeof Schema_String.Type;
  readonly severity: ObservationSeverity;
  readonly status: ObservationStatus;
  readonly reasoning: typeof Schema_String.Type;
  readonly anomalies: ReadonlyArray<typeof Schema_String.Type>;
  readonly affectedNodes?: ReadonlyArray<ObservationNode>;
  readonly relatedChanges?: ReadonlyArray<RelatedChange>;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const BatchGetOmniSloReportOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reports: Schema_Array(SloReport),
      errors: Schema_Array(SloReportError),
    }),
);

export type BatchGetOmniSloReportOutput = {
  readonly reports: ReadonlyArray<SloReport>;
  readonly errors: ReadonlyArray<SloReportError>;
};

export const ListAlertsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(AlertSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAlertsOutput = {
  readonly items: ReadonlyArray<AlertSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_12,
    ),
    identityProviders: Schema_Array(IdentityProvider).check(
      isMinLength(1),
      isMaxLength(2),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    identityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateDomainInput = {
  readonly name: typeof Schema_String.Type;
  readonly identityProviders: ReadonlyArray<IdentityProvider>;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateDomainForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_12,
      ),
      identityProviders: Schema_Array(IdentityProvider).check(
        isMinLength(1),
        isMaxLength(2),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      identityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
      domainAccessRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      tags: optionalKey(TagMap),
      clientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    }),
  );

export type CreateDomainForOrganizationInput = {
  readonly name: typeof Schema_String.Type;
  readonly identityProviders: ReadonlyArray<IdentityProvider>;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly domainAccessRoleArn: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
    name: optionalKey(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_12,
      ),
    ),
    identityProviders: optionalKey(
      Schema_Array(IdentityProvider).check(
        isMinLength(1),
        isMaxLength(2),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    identityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
  }),
);

export type UpdateDomainInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly identityProviders?: ReadonlyArray<IdentityProvider>;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
};

export const UpdateDomainForOrganizationInput = UpdateDomainInput;

export type UpdateDomainForOrganizationInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly identityProviders?: ReadonlyArray<IdentityProvider>;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
};

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
    domainArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_12,
      ),
    ),
    identityProviders: Schema_Array(IdentityProvider).check(
      isMinLength(1),
      isMaxLength(2),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    identityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
    domainEndpointUrl: Schema_String,
    customEndpointUrls: optionalKey(Schema_Array(Schema_String)),
    identityCenterApplicationArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    region: Schema_String,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    status: DomainStatus,
  }).annotate({ identifier: "Domain" }),
);

export type Domain = {
  readonly domainId: typeof Schema_String.Type;
  readonly domainArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly identityProviders: ReadonlyArray<IdentityProvider>;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly domainEndpointUrl: typeof Schema_String.Type;
  readonly customEndpointUrls?: ReadonlyArray<typeof Schema_String.Type>;
  readonly identityCenterApplicationArn?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly status: DomainStatus;
};

export const OrganizationDomain = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
    domainArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_12,
      ),
    ),
    domainEndpointUrl: Schema_String,
    customEndpointUrls: optionalKey(Schema_Array(Schema_String)),
    organizationId: Schema_String,
    ownerAccountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    identityProviders: Schema_Array(IdentityProvider).check(
      isMinLength(1),
      isMaxLength(2),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    identityProviderConfiguration: optionalKey(IdentityProviderConfiguration),
    identityCenterApplicationArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    region: Schema_String,
    status: DomainStatus,
    domainAccessRoleArn: optionalKey(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "OrganizationDomain" }),
);

export type OrganizationDomain = {
  readonly domainId: typeof Schema_String.Type;
  readonly domainArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly domainEndpointUrl: typeof Schema_String.Type;
  readonly customEndpointUrls?: ReadonlyArray<typeof Schema_String.Type>;
  readonly organizationId: typeof Schema_String.Type;
  readonly ownerAccountId: typeof Schema_String.Type;
  readonly identityProviders: ReadonlyArray<IdentityProvider>;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly identityCenterApplicationArn?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly status: DomainStatus;
  readonly domainAccessRoleArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const CreateExperimentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
    target: ExperimentTarget,
    experimentType: ExperimentType,
    experimentConfig: ExperimentConfig,
    tags: optionalKey(TagMap),
  }),
);

export type CreateExperimentInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly target: ExperimentTarget;
  readonly experimentType: ExperimentType;
  readonly experimentConfig: ExperimentConfig;
  readonly tags?: TagMap;
};

export const GetIntelligenceConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_18,
      ),
      intelligenceEnabled: optionalKey(Schema_Boolean),
      kmsKeyArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
      updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
      notificationTargets: optionalKey(
        Schema_Array(IntelligenceNotificationTargetEntry).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      autoInvestigations: optionalKey(
        Schema_Array(AutoInvestigationEntry).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
    }),
  );

export type GetIntelligenceConfigurationOutput = {
  readonly accountId: typeof Schema_String.Type;
  readonly intelligenceEnabled?: typeof Schema_Boolean.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly notificationTargets?: ReadonlyArray<IntelligenceNotificationTargetEntry>;
  readonly autoInvestigations?: ReadonlyArray<AutoInvestigationEntry>;
};

export const PutIntelligenceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      intelligenceEnabled: optionalKey(Schema_Boolean),
      kmsKeyArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
      removeKmsKey: optionalKey(Schema_Boolean),
      clientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
      notificationTargets: optionalKey(
        Schema_Array(IntelligenceNotificationTargetEntry).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      autoInvestigations: optionalKey(
        Schema_Array(AutoInvestigationEntry).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
    }),
  );

export type PutIntelligenceConfigurationInput = {
  readonly intelligenceEnabled?: typeof Schema_Boolean.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly removeKmsKey?: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly notificationTargets?: ReadonlyArray<IntelligenceNotificationTargetEntry>;
  readonly autoInvestigations?: ReadonlyArray<AutoInvestigationEntry>;
};

export const PutIntelligenceConfigurationOutput =
  GetIntelligenceConfigurationOutput;

export type PutIntelligenceConfigurationOutput = {
  readonly accountId: typeof Schema_String.Type;
  readonly intelligenceEnabled?: typeof Schema_Boolean.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly notificationTargets?: ReadonlyArray<IntelligenceNotificationTargetEntry>;
  readonly autoInvestigations?: ReadonlyArray<AutoInvestigationEntry>;
};

export const ExperimentRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    source: ExperimentRunSource,
    status: ExperimentRunStatus,
    statusReason: optionalKey(ExperimentRunStatusReason),
    producerKind: optionalKey(ProducerKind),
    targetVersion: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    datasetSource: optionalKey(DatasetSourceType),
    datasetId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    datasetName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    datasetVersion: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    ruleName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    ruleContentHash: optionalKey(Schema_String.check(schemaPattern_36)),
    metadata: optionalKey(RunMetadataMap),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
    traceStats: optionalKey(RunTraceStats),
    verdict: optionalKey(Verdict),
    verdictReasonCode: optionalKey(VerdictReasonCode),
    verdictReason: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    passRate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    controlPassRate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    role: RunRole,
    controlRunId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ),
    casesTotal: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    passed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    completedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "ExperimentRunSummary" }),
);

export type ExperimentRunSummary = {
  readonly runId: typeof Schema_String.Type;
  readonly source: ExperimentRunSource;
  readonly status: ExperimentRunStatus;
  readonly statusReason?: ExperimentRunStatusReason;
  readonly producerKind?: ProducerKind;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly datasetSource?: DatasetSourceType;
  readonly datasetId?: typeof Schema_String.Type;
  readonly datasetName?: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
  readonly ruleName?: typeof Schema_String.Type;
  readonly ruleContentHash?: typeof Schema_String.Type;
  readonly metadata?: RunMetadataMap;
  readonly description?: typeof Schema_String.Type;
  readonly traceStats?: RunTraceStats;
  readonly verdict?: Verdict;
  readonly verdictReasonCode?: VerdictReasonCode;
  readonly verdictReason?: typeof Schema_String.Type;
  readonly passRate?: typeof Schema_Number.Type;
  readonly controlPassRate?: typeof Schema_Number.Type;
  readonly role: RunRole;
  readonly controlRunId?: typeof Schema_String.Type;
  readonly casesTotal?: typeof Schema_Number.Type;
  readonly passed?: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly completedAt?: typeof Schema_Date.Type;
};

export const ScopedActions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actions: Schema_Array(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(256),
        schemaPattern_27,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
    resources: optionalKey(Schema_Array(ResourceScope).check(isMaxLength(10))),
    contextConditions: optionalKey(ContextConditionsMap),
  }).annotate({ identifier: "ScopedActions" }),
);

export type ScopedActions = {
  readonly actions: ReadonlyArray<typeof Schema_String.Type>;
  readonly resources?: ReadonlyArray<ResourceScope>;
  readonly contextConditions?: ContextConditionsMap;
};

export const Sli = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        events: SliEvents,
      }).annotate({ title: "events" }),
      Struct({
        periods: SliPeriods,
      }).annotate({ title: "periods" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Sli" }),
);

export type Sli =
  | {
      readonly events: SliEvents;
    }
  | {
      readonly periods: SliPeriods;
    };

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        telemetryRule: TelemetryRule,
      }).annotate({ title: "telemetryRule" }),
      Struct({
        sloRule: SloRule,
      }).annotate({ title: "sloRule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Rule" }),
);

export type Rule =
  | {
      readonly telemetryRule: TelemetryRule;
    }
  | {
      readonly sloRule: SloRule;
    };

export const SloObjective = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    target: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    warningBudgetConsumedRatio: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    timeWindow: SloTimeWindow,
  }).annotate({ identifier: "SloObjective" }),
);

export type SloObjective = {
  readonly target: typeof Schema_Number.Type;
  readonly warningBudgetConsumedRatio?: typeof Schema_Number.Type;
  readonly timeWindow: SloTimeWindow;
};

export const Edge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    edgeId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    from: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    to: optionalKey(Schema_String.check(isMinLength(1), isMaxCodePoints(256))),
    edgeType: optionalKey(EdgeType),
    operations: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    edgeProperties: optionalKey(EdgeProperties),
    telemetryAttributes: optionalKey(ContextGraphAttributeMap),
    signalTypes: optionalKey(
      Schema_Array(Signal).check(isMinLength(0), isMaxLength(6)),
    ),
    sources: optionalKey(
      Schema_Array(Source).check(isMinLength(0), isMaxLength(20)),
    ),
    metadata: optionalKey(Metadata),
    firstObservedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    lastObservedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "Edge" }),
);

export type Edge = {
  readonly edgeId?: typeof Schema_String.Type;
  readonly from?: typeof Schema_String.Type;
  readonly to?: typeof Schema_String.Type;
  readonly edgeType?: EdgeType;
  readonly operations?: ReadonlyArray<typeof Schema_String.Type>;
  readonly edgeProperties?: EdgeProperties;
  readonly telemetryAttributes?: ContextGraphAttributeMap;
  readonly signalTypes?: ReadonlyArray<Signal>;
  readonly sources?: ReadonlyArray<Source>;
  readonly metadata?: Metadata;
  readonly firstObservedAt?: typeof Schema_Date.Type;
  readonly lastObservedAt?: typeof Schema_Date.Type;
};

export const ExperimentCaseResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_37,
    ),
    sessionId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ),
    executionStatus: CaseExecutionStatus,
    statusReason: optionalKey(CaseStatusReason),
    turns: optionalKey(Schema_Array(CaseTurn).check(isMaxLength(50))),
    evaluators: optionalKey(
      Schema_Array(CaseEvaluatorResult).check(isMaxLength(20)),
    ),
  }).annotate({ identifier: "ExperimentCaseResult" }),
);

export type ExperimentCaseResult = {
  readonly caseId: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly executionStatus: CaseExecutionStatus;
  readonly statusReason?: CaseStatusReason;
  readonly turns?: ReadonlyArray<CaseTurn>;
  readonly evaluators?: ReadonlyArray<CaseEvaluatorResult>;
};

export const VerdictCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metric: RunMetric,
    bound: optionalKey(GateBound),
    observed: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    controlObserved: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    delta: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    passed: Schema_Boolean,
    decisive: Schema_Boolean,
    observedByEvaluator: optionalKey(
      Schema_Array(EvaluatorCount).check(isMaxLength(20)),
    ),
  }).annotate({ identifier: "VerdictCheck" }),
);

export type VerdictCheck = {
  readonly metric: RunMetric;
  readonly bound?: GateBound;
  readonly observed?: typeof Schema_Number.Type;
  readonly controlObserved?: typeof Schema_Number.Type;
  readonly delta?: typeof Schema_Number.Type;
  readonly passed: typeof Schema_Boolean.Type;
  readonly decisive: typeof Schema_Boolean.Type;
  readonly observedByEvaluator?: ReadonlyArray<EvaluatorCount>;
};

export const RunGate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metric: RunMetric,
    bound: optionalKey(GateBound),
  }).annotate({ identifier: "RunGate" }),
);

export type RunGate = {
  readonly metric: RunMetric;
  readonly bound?: GateBound;
};

export const SloStateInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: SloState,
    noDataReason: optionalKey(Schema_String),
    transitionedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    stateTransitionMeasurement: optionalKey(SloStateTransitionMeasurement),
  }).annotate({ identifier: "SloStateInfo" }),
);

export type SloStateInfo = {
  readonly value: SloState;
  readonly noDataReason?: typeof Schema_String.Type;
  readonly transitionedAt?: typeof Schema_Date.Type;
  readonly stateTransitionMeasurement?: SloStateTransitionMeasurement;
};

export const Evidence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    endedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    measurement: optionalKey(EvidenceMeasurement),
    detector: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    source: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    sampledFraction: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    topContributors: optionalKey(
      Schema_Array(TopContributor)
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(10)),
    ),
    omittedContributors: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    telemetrySamples: optionalKey(
      Schema_Array(TelemetrySample)
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(5)),
    ),
    signalDetails: optionalKey(EvidenceDetails),
  }).annotate({ identifier: "Evidence", format: "password" }),
);

export type Evidence = {
  readonly startedAt?: typeof Schema_Date.Type;
  readonly endedAt?: typeof Schema_Date.Type;
  readonly measurement?: EvidenceMeasurement;
  readonly detector?: typeof Schema_String.Type;
  readonly source?: typeof Schema_String.Type;
  readonly sampledFraction?: typeof Schema_Number.Type;
  readonly topContributors?: ReadonlyArray<TopContributor>;
  readonly omittedContributors?: typeof Schema_Number.Type;
  readonly telemetrySamples?: ReadonlyArray<TelemetrySample>;
  readonly signalDetails?: EvidenceDetails;
};

export const ListObservationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(Observation).check(isMinLength(0), isMaxLength(100)),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListObservationsOutput = {
  readonly items: ReadonlyArray<Observation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDomainOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domain: Domain,
  }),
);

export type CreateDomainOutput = {
  readonly domain: Domain;
};

export const GetDomainOutput = CreateDomainOutput;

export type GetDomainOutput = {
  readonly domain: Domain;
};

export const UpdateDomainOutput = CreateDomainOutput;

export type UpdateDomainOutput = {
  readonly domain: Domain;
};

export const CreateDomainForOrganizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationDomain: OrganizationDomain,
    }),
  );

export type CreateDomainForOrganizationOutput = {
  readonly organizationDomain: OrganizationDomain;
};

export const GetDomainForOrganizationOutput = CreateDomainForOrganizationOutput;

export type GetDomainForOrganizationOutput = {
  readonly organizationDomain: OrganizationDomain;
};

export const UpdateDomainForOrganizationOutput =
  CreateDomainForOrganizationOutput;

export type UpdateDomainForOrganizationOutput = {
  readonly organizationDomain: OrganizationDomain;
};

export const ListExperimentRunsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ExperimentRunSummary).check(isMaxLength(100)),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListExperimentRunsOutput = {
  readonly items: ReadonlyArray<ExperimentRunSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ExperimentDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    experimentArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_30,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
    target: ExperimentTarget,
    experimentType: ExperimentType,
    experimentConfig: ExperimentConfig,
    runCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    targetRunCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    latestRun: optionalKey(ExperimentRunSummary),
    baselineRunId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "ExperimentDetails" }),
);

export type ExperimentDetails = {
  readonly experimentId: typeof Schema_String.Type;
  readonly experimentArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly target: ExperimentTarget;
  readonly experimentType: ExperimentType;
  readonly experimentConfig: ExperimentConfig;
  readonly runCount: typeof Schema_Number.Type;
  readonly targetRunCount: typeof Schema_Number.Type;
  readonly latestRun?: ExperimentRunSummary;
  readonly baselineRunId?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const ExperimentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    experimentArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_30,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
    ),
    target: ExperimentTarget,
    experimentType: ExperimentType,
    experimentConfig: ExperimentConfig,
    runCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    targetRunCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    latestRun: optionalKey(ExperimentRunSummary),
    baselineRunId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "ExperimentSummary" }),
);

export type ExperimentSummary = {
  readonly experimentId: typeof Schema_String.Type;
  readonly experimentArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly target: ExperimentTarget;
  readonly experimentType: ExperimentType;
  readonly experimentConfig: ExperimentConfig;
  readonly runCount: typeof Schema_Number.Type;
  readonly targetRunCount: typeof Schema_Number.Type;
  readonly latestRun?: ExperimentRunSummary;
  readonly baselineRunId?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
};

export const CreateAccessGrantInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainId: Schema_String.check(schemaPattern_5),
    spaceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    principal: AccessGrantPrincipal,
    permission: AccessGrantPermission,
    scopedActions: optionalKey(
      Schema_Array(ScopedActions).check(isMaxLength(20)),
    ),
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateAccessGrantInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly principal: AccessGrantPrincipal;
  readonly permission: AccessGrantPermission;
  readonly scopedActions?: ReadonlyArray<ScopedActions>;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const AccessGrant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    grantId: Schema_String.check(schemaPattern),
    grantArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    domainId: Schema_String.check(schemaPattern_5),
    principal: AccessGrantPrincipal,
    permission: AccessGrantPermission,
    grantType: AccessGrantType,
    createdBy: Schema_String,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    spaceId: Schema_String.check(schemaPattern),
    scopedActions: optionalKey(
      Schema_Array(ScopedActions).check(isMaxLength(20)),
    ),
  }).annotate({ identifier: "AccessGrant" }),
);

export type AccessGrant = {
  readonly grantId: typeof Schema_String.Type;
  readonly grantArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly principal: AccessGrantPrincipal;
  readonly permission: AccessGrantPermission;
  readonly grantType: AccessGrantType;
  readonly createdBy: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly spaceId: typeof Schema_String.Type;
  readonly scopedActions?: ReadonlyArray<ScopedActions>;
};

export const CreateAlertInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    profileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    rule: Rule,
    notificationsEnabled: optionalKey(Schema_Boolean),
    tags: optionalKey(TagMap),
    notificationRules: optionalKey(
      Schema_Array(NotificationRule).check(isMinLength(0), isMaxLength(5)),
    ),
    clientToken: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    ),
  }),
);

export type CreateAlertInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule: Rule;
  readonly notificationsEnabled?: typeof Schema_Boolean.Type;
  readonly tags?: TagMap;
  readonly notificationRules?: ReadonlyArray<NotificationRule>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateAlertInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    alertId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    profileId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    ),
    description: optionalKey(Schema_String.check(isMaxCodePoints(1024))),
    rule: optionalKey(Rule),
    notificationsEnabled: optionalKey(Schema_Boolean),
    notificationRules: optionalKey(
      Schema_Array(NotificationRule).check(isMinLength(0), isMaxLength(5)),
    ),
  }),
);

export type UpdateAlertInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly alertId: typeof Schema_String.Type;
  readonly profileId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule?: Rule;
  readonly notificationsEnabled?: typeof Schema_Boolean.Type;
  readonly notificationRules?: ReadonlyArray<NotificationRule>;
};

export const Alert = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    alertId: optionalKey(
      Schema_String.check(
        isMinCodePoints(32),
        isMaxCodePoints(32),
        schemaPattern_2,
      ),
    ),
    description: optionalKey(Schema_String),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    spaceId: optionalKey(Schema_String.check(schemaPattern)),
    profileId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ),
    rule: Rule,
    notificationStatus: optionalKey(NotificationStatus),
    state: optionalKey(AlertStateInfo),
    notificationRules: optionalKey(
      Schema_Array(NotificationRule).check(isMinLength(0), isMaxLength(5)),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    alertArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "Alert" }),
);

export type Alert = {
  readonly name: typeof Schema_String.Type;
  readonly alertId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly spaceId?: typeof Schema_String.Type;
  readonly profileId?: typeof Schema_String.Type;
  readonly rule: Rule;
  readonly notificationStatus?: NotificationStatus;
  readonly state?: AlertStateInfo;
  readonly notificationRules?: ReadonlyArray<NotificationRule>;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly alertArn: typeof Schema_String.Type;
};

export const CreateOmniSloInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_17,
      ),
    ),
    serviceAttributes: SloServiceAttributes,
    sli: Sli,
    objective: SloObjective,
    tags: optionalKey(TagMap),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
  }),
);

export type CreateOmniSloInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly serviceAttributes: SloServiceAttributes;
  readonly sli: Sli;
  readonly objective: SloObjective;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateOmniSloInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(schemaPattern),
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    ),
    description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_17,
      ),
    ),
    serviceAttributes: optionalKey(SloServiceAttributes),
    sli: optionalKey(Sli),
    objective: optionalKey(SloObjective),
  }),
);

export type UpdateOmniSloInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly sloId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly serviceAttributes?: SloServiceAttributes;
  readonly sli?: Sli;
  readonly objective?: SloObjective;
};

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodeId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    nodeType: optionalKey(NodeType),
    name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    ),
    alternateNames: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
    tags: optionalKey(IntelligenceTagMap),
    nodeProperties: optionalKey(NodeProperties),
    telemetryAttributes: optionalKey(ContextGraphAttributeMap),
    operationDetails: optionalKey(OperationDetails),
    signalTypes: optionalKey(
      Schema_Array(Signal).check(isMinLength(0), isMaxLength(6)),
    ),
    sources: optionalKey(
      Schema_Array(Source).check(isMinLength(0), isMaxLength(20)),
    ),
    metadata: optionalKey(Metadata),
    firstObservedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    lastObservedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    edges: optionalKey(
      Schema_Array(Edge).check(isMinLength(0), isMaxLength(5000)),
    ),
  }).annotate({ identifier: "Node" }),
);

export type Node = {
  readonly nodeId?: typeof Schema_String.Type;
  readonly nodeType?: NodeType;
  readonly name?: typeof Schema_String.Type;
  readonly alternateNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: IntelligenceTagMap;
  readonly nodeProperties?: NodeProperties;
  readonly telemetryAttributes?: ContextGraphAttributeMap;
  readonly operationDetails?: OperationDetails;
  readonly signalTypes?: ReadonlyArray<Signal>;
  readonly sources?: ReadonlyArray<Source>;
  readonly metadata?: Metadata;
  readonly firstObservedAt?: typeof Schema_Date.Type;
  readonly lastObservedAt?: typeof Schema_Date.Type;
  readonly edges?: ReadonlyArray<Edge>;
};

export const ExperimentRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: RuleSource,
    name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_28,
      ),
    ),
    caseCriteria: optionalKey(
      Schema_Array(CaseCriterion).check(isMaxLength(20)),
    ),
    gates: Schema_Array(RunGate).check(isMinLength(1), isMaxLength(20)),
    contentHash: optionalKey(Schema_String.check(schemaPattern_36)),
  }).annotate({ identifier: "ExperimentRule" }),
);

export type ExperimentRule = {
  readonly source: RuleSource;
  readonly name?: typeof Schema_String.Type;
  readonly caseCriteria?: ReadonlyArray<CaseCriterion>;
  readonly gates: ReadonlyArray<RunGate>;
  readonly contentHash?: typeof Schema_String.Type;
};

export const OmniSlo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_17,
      ),
    ),
    accountId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_18,
    ),
    spaceId: Schema_String.check(schemaPattern),
    serviceAttributes: optionalKey(SloServiceAttributes),
    sli: Sli,
    objective: SloObjective,
    revision: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    state: optionalKey(SloStateInfo),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    sloArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "OmniSlo" }),
);

export type OmniSlo = {
  readonly name: typeof Schema_String.Type;
  readonly sloId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly spaceId: typeof Schema_String.Type;
  readonly serviceAttributes?: SloServiceAttributes;
  readonly sli: Sli;
  readonly objective: SloObjective;
  readonly revision: typeof Schema_Number.Type;
  readonly state?: SloStateInfo;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly sloArn: typeof Schema_String.Type;
};

export const OmniSloSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    sloId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_2,
    ),
    spaceId: Schema_String.check(schemaPattern),
    serviceAttributes: optionalKey(SloServiceAttributes),
    objective: optionalKey(SloObjective),
    state: optionalKey(SloStateInfo),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    sloArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "OmniSloSummary" }),
);

export type OmniSloSummary = {
  readonly name: typeof Schema_String.Type;
  readonly sloId: typeof Schema_String.Type;
  readonly spaceId: typeof Schema_String.Type;
  readonly serviceAttributes?: SloServiceAttributes;
  readonly objective?: SloObjective;
  readonly state?: SloStateInfo;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly sloArn: typeof Schema_String.Type;
};

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anomalyId: Schema_String.check(
      isMinCodePoints(64),
      isMaxCodePoints(64),
      schemaPattern_23,
    ),
    service: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    signalType: AnomalySignalType,
    anomalyType: optionalKey(Schema_String),
    severity: optionalKey(Severity),
    description: optionalKey(Schema_String.annotate({ format: "password" })),
    lastSeenAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    firstSeenAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    details: optionalKey(AnomalyDetails),
    title: optionalKey(Schema_String.annotate({ format: "password" })),
    occurrenceCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sourceAccountId: optionalKey(Schema_String),
    sourceRegion: optionalKey(Schema_String),
    nodeId: optionalKey(Schema_String),
    nodeType: optionalKey(NodeType),
    cloudProvider: optionalKey(Schema_String),
    evidenceSamples: optionalKey(
      Schema_Array(Evidence).check(isMinLength(0), isMaxLength(100)),
    ),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = {
  readonly anomalyId: typeof Schema_String.Type;
  readonly service: typeof Schema_String.Type;
  readonly signalType: AnomalySignalType;
  readonly anomalyType?: typeof Schema_String.Type;
  readonly severity?: Severity;
  readonly description?: typeof Schema_String.Type;
  readonly lastSeenAt?: typeof Schema_Date.Type;
  readonly firstSeenAt?: typeof Schema_Date.Type;
  readonly details?: AnomalyDetails;
  readonly title?: typeof Schema_String.Type;
  readonly occurrenceCount?: typeof Schema_Number.Type;
  readonly sourceAccountId?: typeof Schema_String.Type;
  readonly sourceRegion?: typeof Schema_String.Type;
  readonly nodeId?: typeof Schema_String.Type;
  readonly nodeType?: NodeType;
  readonly cloudProvider?: typeof Schema_String.Type;
  readonly evidenceSamples?: ReadonlyArray<Evidence>;
};

export const CreateExperimentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experiment: ExperimentDetails,
  }),
);

export type CreateExperimentOutput = {
  readonly experiment: ExperimentDetails;
};

export const GetExperimentOutput = CreateExperimentOutput;

export type GetExperimentOutput = {
  readonly experiment: ExperimentDetails;
};

export const UpdateExperimentOutput = CreateExperimentOutput;

export type UpdateExperimentOutput = {
  readonly experiment: ExperimentDetails;
};

export const ListExperimentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ExperimentSummary).check(isMaxLength(100)),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListExperimentsOutput = {
  readonly items: ReadonlyArray<ExperimentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAccessGrantOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessGrant: AccessGrant,
  }),
);

export type CreateAccessGrantOutput = {
  readonly accessGrant: AccessGrant;
};

export const GetAccessGrantOutput = CreateAccessGrantOutput;

export type GetAccessGrantOutput = {
  readonly accessGrant: AccessGrant;
};

export const CreateAlertOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alertArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_11,
      ),
    ),
    alert: Alert,
  }),
);

export type CreateAlertOutput = {
  readonly alertArn?: typeof Schema_String.Type;
  readonly alert: Alert;
};

export const GetAlertOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alert: Alert,
  }),
);

export type GetAlertOutput = {
  readonly alert: Alert;
};

export const GetContextGraphOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nodes: Schema_Array(Node).check(isMinLength(0), isMaxLength(1000)),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type GetContextGraphOutput = {
  readonly nodes: ReadonlyArray<Node>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartExperimentRunInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    clientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_7),
    ),
    rule: optionalKey(ExperimentRule),
    evaluators: Schema_Array(ExperimentEvaluator).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    target: TargetConfig,
    dataset: ExperimentRunDataset,
    control: optionalKey(ControlSource),
    metadata: optionalKey(RunMetadataMap),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
  }),
);

export type StartExperimentRunInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly rule?: ExperimentRule;
  readonly evaluators: ReadonlyArray<ExperimentEvaluator>;
  readonly target: TargetConfig;
  readonly dataset: ExperimentRunDataset;
  readonly control?: ControlSource;
  readonly metadata?: RunMetadataMap;
  readonly description?: typeof Schema_String.Type;
};

export const ExperimentRunDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_3,
    ),
    runId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    source: ExperimentRunSource,
    status: ExperimentRunStatus,
    statusReason: optionalKey(ExperimentRunStatusReason),
    statusDetail: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMaxCodePoints(1024),
      ),
    ),
    producer: optionalKey(ExperimentProducer),
    producerPrincipal: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    target: TargetConfig,
    control: optionalKey(ControlSource),
    controlRunId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ),
    role: RunRole,
    targetRunId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ),
    dataset: optionalKey(ExperimentRunDataset),
    evaluators: optionalKey(
      Schema_Array(ExperimentEvaluator).check(isMinLength(1), isMaxLength(20)),
    ),
    rule: optionalKey(ExperimentRule),
    metadata: optionalKey(RunMetadataMap),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
    traceStats: optionalKey(RunTraceStats),
    batchEvaluation: optionalKey(BatchEvaluationProgress),
    summary: optionalKey(ExperimentCaseSummary),
    metrics: optionalKey(Schema_Array(EvaluatorMetric).check(isMaxLength(20))),
    caseRecordsWritten: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    verdict: optionalKey(Verdict),
    verdictReasonCode: optionalKey(VerdictReasonCode),
    verdictReason: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    checks: optionalKey(Schema_Array(VerdictCheck).check(isMaxLength(22))),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    startedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    completedAt: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
  }).annotate({ identifier: "ExperimentRunDetails" }),
);

export type ExperimentRunDetails = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
  readonly source: ExperimentRunSource;
  readonly status: ExperimentRunStatus;
  readonly statusReason?: ExperimentRunStatusReason;
  readonly statusDetail?: typeof Schema_String.Type;
  readonly producer?: ExperimentProducer;
  readonly producerPrincipal: typeof Schema_String.Type;
  readonly target: TargetConfig;
  readonly control?: ControlSource;
  readonly controlRunId?: typeof Schema_String.Type;
  readonly role: RunRole;
  readonly targetRunId?: typeof Schema_String.Type;
  readonly dataset?: ExperimentRunDataset;
  readonly evaluators?: ReadonlyArray<ExperimentEvaluator>;
  readonly rule?: ExperimentRule;
  readonly metadata?: RunMetadataMap;
  readonly description?: typeof Schema_String.Type;
  readonly traceStats?: RunTraceStats;
  readonly batchEvaluation?: BatchEvaluationProgress;
  readonly summary?: ExperimentCaseSummary;
  readonly metrics?: ReadonlyArray<EvaluatorMetric>;
  readonly caseRecordsWritten?: typeof Schema_Number.Type;
  readonly verdict?: Verdict;
  readonly verdictReasonCode?: VerdictReasonCode;
  readonly verdictReason?: typeof Schema_String.Type;
  readonly checks?: ReadonlyArray<VerdictCheck>;
  readonly createdAt: typeof Schema_Date.Type;
  readonly startedAt?: typeof Schema_Date.Type;
  readonly completedAt?: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
};

export const ReportedRunInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    producer: ExperimentProducer,
    rule: optionalKey(ExperimentRule),
    control: optionalKey(ControlSource),
    evaluators: optionalKey(
      Schema_Array(ExperimentEvaluator).check(isMinLength(1), isMaxLength(20)),
    ),
    target: optionalKey(TargetConfig),
    dataset: ExperimentRunDataset,
    metadata: optionalKey(RunMetadataMap),
    description: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
    startedAt: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "ReportedRunInfo" }),
);

export type ReportedRunInfo = {
  readonly producer: ExperimentProducer;
  readonly rule?: ExperimentRule;
  readonly control?: ControlSource;
  readonly evaluators?: ReadonlyArray<ExperimentEvaluator>;
  readonly target?: TargetConfig;
  readonly dataset: ExperimentRunDataset;
  readonly metadata?: RunMetadataMap;
  readonly description?: typeof Schema_String.Type;
  readonly startedAt?: typeof Schema_Date.Type;
};

export const CreateOmniSloOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    slo: OmniSlo,
  }),
);

export type CreateOmniSloOutput = {
  readonly slo: OmniSlo;
};

export const GetOmniSloOutput = CreateOmniSloOutput;

export type GetOmniSloOutput = {
  readonly slo: OmniSlo;
};

export const ListOmniSlosOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(OmniSloSummary),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListOmniSlosOutput = {
  readonly items: ReadonlyArray<OmniSloSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAnomaliesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(Anomaly).check(isMinLength(0), isMaxLength(100)),
    nextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAnomaliesOutput = {
  readonly items: ReadonlyArray<Anomaly>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CompleteExperimentRunOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      run: ExperimentRunDetails,
    }),
);

export type CompleteExperimentRunOutput = {
  readonly run: ExperimentRunDetails;
};

export const GetExperimentRunOutput = CompleteExperimentRunOutput;

export type GetExperimentRunOutput = {
  readonly run: ExperimentRunDetails;
};

export const StartExperimentRunOutput = CompleteExperimentRunOutput;

export type StartExperimentRunOutput = {
  readonly run: ExperimentRunDetails;
};

export const StopExperimentRunOutput = CompleteExperimentRunOutput;

export type StopExperimentRunOutput = {
  readonly run: ExperimentRunDetails;
};

export const PutExperimentRunResultsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      experimentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_3,
      ),
      runId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
      clientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
      run: optionalKey(ReportedRunInfo),
      results: Schema_Array(ExperimentCaseResult).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }),
);

export type PutExperimentRunResultsInput = {
  readonly experimentId: typeof Schema_String.Type;
  readonly runId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly run?: ReportedRunInfo;
  readonly results: ReadonlyArray<ExperimentCaseResult>;
};
