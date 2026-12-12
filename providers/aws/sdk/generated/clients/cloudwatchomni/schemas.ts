// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  Date as Schema_Date,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d-[0-9a-z]{1,25}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.:/=+@-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.@~()-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+(-[a-z0-9]+)*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^view\\.[a-z0-9][a-z0-9_-]{0,250}$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-f]{32}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):kms:[a-z0-9-]+:[0-9]{12}:key\\/(?:mrk-)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9:/_+=,.@-]*$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_-]+|\\/aws\\/[a-zA-Z0-9_-]+(\\/[a-zA-Z0-9_-]+)?)$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][a-z0-9-]*:[A-Za-z][A-Za-z0-9]*$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/(mrk-)?[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sso:::instance\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    errorCode: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const AccessDeniedException = ServiceQuotaExceededException;

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceType: Schema_optionalKey(Schema_String),
    resourceId: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    conflictType: Schema_optionalKey(Schema_String),
    resourceId: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly conflictType?: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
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

export const CreateOneTimeDeepLinkCodeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainId: Schema_String.check(schemaPattern),
      ttlSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      redirectUrl: Schema_optionalKey(Schema_String),
    }),
);

export type CreateOneTimeDeepLinkCodeInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly ttlSeconds?: typeof Schema_Number.Type;
  readonly redirectUrl?: typeof Schema_String.Type;
};

export const CreateOneTimeDeepLinkCodeOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    grantId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteAccessGrantInput = {
  readonly grantId: typeof Schema_String.Type;
};

export const DeleteAccessGrantOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type DeleteAccessGrantOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteAccessProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessProfileInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly profileId: typeof Schema_String.Type;
};

export const DeleteAccessProfileOutput = DeleteAccessGrantOutput;

export type DeleteAccessProfileOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteAlertInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    alertId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern_12,
    ),
  }),
);

export type DeleteAlertInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly alertId: typeof Schema_String.Type;
};

export const DeleteAlertOutput = DeleteAccessGrantOutput;

export type DeleteAlertOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteDomainInput = {
  readonly domainId: typeof Schema_String.Type;
};

export const DeleteDomainOutput = DeleteAccessGrantOutput;

export type DeleteDomainOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteDomainAccessGrantForOrganizationInput =
  DeleteAccessGrantInput;

export type DeleteDomainAccessGrantForOrganizationInput = {
  readonly grantId: typeof Schema_String.Type;
};

export const DeleteDomainAccessGrantForOrganizationOutput =
  DeleteAccessGrantOutput;

export type DeleteDomainAccessGrantForOrganizationOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteDomainForOrganizationInput = DeleteDomainInput;

export type DeleteDomainForOrganizationInput = {
  readonly domainId: typeof Schema_String.Type;
};

export const DeleteDomainForOrganizationOutput = DeleteAccessGrantOutput;

export type DeleteDomainForOrganizationOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteIntegrationOutput = DeleteAccessGrantOutput;

export type DeleteIntegrationOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteOmniDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
  }),
);

export type DeleteOmniDashboardInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly dashboardId: typeof Schema_String.Type;
};

export const DeleteOmniDashboardOutput = DeleteAccessGrantOutput;

export type DeleteOmniDashboardOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteSpaceInput = {
  readonly spaceId: typeof Schema_String.Type;
};

export const DeleteSpaceOutput = DeleteAccessGrantOutput;

export type DeleteSpaceOutput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const DeleteViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
  }),
);

export type DeleteViewRequest = {
  readonly name: typeof Schema_String.Type;
};

export const DeleteViewResponse = DeleteAccessGrantOutput;

export type DeleteViewResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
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

export const GetIntelligenceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetIntelligenceConfigurationInput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const GetIntelligenceConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_13,
      ),
      kmsKeyArn: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
      updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
      createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    }),
  );

export type GetIntelligenceConfigurationOutput = {
  readonly accountId: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly createdAt: typeof Schema_Date.Type;
};

export const GetOmniDashboardInput = DeleteOmniDashboardInput;

export type GetOmniDashboardInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly dashboardId: typeof Schema_String.Type;
};

export const GetSpaceInput = DeleteSpaceInput;

export type GetSpaceInput = {
  readonly spaceId: typeof Schema_String.Type;
};

export const GetTelemetryQueryResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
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
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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
  Schema_Struct({
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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

export const ListOmniDashboardsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    namePrefix: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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
  Schema_Struct({
    domainId: Schema_optionalKey(Schema_String.check(schemaPattern)),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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

export const PutIntelligenceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyArn: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
      removeKmsKey: Schema_optionalKey(Schema_Boolean),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    }),
  );

export type PutIntelligenceConfigurationInput = {
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly removeKmsKey?: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PutIntelligenceConfigurationOutput =
  GetIntelligenceConfigurationOutput;

export type PutIntelligenceConfigurationOutput = {
  readonly accountId: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly createdAt: typeof Schema_Date.Type;
};

export const SearchPrincipalsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
    searchQuery: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type SearchPrincipalsInput = {
  readonly domainId: typeof Schema_String.Type;
  readonly searchQuery: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartTelemetryQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryString: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64000),
    ),
    sessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_15,
    ),
  }),
);

export type StartTelemetryQueryRequest = {
  readonly queryString: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const StartTelemetryQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      queryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
    }),
);

export type StartTelemetryQueryResponse = {
  readonly queryId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const StartTelemetryQuerySessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionName: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    }),
  );

export type StartTelemetryQuerySessionRequest = {
  readonly sessionName?: typeof Schema_String.Type;
};

export const StartTelemetryQuerySessionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
    }),
  );

export type StartTelemetryQuerySessionResponse = {
  readonly sessionId: typeof Schema_String.Type;
};

export const StopTelemetryQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    queryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_15,
    ),
  }),
);

export type StopTelemetryQueryRequest = {
  readonly queryId: typeof Schema_String.Type;
};

export const StopTelemetryQueryResponse = DeleteAccessGrantOutput;

export type StopTelemetryQueryResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const StopTelemetryQuerySessionRequest =
  StartTelemetryQuerySessionResponse;

export type StopTelemetryQuerySessionRequest = {
  readonly sessionId: typeof Schema_String.Type;
};

export const StopTelemetryQuerySessionResponse = DeleteAccessGrantOutput;

export type StopTelemetryQuerySessionResponse = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const UpdateAccessProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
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
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const UpdateOmniDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    body: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1048576),
      ),
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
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

export const UpdateViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    definition: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(10000)),
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
  }),
);

export type UpdateViewRequest = {
  readonly name: typeof Schema_String.Type;
  readonly definition?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const AccessGrantPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SPACE_ADMIN"),
    Schema_Literal("READ"),
    Schema_Literal("READ_WRITE_DELETE"),
    Schema_Literal("CUSTOM"),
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
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
  Schema_Union([Schema_Literal("IAM"), Schema_Literal("IDC")]).annotate({
    identifier: "IdentityProvider",
  }),
);

export type IdentityProvider = "IAM" | "IDC";

export const OrganizationGrantPermission = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("ADMIN").annotate({
      identifier: "OrganizationGrantPermission",
    }),
);

export type OrganizationGrantPermission = "ADMIN";

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_CONFIG_SLREC"),
    Schema_Literal("SLACK"),
    Schema_Literal("EXTERNAL_AGENT"),
    Schema_Literal("AWS_INTEGRATION"),
  ]).annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType =
  | "AWS_CONFIG_SLREC"
  | "SLACK"
  | "EXTERNAL_AGENT"
  | "AWS_INTEGRATION";

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(4096)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USER"), Schema_Literal("MANAGED")]).annotate({
    identifier: "ViewType",
  }),
);

export type ViewType = "USER" | "MANAGED";

export const IntegrationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        integrationId: Schema_String,
      }).annotate({ title: "integrationId" }),
      Schema_Struct({
        integrationArn: Schema_String,
      }).annotate({ title: "integrationArn" }),
      Schema_Struct({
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
    Schema_Struct({
      spaceId: Schema_optionalKey(Schema_String.check(schemaPattern_2)),
      domainId: Schema_optionalKey(Schema_String.check(schemaPattern)),
      targetAccountId: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_13,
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
  Schema_Literal("SPACE_OPERATION").annotate({
    identifier: "OrganizationCredentialType",
  }),
);

export type OrganizationCredentialType = "SPACE_OPERATION";

export const AwsCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Running"),
    Schema_Literal("Failed"),
    Schema_Literal("Complete"),
    Schema_Literal("Cancelled"),
  ]).annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = "Running" | "Failed" | "Complete" | "Cancelled";

export const Row = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Row",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Row = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AccessGrantPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IDC_USER"),
    Schema_Literal("IDC_GROUP"),
    Schema_Literal("IAM_USER"),
    Schema_Literal("IAM_ROLE"),
    Schema_Literal("IAM_ROOT"),
    Schema_Literal("ACCESS_PROFILE"),
    Schema_Literal("ALERT"),
    Schema_Literal("AGENT"),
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
  | "AGENT";

export const AlertSortField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NAME"), Schema_Literal("STATE")]).annotate({
    identifier: "AlertSortField",
  }),
);

export type AlertSortField = "NAME" | "STATE";

export const AlertSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ASC"), Schema_Literal("DESC")]).annotate({
    identifier: "AlertSortOrder",
  }),
);

export type AlertSortOrder = "ASC" | "DESC";

export const OrganizationGrantPrincipalType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("IDC_USER"),
      Schema_Literal("IDC_GROUP"),
      Schema_Literal("IAM_USER"),
      Schema_Literal("IAM_ROLE"),
      Schema_Literal("IAM_ROOT"),
    ]).annotate({ identifier: "OrganizationGrantPrincipalType" }),
);

export type OrganizationGrantPrincipalType =
  | "IDC_USER"
  | "IDC_GROUP"
  | "IAM_USER"
  | "IAM_ROLE"
  | "IAM_ROOT";

export const IntegrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETED"),
    Schema_Literal("PENDING"),
    Schema_Literal("PENDING_OAUTH"),
    Schema_Literal("ERROR"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "IntegrationStatus" }),
);

export type IntegrationStatus =
  | "ACTIVE"
  | "DELETED"
  | "PENDING"
  | "PENDING_OAUTH"
  | "ERROR"
  | "FAILED";

export const TelemetryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LOGS"), Schema_Literal("TRACES")]).annotate({
    identifier: "TelemetryType",
  }),
);

export type TelemetryType = "LOGS" | "TRACES";

export const Field: Schema_Codec<Field> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    children: Schema_optionalKey(
      Schema_Array(Schema_suspend((): Schema_Codec<Field> => Field)).check(
        Schema_isMaxLength(1000),
      ),
    ),
  }).annotate({ identifier: "Field" }),
);

export type Field = {
  readonly name: typeof Schema_String.Type;
  readonly children?: ReadonlyArray<Field>;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_String,
    createdAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    lastActivityAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    sessionName: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_17,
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

export const AccessGrantPrincipalAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      key: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      value: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
      ),
    }).annotate({ identifier: "AccessGrantPrincipalAttribute" }),
);

export type AccessGrantPrincipalAttribute = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const ContextConditionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ContextConditionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextConditionsMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const AccessGrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE_MANAGED"),
    Schema_Literal("CUSTOMER_MANAGED"),
  ]).annotate({ identifier: "AccessGrantType" }),
);

export type AccessGrantType = "SERVICE_MANAGED" | "CUSTOMER_MANAGED";

export const AssumeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOWED"), Schema_Literal("DENIED")]).annotate({
    identifier: "AssumeStatus",
  }),
);

export type AssumeStatus = "ALLOWED" | "DENIED";

export const AccessProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE_MANAGED"),
    Schema_Literal("CUSTOMER_MANAGED"),
  ]).annotate({ identifier: "AccessProfileType" }),
);

export type AccessProfileType = "SERVICE_MANAGED" | "CUSTOMER_MANAGED";

export const NotificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "NotificationStatus" }),
);

export type NotificationStatus = "ENABLED" | "DISABLED";

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identityCenterInstanceArn: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration = {
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
};

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ACTIVE").annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = "ACTIVE";

export const OAuthCodeCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "OAuthCodeCredential", format: "password" }),
);

export type OAuthCodeCredential = {
  readonly authCode: typeof Schema_String.Type;
};

export const OAuthClientCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String,
    clientSecret: Schema_String.annotate({ format: "password" }),
    providerId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OAuthClientCredential", format: "password" }),
);

export type OAuthClientCredential = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret: typeof Schema_String.Type;
  readonly providerId?: typeof Schema_String.Type;
};

export const ApiKeyCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiKeyValue: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "ApiKeyCredential", format: "password" }),
);

export type ApiKeyCredential = {
  readonly apiKeyValue: typeof Schema_String.Type;
};

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("OAUTH2"),
    Schema_Literal("API_KEY"),
  ]).annotate({ identifier: "AuthType" }),
);

export type AuthType = "NONE" | "OAUTH2" | "API_KEY";

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT"),
    Schema_Literal("ORGANIZATION"),
  ]).annotate({ identifier: "Scope" }),
);

export type Scope = "ACCOUNT" | "ORGANIZATION";

export const EncryptionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_OWNED"),
    Schema_Literal("CUSTOMER_MANAGED"),
  ]).annotate({ identifier: "EncryptionStrategy" }),
);

export type EncryptionStrategy = "AWS_OWNED" | "CUSTOMER_MANAGED";

export const SpaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("MOVING"),
  ]).annotate({ identifier: "SpaceStatus" }),
);

export type SpaceStatus = "ACTIVE" | "SUSPENDED" | "MOVING";

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE"),
    Schema_Literal("RESOURCE"),
    Schema_Literal("REMOTE_SERVICE"),
  ]).annotate({ identifier: "NodeType" }),
);

export type NodeType = "SERVICE" | "RESOURCE" | "REMOTE_SERVICE";

export const KeyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    values: Schema_optionalKey(
      Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(259),
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "KeyFilter" }),
);

export type KeyFilter = {
  readonly key: typeof Schema_String.Type;
  readonly values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const NodeCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GEN_AI_AGENT"),
    Schema_Literal("GEN_AI_MODEL"),
    Schema_Literal("DATABASE"),
    Schema_Literal("MESSAGING_QUEUE"),
    Schema_Literal("COMPUTE"),
    Schema_Literal("STORAGE"),
    Schema_Literal("NETWORK"),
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
  Schema_Union([
    Schema_Literal("VPC_FLOW_LOG"),
    Schema_Literal("CLOUDTRAIL"),
    Schema_Literal("IAM_POLICY"),
    Schema_Literal("CODE_SEMANTICS"),
    Schema_Literal("TELEMETRY"),
    Schema_Literal("AZURE_VNET_FLOW_LOG"),
    Schema_Literal("ELB_ACCESS_LOG"),
    Schema_Literal("CLOUDFRONT_ACCESS_LOG"),
    Schema_Literal("S3_ACCESS_LOG"),
    Schema_Literal("WAF_ACCESS_LOG"),
    Schema_Literal("AWS_INTEGRATION"),
    Schema_Literal("CONFIG"),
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
  Schema_Union([
    Schema_Literal("CALLS"),
    Schema_Literal("ACCESSES"),
    Schema_Literal("RUNS_ON"),
  ]).annotate({ identifier: "EdgeType" }),
);

export type EdgeType = "CALLS" | "ACCESSES" | "RUNS_ON";

export const IntelligenceTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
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
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ContextGraphAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContextGraphAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Signal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LOGS"),
    Schema_Literal("METRICS"),
    Schema_Literal("TRACES"),
    Schema_Literal("CONFIG"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "Signal" }),
);

export type Signal = "LOGS" | "METRICS" | "TRACES" | "CONFIG" | "UNKNOWN";

export const PartialResults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partialResultsDetected: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "PartialResults" }),
);

export type PartialResults = {
  readonly partialResultsDetected?: typeof Schema_Boolean.Type;
};

export const AlertState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OK"),
    Schema_Literal("WARNING"),
    Schema_Literal("CRITICAL"),
    Schema_Literal("NODATA"),
  ]).annotate({ identifier: "AlertState" }),
);

export type AlertState = "OK" | "WARNING" | "CRITICAL" | "NODATA";

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USER"), Schema_Literal("GROUP")]).annotate({
    identifier: "PrincipalType",
  }),
);

export type PrincipalType = "USER" | "GROUP";

export const ResourceScopeTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ResourceScopeTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceScopeTagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SignalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LOGS"), Schema_Literal("TRACES")]).annotate({
    identifier: "SignalType",
  }),
);

export type SignalType = "LOGS" | "TRACES";

export const AlertEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intervalSeconds: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    pendingDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    recoveryDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "AlertEvaluation" }),
);

export type AlertEvaluation = {
  readonly intervalSeconds: typeof Schema_Number.Type;
  readonly pendingDurationSeconds?: typeof Schema_Number.Type;
  readonly recoveryDurationSeconds?: typeof Schema_Number.Type;
};

export const NotificationTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("sns"),
    Schema_Literal("slack"),
    Schema_Literal("pagerduty"),
  ]).annotate({ identifier: "NotificationTargetType" }),
);

export type NotificationTargetType = "sns" | "slack" | "pagerduty";

export const NotificationTargetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(1024)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
  Schema_Struct({
    warningCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    criticalCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ContributorSummary" }),
);

export type ContributorSummary = {
  readonly warningCount?: typeof Schema_Number.Type;
  readonly criticalCount?: typeof Schema_Number.Type;
};

export const AlertStateData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thresholdBreached: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AlertStateData" }),
);

export type AlertStateData = {
  readonly thresholdBreached?: typeof Schema_Number.Type;
};

export const OperationIdentifierSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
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
  Schema_Struct({
    purpose: Schema_optionalKey(Schema_String),
    language: Schema_optionalKey(Schema_String),
    framework: Schema_optionalKey(Schema_String),
    kind: Schema_optionalKey(Schema_String),
    repository: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "NodeSemantics" }),
);

export type NodeSemantics = {
  readonly purpose?: typeof Schema_String.Type;
  readonly language?: typeof Schema_String.Type;
  readonly framework?: typeof Schema_String.Type;
  readonly kind?: typeof Schema_String.Type;
  readonly repository?: typeof Schema_String.Type;
};

export const RowScopeOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("IN").annotate({ identifier: "RowScopeOperator" }),
);

export type RowScopeOperator = "IN";

export const QueryLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SQL"), Schema_Literal("PROMQL")]).annotate({
    identifier: "QueryLanguage",
  }),
);

export type QueryLanguage = "SQL" | "PROMQL";

export const ThresholdMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COUNT_OF_RESULTS"),
    Schema_Literal("FIELD_VALUE"),
  ]).annotate({ identifier: "ThresholdMode" }),
);

export type ThresholdMode = "COUNT_OF_RESULTS" | "FIELD_VALUE";

export const Comparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GT"),
    Schema_Literal("LT"),
    Schema_Literal("GTE"),
    Schema_Literal("LTE"),
  ]).annotate({ identifier: "Comparator" }),
);

export type Comparator = "GT" | "LT" | "GTE" | "LTE";

export const MetadataAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MetadataAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MetricSemantics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(Schema_String),
    unit: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricSemantics" }),
);

export type MetricSemantics = {
  readonly description?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
};

export const LogMetadataAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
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
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TraceMetadataAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TraceMetadataAttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EdgeTrafficStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    packets: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    flows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    sentBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    receivedBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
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

export const CreateAccessProfileInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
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

export const CreateOmniDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    body: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1048576),
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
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
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    definition: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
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
  Schema_Struct({
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_String,
    body: Schema_String,
    createdBy: Schema_String,
    description: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(TagMap),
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
  Schema_Struct({
    dashboardId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_2,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_String,
    createdBy: Schema_String,
    description: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(TagMap),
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

export const CreateViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    type: ViewType,
    description: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    type: Schema_optionalKey(ViewType),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    name: Schema_String,
    type: ViewType,
    description: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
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
    Schema_Struct({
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
    Schema_Struct({
      credentials: AwsCredentials,
    }),
  );

export type GetSpaceCredentialsForOrganizationOutput = {
  readonly credentials: AwsCredentials;
};

export const ListAccessGrantsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_optionalKey(Schema_String.check(schemaPattern)),
    spaceId: Schema_optionalKey(Schema_String.check(schemaPattern_2)),
    principalId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    ),
    principalType: Schema_optionalKey(AccessGrantPrincipalType),
    permission: Schema_optionalKey(AccessGrantPermission),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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

export const ListDomainAccessGrantsForOrganizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainId: Schema_optionalKey(Schema_String.check(schemaPattern)),
      principalId: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
      principalType: Schema_optionalKey(OrganizationGrantPrincipalType),
      permission: Schema_optionalKey(OrganizationGrantPermission),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
  Schema_Struct({
    integrationType: Schema_optionalKey(IntegrationType),
    status: Schema_optionalKey(IntegrationStatus),
    name: Schema_optionalKey(Schema_String),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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

export const ListTelemetryFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    telemetryType: Schema_optionalKey(TelemetryType),
    startTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    endTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    nextToken: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      fields: Schema_Array(Field),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListTelemetryFieldsResponse = {
  readonly fields: ReadonlyArray<Field>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTelemetryQuerySessionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessions: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListTelemetryQuerySessionsResponse = {
  readonly sessions: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AccessGrantPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principalType: AccessGrantPrincipalType,
    principalId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    ),
    principalAttributes: Schema_optionalKey(
      Schema_Array(AccessGrantPrincipalAttribute).check(Schema_isMaxLength(10)),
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
    Schema_Struct({
      principalType: OrganizationGrantPrincipalType,
      principalId: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
      principalAttributes: Schema_optionalKey(
        Schema_Array(AccessGrantPrincipalAttribute).check(
          Schema_isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "OrganizationAccessGrantPrincipal" }),
  );

export type OrganizationAccessGrantPrincipal = {
  readonly principalType: OrganizationGrantPrincipalType;
  readonly principalId?: typeof Schema_String.Type;
  readonly principalAttributes?: ReadonlyArray<AccessGrantPrincipalAttribute>;
};

export const AccessProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    spaceId: Schema_String.check(schemaPattern_2),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_String,
    description: Schema_optionalKey(Schema_String),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    assumeStatus: Schema_optionalKey(AssumeStatus),
    profileType: Schema_optionalKey(AccessProfileType),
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
  Schema_Struct({
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_String,
    description: Schema_optionalKey(Schema_String),
    profileType: Schema_optionalKey(AccessProfileType),
  }).annotate({ identifier: "AccessProfileSummary" }),
);

export type AccessProfileSummary = {
  readonly profileId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly profileType?: AccessProfileType;
};

export const IdentityProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identityCenterConfiguration: Schema_optionalKey(
        IdentityCenterConfiguration,
      ),
    }).annotate({ identifier: "IdentityProviderConfiguration" }),
);

export type IdentityProviderConfiguration = {
  readonly identityCenterConfiguration?: IdentityCenterConfiguration;
};

export const DomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
    domainArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_9,
      ),
    ),
    identityCenterInstanceArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_20,
      ),
    ),
    region: Schema_optionalKey(Schema_String),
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

export const IntegrationCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        oauthCodeCredential: OAuthCodeCredential,
      }).annotate({ title: "oauthCodeCredential" }),
      Schema_Struct({
        oauthClientCredential: OAuthClientCredential,
      }).annotate({ title: "oauthClientCredential" }),
      Schema_Struct({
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
  Schema_Struct({
    integrationId: Schema_String,
    integrationArn: Schema_optionalKey(Schema_String),
    integrationType: IntegrationType,
    name: Schema_String,
    status: IntegrationStatus,
    authType: Schema_optionalKey(AuthType),
    credentialArn: Schema_optionalKey(Schema_String),
    roleArn: Schema_optionalKey(Schema_String),
    integrationAttributes: Schema_optionalKey(StringMap),
    authorizationUrl: Schema_optionalKey(Schema_String),
    errorMessage: Schema_optionalKey(Schema_String),
    createdAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    scope: Schema_optionalKey(Scope),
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

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionStrategy: EncryptionStrategy,
    kmsKeyArn: Schema_optionalKey(Schema_String.check(schemaPattern_19)),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly encryptionStrategy: EncryptionStrategy;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const SpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    name: Schema_String,
    spaceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    domainArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    region: Schema_String,
    ownerAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_13,
    ),
    status: SpaceStatus,
    statusReason: Schema_optionalKey(Schema_String),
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

export const NodeProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(Schema_String),
    cloudProvider: Schema_optionalKey(Schema_String),
    sourceAccountId: Schema_optionalKey(Schema_String),
    namespace: Schema_optionalKey(Schema_String),
    category: Schema_optionalKey(NodeCategory),
    stage: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    nodeId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    nodeType: Schema_optionalKey(NodeType),
    name: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
    ),
    tags: Schema_optionalKey(
      Schema_Array(KeyFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    telemetryAttributes: Schema_optionalKey(
      Schema_Array(KeyFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    region: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    cloudProvider: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    sourceAccountId: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    namespace: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    category: Schema_optionalKey(
      Schema_Array(NodeCategory).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(4),
      ),
    ),
    stage: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    sources: Schema_optionalKey(
      Schema_Array(Source).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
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
  Schema_Struct({
    edgeId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    from: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    to: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    edgeType: Schema_optionalKey(EdgeType),
    operations: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    telemetryAttributes: Schema_optionalKey(
      Schema_Array(KeyFilter).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    sources: Schema_optionalKey(
      Schema_Array(Source).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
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

export const QueryStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bytesScanned: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    percentComplete: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    recordsScanned: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    recordsMatched: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    partialResults: Schema_optionalKey(PartialResults),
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
  Schema_Struct({
    names: Schema_optionalKey(
      Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    namePrefix: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ),
    ids: Schema_optionalKey(
      Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern_12,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    stateValue: Schema_optionalKey(
      Schema_Array(AlertState).check(Schema_isMaxLength(4)),
    ),
    notificationsEnabled: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AlertFilterCriteria" }),
);

export type AlertFilterCriteria = {
  readonly names?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namePrefix?: typeof Schema_String.Type;
  readonly ids?: ReadonlyArray<typeof Schema_String.Type>;
  readonly stateValue?: ReadonlyArray<AlertState>;
  readonly notificationsEnabled?: typeof Schema_Boolean.Type;
};

export const NotificationTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stateValues: Schema_optionalKey(
      Schema_Array(AlertState).check(Schema_isMaxLength(4)),
    ),
  }).annotate({ identifier: "NotificationTrigger" }),
);

export type NotificationTrigger = {
  readonly stateValues?: ReadonlyArray<AlertState>;
};

export const NoData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    treatAs: AlertState,
  }).annotate({ identifier: "NoData" }),
);

export type NoData = {
  readonly treatAs: AlertState;
};

export const PrincipalSearchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_16,
    ),
    principalType: PrincipalType,
    displayName: Schema_String,
    userName: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PrincipalSearchResult" }),
);

export type PrincipalSearchResult = {
  readonly principalId: typeof Schema_String.Type;
  readonly principalType: PrincipalType;
  readonly displayName: typeof Schema_String.Type;
  readonly userName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const NotificationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: NotificationTargetType,
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_8,
    ),
    metadata: Schema_optionalKey(NotificationTargetMetadata),
  }).annotate({ identifier: "NotificationTarget" }),
);

export type NotificationTarget = {
  readonly type: NotificationTargetType;
  readonly arn: typeof Schema_String.Type;
  readonly metadata?: NotificationTargetMetadata;
};

export const AlertStateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: AlertState,
    transitionedAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    contributorSummary: Schema_optionalKey(ContributorSummary),
    data: Schema_optionalKey(AlertStateData),
  }).annotate({ identifier: "AlertStateInfo" }),
);

export type AlertStateInfo = {
  readonly value: AlertState;
  readonly transitionedAt?: typeof Schema_Date.Type;
  readonly contributorSummary?: ContributorSummary;
  readonly data?: AlertStateData;
};

export const OperationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(OperationIdentifierSet).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).annotate({
      identifier: "OperationDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OperationDetails = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<OperationIdentifierSet>>
>;

export const RowScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    operator: RowScopeOperator,
    values: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "RowScope" }),
);

export type RowScope = {
  readonly field: typeof Schema_String.Type;
  readonly operator: RowScopeOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const AlertRuleQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    language: QueryLanguage,
    expression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000),
    ),
  }).annotate({ identifier: "AlertRuleQuery" }),
);

export type AlertRuleQuery = {
  readonly language: QueryLanguage;
  readonly expression: typeof Schema_String.Type;
};

export const AlertCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thresholdMode: Schema_optionalKey(ThresholdMode),
    thresholdField: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(256)),
    ),
    comparator: Schema_optionalKey(Comparator),
    warningThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    criticalThreshold: Schema_optionalKey(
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

export const MetricMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    preferredStat: Schema_optionalKey(Schema_String),
    metricType: Schema_optionalKey(Schema_String),
    attributes: Schema_optionalKey(MetadataAttributeMap),
    semantics: Schema_optionalKey(MetricSemantics),
  }).annotate({ identifier: "MetricMetadata" }),
);

export type MetricMetadata = {
  readonly name?: typeof Schema_String.Type;
  readonly preferredStat?: typeof Schema_String.Type;
  readonly metricType?: typeof Schema_String.Type;
  readonly attributes?: MetadataAttributeMap;
  readonly semantics?: MetricSemantics;
};

export const LogMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_optionalKey(LogMetadataAttributeMap),
  }).annotate({ identifier: "LogMetadata" }),
);

export type LogMetadata = {
  readonly attributes?: LogMetadataAttributeMap;
};

export const TraceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_optionalKey(TraceMetadataAttributeMap),
  }).annotate({ identifier: "TraceMetadata" }),
);

export type TraceMetadata = {
  readonly attributes?: TraceMetadataAttributeMap;
};

export const EdgeProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    protocol: Schema_optionalKey(Schema_String),
    sourcePort: Schema_optionalKey(Schema_String),
    destinationPort: Schema_optionalKey(Schema_String),
    blocked: Schema_optionalKey(Schema_Boolean),
    errorCode: Schema_optionalKey(Schema_String),
    httpStatusCode: Schema_optionalKey(Schema_String),
    httpMethod: Schema_optionalKey(Schema_String),
    serviceInitiated: Schema_optionalKey(Schema_Boolean),
    trafficStats: Schema_optionalKey(EdgeTrafficStats),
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

export const CreateOmniDashboardOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    items: Schema_Array(OmniDashboardSummary),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type ListOmniDashboardsOutput = {
  readonly items: ReadonlyArray<OmniDashboardSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListViewsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(ViewSummary),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListViewsResponse = {
  readonly items: ReadonlyArray<ViewSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AccessGrantSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    grantId: Schema_String.check(schemaPattern_2),
    grantArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
    domainId: Schema_String.check(schemaPattern),
    principal: AccessGrantPrincipal,
    permission: AccessGrantPermission,
    grantType: AccessGrantType,
    spaceId: Schema_String.check(schemaPattern_2),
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
    Schema_Struct({
      domainId: Schema_String.check(schemaPattern),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      principal: OrganizationAccessGrantPrincipal,
      permission: OrganizationGrantPermission,
      tags: Schema_optionalKey(TagMap),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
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
  Schema_Struct({
    grantId: Schema_String.check(schemaPattern_2),
    grantArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
    domainId: Schema_String.check(schemaPattern),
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
    Schema_Struct({
      grantId: Schema_String.check(schemaPattern_2),
      grantArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      name: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      domainId: Schema_String.check(schemaPattern),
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
  Schema_Struct({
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
  Schema_Struct({
    items: Schema_Array(AccessProfileSummary),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAccessProfilesOutput = {
  readonly items: ReadonlyArray<AccessProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDomainInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_9,
    ),
    identityProviders: Schema_Array(IdentityProvider).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    identityProviderConfiguration: Schema_optionalKey(
      IdentityProviderConfiguration,
    ),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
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
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_9,
      ),
      identityProviders: Schema_Array(IdentityProvider).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      identityProviderConfiguration: Schema_optionalKey(
        IdentityProviderConfiguration,
      ),
      domainAccessRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      tags: Schema_optionalKey(TagMap),
      clientToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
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
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_9,
      ),
    ),
    identityProviders: Schema_optionalKey(
      Schema_Array(IdentityProvider).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    identityProviderConfiguration: Schema_optionalKey(
      IdentityProviderConfiguration,
    ),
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
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
    domainArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_9,
      ),
    ),
    identityProviders: Schema_Array(IdentityProvider).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    identityProviderConfiguration: Schema_optionalKey(
      IdentityProviderConfiguration,
    ),
    domainEndpointUrl: Schema_String,
    customEndpointUrls: Schema_optionalKey(Schema_Array(Schema_String)),
    identityCenterApplicationArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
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
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
    domainArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_9,
      ),
    ),
    domainEndpointUrl: Schema_String,
    customEndpointUrls: Schema_optionalKey(Schema_Array(Schema_String)),
    organizationId: Schema_String,
    ownerAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_13,
    ),
    identityProviders: Schema_Array(IdentityProvider).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    identityProviderConfiguration: Schema_optionalKey(
      IdentityProviderConfiguration,
    ),
    identityCenterApplicationArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    region: Schema_String,
    status: DomainStatus,
    domainAccessRoleArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_10,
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

export const ListDomainsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(DomainSummary),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type ListDomainsOutput = {
  readonly items: ReadonlyArray<DomainSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateIntegrationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integrationType: IntegrationType,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    credential: Schema_optionalKey(IntegrationCredential),
    integrationAttributes: Schema_optionalKey(StringMap),
    roleArn: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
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
  Schema_Struct({
    identifier: IntegrationIdentifier,
    credential: Schema_optionalKey(IntegrationCredential),
    integrationAttributes: Schema_optionalKey(StringMap),
    roleArn: Schema_optionalKey(Schema_String),
  }),
);

export type UpdateIntegrationInput = {
  readonly identifier: IntegrationIdentifier;
  readonly credential?: IntegrationCredential;
  readonly integrationAttributes?: StringMap;
  readonly roleArn?: typeof Schema_String.Type;
};

export const CreateIntegrationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    items: Schema_Array(Integration),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListIntegrationsOutput = {
  readonly items: ReadonlyArray<Integration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateIntegrationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    integration: Schema_optionalKey(Integration),
  }),
);

export type UpdateIntegrationOutput = {
  readonly integration?: Integration;
};

export const CreateSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(64),
      schemaPattern_9,
    ),
    domainId: Schema_String.check(schemaPattern),
    dataAccessRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    agentCoreEvaluationRoleArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    encryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
    ),
  }),
);

export type CreateSpaceInput = {
  readonly name: typeof Schema_String.Type;
  readonly domainId: typeof Schema_String.Type;
  readonly dataAccessRoleArn: typeof Schema_String.Type;
  readonly agentCoreEvaluationRoleArn?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: TagMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(64),
        schemaPattern_9,
      ),
    ),
    agentCoreEvaluationRoleArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    encryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateSpaceInput = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly agentCoreEvaluationRoleArn?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const Space = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    name: Schema_String,
    spaceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    domainArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    region: Schema_String,
    ownerAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_13,
    ),
    dataAccessRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    agentCoreEvaluationRoleArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
    status: SpaceStatus,
    statusReason: Schema_optionalKey(Schema_String),
    encryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "Space" }),
);

export type Space = {
  readonly spaceId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly spaceArn: typeof Schema_String.Type;
  readonly domainArn?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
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
  Schema_Struct({
    items: Schema_Array(SpaceSummary),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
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

export const GetContextGraphInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeFilters: Schema_optionalKey(NodeFilters),
    edgeFilters: Schema_optionalKey(EdgeFilters),
    startTime: Schema_Date.annotate({ expected: "a valid Date" }),
    endTime: Schema_Date.annotate({ expected: "a valid Date" }),
    depth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(3).annotate({
          expected: "a value less than or equal to 3",
        }),
      ),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    maxEdgesPerNode: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    includeMetadata: Schema_optionalKey(Schema_Boolean),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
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
    Schema_Struct({
      status: QueryStatus,
      rows: Schema_optionalKey(Schema_Array(Row)),
      nextToken: Schema_optionalKey(Schema_String),
      statistics: Schema_optionalKey(QueryStatistics),
    }),
  );

export type GetTelemetryQueryResultsResponse = {
  readonly status: QueryStatus;
  readonly rows?: ReadonlyArray<Row>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly statistics?: QueryStatistics;
};

export const ListAlertsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    filterCriteria: Schema_optionalKey(AlertFilterCriteria),
    sortBy: Schema_optionalKey(AlertSortField),
    sortOrder: Schema_optionalKey(AlertSortOrder),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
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

export const SearchPrincipalsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    results: Schema_Array(PrincipalSearchResult),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type SearchPrincipalsOutput = {
  readonly results: ReadonlyArray<PrincipalSearchResult>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const NotificationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trigger: NotificationTrigger,
    target: NotificationTarget,
  }).annotate({ identifier: "NotificationRule" }),
);

export type NotificationRule = {
  readonly trigger: NotificationTrigger;
  readonly target: NotificationTarget;
};

export const AlertSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    alertId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(32),
        schemaPattern_12,
      ),
    ),
    spaceId: Schema_optionalKey(Schema_String.check(schemaPattern_2)),
    profileId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
    notificationStatus: Schema_optionalKey(NotificationStatus),
    state: AlertStateInfo,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    alertArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "AlertSummary" }),
);

export type AlertSummary = {
  readonly name: typeof Schema_String.Type;
  readonly alertId?: typeof Schema_String.Type;
  readonly spaceId?: typeof Schema_String.Type;
  readonly profileId?: typeof Schema_String.Type;
  readonly notificationStatus?: NotificationStatus;
  readonly state: AlertStateInfo;
  readonly createdAt: typeof Schema_Date.Type;
  readonly updatedAt: typeof Schema_Date.Type;
  readonly alertArn: typeof Schema_String.Type;
};

export const ResourceScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_String,
    resourceArns: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMaxLength(5)),
    ),
    tags: Schema_optionalKey(ResourceScopeTagMap),
    signalTypes: Schema_optionalKey(
      Schema_Array(SignalType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    rowScopeGroups: Schema_optionalKey(
      Schema_Array(
        Schema_Array(RowScope).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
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

export const TelemetryRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    query: Schema_optionalKey(AlertRuleQuery),
    condition: Schema_optionalKey(AlertCondition),
    evaluation: Schema_optionalKey(AlertEvaluation),
    noData: Schema_optionalKey(NoData),
  }).annotate({ identifier: "TelemetryRule" }),
);

export type TelemetryRule = {
  readonly query?: AlertRuleQuery;
  readonly condition?: AlertCondition;
  readonly evaluation?: AlertEvaluation;
  readonly noData?: NoData;
};

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metrics: Schema_optionalKey(
      Schema_Array(MetricMetadata).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    semantics: Schema_optionalKey(NodeSemantics),
    logs: Schema_optionalKey(
      Schema_Array(LogMetadata).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    traces: Schema_optionalKey(
      Schema_Array(TraceMetadata).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = {
  readonly metrics?: ReadonlyArray<MetricMetadata>;
  readonly semantics?: NodeSemantics;
  readonly logs?: ReadonlyArray<LogMetadata>;
  readonly traces?: ReadonlyArray<TraceMetadata>;
};

export const ListAccessGrantsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(AccessGrantSummary),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAccessGrantsOutput = {
  readonly items: ReadonlyArray<AccessGrantSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDomainAccessGrantForOrganizationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      items: Schema_Array(OrganizationAccessGrantSummary),
      nextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    }),
  );

export type ListDomainAccessGrantsForOrganizationOutput = {
  readonly items: ReadonlyArray<OrganizationAccessGrantSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDomainOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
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

export const CreateSpaceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const ListAlertsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(AlertSummary),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type ListAlertsOutput = {
  readonly items: ReadonlyArray<AlertSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ScopedActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(256),
        schemaPattern_18,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    resources: Schema_optionalKey(
      Schema_Array(ResourceScope).check(Schema_isMaxLength(10)),
    ),
    contextConditions: Schema_optionalKey(ContextConditionsMap),
  }).annotate({ identifier: "ScopedActions" }),
);

export type ScopedActions = {
  readonly actions: ReadonlyArray<typeof Schema_String.Type>;
  readonly resources?: ReadonlyArray<ResourceScope>;
  readonly contextConditions?: ContextConditionsMap;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        telemetryRule: TelemetryRule,
      }).annotate({ title: "telemetryRule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly telemetryRule: TelemetryRule;
};

export const Edge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    edgeId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    from: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    to: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    edgeType: Schema_optionalKey(EdgeType),
    operations: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    edgeProperties: Schema_optionalKey(EdgeProperties),
    telemetryAttributes: Schema_optionalKey(ContextGraphAttributeMap),
    signalTypes: Schema_optionalKey(
      Schema_Array(Signal).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    sources: Schema_optionalKey(
      Schema_Array(Source).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
    metadata: Schema_optionalKey(Metadata),
    firstObservedAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    lastObservedAt: Schema_optionalKey(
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

export const CreateAccessGrantInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainId: Schema_String.check(schemaPattern),
    spaceId: Schema_String.check(schemaPattern_2),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    principal: AccessGrantPrincipal,
    permission: AccessGrantPermission,
    scopedActions: Schema_optionalKey(
      Schema_Array(ScopedActions).check(Schema_isMaxLength(20)),
    ),
    tags: Schema_optionalKey(TagMap),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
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
  Schema_Struct({
    grantId: Schema_String.check(schemaPattern_2),
    grantArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_13,
    ),
    domainId: Schema_String.check(schemaPattern),
    principal: AccessGrantPrincipal,
    permission: AccessGrantPermission,
    grantType: AccessGrantType,
    createdBy: Schema_String,
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    spaceId: Schema_String.check(schemaPattern_2),
    scopedActions: Schema_optionalKey(
      Schema_Array(ScopedActions).check(Schema_isMaxLength(20)),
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
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    profileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
    rule: Rule,
    notificationsEnabled: Schema_optionalKey(Schema_Boolean),
    tags: Schema_optionalKey(TagMap),
    notificationRules: Schema_optionalKey(
      Schema_Array(NotificationRule).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    clientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_7,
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
  Schema_Struct({
    spaceId: Schema_String.check(schemaPattern_2),
    alertId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern_12,
    ),
    profileId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
    name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
    ),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
    rule: Schema_optionalKey(Rule),
    notificationsEnabled: Schema_optionalKey(Schema_Boolean),
    notificationRules: Schema_optionalKey(
      Schema_Array(NotificationRule).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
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
  Schema_Struct({
    name: Schema_String,
    alertId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(32),
        Schema_isMaxCodePoints(32),
        schemaPattern_12,
      ),
    ),
    description: Schema_optionalKey(Schema_String),
    accountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_13,
    ),
    spaceId: Schema_optionalKey(Schema_String.check(schemaPattern_2)),
    profileId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
    rule: Rule,
    notificationStatus: Schema_optionalKey(NotificationStatus),
    state: Schema_optionalKey(AlertStateInfo),
    notificationRules: Schema_optionalKey(
      Schema_Array(NotificationRule).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    createdAt: Schema_Date.annotate({ expected: "a valid Date" }),
    updatedAt: Schema_Date.annotate({ expected: "a valid Date" }),
    alertArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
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

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodeId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    nodeType: Schema_optionalKey(NodeType),
    name: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
    ),
    alternateNames: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    tags: Schema_optionalKey(IntelligenceTagMap),
    nodeProperties: Schema_optionalKey(NodeProperties),
    telemetryAttributes: Schema_optionalKey(ContextGraphAttributeMap),
    operationDetails: Schema_optionalKey(OperationDetails),
    signalTypes: Schema_optionalKey(
      Schema_Array(Signal).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    sources: Schema_optionalKey(
      Schema_Array(Source).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    ),
    metadata: Schema_optionalKey(Metadata),
    firstObservedAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    lastObservedAt: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    edges: Schema_optionalKey(
      Schema_Array(Edge).check(Schema_isMinLength(0), Schema_isMaxLength(5000)),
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

export const CreateAccessGrantOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    alertArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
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
  Schema_Struct({
    alert: Alert,
  }),
);

export type GetAlertOutput = {
  readonly alert: Alert;
};

export const GetContextGraphOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nodes: Schema_Array(Node).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(1000),
    ),
    nextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }),
);

export type GetContextGraphOutput = {
  readonly nodes: ReadonlyArray<Node>;
  readonly nextToken?: typeof Schema_String.Type;
};
