// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  isUnique as Schema_isUnique,
  Json as Schema_Json,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^qbusiness:[a-zA-Z]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:iam::[0-9]{12}:role\\/[a-zA-Z0-9_/+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(https?|ftp|file):\\/\\/([^\\s]*)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:iam::\\d{12}:(oidc-provider|saml-provider)\\/[a-zA-Z0-9_\\.\\/@\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:/()*?=-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(http:\\/\\/|https:\\/\\/)[a-zA-Z0-9-_.]+(?::[0-9]{1,5})?$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^aws:[a-zA-Z][a-zA-Z0-9-/:]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9._-]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.css)?$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.(svg|png))?$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.(ttf|woff|woff2|otf))?$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.(svg|ico))?$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{0,35}$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:lambda:[a-z-]*-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(([1-9][0-9]*)|0)$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:sso::[0-9]{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

export const AssociatePermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      statement: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type AssociatePermissionResponseContent = {
  readonly statement?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    resourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    resourceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const CancelSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    subscriptionId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1224),
    ),
  }),
);

export type CancelSubscriptionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly subscriptionId: typeof Schema_String.Type;
};

export const ExternalResourceException = AccessDeniedException;

export type ExternalResourceException = {
  readonly message: typeof Schema_String.Type;
};

export const LicenseNotFoundException = AccessDeniedException;

export type LicenseNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const CheckDocumentAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    documentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1825),
      schemaPattern_7,
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CheckDocumentAccessRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly documentId: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
};

export const CreateAnonymousWebExperienceUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      webExperienceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_8,
      ),
      sessionDurationInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(60).annotate({
              expected: "a value less than or equal to 60",
            }),
          ),
        ),
      ),
    }),
  );

export type CreateAnonymousWebExperienceUrlRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly webExperienceId: typeof Schema_String.Type;
  readonly sessionDurationInMinutes?: typeof Schema_Number.Type;
};

export const CreateAnonymousWebExperienceUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      anonymousUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type CreateAnonymousWebExperienceUrlResponseContent = {
  readonly anonymousUrl?: typeof Schema_String.Type;
};

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateApplicationResponseContent = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly applicationArn?: typeof Schema_String.Type;
};

export const CreateChatResponseConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      chatResponseConfigurationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      chatResponseConfigurationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1284),
        schemaPattern_6,
      ),
    }),
  );

export type CreateChatResponseConfigurationResponseContent = {
  readonly chatResponseConfigurationId: typeof Schema_String.Type;
  readonly chatResponseConfigurationArn: typeof Schema_String.Type;
};

export const CreateDataAccessorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataAccessorId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      idcApplicationArn: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(1224),
        schemaPattern_14,
      ),
      dataAccessorArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_6,
      ),
    }),
  );

export type CreateDataAccessorResponseContent = {
  readonly dataAccessorId: typeof Schema_String.Type;
  readonly idcApplicationArn: typeof Schema_String.Type;
  readonly dataAccessorArn: typeof Schema_String.Type;
};

export const CreateDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      dataSourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreateDataSourceResponseContent = {
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly dataSourceArn?: typeof Schema_String.Type;
};

export const CreateIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type CreateIndexResponseContent = {
  readonly indexId?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
};

export const CreateRetrieverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      retrieverId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      retrieverArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreateRetrieverResponseContent = {
  readonly retrieverId?: typeof Schema_String.Type;
  readonly retrieverArn?: typeof Schema_String.Type;
};

export const CreateWebExperienceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      webExperienceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_8,
          ),
        ),
      ),
      webExperienceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateWebExperienceResponseContent = {
  readonly webExperienceId?: typeof Schema_String.Type;
  readonly webExperienceArn?: typeof Schema_String.Type;
};

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const DeleteAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    attachmentId: Schema_String.check(schemaPattern_17),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type DeleteAttachmentRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly conversationId: typeof Schema_String.Type;
  readonly attachmentId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
};

export const DeleteChatControlsConfigurationRequest = DeleteApplicationRequest;

export type DeleteChatControlsConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const DeleteChatResponseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      chatResponseConfigurationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
  );

export type DeleteChatResponseConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly chatResponseConfigurationId: typeof Schema_String.Type;
};

export const DeleteConversationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type DeleteConversationRequest = {
  readonly conversationId: typeof Schema_String.Type;
  readonly applicationId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
};

export const DeleteDataAccessorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    dataAccessorId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteDataAccessorRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly dataAccessorId: typeof Schema_String.Type;
};

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    dataSourceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteDataSourceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
};

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    groupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type DeleteGroupRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly groupName: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
};

export const DeleteIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteIndexRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
};

export const DeletePluginRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_15,
    ),
  }),
);

export type DeletePluginRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly pluginId: typeof Schema_String.Type;
};

export const DeleteRetrieverRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    retrieverId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type DeleteRetrieverRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly retrieverId: typeof Schema_String.Type;
};

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type DeleteUserRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
};

export const DeleteWebExperienceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    webExperienceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_8,
    ),
  }),
);

export type DeleteWebExperienceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly webExperienceId: typeof Schema_String.Type;
};

export const DisassociatePermissionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      statementId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
);

export type DisassociatePermissionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly statementId: typeof Schema_String.Type;
};

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const GetChatControlsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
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
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
  );

export type GetChatControlsConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetChatResponseConfigurationRequest =
  DeleteChatResponseConfigurationRequest;

export type GetChatResponseConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly chatResponseConfigurationId: typeof Schema_String.Type;
};

export const GetDataAccessorRequest = DeleteDataAccessorRequest;

export type GetDataAccessorRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly dataAccessorId: typeof Schema_String.Type;
};

export const GetDataSourceRequest = DeleteDataSourceRequest;

export type GetDataSourceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
};

export const GetDocumentContentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      presignedUrl: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      mimeType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
  );

export type GetDocumentContentResponseContent = {
  readonly presignedUrl: typeof Schema_String.Type;
  readonly mimeType: typeof Schema_String.Type;
};

export const GetGroupRequest = DeleteGroupRequest;

export type GetGroupRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly groupName: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
};

export const GetIndexRequest = DeleteIndexRequest;

export type GetIndexRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
};

export const GetMediaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    messageId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    mediaId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type GetMediaRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly conversationId: typeof Schema_String.Type;
  readonly messageId: typeof Schema_String.Type;
  readonly mediaId: typeof Schema_String.Type;
};

export const GetMediaResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mediaBytes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mediaMimeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type GetMediaResponseContent = {
  readonly mediaBytes?: typeof Schema_String.Type;
  readonly mediaMimeType?: typeof Schema_String.Type;
};

export const MediaTooLargeException = AccessDeniedException;

export type MediaTooLargeException = {
  readonly message: typeof Schema_String.Type;
};

export const GetPluginRequest = DeletePluginRequest;

export type GetPluginRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly pluginId: typeof Schema_String.Type;
};

export const GetPolicyRequest = DeleteApplicationRequest;

export type GetPolicyRequest = {
  readonly applicationId: typeof Schema_String.Type;
};

export const GetPolicyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type GetPolicyResponseContent = {
  readonly policy?: typeof Schema_String.Type;
};

export const GetRetrieverRequest = DeleteRetrieverRequest;

export type GetRetrieverRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly retrieverId: typeof Schema_String.Type;
};

export const GetUserRequest = DeleteUserRequest;

export type GetUserRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
};

export const GetWebExperienceRequest = DeleteWebExperienceRequest;

export type GetWebExperienceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly webExperienceId: typeof Schema_String.Type;
};

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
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

export type ListApplicationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAttachmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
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

export type ListAttachmentsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly conversationId?: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListChatResponseConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
  );

export type ListChatResponseConfigurationsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListConversationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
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

export type ListConversationsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDataAccessorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1500),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type ListDataAccessorsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDataSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type ListDataSourcesRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDocumentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    dataSourceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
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

export type ListDocumentsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly dataSourceIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    updatedEarlierThan: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type ListGroupsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly updatedEarlierThan: typeof Schema_Number.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListIndicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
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

export type ListIndicesRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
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

export type ListMessagesRequest = {
  readonly conversationId: typeof Schema_String.Type;
  readonly applicationId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPluginActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_15,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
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
  }),
);

export type ListPluginActionsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly pluginId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPluginTypeMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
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
    }),
);

export type ListPluginTypeMetadataRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPluginsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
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
  }),
);

export type ListPluginsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListRetrieversRequest = ListPluginsRequest;

export type ListRetrieversRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSubscriptionsRequest = ListIndicesRequest;

export type ListSubscriptionsRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
};

export const ListWebExperiencesRequest = ListIndicesRequest;

export type ListWebExperiencesRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const StartDataSourceSyncJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSourceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      indexId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type StartDataSourceSyncJobRequest = {
  readonly dataSourceId: typeof Schema_String.Type;
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
};

export const StartDataSourceSyncJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type StartDataSourceSyncJobResponseContent = {
  readonly executionId?: typeof Schema_String.Type;
};

export const StopDataSourceSyncJobRequest = StartDataSourceSyncJobRequest;

export type StopDataSourceSyncJobRequest = {
  readonly dataSourceId: typeof Schema_String.Type;
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const DeleteDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1825),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "DeleteDocument" }),
);

export type DeleteDocument = {
  readonly documentId: typeof Schema_String.Type;
};

export const ChatMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChatMode" }),
);

export type ChatMode = typeof Schema_String.Type;

export const AuthChallengeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizationUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "AuthChallengeRequest" }),
);

export type AuthChallengeRequest = {
  readonly authorizationUrl: typeof Schema_String.Type;
};

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof Schema_String.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly kmsKeyId?: typeof Schema_String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly key: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const QuickSightConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientNamespace: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_20,
    ),
  }).annotate({ identifier: "QuickSightConfiguration" }),
);

export type QuickSightConfiguration = {
  readonly clientNamespace: typeof Schema_String.Type;
};

export const DataSourceVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_21,
      ),
    ),
    securityGroupIds: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_21,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "DataSourceVpcConfiguration" }),
);

export type DataSourceVpcConfiguration = {
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const IndexType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexType" }),
);

export type IndexType = typeof Schema_String.Type;

export const IndexCapacityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    units: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IndexCapacityConfiguration" }),
);

export type IndexCapacityConfiguration = {
  readonly units?: typeof Schema_Number.Type;
};

export const PluginType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginType" }),
);

export type PluginType = typeof Schema_String.Type;

export const PluginBuildStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginBuildStatus" }),
);

export type PluginBuildStatus = typeof Schema_String.Type;

export const RetrieverType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrieverType" }),
);

export type RetrieverType = typeof Schema_String.Type;

export const SubscriptionPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        user: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_22,
        ),
      }).annotate({ title: "user" }),
      Schema_Struct({
        group: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(47),
          schemaPattern_22,
        ),
      }).annotate({ title: "group" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SubscriptionPrincipal" }),
);

export type SubscriptionPrincipal =
  | {
      readonly user: typeof Schema_String.Type;
    }
  | {
      readonly group: typeof Schema_String.Type;
    };

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionType" }),
);

export type SubscriptionType = typeof Schema_String.Type;

export const UserAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "UserAlias" }),
);

export type UserAlias = {
  readonly indexId?: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
};

export const WebExperienceSamplePromptsControlMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "WebExperienceSamplePromptsControlMode",
    }),
  );

export type WebExperienceSamplePromptsControlMode = typeof Schema_String.Type;

export const CustomizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customCSSUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_23,
        ),
      ),
    ),
    logoUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_24,
        ),
      ),
    ),
    fontUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_25,
        ),
      ),
    ),
    faviconUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomizationConfiguration" }),
);

export type CustomizationConfiguration = {
  readonly customCSSUrl?: typeof Schema_String.Type;
  readonly logoUrl?: typeof Schema_String.Type;
  readonly fontUrl?: typeof Schema_String.Type;
  readonly faviconUrl?: typeof Schema_String.Type;
};

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof Schema_String.Type;

export const ResponseScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponseScope" }),
);

export type ResponseScope = typeof Schema_String.Type;

export const BlockedPhrasesConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      blockedPhrases: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(36), schemaPattern_7),
          ),
        ),
      ),
      systemMessageOverride: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(350), schemaPattern_7),
        ),
      ),
    }).annotate({ identifier: "BlockedPhrasesConfiguration" }),
);

export type BlockedPhrasesConfiguration = {
  readonly blockedPhrases?: ReadonlyArray<typeof Schema_String.Type>;
  readonly systemMessageOverride?: typeof Schema_String.Type;
};

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceStatus" }),
);

export type DataSourceStatus = typeof Schema_String.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof Schema_String.Type;

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = typeof Schema_String.Type;

export const PluginState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginState" }),
);

export type PluginState = typeof Schema_String.Type;

export const RetrieverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetrieverStatus" }),
);

export type RetrieverStatus = typeof Schema_String.Type;

export const WebExperienceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebExperienceStatus" }),
);

export type WebExperienceStatus = typeof Schema_String.Type;

export const Conversation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    title: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Conversation" }),
);

export type Conversation = {
  readonly conversationId?: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
};

export const DataSourceSyncJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceSyncJobStatus" }),
);

export type DataSourceSyncJobStatus = typeof Schema_String.Type;

export const GroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "GroupSummary" }),
);

export type GroupSummary = {
  readonly groupName?: typeof Schema_String.Type;
};

export const ActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    instructionExample: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ActionSummary" }),
);

export type ActionSummary = {
  readonly actionIdentifier?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly instructionExample?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const MembershipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MembershipType" }),
);

export type MembershipType = typeof Schema_String.Type;

export const BlockedPhrasesConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      blockedPhrasesToCreateOrUpdate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(36), schemaPattern_7),
          ),
        ),
      ),
      blockedPhrasesToDelete: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMaxCodePoints(36), schemaPattern_7),
          ),
        ),
      ),
      systemMessageOverride: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(350), schemaPattern_7),
        ),
      ),
    }).annotate({ identifier: "BlockedPhrasesConfigurationUpdate" }),
  );

export type BlockedPhrasesConfigurationUpdate = {
  readonly blockedPhrasesToCreateOrUpdate?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly blockedPhrasesToDelete?: ReadonlyArray<typeof Schema_String.Type>;
  readonly systemMessageOverride?: typeof Schema_String.Type;
};

export const AuthChallengeRequestEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizationUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "AuthChallengeRequestEvent" }),
);

export type AuthChallengeRequestEvent = {
  readonly authorizationUrl: typeof Schema_String.Type;
};

export const PermissionConditionOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PermissionConditionOperator" }),
);

export type PermissionConditionOperator = typeof Schema_String.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof Schema_String.Type;

export const TextInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userMessage: Schema_String,
  }).annotate({ identifier: "TextInputEvent" }),
);

export type TextInputEvent = {
  readonly userMessage: typeof Schema_String.Type;
};

export const EndOfInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EndOfInputEvent" }),
);

export type EndOfInputEvent = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const AuthorizationResponseMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ).annotate({
      identifier: "AuthorizationResponseMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AuthorizationResponseMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const PluginConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_15,
    ),
  }).annotate({ identifier: "PluginConfiguration" }),
);

export type PluginConfiguration = {
  readonly pluginId: typeof Schema_String.Type;
};

export const AttachmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentStatus" }),
);

export type AttachmentStatus = typeof Schema_String.Type;

export const AttachmentsControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentsControlMode" }),
);

export type AttachmentsControlMode = typeof Schema_String.Type;

export const QAppsControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QAppsControlMode" }),
);

export type QAppsControlMode = typeof Schema_String.Type;

export const PersonalizationControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonalizationControlMode" }),
);

export type PersonalizationControlMode = typeof Schema_String.Type;

export const DataAccessorAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DataAccessorAuthenticationType" }),
);

export type DataAccessorAuthenticationType = typeof Schema_String.Type;

export const BasicAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_6,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "BasicAuthConfiguration" }),
);

export type BasicAuthConfiguration = {
  readonly secretArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
};

export const OAuth2ClientCredentialConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secretArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_6,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_6,
      ),
      authorizationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
      tokenUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OAuth2ClientCredentialConfiguration" }),
  );

export type OAuth2ClientCredentialConfiguration = {
  readonly secretArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly authorizationUrl?: typeof Schema_String.Type;
  readonly tokenUrl?: typeof Schema_String.Type;
};

export const NoAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoAuthConfiguration" }),
);

export type NoAuthConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const IdcAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idcApplicationArn: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(1224),
      schemaPattern_14,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "IdcAuthConfiguration" }),
);

export type IdcAuthConfiguration = {
  readonly idcApplicationArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
};

export const APISchemaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "APISchemaType" }),
);

export type APISchemaType = typeof Schema_String.Type;

export const KendraIndexConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "KendraIndexConfiguration" }),
);

export type KendraIndexConfiguration = {
  readonly indexId: typeof Schema_String.Type;
};

export const SamlProviderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authenticationUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1284),
      schemaPattern_31,
    ),
  }).annotate({ identifier: "SamlProviderConfiguration" }),
);

export type SamlProviderConfiguration = {
  readonly authenticationUrl: typeof Schema_String.Type;
};

export const OpenIDConnectProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secretsArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_6,
      ),
      secretsRole: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_6,
      ),
    }).annotate({ identifier: "OpenIDConnectProviderConfiguration" }),
  );

export type OpenIDConnectProviderConfiguration = {
  readonly secretsArn: typeof Schema_String.Type;
  readonly secretsRole: typeof Schema_String.Type;
};

export const BrowserExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserExtension" }),
);

export type BrowserExtension = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof Schema_String.Type;

export const AutoSubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoSubscriptionStatus" }),
);

export type AutoSubscriptionStatus = typeof Schema_String.Type;

export const OrchestrationControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrchestrationControl" }),
);

export type OrchestrationControl = typeof Schema_String.Type;

export const CreatorModeControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CreatorModeControl" }),
);

export type CreatorModeControl = typeof Schema_String.Type;

export const HallucinationReductionControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "HallucinationReductionControl" }),
);

export type HallucinationReductionControl = typeof Schema_String.Type;

export const ChatResponseConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ChatResponseConfigurationStatus" }),
);

export type ChatResponseConfigurationStatus = typeof Schema_String.Type;

export const GroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupStatus" }),
);

export type GroupStatus = typeof Schema_String.Type;

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof Schema_String.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const TextDocumentStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexedTextBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    indexedTextDocumentCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TextDocumentStatistics" }),
);

export type TextDocumentStatistics = {
  readonly indexedTextBytes?: typeof Schema_Number.Type;
  readonly indexedTextDocumentCount?: typeof Schema_Number.Type;
};

export const SamlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metadataXML: Schema_String.check(
      Schema_isMinCodePoints(1000),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_32,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_6,
    ),
    userIdAttribute: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    userGroupAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "SamlConfiguration" }),
);

export type SamlConfiguration = {
  readonly metadataXML: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly userIdAttribute: typeof Schema_String.Type;
  readonly userGroupAttribute?: typeof Schema_String.Type;
};

export const DataSourceSyncJobMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentsAdded: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
    documentsModified: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
    documentsDeleted: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
    documentsFailed: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
    documentsScanned: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
  }).annotate({ identifier: "DataSourceSyncJobMetrics" }),
);

export type DataSourceSyncJobMetrics = {
  readonly documentsAdded?: typeof Schema_String.Type;
  readonly documentsModified?: typeof Schema_String.Type;
  readonly documentsDeleted?: typeof Schema_String.Type;
  readonly documentsFailed?: typeof Schema_String.Type;
  readonly documentsScanned?: typeof Schema_String.Type;
};

export const DocumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentStatus" }),
);

export type DocumentStatus = typeof Schema_String.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof Schema_String.Type;

export const PluginTypeCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginTypeCategory" }),
);

export type PluginTypeCategory = typeof Schema_String.Type;

export const MessageUsefulness = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageUsefulness" }),
);

export type MessageUsefulness = typeof Schema_String.Type;

export const MessageUsefulnessReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageUsefulnessReason" }),
);

export type MessageUsefulnessReason = typeof Schema_String.Type;

export const S3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_30,
    ),
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "S3" }),
);

export type S3 = {
  readonly bucket: typeof Schema_String.Type;
  readonly key: typeof Schema_String.Type;
};

export const RetrieverContentSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retrieverId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }).annotate({ identifier: "RetrieverContentSource" }),
);

export type RetrieverContentSource = {
  readonly retrieverId: typeof Schema_String.Type;
};

export const SystemMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SystemMessageType" }),
);

export type SystemMessageType = typeof Schema_String.Type;

export const DocumentAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(Schema_isMaxCodePoints(2048)),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        stringListValue: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      }).annotate({ title: "stringListValue" }),
      Schema_Struct({
        longValue: Schema_Number.check(Schema_isFinite()),
      }).annotate({ title: "longValue" }),
      Schema_Struct({
        dateValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "dateValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DocumentAttributeValue" }),
);

export type DocumentAttributeValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly stringListValue: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly longValue: typeof Schema_Number.Type;
    }
  | {
      readonly dateValue: typeof Schema_Number.Type;
    };

export const MemberRelation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberRelation" }),
);

export type MemberRelation = typeof Schema_String.Type;

export const ConversationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    attachmentId: Schema_String.check(schemaPattern_17),
  }).annotate({ identifier: "ConversationSource" }),
);

export type ConversationSource = {
  readonly conversationId: typeof Schema_String.Type;
  readonly attachmentId: typeof Schema_String.Type;
};

export const ActionExecutionPayloadField = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      value: Schema_Json.annotate({ expected: "JSON value" }),
    }).annotate({ identifier: "ActionExecutionPayloadField" }),
);

export type ActionExecutionPayloadField = {
  readonly value: typeof Schema_Json.Type;
};

export const SnippetExcerpt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnippetExcerpt" }),
);

export type SnippetExcerpt = {
  readonly text?: typeof Schema_String.Type;
};

export const InstructionCollection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responseLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    targetAudience: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    perspective: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    outputStyle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    identity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    tone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    customInstructions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    examples: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "InstructionCollection" }),
);

export type InstructionCollection = {
  readonly responseLength?: typeof Schema_String.Type;
  readonly targetAudience?: typeof Schema_String.Type;
  readonly perspective?: typeof Schema_String.Type;
  readonly outputStyle?: typeof Schema_String.Type;
  readonly identity?: typeof Schema_String.Type;
  readonly tone?: typeof Schema_String.Type;
  readonly customInstructions?: typeof Schema_String.Type;
  readonly examples?: typeof Schema_String.Type;
};

export const DataAccessorIdcTrustedTokenIssuerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      idcTrustedTokenIssuerArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_34,
      ),
    }).annotate({
      identifier: "DataAccessorIdcTrustedTokenIssuerConfiguration",
    }),
  );

export type DataAccessorIdcTrustedTokenIssuerConfiguration = {
  readonly idcTrustedTokenIssuerArn: typeof Schema_String.Type;
};

export const DocumentContentOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentContentOperator" }),
);

export type DocumentContentOperator = typeof Schema_String.Type;

export const ImageExtractionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageExtractionStatus" }),
);

export type ImageExtractionStatus = typeof Schema_String.Type;

export const AudioExtractionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioExtractionStatus" }),
);

export type AudioExtractionStatus = typeof Schema_String.Type;

export const VideoExtractionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoExtractionStatus" }),
);

export type VideoExtractionStatus = typeof Schema_String.Type;

export const UsersAndGroups = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
    userGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "UsersAndGroups" }),
);

export type UsersAndGroups = {
  readonly userIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly userGroups?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof Schema_String.Type;

export const ScoreConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoreConfidence" }),
);

export type ScoreConfidence = typeof Schema_String.Type;

export const ActionPayloadFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionPayloadFieldType" }),
);

export type ActionPayloadFieldType = typeof Schema_String.Type;

export const ActionReviewPayloadFieldAllowedValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      displayValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }).annotate({ identifier: "ActionReviewPayloadFieldAllowedValue" }),
  );

export type ActionReviewPayloadFieldAllowedValue = {
  readonly value?: typeof Schema_Json.Type;
  readonly displayValue?: typeof Schema_Json.Type;
};

export const ImageSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mediaId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    mediaMimeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageSourceDetails" }),
);

export type ImageSourceDetails = {
  readonly mediaId?: typeof Schema_String.Type;
  readonly mediaMimeType?: typeof Schema_String.Type;
};

export const DocumentEnrichmentConditionOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DocumentEnrichmentConditionOperator",
    }),
  );

export type DocumentEnrichmentConditionOperator = typeof Schema_String.Type;

export const AttributeValueOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttributeValueOperator" }),
);

export type AttributeValueOperator = typeof Schema_String.Type;

export const ContentBlockerRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemMessageOverride: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(350), schemaPattern_7),
      ),
    ),
  }).annotate({ identifier: "ContentBlockerRule" }),
);

export type ContentBlockerRule = {
  readonly systemMessageOverride?: typeof Schema_String.Type;
};

export const AudioExtractionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioExtractionType" }),
);

export type AudioExtractionType = typeof Schema_String.Type;

export const VideoExtractionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoExtractionType" }),
);

export type VideoExtractionType = typeof Schema_String.Type;

export const EligibleDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "EligibleDataSource" }),
);

export type EligibleDataSource = {
  readonly indexId?: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
};

export const ReadAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReadAccessType" }),
);

export type ReadAccessType = typeof Schema_String.Type;

export const DocumentAttributeBoostingLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DocumentAttributeBoostingLevel" }),
);

export type DocumentAttributeBoostingLevel = typeof Schema_String.Type;

export const NumberAttributeBoostingType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NumberAttributeBoostingType" }),
);

export type NumberAttributeBoostingType = typeof Schema_String.Type;

export const StringAttributeValueBoostingLevel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "StringAttributeValueBoostingLevel" }),
  );

export type StringAttributeValueBoostingLevel = typeof Schema_String.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    reason: ValidationExceptionReason,
    fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fields?: ReadonlyArray<ValidationExceptionField>;
};

export const BatchDeleteDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    documents: Schema_Array(DeleteDocument),
    dataSourceSyncId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type BatchDeleteDocumentRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly documents: ReadonlyArray<DeleteDocument>;
  readonly dataSourceSyncId?: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly resourceARN: typeof Schema_String.Type;
  readonly tags: ReadonlyArray<Tag>;
};

export const CreateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    capacityConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IndexCapacityConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type CreateIndexRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type?: IndexType;
  readonly tags?: ReadonlyArray<Tag>;
  readonly capacityConfiguration?: IndexCapacityConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ListPluginTypeActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pluginType: PluginType,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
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
    }),
);

export type ListPluginTypeActionsRequest = {
  readonly pluginType: PluginType;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const CreatePluginResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      pluginId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_15,
          ),
        ),
      ),
      pluginArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      buildStatus: Schema_optionalKey(
        optionalRestJsonMember(PluginBuildStatus),
      ),
    }),
);

export type CreatePluginResponseContent = {
  readonly pluginId?: typeof Schema_String.Type;
  readonly pluginArn?: typeof Schema_String.Type;
  readonly buildStatus?: PluginBuildStatus;
};

export const CreateSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    principal: SubscriptionPrincipal,
    type: SubscriptionType,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type CreateSubscriptionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly principal: SubscriptionPrincipal;
  readonly type: SubscriptionType;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    subscriptionId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1224),
    ),
    type: SubscriptionType,
  }),
);

export type UpdateSubscriptionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly subscriptionId: typeof Schema_String.Type;
  readonly type: SubscriptionType;
};

export const SubscriptionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(SubscriptionType)),
  }).annotate({ identifier: "SubscriptionDetails" }),
);

export type SubscriptionDetails = {
  readonly type?: SubscriptionType;
};

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    userAliases: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(UserAlias).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type CreateUserRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly userAliases?: ReadonlyArray<UserAlias>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userAliases: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserAlias)),
    ),
  }),
);

export type GetUserResponseContent = {
  readonly userAliases?: ReadonlyArray<UserAlias>;
};

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    userAliasesToUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserAlias)),
    ),
    userAliasesToDelete: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserAlias)),
    ),
  }),
);

export type UpdateUserRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly userAliasesToUpdate?: ReadonlyArray<UserAlias>;
  readonly userAliasesToDelete?: ReadonlyArray<UserAlias>;
};

export const UpdateUserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userAliasesAdded: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserAlias)),
    ),
    userAliasesUpdated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserAlias)),
    ),
    userAliasesDeleted: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(UserAlias)),
    ),
  }),
);

export type UpdateUserResponseContent = {
  readonly userAliasesAdded?: ReadonlyArray<UserAlias>;
  readonly userAliasesUpdated?: ReadonlyArray<UserAlias>;
  readonly userAliasesDeleted?: ReadonlyArray<UserAlias>;
};

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    applicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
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
    status: Schema_optionalKey(optionalRestJsonMember(ApplicationStatus)),
    identityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
    quickSightConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QuickSightConfiguration),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = {
  readonly displayName?: typeof Schema_String.Type;
  readonly applicationId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly status?: ApplicationStatus;
  readonly identityType?: IdentityType;
  readonly quickSightConfiguration?: QuickSightConfiguration;
};

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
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
    status: Schema_optionalKey(optionalRestJsonMember(DataSourceStatus)),
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = {
  readonly displayName?: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly status?: DataSourceStatus;
};

export const GetDocumentContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    documentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1825),
      schemaPattern_7,
    ),
    outputFormat: Schema_optionalKey(optionalRestJsonMember(OutputFormat)),
  }),
);

export type GetDocumentContentRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly documentId: typeof Schema_String.Type;
  readonly outputFormat?: OutputFormat;
};

export const Index = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    indexId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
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
    status: Schema_optionalKey(optionalRestJsonMember(IndexStatus)),
  }).annotate({ identifier: "Index" }),
);

export type Index = {
  readonly displayName?: typeof Schema_String.Type;
  readonly indexId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly status?: IndexStatus;
};

export const Plugin = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pluginId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_15,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(PluginType)),
    serverUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(PluginState)),
    buildStatus: Schema_optionalKey(optionalRestJsonMember(PluginBuildStatus)),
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
  }).annotate({ identifier: "Plugin" }),
);

export type Plugin = {
  readonly pluginId?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly type?: PluginType;
  readonly serverUrl?: typeof Schema_String.Type;
  readonly state?: PluginState;
  readonly buildStatus?: PluginBuildStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const Retriever = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    retrieverId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(RetrieverType)),
    status: Schema_optionalKey(optionalRestJsonMember(RetrieverStatus)),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "Retriever" }),
);

export type Retriever = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly retrieverId?: typeof Schema_String.Type;
  readonly type?: RetrieverType;
  readonly status?: RetrieverStatus;
  readonly displayName?: typeof Schema_String.Type;
};

export const WebExperience = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    webExperienceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_8,
        ),
      ),
    ),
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
    defaultEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(WebExperienceStatus)),
  }).annotate({ identifier: "WebExperience" }),
);

export type WebExperience = {
  readonly webExperienceId?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly defaultEndpoint?: typeof Schema_String.Type;
  readonly status?: WebExperienceStatus;
};

export const ListConversationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      conversations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Conversation)),
      ),
    }),
  );

export type ListConversationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly conversations?: ReadonlyArray<Conversation>;
};

export const ListDataSourceSyncJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSourceId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      indexId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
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
      statusFilter: Schema_optionalKey(
        optionalRestJsonMember(DataSourceSyncJobStatus),
      ),
    }),
);

export type ListDataSourceSyncJobsRequest = {
  readonly dataSourceId: typeof Schema_String.Type;
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly statusFilter?: DataSourceSyncJobStatus;
};

export const ListGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupSummary)),
    ),
  }),
);

export type ListGroupsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items?: ReadonlyArray<GroupSummary>;
};

export const ListPluginActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActionSummary)),
      ),
    }),
  );

export type ListPluginActionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items?: ReadonlyArray<ActionSummary>;
};

export const ListPluginTypeActionsResponseContent =
  ListPluginActionsResponseContent;

export type ListPluginTypeActionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items?: ReadonlyArray<ActionSummary>;
};

export const AssociatedGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "AssociatedGroup" }),
);

export type AssociatedGroup = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: MembershipType;
};

export const AssociatedUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "AssociatedUser" }),
);

export type AssociatedUser = {
  readonly id?: typeof Schema_String.Type;
  readonly type?: MembershipType;
};

export const MemberGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "MemberGroup" }),
);

export type MemberGroup = {
  readonly groupName: typeof Schema_String.Type;
  readonly type?: MembershipType;
};

export const MemberUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "MemberUser" }),
);

export type MemberUser = {
  readonly userId: typeof Schema_String.Type;
  readonly type?: MembershipType;
};

export const DocumentAclUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "DocumentAclUser" }),
);

export type DocumentAclUser = {
  readonly id?: typeof Schema_String.Type;
  readonly type?: MembershipType;
};

export const DocumentAclGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "DocumentAclGroup" }),
);

export type DocumentAclGroup = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: MembershipType;
};

export const PermissionCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conditionOperator: PermissionConditionOperator,
    conditionKey: Schema_String.check(schemaPattern_18),
    conditionValues: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
        schemaPattern_19,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "PermissionCondition" }),
);

export type PermissionCondition = {
  readonly conditionOperator: PermissionConditionOperator;
  readonly conditionKey: typeof Schema_String.Type;
  readonly conditionValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const AuthChallengeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responseMap: AuthorizationResponseMap,
  }).annotate({ identifier: "AuthChallengeResponse" }),
);

export type AuthChallengeResponse = {
  readonly responseMap: AuthorizationResponseMap;
};

export const AuthChallengeResponseEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responseMap: AuthorizationResponseMap,
  }).annotate({ identifier: "AuthChallengeResponseEvent" }),
);

export type AuthChallengeResponseEvent = {
  readonly responseMap: AuthorizationResponseMap;
};

export const ChatModeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        pluginConfiguration: PluginConfiguration,
      }).annotate({ title: "pluginConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChatModeConfiguration" }),
);

export type ChatModeConfiguration = {
  readonly pluginConfiguration: PluginConfiguration;
};

export const AttachmentsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachmentsControlMode: AttachmentsControlMode,
  }).annotate({ identifier: "AttachmentsConfiguration" }),
);

export type AttachmentsConfiguration = {
  readonly attachmentsControlMode: AttachmentsControlMode;
};

export const AppliedAttachmentsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attachmentsControlMode: Schema_optionalKey(
        optionalRestJsonMember(AttachmentsControlMode),
      ),
    }).annotate({ identifier: "AppliedAttachmentsConfiguration" }),
);

export type AppliedAttachmentsConfiguration = {
  readonly attachmentsControlMode?: AttachmentsControlMode;
};

export const QAppsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    qAppsControlMode: QAppsControlMode,
  }).annotate({ identifier: "QAppsConfiguration" }),
);

export type QAppsConfiguration = {
  readonly qAppsControlMode: QAppsControlMode;
};

export const PersonalizationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      personalizationControlMode: PersonalizationControlMode,
    }).annotate({ identifier: "PersonalizationConfiguration" }),
);

export type PersonalizationConfiguration = {
  readonly personalizationControlMode: PersonalizationControlMode;
};

export const PluginAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        basicAuthConfiguration: BasicAuthConfiguration,
      }).annotate({ title: "basicAuthConfiguration" }),
      Schema_Struct({
        oAuth2ClientCredentialConfiguration:
          OAuth2ClientCredentialConfiguration,
      }).annotate({ title: "oAuth2ClientCredentialConfiguration" }),
      Schema_Struct({
        noAuthConfiguration: NoAuthConfiguration,
      }).annotate({ title: "noAuthConfiguration" }),
      Schema_Struct({
        idcAuthConfiguration: IdcAuthConfiguration,
      }).annotate({ title: "idcAuthConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PluginAuthConfiguration" }),
);

export type PluginAuthConfiguration =
  | {
      readonly basicAuthConfiguration: BasicAuthConfiguration;
    }
  | {
      readonly oAuth2ClientCredentialConfiguration: OAuth2ClientCredentialConfiguration;
    }
  | {
      readonly noAuthConfiguration: NoAuthConfiguration;
    }
  | {
      readonly idcAuthConfiguration: IdcAuthConfiguration;
    };

export const IdentityProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          samlConfiguration: SamlProviderConfiguration,
        }).annotate({ title: "samlConfiguration" }),
        Schema_Struct({
          openIDConnectConfiguration: OpenIDConnectProviderConfiguration,
        }).annotate({ title: "openIDConnectConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IdentityProviderConfiguration" }),
);

export type IdentityProviderConfiguration =
  | {
      readonly samlConfiguration: SamlProviderConfiguration;
    }
  | {
      readonly openIDConnectConfiguration: OpenIDConnectProviderConfiguration;
    };

export const BrowserExtensionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabledBrowserExtensions: Schema_Array(BrowserExtension).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "BrowserExtensionConfiguration" }),
);

export type BrowserExtensionConfiguration = {
  readonly enabledBrowserExtensions: ReadonlyArray<BrowserExtension>;
};

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    errorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = {
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: ErrorCode;
};

export const AutoSubscriptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autoSubscribe: AutoSubscriptionStatus,
      defaultSubscriptionType: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionType),
      ),
    }).annotate({ identifier: "AutoSubscriptionConfiguration" }),
);

export type AutoSubscriptionConfiguration = {
  readonly autoSubscribe: AutoSubscriptionStatus;
  readonly defaultSubscriptionType?: SubscriptionType;
};

export const AppliedOrchestrationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      control: OrchestrationControl,
    }).annotate({ identifier: "AppliedOrchestrationConfiguration" }),
  );

export type AppliedOrchestrationConfiguration = {
  readonly control: OrchestrationControl;
};

export const OrchestrationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    control: OrchestrationControl,
  }).annotate({ identifier: "OrchestrationConfiguration" }),
);

export type OrchestrationConfiguration = {
  readonly control: OrchestrationControl;
};

export const AppliedCreatorModeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      creatorModeControl: CreatorModeControl,
    }).annotate({ identifier: "AppliedCreatorModeConfiguration" }),
);

export type AppliedCreatorModeConfiguration = {
  readonly creatorModeControl: CreatorModeControl;
};

export const CreatorModeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creatorModeControl: CreatorModeControl,
  }).annotate({ identifier: "CreatorModeConfiguration" }),
);

export type CreatorModeConfiguration = {
  readonly creatorModeControl: CreatorModeControl;
};

export const HallucinationReductionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      hallucinationReductionControl: Schema_optionalKey(
        optionalRestJsonMember(HallucinationReductionControl),
      ),
    }).annotate({ identifier: "HallucinationReductionConfiguration" }),
  );

export type HallucinationReductionConfiguration = {
  readonly hallucinationReductionControl?: HallucinationReductionControl;
};

export const ChatResponseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chatResponseConfigurationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    chatResponseConfigurationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1284),
      schemaPattern_6,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    responseConfigurationSummary: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    status: ChatResponseConfigurationStatus,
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
  }).annotate({ identifier: "ChatResponseConfiguration" }),
);

export type ChatResponseConfiguration = {
  readonly chatResponseConfigurationId: typeof Schema_String.Type;
  readonly chatResponseConfigurationArn: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly responseConfigurationSummary?: typeof Schema_String.Type;
  readonly status: ChatResponseConfigurationStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const DocumentAttributeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(30),
            schemaPattern_28,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(AttributeType)),
      search: Schema_optionalKey(optionalRestJsonMember(Status)),
    }).annotate({ identifier: "DocumentAttributeConfiguration" }),
);

export type DocumentAttributeConfiguration = {
  readonly name?: typeof Schema_String.Type;
  readonly type?: AttributeType;
  readonly search?: Status;
};

export const IndexStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    textDocumentStatistics: Schema_optionalKey(
      optionalRestJsonMember(TextDocumentStatistics),
    ),
  }).annotate({ identifier: "IndexStatistics" }),
);

export type IndexStatistics = {
  readonly textDocumentStatistics?: TextDocumentStatistics;
};

export const WebExperienceAuthConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          samlConfiguration: SamlConfiguration,
        }).annotate({ title: "samlConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WebExperienceAuthConfiguration" }),
);

export type WebExperienceAuthConfiguration = {
  readonly samlConfiguration: SamlConfiguration;
};

export const PluginTypeMetadataSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(PluginType)),
    category: Schema_optionalKey(optionalRestJsonMember(PluginTypeCategory)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "PluginTypeMetadataSummary" }),
);

export type PluginTypeMetadataSummary = {
  readonly type?: PluginType;
  readonly category?: PluginTypeCategory;
  readonly description?: typeof Schema_String.Type;
};

export const MessageUsefulnessFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    usefulness: MessageUsefulness,
    reason: Schema_optionalKey(optionalRestJsonMember(MessageUsefulnessReason)),
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    submittedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MessageUsefulnessFeedback" }),
);

export type MessageUsefulnessFeedback = {
  readonly usefulness: MessageUsefulness;
  readonly reason?: MessageUsefulnessReason;
  readonly comment?: typeof Schema_String.Type;
  readonly submittedAt: typeof Schema_Number.Type;
};

export const DocumentContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        blob: Schema_String,
      }).annotate({ title: "blob" }),
      Schema_Struct({
        s3: S3,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DocumentContent" }),
);

export type DocumentContent =
  | {
      readonly blob: typeof Schema_String.Type;
    }
  | {
      readonly s3: S3;
    };

export const APISchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        payload: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "payload" }),
      Schema_Struct({
        s3: S3,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "APISchema" }),
);

export type APISchema =
  | {
      readonly payload: typeof Schema_String.Type;
    }
  | {
      readonly s3: S3;
    };

export const ContentSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        retriever: RetrieverContentSource,
      }).annotate({ title: "retriever" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentSource" }),
);

export type ContentSource = {
  readonly retriever: RetrieverContentSource;
};

export const TextOutputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemMessageType: Schema_optionalKey(
      optionalRestJsonMember(SystemMessageType),
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    systemMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    systemMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "TextOutputEvent" }),
);

export type TextOutputEvent = {
  readonly systemMessageType?: SystemMessageType;
  readonly conversationId?: typeof Schema_String.Type;
  readonly userMessageId?: typeof Schema_String.Type;
  readonly systemMessageId?: typeof Schema_String.Type;
  readonly systemMessage?: typeof Schema_String.Type;
};

export const DocumentAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_28,
    ),
    value: DocumentAttributeValue,
  }).annotate({ identifier: "DocumentAttribute" }),
);

export type DocumentAttribute = {
  readonly name: typeof Schema_String.Type;
  readonly value: DocumentAttributeValue;
};

export const CopyFromSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        conversation: ConversationSource,
      }).annotate({ title: "conversation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CopyFromSource" }),
);

export type CopyFromSource = {
  readonly conversation: ConversationSource;
};

export const ActionExecutionPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ActionExecutionPayloadField).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "ActionExecutionPayload",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type ActionExecutionPayload = Readonly<
  Record<typeof Schema_String.Type, ActionExecutionPayloadField>
>;

export const ResponseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instructionCollection: Schema_optionalKey(
      optionalRestJsonMember(InstructionCollection),
    ),
  }).annotate({ identifier: "ResponseConfiguration" }),
);

export type ResponseConfiguration = {
  readonly instructionCollection?: InstructionCollection;
};

export const DataAccessorAuthenticationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          idcTrustedTokenIssuerConfiguration:
            DataAccessorIdcTrustedTokenIssuerConfiguration,
        }).annotate({ title: "idcTrustedTokenIssuerConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DataAccessorAuthenticationConfiguration" }),
  );

export type DataAccessorAuthenticationConfiguration = {
  readonly idcTrustedTokenIssuerConfiguration: DataAccessorIdcTrustedTokenIssuerConfiguration;
};

export const ImageExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageExtractionStatus: ImageExtractionStatus,
    }).annotate({ identifier: "ImageExtractionConfiguration" }),
);

export type ImageExtractionConfiguration = {
  readonly imageExtractionStatus: ImageExtractionStatus;
};

export const AudioExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      audioExtractionStatus: AudioExtractionStatus,
    }).annotate({ identifier: "AudioExtractionConfiguration" }),
);

export type AudioExtractionConfiguration = {
  readonly audioExtractionStatus: AudioExtractionStatus;
};

export const VideoExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      videoExtractionStatus: VideoExtractionStatus,
    }).annotate({ identifier: "VideoExtractionConfiguration" }),
);

export type VideoExtractionConfiguration = {
  readonly videoExtractionStatus: VideoExtractionStatus;
};

export const ScoreAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scoreConfidence: Schema_optionalKey(
      optionalRestJsonMember(ScoreConfidence),
    ),
  }).annotate({ identifier: "ScoreAttributes" }),
);

export type ScoreAttributes = {
  readonly scoreConfidence?: ScoreConfidence;
};

export const ActionReviewPayloadField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    displayOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    displayDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ActionPayloadFieldType)),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    allowedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ActionReviewPayloadFieldAllowedValue),
      ),
    ),
    allowedFormat: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    arrayItemJsonSchema: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ActionReviewPayloadField" }),
);

export type ActionReviewPayloadField = {
  readonly displayName?: typeof Schema_String.Type;
  readonly displayOrder?: typeof Schema_Number.Type;
  readonly displayDescription?: typeof Schema_String.Type;
  readonly type?: ActionPayloadFieldType;
  readonly value?: typeof Schema_Json.Type;
  readonly allowedValues?: ReadonlyArray<ActionReviewPayloadFieldAllowedValue>;
  readonly allowedFormat?: typeof Schema_String.Type;
  readonly arrayItemJsonSchema?: typeof Schema_Json.Type;
  readonly required?: typeof Schema_Boolean.Type;
};

export const DocumentAttributeCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_28,
    ),
    operator: DocumentEnrichmentConditionOperator,
    value: Schema_optionalKey(optionalRestJsonMember(DocumentAttributeValue)),
  }).annotate({ identifier: "DocumentAttributeCondition" }),
);

export type DocumentAttributeCondition = {
  readonly key: typeof Schema_String.Type;
  readonly operator: DocumentEnrichmentConditionOperator;
  readonly value?: DocumentAttributeValue;
};

export const DocumentAttributeTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_28,
    ),
    value: Schema_optionalKey(optionalRestJsonMember(DocumentAttributeValue)),
    attributeValueOperator: Schema_optionalKey(
      optionalRestJsonMember(AttributeValueOperator),
    ),
  }).annotate({ identifier: "DocumentAttributeTarget" }),
);

export type DocumentAttributeTarget = {
  readonly key: typeof Schema_String.Type;
  readonly value?: DocumentAttributeValue;
  readonly attributeValueOperator?: AttributeValueOperator;
};

export const AudioSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mediaId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    mediaMimeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    startTimeMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endTimeMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    audioExtractionType: Schema_optionalKey(
      optionalRestJsonMember(AudioExtractionType),
    ),
  }).annotate({ identifier: "AudioSourceDetails" }),
);

export type AudioSourceDetails = {
  readonly mediaId?: typeof Schema_String.Type;
  readonly mediaMimeType?: typeof Schema_String.Type;
  readonly startTimeMilliseconds?: typeof Schema_Number.Type;
  readonly endTimeMilliseconds?: typeof Schema_Number.Type;
  readonly audioExtractionType?: AudioExtractionType;
};

export const VideoSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mediaId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    mediaMimeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    startTimeMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endTimeMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    videoExtractionType: Schema_optionalKey(
      optionalRestJsonMember(VideoExtractionType),
    ),
  }).annotate({ identifier: "VideoSourceDetails" }),
);

export type VideoSourceDetails = {
  readonly mediaId?: typeof Schema_String.Type;
  readonly mediaMimeType?: typeof Schema_String.Type;
  readonly startTimeMilliseconds?: typeof Schema_Number.Type;
  readonly endTimeMilliseconds?: typeof Schema_Number.Type;
  readonly videoExtractionType?: VideoExtractionType;
};

export const ContentRetrievalRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eligibleDataSources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EligibleDataSource).check(Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "ContentRetrievalRule" }),
);

export type ContentRetrievalRule = {
  readonly eligibleDataSources?: ReadonlyArray<EligibleDataSource>;
};

export const PrincipalUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    access: ReadAccessType,
    membershipType: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "PrincipalUser" }),
);

export type PrincipalUser = {
  readonly id?: typeof Schema_String.Type;
  readonly access: ReadAccessType;
  readonly membershipType?: MembershipType;
};

export const PrincipalGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    access: ReadAccessType,
    membershipType: Schema_optionalKey(optionalRestJsonMember(MembershipType)),
  }).annotate({ identifier: "PrincipalGroup" }),
);

export type PrincipalGroup = {
  readonly name?: typeof Schema_String.Type;
  readonly access: ReadAccessType;
  readonly membershipType?: MembershipType;
};

export const DateAttributeBoostingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      boostingLevel: DocumentAttributeBoostingLevel,
      boostingDurationInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(999999999).annotate({
              expected: "a value less than or equal to 999999999",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DateAttributeBoostingConfiguration" }),
  );

export type DateAttributeBoostingConfiguration = {
  readonly boostingLevel: DocumentAttributeBoostingLevel;
  readonly boostingDurationInSeconds?: typeof Schema_Number.Type;
};

export const StringListAttributeBoostingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      boostingLevel: DocumentAttributeBoostingLevel,
    }).annotate({ identifier: "StringListAttributeBoostingConfiguration" }),
  );

export type StringListAttributeBoostingConfiguration = {
  readonly boostingLevel: DocumentAttributeBoostingLevel;
};

export const NumberAttributeBoostingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      boostingLevel: DocumentAttributeBoostingLevel,
      boostingType: Schema_optionalKey(
        optionalRestJsonMember(NumberAttributeBoostingType),
      ),
    }).annotate({ identifier: "NumberAttributeBoostingConfiguration" }),
  );

export type NumberAttributeBoostingConfiguration = {
  readonly boostingLevel: DocumentAttributeBoostingLevel;
  readonly boostingType?: NumberAttributeBoostingType;
};

export const StringAttributeValueBoosting = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, StringAttributeValueBoostingLevel).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ).annotate({
        identifier: "StringAttributeValueBoosting",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type StringAttributeValueBoosting = Readonly<
  Record<typeof Schema_String.Type, StringAttributeValueBoostingLevel>
>;

export const CancelSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1224),
            schemaPattern_6,
          ),
        ),
      ),
      currentSubscription: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDetails),
      ),
      nextSubscription: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDetails),
      ),
    }),
  );

export type CancelSubscriptionResponseContent = {
  readonly subscriptionArn?: typeof Schema_String.Type;
  readonly currentSubscription?: SubscriptionDetails;
  readonly nextSubscription?: SubscriptionDetails;
};

export const CreateSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1224),
          ),
        ),
      ),
      subscriptionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1224),
            schemaPattern_6,
          ),
        ),
      ),
      currentSubscription: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDetails),
      ),
      nextSubscription: Schema_optionalKey(
        optionalRestJsonMember(SubscriptionDetails),
      ),
    }),
  );

export type CreateSubscriptionResponseContent = {
  readonly subscriptionId?: typeof Schema_String.Type;
  readonly subscriptionArn?: typeof Schema_String.Type;
  readonly currentSubscription?: SubscriptionDetails;
  readonly nextSubscription?: SubscriptionDetails;
};

export const UpdateSubscriptionResponseContent =
  CancelSubscriptionResponseContent;

export type UpdateSubscriptionResponseContent = {
  readonly subscriptionArn?: typeof Schema_String.Type;
  readonly currentSubscription?: SubscriptionDetails;
  readonly nextSubscription?: SubscriptionDetails;
};

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subscriptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1224),
        ),
      ),
    ),
    subscriptionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(1224),
          schemaPattern_6,
        ),
      ),
    ),
    principal: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionPrincipal),
    ),
    currentSubscription: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionDetails),
    ),
    nextSubscription: Schema_optionalKey(
      optionalRestJsonMember(SubscriptionDetails),
    ),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = {
  readonly subscriptionId?: typeof Schema_String.Type;
  readonly subscriptionArn?: typeof Schema_String.Type;
  readonly principal?: SubscriptionPrincipal;
  readonly currentSubscription?: SubscriptionDetails;
  readonly nextSubscription?: SubscriptionDetails;
};

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      applications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Application)),
      ),
    }),
);

export type ListApplicationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly applications?: ReadonlyArray<Application>;
};

export const ListDataSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSource)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
);

export type ListDataSourcesResponseContent = {
  readonly dataSources?: ReadonlyArray<DataSource>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListIndicesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    indices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Index))),
  }),
);

export type ListIndicesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly indices?: ReadonlyArray<Index>;
};

export const ListPluginsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(800)),
      ),
    ),
    plugins: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Plugin))),
  }),
);

export type ListPluginsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly plugins?: ReadonlyArray<Plugin>;
};

export const ListRetrieversResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      retrievers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Retriever)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
);

export type ListRetrieversResponseContent = {
  readonly retrievers?: ReadonlyArray<Retriever>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListWebExperiencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      webExperiences: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WebExperience)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
  );

export type ListWebExperiencesResponseContent = {
  readonly webExperiences?: ReadonlyArray<WebExperience>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GroupMembers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memberGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemberGroup)),
    ),
    memberUsers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemberUser)),
    ),
    s3PathForGroupMembers: Schema_optionalKey(optionalRestJsonMember(S3)),
  }).annotate({ identifier: "GroupMembers" }),
);

export type GroupMembers = {
  readonly memberGroups?: ReadonlyArray<MemberGroup>;
  readonly memberUsers?: ReadonlyArray<MemberUser>;
  readonly s3PathForGroupMembers?: S3;
};

export const DocumentAclCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memberRelation: Schema_optionalKey(optionalRestJsonMember(MemberRelation)),
    users: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentAclUser)),
    ),
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentAclGroup)),
    ),
  }).annotate({ identifier: "DocumentAclCondition" }),
);

export type DocumentAclCondition = {
  readonly memberRelation?: MemberRelation;
  readonly users?: ReadonlyArray<DocumentAclUser>;
  readonly groups?: ReadonlyArray<DocumentAclGroup>;
};

export const AssociatePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    statementId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    actions: Schema_Array(Schema_String.check(schemaPattern_3)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PermissionCondition).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    principal: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1284),
      schemaPattern_4,
    ),
  }),
);

export type AssociatePermissionRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly statementId: typeof Schema_String.Type;
  readonly actions: ReadonlyArray<typeof Schema_String.Type>;
  readonly conditions?: ReadonlyArray<PermissionCondition>;
  readonly principal: typeof Schema_String.Type;
};

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    identityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
    iamIdentityProviderArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    identityCenterInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(1224),
          schemaPattern_12,
        ),
      ),
    ),
    clientIdsForOIDC: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_13,
          ),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    encryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    attachmentsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AttachmentsConfiguration),
    ),
    qAppsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QAppsConfiguration),
    ),
    personalizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PersonalizationConfiguration),
    ),
    quickSightConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QuickSightConfiguration),
    ),
  }),
);

export type CreateApplicationRequest = {
  readonly displayName: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly identityType?: IdentityType;
  readonly iamIdentityProviderArn?: typeof Schema_String.Type;
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
  readonly clientIdsForOIDC?: ReadonlyArray<typeof Schema_String.Type>;
  readonly description?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly attachmentsConfiguration?: AttachmentsConfiguration;
  readonly qAppsConfiguration?: QAppsConfiguration;
  readonly personalizationConfiguration?: PersonalizationConfiguration;
  readonly quickSightConfiguration?: QuickSightConfiguration;
};

export const CreateWebExperienceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    subtitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    welcomeMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    samplePromptsControlMode: Schema_optionalKey(
      optionalRestJsonMember(WebExperienceSamplePromptsControlMode),
    ),
    origins: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    identityProviderConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IdentityProviderConfiguration),
    ),
    browserExtensionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BrowserExtensionConfiguration),
    ),
    customizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomizationConfiguration),
    ),
  }),
);

export type CreateWebExperienceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly subtitle?: typeof Schema_String.Type;
  readonly welcomeMessage?: typeof Schema_String.Type;
  readonly samplePromptsControlMode?: WebExperienceSamplePromptsControlMode;
  readonly origins?: ReadonlyArray<typeof Schema_String.Type>;
  readonly roleArn?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly browserExtensionConfiguration?: BrowserExtensionConfiguration;
  readonly customizationConfiguration?: CustomizationConfiguration;
};

export const FailedDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1825),
          schemaPattern_7,
        ),
      ),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "FailedDocument" }),
);

export type FailedDocument = {
  readonly id?: typeof Schema_String.Type;
  readonly error?: ErrorDetail;
  readonly dataSourceId?: typeof Schema_String.Type;
};

export const AttachmentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AttachmentStatus)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    attachmentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AttachmentOutput" }),
);

export type AttachmentOutput = {
  readonly name?: typeof Schema_String.Type;
  readonly status?: AttachmentStatus;
  readonly error?: ErrorDetail;
  readonly attachmentId?: typeof Schema_String.Type;
  readonly conversationId?: typeof Schema_String.Type;
};

export const GroupStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(GroupStatus)),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errorDetail: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
  }).annotate({ identifier: "GroupStatusDetail" }),
);

export type GroupStatusDetail = {
  readonly status?: GroupStatus;
  readonly lastUpdatedAt?: typeof Schema_Number.Type;
  readonly errorDetail?: ErrorDetail;
};

export const DataSourceSyncJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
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
    status: Schema_optionalKey(optionalRestJsonMember(DataSourceSyncJobStatus)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    dataSourceErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    metrics: Schema_optionalKey(
      optionalRestJsonMember(DataSourceSyncJobMetrics),
    ),
  }).annotate({ identifier: "DataSourceSyncJob" }),
);

export type DataSourceSyncJob = {
  readonly executionId?: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly status?: DataSourceSyncJobStatus;
  readonly error?: ErrorDetail;
  readonly dataSourceErrorCode?: typeof Schema_String.Type;
  readonly metrics?: DataSourceSyncJobMetrics;
};

export const DocumentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1825),
          schemaPattern_7,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DocumentStatus)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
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
  }).annotate({ identifier: "DocumentDetails" }),
);

export type DocumentDetails = {
  readonly documentId?: typeof Schema_String.Type;
  readonly status?: DocumentStatus;
  readonly error?: ErrorDetail;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      applicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      identityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
      iamIdentityProviderArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_11,
          ),
        ),
      ),
      identityCenterApplicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1224),
            schemaPattern_14,
          ),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ApplicationStatus)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_5,
          ),
        ),
      ),
      encryptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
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
      error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
      attachmentsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AppliedAttachmentsConfiguration),
      ),
      qAppsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QAppsConfiguration),
      ),
      personalizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PersonalizationConfiguration),
      ),
      autoSubscriptionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AutoSubscriptionConfiguration),
      ),
      clientIdsForOIDC: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_13,
            ),
          ),
        ),
      ),
      quickSightConfiguration: Schema_optionalKey(
        optionalRestJsonMember(QuickSightConfiguration),
      ),
    }),
);

export type GetApplicationResponseContent = {
  readonly displayName?: typeof Schema_String.Type;
  readonly applicationId?: typeof Schema_String.Type;
  readonly applicationArn?: typeof Schema_String.Type;
  readonly identityType?: IdentityType;
  readonly iamIdentityProviderArn?: typeof Schema_String.Type;
  readonly identityCenterApplicationArn?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly status?: ApplicationStatus;
  readonly description?: typeof Schema_String.Type;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly error?: ErrorDetail;
  readonly attachmentsConfiguration?: AppliedAttachmentsConfiguration;
  readonly qAppsConfiguration?: QAppsConfiguration;
  readonly personalizationConfiguration?: PersonalizationConfiguration;
  readonly autoSubscriptionConfiguration?: AutoSubscriptionConfiguration;
  readonly clientIdsForOIDC?: ReadonlyArray<typeof Schema_String.Type>;
  readonly quickSightConfiguration?: QuickSightConfiguration;
};

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    identityCenterInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(1224),
          schemaPattern_12,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    attachmentsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AttachmentsConfiguration),
    ),
    qAppsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(QAppsConfiguration),
    ),
    personalizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PersonalizationConfiguration),
    ),
    autoSubscriptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AutoSubscriptionConfiguration),
    ),
  }),
);

export type UpdateApplicationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly identityCenterInstanceArn?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly attachmentsConfiguration?: AttachmentsConfiguration;
  readonly qAppsConfiguration?: QAppsConfiguration;
  readonly personalizationConfiguration?: PersonalizationConfiguration;
  readonly autoSubscriptionConfiguration?: AutoSubscriptionConfiguration;
};

export const ListChatResponseConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      chatResponseConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChatResponseConfiguration)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
  );

export type ListChatResponseConfigurationsResponseContent = {
  readonly chatResponseConfigurations?: ReadonlyArray<ChatResponseConfiguration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    capacityConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IndexCapacityConfiguration),
    ),
    documentAttributeConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAttributeConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
    ),
  }),
);

export type UpdateIndexRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly capacityConfiguration?: IndexCapacityConfiguration;
  readonly documentAttributeConfigurations?: ReadonlyArray<DocumentAttributeConfiguration>;
};

export const GetIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    indexId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    indexArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(IndexStatus)),
    type: Schema_optionalKey(optionalRestJsonMember(IndexType)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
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
    capacityConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IndexCapacityConfiguration),
    ),
    documentAttributeConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAttributeConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    indexStatistics: Schema_optionalKey(
      optionalRestJsonMember(IndexStatistics),
    ),
  }),
);

export type GetIndexResponseContent = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly indexId?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly indexArn?: typeof Schema_String.Type;
  readonly status?: IndexStatus;
  readonly type?: IndexType;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly capacityConfiguration?: IndexCapacityConfiguration;
  readonly documentAttributeConfigurations?: ReadonlyArray<DocumentAttributeConfiguration>;
  readonly error?: ErrorDetail;
  readonly indexStatistics?: IndexStatistics;
};

export const GetWebExperienceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      webExperienceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_8,
          ),
        ),
      ),
      webExperienceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      defaultEndpoint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(WebExperienceStatus)),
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
      title: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      subtitle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
      welcomeMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      samplePromptsControlMode: Schema_optionalKey(
        optionalRestJsonMember(WebExperienceSamplePromptsControlMode),
      ),
      origins: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      identityProviderConfiguration: Schema_optionalKey(
        optionalRestJsonMember(IdentityProviderConfiguration),
      ),
      authenticationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WebExperienceAuthConfiguration),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
      browserExtensionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(BrowserExtensionConfiguration),
      ),
      customizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CustomizationConfiguration),
      ),
    }),
);

export type GetWebExperienceResponseContent = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly webExperienceId?: typeof Schema_String.Type;
  readonly webExperienceArn?: typeof Schema_String.Type;
  readonly defaultEndpoint?: typeof Schema_String.Type;
  readonly status?: WebExperienceStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly title?: typeof Schema_String.Type;
  readonly subtitle?: typeof Schema_String.Type;
  readonly welcomeMessage?: typeof Schema_String.Type;
  readonly samplePromptsControlMode?: WebExperienceSamplePromptsControlMode;
  readonly origins?: ReadonlyArray<typeof Schema_String.Type>;
  readonly roleArn?: typeof Schema_String.Type;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly authenticationConfiguration?: WebExperienceAuthConfiguration;
  readonly error?: ErrorDetail;
  readonly browserExtensionConfiguration?: BrowserExtensionConfiguration;
  readonly customizationConfiguration?: CustomizationConfiguration;
};

export const UpdateWebExperienceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    webExperienceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_8,
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    authenticationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WebExperienceAuthConfiguration),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    subtitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    welcomeMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
        ),
      ),
    ),
    samplePromptsControlMode: Schema_optionalKey(
      optionalRestJsonMember(WebExperienceSamplePromptsControlMode),
    ),
    identityProviderConfiguration: Schema_optionalKey(
      optionalRestJsonMember(IdentityProviderConfiguration),
    ),
    origins: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    browserExtensionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BrowserExtensionConfiguration),
    ),
    customizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomizationConfiguration),
    ),
  }),
);

export type UpdateWebExperienceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly webExperienceId: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly authenticationConfiguration?: WebExperienceAuthConfiguration;
  readonly title?: typeof Schema_String.Type;
  readonly subtitle?: typeof Schema_String.Type;
  readonly welcomeMessage?: typeof Schema_String.Type;
  readonly samplePromptsControlMode?: WebExperienceSamplePromptsControlMode;
  readonly identityProviderConfiguration?: IdentityProviderConfiguration;
  readonly origins?: ReadonlyArray<typeof Schema_String.Type>;
  readonly browserExtensionConfiguration?: BrowserExtensionConfiguration;
  readonly customizationConfiguration?: CustomizationConfiguration;
};

export const ListPluginTypeMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PluginTypeMetadataSummary)),
      ),
    }),
  );

export type ListPluginTypeMetadataResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly items?: ReadonlyArray<PluginTypeMetadataSummary>;
};

export const PutFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    conversationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    messageId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    messageCopiedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    messageUsefulness: Schema_optionalKey(
      optionalRestJsonMember(MessageUsefulnessFeedback),
    ),
  }),
);

export type PutFeedbackRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly conversationId: typeof Schema_String.Type;
  readonly messageId: typeof Schema_String.Type;
  readonly messageCopiedAt?: typeof Schema_Number.Type;
  readonly messageUsefulness?: MessageUsefulnessFeedback;
};

export const CustomPluginConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    apiSchemaType: APISchemaType,
    apiSchema: Schema_optionalKey(optionalRestJsonMember(APISchema)),
  }).annotate({ identifier: "CustomPluginConfiguration" }),
);

export type CustomPluginConfiguration = {
  readonly description: typeof Schema_String.Type;
  readonly apiSchemaType: APISchemaType;
  readonly apiSchema?: APISchema;
};

export const AttributeFilter: Schema_Codec<AttributeFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      andAllFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<AttributeFilter> => AttributeFilter,
            ),
          ),
        ),
      ),
      orAllFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<AttributeFilter> => AttributeFilter,
            ),
          ),
        ),
      ),
      notFilter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend((): Schema_Codec<AttributeFilter> => AttributeFilter),
        ),
      ),
      equalsTo: Schema_optionalKey(optionalRestJsonMember(DocumentAttribute)),
      containsAll: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      containsAny: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      greaterThan: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      greaterThanOrEquals: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
      lessThan: Schema_optionalKey(optionalRestJsonMember(DocumentAttribute)),
      lessThanOrEquals: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttribute),
      ),
    }).annotate({ identifier: "AttributeFilter" }),
  );

export type AttributeFilter = {
  readonly andAllFilters?: ReadonlyArray<AttributeFilter>;
  readonly orAllFilters?: ReadonlyArray<AttributeFilter>;
  readonly notFilter?: AttributeFilter;
  readonly equalsTo?: DocumentAttribute;
  readonly containsAll?: DocumentAttribute;
  readonly containsAny?: DocumentAttribute;
  readonly greaterThan?: DocumentAttribute;
  readonly greaterThanOrEquals?: DocumentAttribute;
  readonly lessThan?: DocumentAttribute;
  readonly lessThanOrEquals?: DocumentAttribute;
};

export const AttachmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    copyFrom: Schema_optionalKey(optionalRestJsonMember(CopyFromSource)),
  }).annotate({ identifier: "AttachmentInput" }),
);

export type AttachmentInput = {
  readonly data?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly copyFrom?: CopyFromSource;
};

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachmentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    copyFrom: Schema_optionalKey(optionalRestJsonMember(CopyFromSource)),
    fileType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    fileSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    md5chksum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AttachmentStatus)),
    error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = {
  readonly attachmentId?: typeof Schema_String.Type;
  readonly conversationId?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly copyFrom?: CopyFromSource;
  readonly fileType?: typeof Schema_String.Type;
  readonly fileSize?: typeof Schema_Number.Type;
  readonly md5chksum?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly status?: AttachmentStatus;
  readonly error?: ErrorDetail;
};

export const ActionExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_15,
    ),
    payload: ActionExecutionPayload,
    payloadFieldNameSeparator: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1),
    ),
  }).annotate({ identifier: "ActionExecution" }),
);

export type ActionExecution = {
  readonly pluginId: typeof Schema_String.Type;
  readonly payload: ActionExecutionPayload;
  readonly payloadFieldNameSeparator: typeof Schema_String.Type;
};

export const ActionExecutionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_15,
    ),
    payload: ActionExecutionPayload,
    payloadFieldNameSeparator: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1),
    ),
  }).annotate({ identifier: "ActionExecutionEvent" }),
);

export type ActionExecutionEvent = {
  readonly pluginId: typeof Schema_String.Type;
  readonly payload: ActionExecutionPayload;
  readonly payloadFieldNameSeparator: typeof Schema_String.Type;
};

export const ResponseConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ResponseConfiguration).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ResponseConfigurations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseConfigurations = Readonly<
  Record<typeof Schema_String.Type, ResponseConfiguration>
>;

export const DataAccessorAuthenticationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authenticationType: DataAccessorAuthenticationType,
      authenticationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DataAccessorAuthenticationConfiguration),
      ),
      externalIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1000),
              schemaPattern_10,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
    }).annotate({ identifier: "DataAccessorAuthenticationDetail" }),
  );

export type DataAccessorAuthenticationDetail = {
  readonly authenticationType: DataAccessorAuthenticationType;
  readonly authenticationConfiguration?: DataAccessorAuthenticationConfiguration;
  readonly externalIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MediaExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageExtractionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ImageExtractionConfiguration),
      ),
      audioExtractionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AudioExtractionConfiguration),
      ),
      videoExtractionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VideoExtractionConfiguration),
      ),
    }).annotate({ identifier: "MediaExtractionConfiguration" }),
);

export type MediaExtractionConfiguration = {
  readonly imageExtractionConfiguration?: ImageExtractionConfiguration;
  readonly audioExtractionConfiguration?: AudioExtractionConfiguration;
  readonly videoExtractionConfiguration?: VideoExtractionConfiguration;
};

export const RelevantContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    documentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1825),
          schemaPattern_7,
        ),
      ),
    ),
    documentTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    documentUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    documentAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAttribute).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
    ),
    scoreAttributes: Schema_optionalKey(
      optionalRestJsonMember(ScoreAttributes),
    ),
  }).annotate({ identifier: "RelevantContent" }),
);

export type RelevantContent = {
  readonly content?: typeof Schema_String.Type;
  readonly documentId?: typeof Schema_String.Type;
  readonly documentTitle?: typeof Schema_String.Type;
  readonly documentUri?: typeof Schema_String.Type;
  readonly documentAttributes?: ReadonlyArray<DocumentAttribute>;
  readonly scoreAttributes?: ScoreAttributes;
};

export const ActionReviewPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ActionReviewPayloadField).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "ActionReviewPayload",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type ActionReviewPayload = Readonly<
  Record<typeof Schema_String.Type, ActionReviewPayloadField>
>;

export const HookConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invocationCondition: Schema_optionalKey(
      optionalRestJsonMember(DocumentAttributeCondition),
    ),
    lambdaArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    s3BucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_30,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "HookConfiguration" }),
);

export type HookConfiguration = {
  readonly invocationCondition?: DocumentAttributeCondition;
  readonly lambdaArn?: typeof Schema_String.Type;
  readonly s3BucketName?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
};

export const InlineDocumentEnrichmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      condition: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttributeCondition),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(DocumentAttributeTarget),
      ),
      documentContentOperator: Schema_optionalKey(
        optionalRestJsonMember(DocumentContentOperator),
      ),
    }).annotate({ identifier: "InlineDocumentEnrichmentConfiguration" }),
  );

export type InlineDocumentEnrichmentConfiguration = {
  readonly condition?: DocumentAttributeCondition;
  readonly target?: DocumentAttributeTarget;
  readonly documentContentOperator?: DocumentContentOperator;
};

export const SourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        imageSourceDetails: ImageSourceDetails,
      }).annotate({ title: "imageSourceDetails" }),
      Schema_Struct({
        audioSourceDetails: AudioSourceDetails,
      }).annotate({ title: "audioSourceDetails" }),
      Schema_Struct({
        videoSourceDetails: VideoSourceDetails,
      }).annotate({ title: "videoSourceDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SourceDetails" }),
);

export type SourceDetails =
  | {
      readonly imageSourceDetails: ImageSourceDetails;
    }
  | {
      readonly audioSourceDetails: AudioSourceDetails;
    }
  | {
      readonly videoSourceDetails: VideoSourceDetails;
    };

export const RuleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        contentBlockerRule: ContentBlockerRule,
      }).annotate({ title: "contentBlockerRule" }),
      Schema_Struct({
        contentRetrievalRule: ContentRetrievalRule,
      }).annotate({ title: "contentRetrievalRule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleConfiguration" }),
);

export type RuleConfiguration =
  | {
      readonly contentBlockerRule: ContentBlockerRule;
    }
  | {
      readonly contentRetrievalRule: ContentRetrievalRule;
    };

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        user: PrincipalUser,
      }).annotate({ title: "user" }),
      Schema_Struct({
        group: PrincipalGroup,
      }).annotate({ title: "group" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Principal" }),
);

export type Principal =
  | {
      readonly user: PrincipalUser;
    }
  | {
      readonly group: PrincipalGroup;
    };

export const StringAttributeBoostingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      boostingLevel: DocumentAttributeBoostingLevel,
      attributeValueBoosting: Schema_optionalKey(
        optionalRestJsonMember(StringAttributeValueBoosting),
      ),
    }).annotate({ identifier: "StringAttributeBoostingConfiguration" }),
  );

export type StringAttributeBoostingConfiguration = {
  readonly boostingLevel: DocumentAttributeBoostingLevel;
  readonly attributeValueBoosting?: StringAttributeValueBoosting;
};

export const ListSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      subscriptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Subscription)),
      ),
    }),
  );

export type ListSubscriptionsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly subscriptions?: ReadonlyArray<Subscription>;
};

export const PutGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    groupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    dataSourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    type: MembershipType,
    groupMembers: GroupMembers,
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type PutGroupRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly groupName: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly type: MembershipType;
  readonly groupMembers: GroupMembers;
  readonly roleArn?: typeof Schema_String.Type;
};

export const DocumentAclMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memberRelation: Schema_optionalKey(optionalRestJsonMember(MemberRelation)),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DocumentAclCondition)),
    ),
  }).annotate({ identifier: "DocumentAclMembership" }),
);

export type DocumentAclMembership = {
  readonly memberRelation?: MemberRelation;
  readonly conditions?: ReadonlyArray<DocumentAclCondition>;
};

export const BatchDeleteDocumentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failedDocuments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FailedDocument)),
      ),
    }),
  );

export type BatchDeleteDocumentResponseContent = {
  readonly failedDocuments?: ReadonlyArray<FailedDocument>;
};

export const BatchPutDocumentResponseContent =
  BatchDeleteDocumentResponseContent;

export type BatchPutDocumentResponseContent = {
  readonly failedDocuments?: ReadonlyArray<FailedDocument>;
};

export const FailedAttachmentEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    systemMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    attachment: Schema_optionalKey(optionalRestJsonMember(AttachmentOutput)),
  }).annotate({ identifier: "FailedAttachmentEvent" }),
);

export type FailedAttachmentEvent = {
  readonly conversationId?: typeof Schema_String.Type;
  readonly userMessageId?: typeof Schema_String.Type;
  readonly systemMessageId?: typeof Schema_String.Type;
  readonly attachment?: AttachmentOutput;
};

export const GetGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(GroupStatusDetail)),
    statusHistory: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupStatusDetail)),
    ),
  }),
);

export type GetGroupResponseContent = {
  readonly status?: GroupStatusDetail;
  readonly statusHistory?: ReadonlyArray<GroupStatusDetail>;
};

export const ListDataSourceSyncJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      history: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataSourceSyncJob)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
  );

export type ListDataSourceSyncJobsResponseContent = {
  readonly history?: ReadonlyArray<DataSourceSyncJob>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDocumentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      documentDetailList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentDetails)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
);

export type ListDocumentsResponseContent = {
  readonly documentDetailList?: ReadonlyArray<DocumentDetails>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreatePluginRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_10,
    ),
    type: PluginType,
    authConfiguration: PluginAuthConfiguration,
    serverUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    customPluginConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomPluginConfiguration),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type CreatePluginRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly type: PluginType;
  readonly authConfiguration: PluginAuthConfiguration;
  readonly serverUrl?: typeof Schema_String.Type;
  readonly customPluginConfiguration?: CustomPluginConfiguration;
  readonly tags?: ReadonlyArray<Tag>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetPluginResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    pluginId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_15,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(PluginType)),
    serverUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    authConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PluginAuthConfiguration),
    ),
    customPluginConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomPluginConfiguration),
    ),
    buildStatus: Schema_optionalKey(optionalRestJsonMember(PluginBuildStatus)),
    pluginArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(PluginState)),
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
  }),
);

export type GetPluginResponseContent = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly pluginId?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly type?: PluginType;
  readonly serverUrl?: typeof Schema_String.Type;
  readonly authConfiguration?: PluginAuthConfiguration;
  readonly customPluginConfiguration?: CustomPluginConfiguration;
  readonly buildStatus?: PluginBuildStatus;
  readonly pluginArn?: typeof Schema_String.Type;
  readonly state?: PluginState;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const UpdatePluginRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    pluginId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_15,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(PluginState)),
    serverUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    customPluginConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomPluginConfiguration),
    ),
    authConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PluginAuthConfiguration),
    ),
  }),
);

export type UpdatePluginRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly pluginId: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly state?: PluginState;
  readonly serverUrl?: typeof Schema_String.Type;
  readonly customPluginConfiguration?: CustomPluginConfiguration;
  readonly authConfiguration?: PluginAuthConfiguration;
};

export const SearchRelevantContentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      queryText: Schema_String,
      contentSource: ContentSource,
      attributeFilter: Schema_optionalKey(
        optionalRestJsonMember(AttributeFilter),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
);

export type SearchRelevantContentRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly queryText: typeof Schema_String.Type;
  readonly contentSource: ContentSource;
  readonly attributeFilter?: AttributeFilter;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ConfigurationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chatMode: Schema_optionalKey(optionalRestJsonMember(ChatMode)),
    chatModeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ChatModeConfiguration),
    ),
    attributeFilter: Schema_optionalKey(
      optionalRestJsonMember(AttributeFilter),
    ),
  }).annotate({ identifier: "ConfigurationEvent" }),
);

export type ConfigurationEvent = {
  readonly chatMode?: ChatMode;
  readonly chatModeConfiguration?: ChatModeConfiguration;
  readonly attributeFilter?: AttributeFilter;
};

export const ActionFilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentAttributeFilter: AttributeFilter,
  }).annotate({ identifier: "ActionFilterConfiguration" }),
);

export type ActionFilterConfiguration = {
  readonly documentAttributeFilter: AttributeFilter;
};

export const AttachmentInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attachment: Schema_optionalKey(optionalRestJsonMember(AttachmentInput)),
  }).annotate({ identifier: "AttachmentInputEvent" }),
);

export type AttachmentInputEvent = {
  readonly attachment?: AttachmentInput;
};

export const ListAttachmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      attachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attachment)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
);

export type ListAttachmentsResponseContent = {
  readonly attachments?: ReadonlyArray<Attachment>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ChatSyncInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    userGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
    userMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attachments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AttachmentInput).check(Schema_isMinLength(1)),
      ),
    ),
    actionExecution: Schema_optionalKey(
      optionalRestJsonMember(ActionExecution),
    ),
    authChallengeResponse: Schema_optionalKey(
      optionalRestJsonMember(AuthChallengeResponse),
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    parentMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    attributeFilter: Schema_optionalKey(
      optionalRestJsonMember(AttributeFilter),
    ),
    chatMode: Schema_optionalKey(optionalRestJsonMember(ChatMode)),
    chatModeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ChatModeConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
  }),
);

export type ChatSyncInput = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly userGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly userMessage?: typeof Schema_String.Type;
  readonly attachments?: ReadonlyArray<AttachmentInput>;
  readonly actionExecution?: ActionExecution;
  readonly authChallengeResponse?: AuthChallengeResponse;
  readonly conversationId?: typeof Schema_String.Type;
  readonly parentMessageId?: typeof Schema_String.Type;
  readonly attributeFilter?: AttributeFilter;
  readonly chatMode?: ChatMode;
  readonly chatModeConfiguration?: ChatModeConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateChatResponseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      displayName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      responseConfigurations: ResponseConfigurations,
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateChatResponseConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly responseConfigurations: ResponseConfigurations;
  readonly tags?: ReadonlyArray<Tag>;
};

export const UpdateChatResponseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      chatResponseConfigurationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      responseConfigurations: ResponseConfigurations,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type UpdateChatResponseConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly chatResponseConfigurationId: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly responseConfigurations: ResponseConfigurations;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ChatResponseConfigurationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      responseConfigurations: Schema_optionalKey(
        optionalRestJsonMember(ResponseConfigurations),
      ),
      responseConfigurationSummary: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(ChatResponseConfigurationStatus),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ChatResponseConfigurationDetail" }),
);

export type ChatResponseConfigurationDetail = {
  readonly responseConfigurations?: ResponseConfigurations;
  readonly responseConfigurationSummary?: typeof Schema_String.Type;
  readonly status?: ChatResponseConfigurationStatus;
  readonly error?: ErrorDetail;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const DataAccessor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    dataAccessorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    dataAccessorArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    idcApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(1224),
          schemaPattern_14,
        ),
      ),
    ),
    principal: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1284),
          schemaPattern_4,
        ),
      ),
    ),
    authenticationDetail: Schema_optionalKey(
      optionalRestJsonMember(DataAccessorAuthenticationDetail),
    ),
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
  }).annotate({ identifier: "DataAccessor" }),
);

export type DataAccessor = {
  readonly displayName?: typeof Schema_String.Type;
  readonly dataAccessorId?: typeof Schema_String.Type;
  readonly dataAccessorArn?: typeof Schema_String.Type;
  readonly idcApplicationArn?: typeof Schema_String.Type;
  readonly principal?: typeof Schema_String.Type;
  readonly authenticationDetail?: DataAccessorAuthenticationDetail;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const SearchRelevantContentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relevantContent: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RelevantContent)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
  );

export type SearchRelevantContentResponseContent = {
  readonly relevantContent?: ReadonlyArray<RelevantContent>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ActionReview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pluginId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_15,
        ),
      ),
    ),
    pluginType: Schema_optionalKey(optionalRestJsonMember(PluginType)),
    payload: Schema_optionalKey(optionalRestJsonMember(ActionReviewPayload)),
    payloadFieldNameSeparator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
  }).annotate({ identifier: "ActionReview" }),
);

export type ActionReview = {
  readonly pluginId?: typeof Schema_String.Type;
  readonly pluginType?: PluginType;
  readonly payload?: ActionReviewPayload;
  readonly payloadFieldNameSeparator?: typeof Schema_String.Type;
};

export const ActionReviewEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    systemMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    pluginId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_15,
        ),
      ),
    ),
    pluginType: Schema_optionalKey(optionalRestJsonMember(PluginType)),
    payload: Schema_optionalKey(optionalRestJsonMember(ActionReviewPayload)),
    payloadFieldNameSeparator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1)),
      ),
    ),
  }).annotate({ identifier: "ActionReviewEvent" }),
);

export type ActionReviewEvent = {
  readonly conversationId?: typeof Schema_String.Type;
  readonly userMessageId?: typeof Schema_String.Type;
  readonly systemMessageId?: typeof Schema_String.Type;
  readonly pluginId?: typeof Schema_String.Type;
  readonly pluginType?: PluginType;
  readonly payload?: ActionReviewPayload;
  readonly payloadFieldNameSeparator?: typeof Schema_String.Type;
};

export const DocumentEnrichmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inlineConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InlineDocumentEnrichmentConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      preExtractionHookConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HookConfiguration),
      ),
      postExtractionHookConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HookConfiguration),
      ),
    }).annotate({ identifier: "DocumentEnrichmentConfiguration" }),
);

export type DocumentEnrichmentConfiguration = {
  readonly inlineConfigurations?: ReadonlyArray<InlineDocumentEnrichmentConfiguration>;
  readonly preExtractionHookConfiguration?: HookConfiguration;
  readonly postExtractionHookConfiguration?: HookConfiguration;
};

export const TextSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    beginOffset: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    endOffset: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    snippetExcerpt: Schema_optionalKey(optionalRestJsonMember(SnippetExcerpt)),
    mediaId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    mediaMimeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    sourceDetails: Schema_optionalKey(optionalRestJsonMember(SourceDetails)),
  }).annotate({ identifier: "TextSegment" }),
);

export type TextSegment = {
  readonly beginOffset?: typeof Schema_Number.Type;
  readonly endOffset?: typeof Schema_Number.Type;
  readonly snippetExcerpt?: SnippetExcerpt;
  readonly mediaId?: typeof Schema_String.Type;
  readonly mediaMimeType?: typeof Schema_String.Type;
  readonly sourceDetails?: SourceDetails;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includedUsersAndGroups: Schema_optionalKey(
      optionalRestJsonMember(UsersAndGroups),
    ),
    excludedUsersAndGroups: Schema_optionalKey(
      optionalRestJsonMember(UsersAndGroups),
    ),
    ruleType: RuleType,
    ruleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RuleConfiguration),
    ),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly includedUsersAndGroups?: UsersAndGroups;
  readonly excludedUsersAndGroups?: UsersAndGroups;
  readonly ruleType: RuleType;
  readonly ruleConfiguration?: RuleConfiguration;
};

export const AccessControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principals: Schema_Array(Principal),
    memberRelation: Schema_optionalKey(optionalRestJsonMember(MemberRelation)),
  }).annotate({ identifier: "AccessControl" }),
);

export type AccessControl = {
  readonly principals: ReadonlyArray<Principal>;
  readonly memberRelation?: MemberRelation;
};

export const DocumentAttributeBoostingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          numberConfiguration: NumberAttributeBoostingConfiguration,
        }).annotate({ title: "numberConfiguration" }),
        Schema_Struct({
          stringConfiguration: StringAttributeBoostingConfiguration,
        }).annotate({ title: "stringConfiguration" }),
        Schema_Struct({
          dateConfiguration: DateAttributeBoostingConfiguration,
        }).annotate({ title: "dateConfiguration" }),
        Schema_Struct({
          stringListConfiguration: StringListAttributeBoostingConfiguration,
        }).annotate({ title: "stringListConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DocumentAttributeBoostingConfiguration" }),
  );

export type DocumentAttributeBoostingConfiguration =
  | {
      readonly numberConfiguration: NumberAttributeBoostingConfiguration;
    }
  | {
      readonly stringConfiguration: StringAttributeBoostingConfiguration;
    }
  | {
      readonly dateConfiguration: DateAttributeBoostingConfiguration;
    }
  | {
      readonly stringListConfiguration: StringListAttributeBoostingConfiguration;
    };

export const DocumentAcl = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowlist: Schema_optionalKey(
      optionalRestJsonMember(DocumentAclMembership),
    ),
    denyList: Schema_optionalKey(optionalRestJsonMember(DocumentAclMembership)),
  }).annotate({ identifier: "DocumentAcl" }),
);

export type DocumentAcl = {
  readonly allowlist?: DocumentAclMembership;
  readonly denyList?: DocumentAclMembership;
};

export const ActionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_String.check(schemaPattern_3),
    filterConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ActionFilterConfiguration),
    ),
  }).annotate({ identifier: "ActionConfiguration" }),
);

export type ActionConfiguration = {
  readonly action: typeof Schema_String.Type;
  readonly filterConfiguration?: ActionFilterConfiguration;
};

export const ChatInputStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        configurationEvent: ConfigurationEvent,
      }).annotate({ title: "configurationEvent" }),
      Schema_Struct({
        textEvent: TextInputEvent,
      }).annotate({ title: "textEvent" }),
      Schema_Struct({
        attachmentEvent: AttachmentInputEvent,
      }).annotate({ title: "attachmentEvent" }),
      Schema_Struct({
        actionExecutionEvent: ActionExecutionEvent,
      }).annotate({ title: "actionExecutionEvent" }),
      Schema_Struct({
        endOfInputEvent: EndOfInputEvent,
      }).annotate({ title: "endOfInputEvent" }),
      Schema_Struct({
        authChallengeResponseEvent: AuthChallengeResponseEvent,
      }).annotate({ title: "authChallengeResponseEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChatInputStream" }),
);

export type ChatInputStream =
  | {
      readonly configurationEvent: ConfigurationEvent;
    }
  | {
      readonly textEvent: TextInputEvent;
    }
  | {
      readonly attachmentEvent: AttachmentInputEvent;
    }
  | {
      readonly actionExecutionEvent: ActionExecutionEvent;
    }
  | {
      readonly endOfInputEvent: EndOfInputEvent;
    }
  | {
      readonly authChallengeResponseEvent: AuthChallengeResponseEvent;
    };

export const GetChatResponseConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      chatResponseConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      chatResponseConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      inUseConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ChatResponseConfigurationDetail),
      ),
      lastUpdateConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ChatResponseConfigurationDetail),
      ),
    }),
  );

export type GetChatResponseConfigurationResponseContent = {
  readonly chatResponseConfigurationId?: typeof Schema_String.Type;
  readonly chatResponseConfigurationArn?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly inUseConfiguration?: ChatResponseConfigurationDetail;
  readonly lastUpdateConfiguration?: ChatResponseConfigurationDetail;
};

export const ListDataAccessorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataAccessors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataAccessor)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1500),
          ),
        ),
      ),
    }),
  );

export type ListDataAccessorsResponseContent = {
  readonly dataAccessors?: ReadonlyArray<DataAccessor>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    configuration: Schema_Json.annotate({ expected: "JSON value" }),
    vpcConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSourceVpcConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    syncSchedule: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(998), schemaPattern_5),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    documentEnrichmentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DocumentEnrichmentConfiguration),
    ),
    mediaExtractionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
  }),
);

export type CreateDataSourceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly configuration: typeof Schema_Json.Type;
  readonly vpcConfiguration?: DataSourceVpcConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly syncSchedule?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly documentEnrichmentConfiguration?: DocumentEnrichmentConfiguration;
  readonly mediaExtractionConfiguration?: MediaExtractionConfiguration;
};

export const GetDataSourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      indexId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      dataSourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      dataSourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      type: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      configuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
      vpcConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DataSourceVpcConfiguration),
      ),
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
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_5,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(DataSourceStatus)),
      syncSchedule: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(998), schemaPattern_5),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      error: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
      documentEnrichmentConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DocumentEnrichmentConfiguration),
      ),
      mediaExtractionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MediaExtractionConfiguration),
      ),
    }),
);

export type GetDataSourceResponseContent = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly indexId?: typeof Schema_String.Type;
  readonly dataSourceId?: typeof Schema_String.Type;
  readonly dataSourceArn?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly type?: typeof Schema_String.Type;
  readonly configuration?: typeof Schema_Json.Type;
  readonly vpcConfiguration?: DataSourceVpcConfiguration;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status?: DataSourceStatus;
  readonly syncSchedule?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly error?: ErrorDetail;
  readonly documentEnrichmentConfiguration?: DocumentEnrichmentConfiguration;
  readonly mediaExtractionConfiguration?: MediaExtractionConfiguration;
};

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    dataSourceId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    vpcConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DataSourceVpcConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_5,
        ),
      ),
    ),
    syncSchedule: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(998), schemaPattern_5),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    documentEnrichmentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DocumentEnrichmentConfiguration),
    ),
    mediaExtractionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
  }),
);

export type UpdateDataSourceRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly dataSourceId: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly configuration?: typeof Schema_Json.Type;
  readonly vpcConfiguration?: DataSourceVpcConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly syncSchedule?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly documentEnrichmentConfiguration?: DocumentEnrichmentConfiguration;
  readonly mediaExtractionConfiguration?: MediaExtractionConfiguration;
};

export const SourceAttribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    snippet: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    citationNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    textMessageSegments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TextSegment)),
    ),
    documentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    indexId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    datasourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "SourceAttribution" }),
);

export type SourceAttribution = {
  readonly title?: typeof Schema_String.Type;
  readonly snippet?: typeof Schema_String.Type;
  readonly url?: typeof Schema_String.Type;
  readonly citationNumber?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly textMessageSegments?: ReadonlyArray<TextSegment>;
  readonly documentId?: typeof Schema_String.Type;
  readonly indexId?: typeof Schema_String.Type;
  readonly datasourceId?: typeof Schema_String.Type;
};

export const TopicConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_27,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(350),
          schemaPattern_7,
        ),
      ),
    ),
    exampleChatMessages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(350), schemaPattern_7),
        ).check(Schema_isMaxLength(5)),
      ),
    ),
    rules: Schema_Array(Rule).check(Schema_isMaxLength(10)),
  }).annotate({ identifier: "TopicConfiguration" }),
);

export type TopicConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly exampleChatMessages?: ReadonlyArray<typeof Schema_String.Type>;
  readonly rules: ReadonlyArray<Rule>;
};

export const AccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessControls: Schema_Array(AccessControl),
    memberRelation: Schema_optionalKey(optionalRestJsonMember(MemberRelation)),
  }).annotate({ identifier: "AccessConfiguration" }),
);

export type AccessConfiguration = {
  readonly accessControls: ReadonlyArray<AccessControl>;
  readonly memberRelation?: MemberRelation;
};

export const DocumentAttributeBoostingOverrideMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, DocumentAttributeBoostingConfiguration).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_28,
        ),
      ).annotate({
        identifier: "DocumentAttributeBoostingOverrideMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type DocumentAttributeBoostingOverrideMap = Readonly<
  Record<typeof Schema_String.Type, DocumentAttributeBoostingConfiguration>
>;

export const CheckDocumentAccessResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedGroup)),
      ),
      userAliases: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociatedUser)),
      ),
      hasAccess: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      documentAcl: Schema_optionalKey(optionalRestJsonMember(DocumentAcl)),
    }),
  );

export type CheckDocumentAccessResponseContent = {
  readonly userGroups?: ReadonlyArray<AssociatedGroup>;
  readonly userAliases?: ReadonlyArray<AssociatedUser>;
  readonly hasAccess?: typeof Schema_Boolean.Type;
  readonly documentAcl?: DocumentAcl;
};

export const CreateDataAccessorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    principal: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1284),
      schemaPattern_4,
    ),
    actionConfigurations: Schema_Array(ActionConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    displayName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_10,
    ),
    authenticationDetail: Schema_optionalKey(
      optionalRestJsonMember(DataAccessorAuthenticationDetail),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateDataAccessorRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly principal: typeof Schema_String.Type;
  readonly actionConfigurations: ReadonlyArray<ActionConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly authenticationDetail?: DataAccessorAuthenticationDetail;
  readonly tags?: ReadonlyArray<Tag>;
};

export const GetDataAccessorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_10,
          ),
        ),
      ),
      dataAccessorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      dataAccessorArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      idcApplicationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(1224),
            schemaPattern_14,
          ),
        ),
      ),
      principal: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1284),
            schemaPattern_4,
          ),
        ),
      ),
      actionConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ActionConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      authenticationDetail: Schema_optionalKey(
        optionalRestJsonMember(DataAccessorAuthenticationDetail),
      ),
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
    }),
);

export type GetDataAccessorResponseContent = {
  readonly displayName?: typeof Schema_String.Type;
  readonly dataAccessorId?: typeof Schema_String.Type;
  readonly dataAccessorArn?: typeof Schema_String.Type;
  readonly applicationId?: typeof Schema_String.Type;
  readonly idcApplicationArn?: typeof Schema_String.Type;
  readonly principal?: typeof Schema_String.Type;
  readonly actionConfigurations?: ReadonlyArray<ActionConfiguration>;
  readonly authenticationDetail?: DataAccessorAuthenticationDetail;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const UpdateDataAccessorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    dataAccessorId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    actionConfigurations: Schema_Array(ActionConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    authenticationDetail: Schema_optionalKey(
      optionalRestJsonMember(DataAccessorAuthenticationDetail),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type UpdateDataAccessorRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly dataAccessorId: typeof Schema_String.Type;
  readonly actionConfigurations: ReadonlyArray<ActionConfiguration>;
  readonly authenticationDetail?: DataAccessorAuthenticationDetail;
  readonly displayName?: typeof Schema_String.Type;
};

export const ChatInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    userGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    ),
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    parentMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    inputStream: Schema_optionalKey(awsEventStreamInput(ChatInputStream)),
  }),
);

export type ChatInput = {
  readonly applicationId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly userGroups?: ReadonlyArray<typeof Schema_String.Type>;
  readonly conversationId?: typeof Schema_String.Type;
  readonly parentMessageId?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly inputStream?: ChatInputStream;
};

export const ChatSyncResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    systemMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    systemMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    actionReview: Schema_optionalKey(optionalRestJsonMember(ActionReview)),
    authChallengeRequest: Schema_optionalKey(
      optionalRestJsonMember(AuthChallengeRequest),
    ),
    sourceAttributions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceAttribution)),
    ),
    failedAttachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttachmentOutput)),
    ),
  }),
);

export type ChatSyncResponseContent = {
  readonly conversationId?: typeof Schema_String.Type;
  readonly systemMessage?: typeof Schema_String.Type;
  readonly systemMessageId?: typeof Schema_String.Type;
  readonly userMessageId?: typeof Schema_String.Type;
  readonly actionReview?: ActionReview;
  readonly authChallengeRequest?: AuthChallengeRequest;
  readonly sourceAttributions?: ReadonlyArray<SourceAttribution>;
  readonly failedAttachments?: ReadonlyArray<AttachmentOutput>;
};

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    body: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_7,
        ),
      ),
    ),
    time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MessageType)),
    attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttachmentOutput)),
    ),
    sourceAttribution: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceAttribution)),
    ),
    actionReview: Schema_optionalKey(optionalRestJsonMember(ActionReview)),
    actionExecution: Schema_optionalKey(
      optionalRestJsonMember(ActionExecution),
    ),
  }).annotate({ identifier: "Message" }),
);

export type Message = {
  readonly messageId?: typeof Schema_String.Type;
  readonly body?: typeof Schema_String.Type;
  readonly time?: typeof Schema_Number.Type;
  readonly type?: MessageType;
  readonly attachments?: ReadonlyArray<AttachmentOutput>;
  readonly sourceAttribution?: ReadonlyArray<SourceAttribution>;
  readonly actionReview?: ActionReview;
  readonly actionExecution?: ActionExecution;
};

export const MetadataEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    conversationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    userMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    systemMessageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    sourceAttributions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SourceAttribution)),
    ),
    finalTextMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "MetadataEvent" }),
);

export type MetadataEvent = {
  readonly conversationId?: typeof Schema_String.Type;
  readonly userMessageId?: typeof Schema_String.Type;
  readonly systemMessageId?: typeof Schema_String.Type;
  readonly sourceAttributions?: ReadonlyArray<SourceAttribution>;
  readonly finalTextMessage?: typeof Schema_String.Type;
};

export const GetChatControlsConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      responseScope: Schema_optionalKey(optionalRestJsonMember(ResponseScope)),
      orchestrationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AppliedOrchestrationConfiguration),
      ),
      blockedPhrases: Schema_optionalKey(
        optionalRestJsonMember(BlockedPhrasesConfiguration),
      ),
      topicConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicConfiguration).check(Schema_isMaxLength(10)),
        ),
      ),
      creatorModeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AppliedCreatorModeConfiguration),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
      hallucinationReductionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HallucinationReductionConfiguration),
      ),
    }),
  );

export type GetChatControlsConfigurationResponseContent = {
  readonly responseScope?: ResponseScope;
  readonly orchestrationConfiguration?: AppliedOrchestrationConfiguration;
  readonly blockedPhrases?: BlockedPhrasesConfiguration;
  readonly topicConfigurations?: ReadonlyArray<TopicConfiguration>;
  readonly creatorModeConfiguration?: AppliedCreatorModeConfiguration;
  readonly nextToken?: typeof Schema_String.Type;
  readonly hallucinationReductionConfiguration?: HallucinationReductionConfiguration;
};

export const UpdateChatControlsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      responseScope: Schema_optionalKey(optionalRestJsonMember(ResponseScope)),
      orchestrationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(OrchestrationConfiguration),
      ),
      blockedPhrasesConfigurationUpdate: Schema_optionalKey(
        optionalRestJsonMember(BlockedPhrasesConfigurationUpdate),
      ),
      topicConfigurationsToCreateOrUpdate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicConfiguration).check(Schema_isMaxLength(10)),
        ),
      ),
      topicConfigurationsToDelete: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicConfiguration).check(Schema_isMaxLength(10)),
        ),
      ),
      creatorModeConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CreatorModeConfiguration),
      ),
      hallucinationReductionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HallucinationReductionConfiguration),
      ),
    }),
  );

export type UpdateChatControlsConfigurationRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly responseScope?: ResponseScope;
  readonly orchestrationConfiguration?: OrchestrationConfiguration;
  readonly blockedPhrasesConfigurationUpdate?: BlockedPhrasesConfigurationUpdate;
  readonly topicConfigurationsToCreateOrUpdate?: ReadonlyArray<TopicConfiguration>;
  readonly topicConfigurationsToDelete?: ReadonlyArray<TopicConfiguration>;
  readonly creatorModeConfiguration?: CreatorModeConfiguration;
  readonly hallucinationReductionConfiguration?: HallucinationReductionConfiguration;
};

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1825),
      schemaPattern_7,
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DocumentAttribute).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
    ),
    content: Schema_optionalKey(optionalRestJsonMember(DocumentContent)),
    contentType: Schema_optionalKey(optionalRestJsonMember(ContentType)),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    accessConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AccessConfiguration),
    ),
    documentEnrichmentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DocumentEnrichmentConfiguration),
    ),
    mediaExtractionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MediaExtractionConfiguration),
    ),
  }).annotate({ identifier: "Document" }),
);

export type Document = {
  readonly id: typeof Schema_String.Type;
  readonly attributes?: ReadonlyArray<DocumentAttribute>;
  readonly content?: DocumentContent;
  readonly contentType?: ContentType;
  readonly title?: typeof Schema_String.Type;
  readonly accessConfiguration?: AccessConfiguration;
  readonly documentEnrichmentConfiguration?: DocumentEnrichmentConfiguration;
  readonly mediaExtractionConfiguration?: MediaExtractionConfiguration;
};

export const NativeIndexConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    boostingOverride: Schema_optionalKey(
      optionalRestJsonMember(DocumentAttributeBoostingOverrideMap),
    ),
  }).annotate({ identifier: "NativeIndexConfiguration" }),
);

export type NativeIndexConfiguration = {
  readonly indexId: typeof Schema_String.Type;
  readonly version?: typeof Schema_Number.Type;
  readonly boostingOverride?: DocumentAttributeBoostingOverrideMap;
};

export const ListMessagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Message)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(800),
          ),
        ),
      ),
    }),
);

export type ListMessagesResponseContent = {
  readonly messages?: ReadonlyArray<Message>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ChatOutputStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        textEvent: TextOutputEvent,
      }).annotate({ title: "textEvent" }),
      Schema_Struct({
        metadataEvent: MetadataEvent,
      }).annotate({ title: "metadataEvent" }),
      Schema_Struct({
        actionReviewEvent: ActionReviewEvent,
      }).annotate({ title: "actionReviewEvent" }),
      Schema_Struct({
        failedAttachmentEvent: FailedAttachmentEvent,
      }).annotate({ title: "failedAttachmentEvent" }),
      Schema_Struct({
        authChallengeRequestEvent: AuthChallengeRequestEvent,
      }).annotate({ title: "authChallengeRequestEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChatOutputStream" }),
);

export type ChatOutputStream =
  | {
      readonly textEvent: TextOutputEvent;
    }
  | {
      readonly metadataEvent: MetadataEvent;
    }
  | {
      readonly actionReviewEvent: ActionReviewEvent;
    }
  | {
      readonly failedAttachmentEvent: FailedAttachmentEvent;
    }
  | {
      readonly authChallengeRequestEvent: AuthChallengeRequestEvent;
    };

export const BatchPutDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    indexId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    documents: Schema_Array(Document).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    dataSourceSyncId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type BatchPutDocumentRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly indexId: typeof Schema_String.Type;
  readonly documents: ReadonlyArray<Document>;
  readonly roleArn?: typeof Schema_String.Type;
  readonly dataSourceSyncId?: typeof Schema_String.Type;
};

export const RetrieverConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        nativeIndexConfiguration: NativeIndexConfiguration,
      }).annotate({ title: "nativeIndexConfiguration" }),
      Schema_Struct({
        kendraIndexConfiguration: KendraIndexConfiguration,
      }).annotate({ title: "kendraIndexConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RetrieverConfiguration" }),
);

export type RetrieverConfiguration =
  | {
      readonly nativeIndexConfiguration: NativeIndexConfiguration;
    }
  | {
      readonly kendraIndexConfiguration: KendraIndexConfiguration;
    };

export const ChatOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outputStream: Schema_optionalKey(optionalRestJsonMember(ChatOutputStream)),
  }),
);

export type ChatOutput = {
  readonly outputStream?: ChatOutputStream;
};

export const CreateRetrieverRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    type: RetrieverType,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_10,
    ),
    configuration: RetrieverConfiguration,
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
  }),
);

export type CreateRetrieverRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly type: RetrieverType;
  readonly displayName: typeof Schema_String.Type;
  readonly configuration: RetrieverConfiguration;
  readonly roleArn?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const GetRetrieverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      retrieverId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      retrieverArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(RetrieverType)),
      status: Schema_optionalKey(optionalRestJsonMember(RetrieverStatus)),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      configuration: Schema_optionalKey(
        optionalRestJsonMember(RetrieverConfiguration),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1284),
            schemaPattern_6,
          ),
        ),
      ),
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
    }),
);

export type GetRetrieverResponseContent = {
  readonly applicationId?: typeof Schema_String.Type;
  readonly retrieverId?: typeof Schema_String.Type;
  readonly retrieverArn?: typeof Schema_String.Type;
  readonly type?: RetrieverType;
  readonly status?: RetrieverStatus;
  readonly displayName?: typeof Schema_String.Type;
  readonly configuration?: RetrieverConfiguration;
  readonly roleArn?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const UpdateRetrieverRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    retrieverId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(RetrieverConfiguration),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateRetrieverRequest = {
  readonly applicationId: typeof Schema_String.Type;
  readonly retrieverId: typeof Schema_String.Type;
  readonly configuration?: RetrieverConfiguration;
  readonly displayName?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
};
