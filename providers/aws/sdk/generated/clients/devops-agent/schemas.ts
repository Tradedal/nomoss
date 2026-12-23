// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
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
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,64}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}\\p{P}\\p{S}\\p{Z}]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]{2,3}(-[a-zA-Z0-9]{2,8})*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_./ ()-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.:\\-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}|rcfg-[0-9a-z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role\\/[a-zA-Z0-9+=,.@_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+(\\/.*)?$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+(?:,\\s*\\w+)*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aidevops:[a-z0-9-]+:\\d{12}:(agentspace|service|private-connection)\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N} _-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9.-]+(?:\\/.*)?$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[TE][A-Z0-9]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9.-]+(?::[0-9]+)?(?:\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):aidevops:[a-z0-9-]+:\\d{12}:agentspace\\/[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^subnet-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((\\d{1,5}-\\d{1,5})|(\\d+))$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^urn:dtaccount:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])\\.service-now\\.com\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]{1,5})?\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(r-[0-9a-z]{4,32}|ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\*|[a-z]{2,4}(-[a-z]+)+-\\d+)$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[CGD][A-Z0-9]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F-\\x9F]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([01]\\d|2[0-3]):[0-5]\\d$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]([ \\t]*[!-~])*$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{N}\\p{Z}._-]+$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/([a-zA-Z0-9.-]*\\.(console\\.(aws|aws-dev)|awsc-(integ|preprod)\\.aws)\\.amazon\\.com|[a-zA-Z0-9-]+\\.aidevops(-beta|-gamma)?\\.global\\.app\\.aws)(\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!#-\\[\\]-~]+$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\s-]+$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^NRAK-[A-Z0-9]+$", "u")),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const InvalidParameterException = InternalServerException;

export type InvalidParameterException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const AccessDeniedException = InternalServerException;

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ContentSizeExceededException = InternalServerException;

export type ContentSizeExceededException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateChatResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type CreateChatResponseContent = {
  readonly executionId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const DeleteAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAgentSpaceInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
};

export const DeleteAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type DeleteAssetRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
};

export const DeleteAssetFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }),
);

export type DeleteAssetFileRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly path: typeof Schema_String.Type;
};

export const DeletePrivateConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_10,
      ),
    }),
);

export type DeletePrivateConnectionInput = {
  readonly name: typeof Schema_String.Type;
};

export const DeleteTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    triggerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type DeleteTriggerRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly triggerId: typeof Schema_String.Type;
};

export const DeregisterServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type DeregisterServiceInput = {
  readonly serviceId: typeof Schema_String.Type;
};

export const DescribePrivateConnectionInput = DeletePrivateConnectionInput;

export type DescribePrivateConnectionInput = {
  readonly name: typeof Schema_String.Type;
};

export const IdentityCenterServiceException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      underlyingErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type IdentityCenterServiceException = {
  readonly message: typeof Schema_String.Type;
  readonly underlyingErrorCode?: typeof Schema_String.Type;
};

export const DisassociateServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    associationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15,
    ),
  }),
);

export type DisassociateServiceInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const GetAccountUsageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAccountUsageInput = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GetAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    assetVersion: optionalKey(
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

export type GetAssetRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly assetVersion?: typeof Schema_Number.Type;
};

export const GetAssetContentRequest = GetAssetRequest;

export type GetAssetContentRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly assetVersion?: typeof Schema_Number.Type;
};

export const GetAssetFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    assetVersion: optionalKey(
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

export type GetAssetFileRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly path: typeof Schema_String.Type;
  readonly assetVersion?: typeof Schema_Number.Type;
};

export const GetAssociationInput = DisassociateServiceInput;

export type GetAssociationInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const GetBacklogTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    taskId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type GetBacklogTaskRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
};

export const GetChatRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type GetChatRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
};

export const GetOperatorAppInput = DeleteAgentSpaceInput;

export type GetOperatorAppInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
};

export const GetRecommendationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    recommendationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    recommendationVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetRecommendationRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly recommendationId: typeof Schema_String.Type;
  readonly recommendationVersion?: typeof Schema_Number.Type;
};

export const GetServiceInput = DeregisterServiceInput;

export type GetServiceInput = {
  readonly serviceId: typeof Schema_String.Type;
};

export const GetTriggerRequest = DeleteTriggerRequest;

export type GetTriggerRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly triggerId: typeof Schema_String.Type;
};

export const ListAssetFilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    assetVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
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

export type ListAssetFilesRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly assetVersion?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAssetTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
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

export type ListAssetTypesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAssetVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListAssetVersionsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    updatedAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedBefore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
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

export type ListAssetsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetType?: typeof Schema_String.Type;
  readonly updatedAfter?: typeof Schema_Number.Type;
  readonly updatedBefore?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAssociationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    filterServiceTypes: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
  }),
);

export type ListAssociationsInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filterServiceTypes?: typeof Schema_String.Type;
};

export const ListExecutionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    taskId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListExecutionsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListJournalRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    limit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    recordType: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ default: "" })),
    ),
    order: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<OrderType> => OrderType).annotate({
          default: "DESC",
        }),
      ),
    ),
  }),
);

export type ListJournalRecordsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly recordType?: typeof Schema_String.Type;
  readonly order?: OrderType;
};

export const ListPendingMessagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type ListPendingMessagesRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
};

export const ListPrivateConnectionsInput = GetAccountUsageInput;

export type ListPrivateConnectionsInput = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_19),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListTriggersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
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

export type ListTriggersRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListWebhooksInput = DisassociateServiceInput;

export type ListWebhooksInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_19),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_22,
      ),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateOperatorAppIdpConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentSpaceId: Schema_String.check(schemaPattern),
      idpClientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type UpdateOperatorAppIdpConfigInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly idpClientSecret?: typeof Schema_String.Type;
};

export const UpdatePrivateConnectionCertificateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_10,
      ),
      certificate: Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
    }),
  );

export type UpdatePrivateConnectionCertificateInput = {
  readonly name: typeof Schema_String.Type;
  readonly certificate: typeof Schema_String.Type;
};

export const UpdateTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    triggerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type UpdateTriggerRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly triggerId: typeof Schema_String.Type;
  readonly status?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ValidateAwsAssociationsInput = DeleteAgentSpaceInput;

export type ValidateAwsAssociationsInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
};

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly path: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_22,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_22,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AgentSpacePreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Boolean).check(
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "AgentSpacePreferences",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AgentSpacePreferences = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Boolean.Type>
>;

export const AwsSourceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AwsSourceMode" }),
);

export type AwsSourceMode = typeof Schema_String.Type;

export const Asset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    assetType: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    metadata: Json.annotate({ expected: "JSON value" }),
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Asset" }),
);

export type Asset = {
  readonly assetId: typeof Schema_String.Type;
  readonly assetType: typeof Schema_String.Type;
  readonly metadata: typeof Json.Type;
  readonly version: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const AssetFileBody = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        bytes: Schema_String.check(isMaxCodePoints(6291456)),
      }).annotate({ title: "bytes" }),
      Struct({
        text: Schema_String.check(isMaxCodePoints(6291456)),
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AssetFileBody" }),
);

export type AssetFileBody =
  | {
      readonly bytes: typeof Schema_String.Type;
    }
  | {
      readonly text: typeof Schema_String.Type;
    };

export const ReferenceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    system: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    referenceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    referenceUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    associationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "ReferenceInput" }),
);

export type ReferenceInput = {
  readonly system: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly referenceId: typeof Schema_String.Type;
  readonly referenceUrl: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const TaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskType" }),
);

export type TaskType = typeof Schema_String.Type;

export const Priority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Priority" }),
);

export type Priority = typeof Schema_String.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof Schema_String.Type;

export const PrivateConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateConnectionType" }),
);

export type PrivateConnectionType = typeof Schema_String.Type;

export const PrivateConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateConnectionStatus" }),
);

export type PrivateConnectionStatus = typeof Schema_String.Type;

export const ResourceConfigDnsResolution = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceConfigDnsResolution" }),
);

export type ResourceConfigDnsResolution = typeof Schema_String.Type;

export const AuthFlow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthFlow" }),
);

export type AuthFlow = typeof Schema_String.Type;

export const IamAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operatorAppRoleArn: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IamAuthConfiguration" }),
);

export type IamAuthConfiguration = {
  readonly operatorAppRoleArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const IdcAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operatorAppRoleArn: Schema_String,
    idcInstanceArn: Schema_String,
    idcApplicationArn: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IdcAuthConfiguration" }),
);

export type IdcAuthConfiguration = {
  readonly operatorAppRoleArn: typeof Schema_String.Type;
  readonly idcInstanceArn: typeof Schema_String.Type;
  readonly idcApplicationArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const IdpAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuerUrl: Schema_String,
    clientId: Schema_String,
    operatorAppRoleArn: Schema_String,
    provider: Schema_String,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "IdpAuthConfiguration" }),
);

export type IdpAuthConfiguration = {
  readonly issuerUrl: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly operatorAppRoleArn: typeof Schema_String.Type;
  readonly provider: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UsageMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    limit: Schema_Number.check(Schema_isFinite()),
    usage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "UsageMetric" }),
);

export type UsageMetric = {
  readonly limit: typeof Schema_Number.Type;
  readonly usage: typeof Schema_Number.Type;
};

export const IncludedData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludedData" }),
);

export type IncludedData = typeof Schema_String.Type;

export const AssetZipContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    zipFile: Schema_String.check(isMaxCodePoints(6291456)),
  }).annotate({ identifier: "AssetZipContent" }),
);

export type AssetZipContent = {
  readonly zipFile: typeof Schema_String.Type;
};

export const ChatArchiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChatArchiveStatus" }),
);

export type ChatArchiveStatus = typeof Schema_String.Type;

export const AssetFileSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AssetFileSummary" }),
);

export type AssetFileSummary = {
  readonly path: typeof Schema_String.Type;
  readonly metadata?: typeof Json.Type;
  readonly version: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const AssetTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assetType: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
  }).annotate({ identifier: "AssetTypeSummary" }),
);

export type AssetTypeSummary = {
  readonly assetType: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
};

export const AssetVersionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AssetVersionMetadata" }),
);

export type AssetVersionMetadata = {
  readonly version: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const TaskSortField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskSortField" }),
);

export type TaskSortField = typeof Schema_String.Type;

export const TaskSortOrder: Codec<TaskSortOrder> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TaskSortOrder" }),
  );

export type TaskSortOrder = typeof Schema_String.Type;

export const GoalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GoalStatus" }),
);

export type GoalStatus = typeof Schema_String.Type;

export const GoalType: Codec<GoalType> = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GoalType" }),
);

export type GoalType = typeof Schema_String.Type;

export const OrderType: Codec<OrderType> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "OrderType" }),
);

export type OrderType = typeof Schema_String.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof Schema_String.Type;

export const RecommendationPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationPriority" }),
);

export type RecommendationPriority = typeof Schema_String.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Service" }),
);

export type Service = typeof Schema_String.Type;

export const PostRegisterServiceSupportedService =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PostRegisterServiceSupportedService",
    }),
  );

export type PostRegisterServiceSupportedService = typeof Schema_String.Type;

export const ApprovalActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalActionType" }),
);

export type ApprovalActionType = typeof Schema_String.Type;

export const ApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalStatus" }),
);

export type ApprovalStatus = typeof Schema_String.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof Schema_String.Type;

export const SendMessageContentBlockStartEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      index: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      type: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      parentId: optionalKey(optionalRestJsonMember(Schema_String)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageContentBlockStartEvent" }),
  );

export type SendMessageContentBlockStartEvent = {
  readonly index?: typeof Schema_Number.Type;
  readonly type?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly parentId?: typeof Schema_String.Type;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SendMessageContentBlockStopEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      index: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      type: optionalKey(optionalRestJsonMember(Schema_String)),
      text: optionalKey(optionalRestJsonMember(Schema_String)),
      last: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageContentBlockStopEvent" }),
  );

export type SendMessageContentBlockStopEvent = {
  readonly index?: typeof Schema_Number.Type;
  readonly type?: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
  readonly last?: typeof Schema_Boolean.Type;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SendMessageHeartbeatEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SendMessageHeartbeatEvent" }),
);

export type SendMessageHeartbeatEvent = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const SendMessageResponseCreatedEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      responseId: optionalKey(optionalRestJsonMember(Schema_String)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageResponseCreatedEvent" }),
);

export type SendMessageResponseCreatedEvent = {
  readonly responseId?: typeof Schema_String.Type;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SendMessageResponseFailedEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      responseId: optionalKey(optionalRestJsonMember(Schema_String)),
      errorCode: optionalKey(optionalRestJsonMember(Schema_String)),
      errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageResponseFailedEvent" }),
);

export type SendMessageResponseFailedEvent = {
  readonly responseId?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SendMessageResponseInProgressEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      responseId: optionalKey(optionalRestJsonMember(Schema_String)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageResponseInProgressEvent" }),
  );

export type SendMessageResponseInProgressEvent = {
  readonly responseId?: typeof Schema_String.Type;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SendMessageSummaryEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: optionalKey(optionalRestJsonMember(Schema_String)),
    sequenceNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SendMessageSummaryEvent" }),
);

export type SendMessageSummaryEvent = {
  readonly content?: typeof Schema_String.Type;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const DynatraceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    envId: Schema_String,
    resources: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "DynatraceConfiguration" }),
);

export type DynatraceConfiguration = {
  readonly envId: typeof Schema_String.Type;
  readonly resources?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ServiceNowConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceId: optionalKey(optionalRestJsonMember(Schema_String)),
    authScopes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ServiceNowConfiguration" }),
);

export type ServiceNowConfiguration = {
  readonly instanceId?: typeof Schema_String.Type;
  readonly authScopes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MCPServerNewRelicConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(7),
        schemaPattern_27,
      ),
      endpoint: Schema_String.check(schemaPattern_28),
    }).annotate({ identifier: "MCPServerNewRelicConfiguration" }),
);

export type MCPServerNewRelicConfiguration = {
  readonly accountId: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
};

export const GitLabConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectId: Schema_String,
    projectPath: Schema_String,
    instanceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    runtimeRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    releaseManagementAssociationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "GitLabConfiguration" }),
);

export type GitLabConfiguration = {
  readonly projectId: typeof Schema_String.Type;
  readonly projectPath: typeof Schema_String.Type;
  readonly instanceIdentifier?: typeof Schema_String.Type;
  readonly runtimeRoleArn?: typeof Schema_String.Type;
  readonly releaseManagementAssociationId?: typeof Schema_String.Type;
};

export const MCPServerSplunkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "MCPServerSplunkConfiguration" }),
);

export type MCPServerSplunkConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const EventChannelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EventChannelConfiguration" }),
);

export type EventChannelConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AzureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subscriptionId: Schema_String,
  }).annotate({ identifier: "AzureConfiguration" }),
);

export type AzureConfiguration = {
  readonly subscriptionId: typeof Schema_String.Type;
};

export const AzureDevOpsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationName: Schema_String,
    projectId: Schema_String,
    projectName: Schema_String,
  }).annotate({ identifier: "AzureDevOpsConfiguration" }),
);

export type AzureDevOpsConfiguration = {
  readonly organizationName: typeof Schema_String.Type;
  readonly projectId: typeof Schema_String.Type;
  readonly projectName: typeof Schema_String.Type;
};

export const PagerDutyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    services: Schema_Array(Schema_String),
    customerEmail: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_29,
    ),
  }).annotate({ identifier: "PagerDutyConfiguration" }),
);

export type PagerDutyConfiguration = {
  readonly services: ReadonlyArray<typeof Schema_String.Type>;
  readonly customerEmail: typeof Schema_String.Type;
};

export const RemoteAgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RemoteAgentConfiguration" }),
);

export type RemoteAgentConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const RemoteAgentSigV4Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RemoteAgentSigV4Configuration" }),
);

export type RemoteAgentSigV4Configuration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const NotificationDeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationDeliveryStatus" }),
);

export type NotificationDeliveryStatus = typeof Schema_String.Type;

export const ValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationStatus" }),
);

export type ValidationStatus = typeof Schema_String.Type;

export const WebhookType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebhookType" }),
);

export type WebhookType = typeof Schema_String.Type;

export const AssetSourceUrlContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_32,
    ),
  }).annotate({ identifier: "AssetSourceUrlContent" }),
);

export type AssetSourceUrlContent = {
  readonly url: typeof Schema_String.Type;
};

export const ReferenceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    system: Schema_String,
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    referenceId: Schema_String,
    referenceUrl: Schema_String,
    associationId: Schema_String,
  }).annotate({ identifier: "ReferenceOutput" }),
);

export type ReferenceOutput = {
  readonly system: typeof Schema_String.Type;
  readonly title?: typeof Schema_String.Type;
  readonly referenceId: typeof Schema_String.Type;
  readonly referenceUrl: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
};

export const SelfManagedInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceConfigurationId: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
    certificate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
  }).annotate({ identifier: "SelfManagedInput" }),
);

export type SelfManagedInput = {
  readonly resourceConfigurationId: typeof Schema_String.Type;
  readonly certificate?: typeof Schema_String.Type;
};

export const RecommendationContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    summary: Schema_String,
    spec: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000))),
    ),
  }).annotate({ identifier: "RecommendationContent" }),
);

export type RecommendationContent = {
  readonly summary: typeof Schema_String.Type;
  readonly spec?: typeof Schema_String.Type;
};

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof Schema_String.Type;

export const GoalContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: Schema_String,
    objectives: Schema_String,
  }).annotate({ identifier: "GoalContent" }),
);

export type GoalContent = {
  readonly description: typeof Schema_String.Type;
  readonly objectives: typeof Schema_String.Type;
};

export const RegisteredAzureIdentityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tenantId: Schema_String.check(isMaxCodePoints(36), schemaPattern_30),
      clientId: Schema_String.check(isMaxCodePoints(36), schemaPattern_30),
      webIdentityRoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_16,
      ),
      webIdentityTokenAudiences: Schema_Array(Schema_String),
    }).annotate({ identifier: "RegisteredAzureIdentityDetails" }),
);

export type RegisteredAzureIdentityDetails = {
  readonly tenantId: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly webIdentityRoleArn: typeof Schema_String.Type;
  readonly webIdentityTokenAudiences: ReadonlyArray<typeof Schema_String.Type>;
};

export const AgentSpaceServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assumableRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "AgentSpaceServiceDetails" }),
);

export type AgentSpaceServiceDetails = {
  readonly assumableRoleArn: typeof Schema_String.Type;
};

export const OAuthAdditionalStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationUrl: Schema_String,
  }).annotate({ identifier: "OAuthAdditionalStepDetails" }),
);

export type OAuthAdditionalStepDetails = {
  readonly authorizationUrl: typeof Schema_String.Type;
};

export const ApprovalArgumentPins = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(131072)),
  ).check(
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "ApprovalArgumentPins",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ApprovalArgumentPins = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SchedulerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchedulerState" }),
);

export type SchedulerState = typeof Schema_String.Type;

export const SendMessageUsageInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    outputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SendMessageUsageInfo" }),
);

export type SendMessageUsageInfo = {
  readonly inputTokens?: typeof Schema_Number.Type;
  readonly outputTokens?: typeof Schema_Number.Type;
  readonly totalTokens?: typeof Schema_Number.Type;
};

export const SourceAccountType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceAccountType" }),
);

export type SourceAccountType = typeof Schema_String.Type;

export const SourceAwsOrgUnit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationalUnitId: Schema_String.check(schemaPattern_40),
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_25)).check(
          isMinLength(1),
          isMaxLength(1000),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "SourceAwsOrgUnit" }),
);

export type SourceAwsOrgUnit = {
  readonly organizationalUnitId: typeof Schema_String.Type;
  readonly accountIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MonitorAccountType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorAccountType" }),
);

export type MonitorAccountType = typeof Schema_String.Type;

export const GithubRepoOwnerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GithubRepoOwnerType" }),
);

export type GithubRepoOwnerType = typeof Schema_String.Type;

export const SlackBidirectionalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_16,
      ),
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "SlackBidirectionalConfiguration" }),
);

export type SlackBidirectionalConfiguration = {
  readonly roleArn: typeof Schema_String.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const MSTeamsBidirectionalConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_16,
      ),
      enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "MSTeamsBidirectionalConfiguration" }),
  );

export type MSTeamsBidirectionalConfiguration = {
  readonly roleArn: typeof Schema_String.Type;
  readonly enabled?: typeof Schema_Boolean.Type;
};

export const AgentSpaceRelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentSpaceRelationshipType" }),
);

export type AgentSpaceRelationshipType = typeof Schema_String.Type;

export const NotificationFilterPriority = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationFilterPriority" }),
);

export type NotificationFilterPriority = typeof Schema_String.Type;

export const NotificationFilterTriageOutcome = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "NotificationFilterTriageOutcome" }),
);

export type NotificationFilterTriageOutcome = typeof Schema_String.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof Schema_String.Type;

export const RegisteredSlackServiceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      teamId: Schema_String,
      teamName: Schema_String,
    }).annotate({ identifier: "RegisteredSlackServiceDetails" }),
);

export type RegisteredSlackServiceDetails = {
  readonly teamId: typeof Schema_String.Type;
  readonly teamName: typeof Schema_String.Type;
};

export const RegisteredServiceNowDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
    }).annotate({ identifier: "RegisteredServiceNowDetails" }),
);

export type RegisteredServiceNowDetails = {
  readonly instanceUrl?: typeof Schema_String.Type;
};

export const RegisteredAzureDevOpsServiceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      organizationName: Schema_String,
    }).annotate({ identifier: "RegisteredAzureDevOpsServiceDetails" }),
  );

export type RegisteredAzureDevOpsServiceDetails = {
  readonly organizationName: typeof Schema_String.Type;
};

export const RegisteredPagerDutyDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopes: Schema_Array(Schema_String),
  }).annotate({ identifier: "RegisteredPagerDutyDetails" }),
);

export type RegisteredPagerDutyDetails = {
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
};

export const RegisteredRemoteAgentSigV4Details =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      region: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_42,
      ),
      service: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "RegisteredRemoteAgentSigV4Details" }),
  );

export type RegisteredRemoteAgentSigV4Details = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly service: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
};

export const RegisteredAgentSpaceServiceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assumableRoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "RegisteredAgentSpaceServiceDetails" }),
  );

export type RegisteredAgentSpaceServiceDetails = {
  readonly assumableRoleArn: typeof Schema_String.Type;
};

export const UserMessageBlock = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Struct({
        toolResult: Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "toolResult" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserMessageBlock" }),
);

export type UserMessageBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly toolResult: typeof Json.Type;
    };

export const AssistantMessageBlock = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String,
      }).annotate({ title: "text" }),
      Struct({
        toolUse: Json.annotate({ expected: "JSON value" }),
      }).annotate({ title: "toolUse" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AssistantMessageBlock" }),
);

export type AssistantMessageBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly toolUse: typeof Json.Type;
    };

export const GitLabTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GitLabTokenType" }),
);

export type GitLabTokenType = typeof Schema_String.Type;

export const EventChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventChannelType" }),
);

export type EventChannelType = typeof Schema_String.Type;

export const RemoteAgentSigV4AuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      region: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_42,
      ),
      service: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "RemoteAgentSigV4AuthorizationConfig" }),
  );

export type RemoteAgentSigV4AuthorizationConfig = {
  readonly region: typeof Schema_String.Type;
  readonly service: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
};

export const SendMessageTextDelta = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SendMessageTextDelta" }),
);

export type SendMessageTextDelta = {
  readonly text?: typeof Schema_String.Type;
};

export const SendMessageJsonDelta = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    partialJson: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SendMessageJsonDelta" }),
);

export type SendMessageJsonDelta = {
  readonly partialJson?: typeof Schema_String.Type;
};

export const SlackChannel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelName: optionalKey(optionalRestJsonMember(Schema_String)),
    channelId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(16),
      schemaPattern_43,
    ),
  }).annotate({ identifier: "SlackChannel" }),
);

export type SlackChannel = {
  readonly channelName?: typeof Schema_String.Type;
  readonly channelId: typeof Schema_String.Type;
};

export const ToolClassification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolClassification" }),
);

export type ToolClassification = typeof Schema_String.Type;

export const MSTeamsChannel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelName: Schema_String,
    channelId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "MSTeamsChannel" }),
);

export type MSTeamsChannel = {
  readonly channelName: typeof Schema_String.Type;
  readonly channelId: typeof Schema_String.Type;
};

export const PrivateNetworkAccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    privateConnectionName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(30),
      schemaPattern_10,
    ),
    runtimeRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "PrivateNetworkAccess" }),
);

export type PrivateNetworkAccess = {
  readonly privateConnectionName: typeof Schema_String.Type;
  readonly runtimeRoleArn: typeof Schema_String.Type;
};

export const TriggerEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerEvent" }),
);

export type TriggerEvent = typeof Schema_String.Type;

export const PatternFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    patterns: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_44,
      ),
    ).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "PatternFilter" }),
);

export type PatternFilter = {
  readonly patterns: ReadonlyArray<typeof Schema_String.Type>;
};

export const CronSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expression: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "CronSchedule" }),
);

export type CronSchedule = {
  readonly expression: typeof Schema_String.Type;
};

export const MCPServerAuthorizationMethod = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MCPServerAuthorizationMethod" }),
);

export type MCPServerAuthorizationMethod = typeof Schema_String.Type;

export const NewRelicRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NewRelicRegion" }),
);

export type NewRelicRegion = typeof Schema_String.Type;

export const CustomHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_46,
    ),
  ).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_41,
      ),
    ).annotate({
      identifier: "CustomHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomHeaders = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RemoteAgentAuthorizationMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RemoteAgentAuthorizationMethod" }),
);

export type RemoteAgentAuthorizationMethod = typeof Schema_String.Type;

export const MCPServerAuthorizationDiscoveryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      returnToEndpoint: Schema_String.check(schemaPattern_50),
    }).annotate({ identifier: "MCPServerAuthorizationDiscoveryConfig" }),
  );

export type MCPServerAuthorizationDiscoveryConfig = {
  readonly returnToEndpoint: typeof Schema_String.Type;
};

export const MCPServerAPIKeyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKeyName: Schema_String.check(schemaPattern_53),
    apiKeyValue: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      schemaPattern_46,
    ),
    apiKeyHeader: Schema_String.check(schemaPattern_41),
  }).annotate({ identifier: "MCPServerAPIKeyConfig" }),
);

export type MCPServerAPIKeyConfig = {
  readonly apiKeyName: typeof Schema_String.Type;
  readonly apiKeyValue: typeof Schema_String.Type;
  readonly apiKeyHeader: typeof Schema_String.Type;
};

export const MCPServerBearerTokenConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tokenName: Schema_String.check(schemaPattern_53),
    tokenValue: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_49,
    ),
    authorizationHeader: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "Authorization" }).check(
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "MCPServerBearerTokenConfig" }),
);

export type MCPServerBearerTokenConfig = {
  readonly tokenName: typeof Schema_String.Type;
  readonly tokenValue: typeof Schema_String.Type;
  readonly authorizationHeader?: typeof Schema_String.Type;
};

export const RemoteAgentAPIKeyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKeyName: Schema_String.check(schemaPattern_53),
    apiKeyValue: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      schemaPattern_46,
    ),
    apiKeyHeader: Schema_String.check(schemaPattern_41),
  }).annotate({ identifier: "RemoteAgentAPIKeyConfig" }),
);

export type RemoteAgentAPIKeyConfig = {
  readonly apiKeyName: typeof Schema_String.Type;
  readonly apiKeyValue: typeof Schema_String.Type;
  readonly apiKeyHeader: typeof Schema_String.Type;
};

export const RemoteAgentBearerTokenConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tokenName: Schema_String.check(schemaPattern_53),
      tokenValue: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_49,
      ),
      authorizationHeader: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "Authorization" }).check(
            schemaPattern_15,
          ),
        ),
      ),
    }).annotate({ identifier: "RemoteAgentBearerTokenConfig" }),
);

export type RemoteAgentBearerTokenConfig = {
  readonly tokenName: typeof Schema_String.Type;
  readonly tokenValue: typeof Schema_String.Type;
  readonly authorizationHeader?: typeof Schema_String.Type;
};

export const OrgSourceAccountReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrgSourceAccountReasonCode" }),
);

export type OrgSourceAccountReasonCode = typeof Schema_String.Type;

export const ExchangeParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ExchangeParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExchangeParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DailyRecurrence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DailyRecurrence" }),
);

export type DailyRecurrence = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const MonthlyRecurrence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dayOfMonth: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(31).annotate({
        expected: "a value less than or equal to 31",
      }),
    ),
  }).annotate({ identifier: "MonthlyRecurrence" }),
);

export type MonthlyRecurrence = {
  readonly dayOfMonth: typeof Schema_Number.Type;
};

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof Schema_String.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(ConflictExceptionReason)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ConflictExceptionReason;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: Tags,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_19),
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const CreateAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), schemaPattern_5),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(64), schemaPattern_6),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    preferences: optionalKey(optionalRestJsonMember(AgentSpacePreferences)),
    awsSourceMode: optionalKey(optionalRestJsonMember(AwsSourceMode)),
  }),
);

export type CreateAgentSpaceInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly preferences?: AgentSpacePreferences;
  readonly awsSourceMode?: AwsSourceMode;
};

export const UpdateAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
    ),
    preferences: optionalKey(optionalRestJsonMember(AgentSpacePreferences)),
    awsSourceMode: optionalKey(optionalRestJsonMember(AwsSourceMode)),
  }),
);

export type UpdateAgentSpaceInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
  readonly preferences?: AgentSpacePreferences;
  readonly awsSourceMode?: AwsSourceMode;
};

export const AgentSpace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), schemaPattern_5),
      ),
    ),
    agentSpaceId: Schema_String.check(schemaPattern),
    preferences: optionalKey(optionalRestJsonMember(AgentSpacePreferences)),
    awsSourceMode: optionalKey(optionalRestJsonMember(AwsSourceMode)),
  }).annotate({ identifier: "AgentSpace" }),
);

export type AgentSpace = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly locale?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly preferences?: AgentSpacePreferences;
  readonly awsSourceMode?: AwsSourceMode;
};

export const CreateAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    asset: Asset,
  }),
);

export type CreateAssetResponseContent = {
  readonly asset: Asset;
};

export const GetAssetResponseContent = CreateAssetResponseContent;

export type GetAssetResponseContent = {
  readonly asset: Asset;
};

export const ListAssetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(Asset),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListAssetsResponseContent = {
  readonly items: ReadonlyArray<Asset>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateAssetResponseContent = CreateAssetResponseContent;

export type UpdateAssetResponseContent = {
  readonly asset: Asset;
};

export const CreateAssetFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    content: AssetFileBody,
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type CreateAssetFileRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly path: typeof Schema_String.Type;
  readonly content: AssetFileBody;
  readonly metadata?: typeof Json.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateAssetFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    content: optionalKey(optionalRestJsonMember(AssetFileBody)),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type UpdateAssetFileRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly path: typeof Schema_String.Type;
  readonly content?: AssetFileBody;
  readonly metadata?: typeof Json.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const AssetFile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    content: AssetFileBody,
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    version: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AssetFile" }),
);

export type AssetFile = {
  readonly path: typeof Schema_String.Type;
  readonly content: AssetFileBody;
  readonly metadata?: typeof Json.Type;
  readonly version: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const AssetFileContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    body: AssetFileBody,
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "AssetFileContent" }),
);

export type AssetFileContent = {
  readonly path: typeof Schema_String.Type;
  readonly body: AssetFileBody;
  readonly metadata?: typeof Json.Type;
};

export const CreateBacklogTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    reference: optionalKey(optionalRestJsonMember(ReferenceInput)),
    taskType: TaskType,
    title: Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(10000))),
    ),
    priority: Priority,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type CreateBacklogTaskRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly reference?: ReferenceInput;
  readonly taskType: TaskType;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly priority: Priority;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateChatRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    userType: optionalKey(optionalRestJsonMember(UserType)),
  }),
);

export type CreateChatRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly userType?: UserType;
};

export const UserReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: Schema_String,
    userType: UserType,
  }).annotate({ identifier: "UserReference" }),
);

export type UserReference = {
  readonly userId: typeof Schema_String.Type;
  readonly userType: UserType;
};

export const DeletePrivateConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_10,
      ),
      status: PrivateConnectionStatus,
    }),
  );

export type DeletePrivateConnectionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly status: PrivateConnectionStatus;
};

export const CreatePrivateConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_10,
      ),
      type: PrivateConnectionType,
      resourceGatewayId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_11,
          ),
        ),
      ),
      hostAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      vpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_13,
          ),
        ),
      ),
      resourceConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_14,
          ),
        ),
      ),
      status: PrivateConnectionStatus,
      certificateExpiryTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      dnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
      failureMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreatePrivateConnectionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly type: PrivateConnectionType;
  readonly resourceGatewayId?: typeof Schema_String.Type;
  readonly hostAddress?: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly resourceConfigurationId?: typeof Schema_String.Type;
  readonly status: PrivateConnectionStatus;
  readonly certificateExpiryTime?: typeof Schema_String.Type;
  readonly dnsResolution?: ResourceConfigDnsResolution;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const DescribePrivateConnectionResponseContent =
  CreatePrivateConnectionResponseContent;

export type DescribePrivateConnectionResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly type: PrivateConnectionType;
  readonly resourceGatewayId?: typeof Schema_String.Type;
  readonly hostAddress?: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly resourceConfigurationId?: typeof Schema_String.Type;
  readonly status: PrivateConnectionStatus;
  readonly certificateExpiryTime?: typeof Schema_String.Type;
  readonly dnsResolution?: ResourceConfigDnsResolution;
  readonly failureMessage?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const UpdatePrivateConnectionCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_10,
      ),
      type: PrivateConnectionType,
      resourceGatewayId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_11,
          ),
        ),
      ),
      hostAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      vpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_13,
          ),
        ),
      ),
      resourceConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_14,
          ),
        ),
      ),
      status: PrivateConnectionStatus,
      certificateExpiryTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      dnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
      failureMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type UpdatePrivateConnectionCertificateResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly type: PrivateConnectionType;
  readonly resourceGatewayId?: typeof Schema_String.Type;
  readonly hostAddress?: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly resourceConfigurationId?: typeof Schema_String.Type;
  readonly status: PrivateConnectionStatus;
  readonly certificateExpiryTime?: typeof Schema_String.Type;
  readonly dnsResolution?: ResourceConfigDnsResolution;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const PrivateConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(30),
      schemaPattern_10,
    ),
    type: PrivateConnectionType,
    resourceGatewayId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    hostAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    vpcId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(50),
          schemaPattern_13,
        ),
      ),
    ),
    resourceConfigurationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
    status: PrivateConnectionStatus,
    certificateExpiryTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dnsResolution: optionalKey(
      optionalRestJsonMember(ResourceConfigDnsResolution),
    ),
    failureMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
  }).annotate({ identifier: "PrivateConnectionSummary" }),
);

export type PrivateConnectionSummary = {
  readonly name: typeof Schema_String.Type;
  readonly type: PrivateConnectionType;
  readonly resourceGatewayId?: typeof Schema_String.Type;
  readonly hostAddress?: typeof Schema_String.Type;
  readonly vpcId?: typeof Schema_String.Type;
  readonly resourceConfigurationId?: typeof Schema_String.Type;
  readonly status: PrivateConnectionStatus;
  readonly certificateExpiryTime?: typeof Schema_String.Type;
  readonly dnsResolution?: ResourceConfigDnsResolution;
  readonly failureMessage?: typeof Schema_String.Type;
};

export const DisableOperatorAppInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    authFlow: optionalKey(optionalRestJsonMember(AuthFlow)),
  }),
);

export type DisableOperatorAppInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly authFlow?: AuthFlow;
};

export const EnableOperatorAppInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    authFlow: AuthFlow,
    operatorAppRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_16,
    ),
    idcInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    issuerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    idpClientId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    idpClientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
        ),
      ),
    ),
    provider: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type EnableOperatorAppInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly authFlow: AuthFlow;
  readonly operatorAppRoleArn: typeof Schema_String.Type;
  readonly idcInstanceArn?: typeof Schema_String.Type;
  readonly issuerUrl?: typeof Schema_String.Type;
  readonly idpClientId?: typeof Schema_String.Type;
  readonly idpClientSecret?: typeof Schema_String.Type;
  readonly provider?: typeof Schema_String.Type;
};

export const EnableOperatorAppResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentSpaceId: Schema_String.check(schemaPattern),
      operatorAppUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      iam: optionalKey(optionalRestJsonMember(IamAuthConfiguration)),
      idc: optionalKey(optionalRestJsonMember(IdcAuthConfiguration)),
      idp: optionalKey(optionalRestJsonMember(IdpAuthConfiguration)),
    }),
  );

export type EnableOperatorAppResponseContent = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly operatorAppUrl?: typeof Schema_String.Type;
  readonly iam?: IamAuthConfiguration;
  readonly idc?: IdcAuthConfiguration;
  readonly idp?: IdpAuthConfiguration;
};

export const GetOperatorAppResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      operatorAppUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      iam: optionalKey(optionalRestJsonMember(IamAuthConfiguration)),
      idc: optionalKey(optionalRestJsonMember(IdcAuthConfiguration)),
      idp: optionalKey(optionalRestJsonMember(IdpAuthConfiguration)),
    }),
);

export type GetOperatorAppResponseContent = {
  readonly operatorAppUrl?: typeof Schema_String.Type;
  readonly iam?: IamAuthConfiguration;
  readonly idc?: IdcAuthConfiguration;
  readonly idp?: IdpAuthConfiguration;
};

export const UpdateOperatorAppIdpConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentSpaceId: Schema_String.check(schemaPattern),
      idp: IdpAuthConfiguration,
    }),
  );

export type UpdateOperatorAppIdpConfigResponseContent = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly idp: IdpAuthConfiguration;
};

export const GetAccountUsageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      monthlyAccountInvestigationHours: optionalKey(
        optionalRestJsonMember(UsageMetric),
      ),
      monthlyAccountEvaluationHours: optionalKey(
        optionalRestJsonMember(UsageMetric),
      ),
      monthlyAccountSystemLearningHours: optionalKey(
        optionalRestJsonMember(UsageMetric),
      ),
      monthlyAccountOnDemandHours: optionalKey(
        optionalRestJsonMember(UsageMetric),
      ),
      monthlyAccountGraderHours: optionalKey(
        optionalRestJsonMember(UsageMetric),
      ),
      usagePeriodStartTime: Schema_String.annotate({ format: "date-time" }),
      usagePeriodEndTime: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type GetAccountUsageResponseContent = {
  readonly monthlyAccountInvestigationHours?: UsageMetric;
  readonly monthlyAccountEvaluationHours?: UsageMetric;
  readonly monthlyAccountSystemLearningHours?: UsageMetric;
  readonly monthlyAccountOnDemandHours?: UsageMetric;
  readonly monthlyAccountGraderHours?: UsageMetric;
  readonly usagePeriodStartTime: typeof Schema_String.Type;
  readonly usagePeriodEndTime: typeof Schema_String.Type;
};

export const GetAgentSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    includedData: optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type GetAgentSpaceInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const ListAgentSpacesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    includedData: optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type ListAgentSpacesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const GetAssetContentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      content: AssetZipContent,
      version: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetAssetContentResponseContent = {
  readonly content: AssetZipContent;
  readonly version: typeof Schema_Number.Type;
};

export const GetChatResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    summary: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    archiveStatus: ChatArchiveStatus,
  }),
);

export type GetChatResponseContent = {
  readonly executionId: typeof Schema_String.Type;
  readonly summary?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly archiveStatus: ChatArchiveStatus;
};

export const ListChatsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    archiveStatus: optionalKey(optionalRestJsonMember(ChatArchiveStatus)),
  }),
);

export type ListChatsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly archiveStatus?: ChatArchiveStatus;
};

export const UpdateChatRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    summary: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    archiveStatus: optionalKey(optionalRestJsonMember(ChatArchiveStatus)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type UpdateChatRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
  readonly summary?: typeof Schema_String.Type;
  readonly archiveStatus?: ChatArchiveStatus;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateChatResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    summary: optionalKey(optionalRestJsonMember(Schema_String)),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    archiveStatus: ChatArchiveStatus,
  }),
);

export type UpdateChatResponseContent = {
  readonly executionId: typeof Schema_String.Type;
  readonly summary?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly archiveStatus: ChatArchiveStatus;
};

export const ChatExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    summary: optionalKey(optionalRestJsonMember(Schema_String)),
    archiveStatus: optionalKey(optionalRestJsonMember(ChatArchiveStatus)),
  }).annotate({ identifier: "ChatExecution" }),
);

export type ChatExecution = {
  readonly executionId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly summary?: typeof Schema_String.Type;
  readonly archiveStatus?: ChatArchiveStatus;
};

export const ListAssetFilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(AssetFileSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAssetFilesResponseContent = {
  readonly items: ReadonlyArray<AssetFileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetTypesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(AssetTypeSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListAssetTypesResponseContent = {
  readonly items: ReadonlyArray<AssetTypeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAssetVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AssetVersionMetadata),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAssetVersionsResponseContent = {
  readonly items: ReadonlyArray<AssetVersionMetadata>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGoalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    status: optionalKey(optionalRestJsonMember(GoalStatus)),
    goalType: optionalKey(optionalRestJsonMember(GoalType)),
    limit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListGoalsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly status?: GoalStatus;
  readonly goalType?: GoalType;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      recommendationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
      status: optionalKey(optionalRestJsonMember(RecommendationStatus)),
      additionalContext: optionalKey(optionalRestJsonMember(Schema_String)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_9,
          ),
        ),
      ),
    }),
);

export type UpdateRecommendationRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly recommendationId: typeof Schema_String.Type;
  readonly status?: RecommendationStatus;
  readonly additionalContext?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    taskId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    goalId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RecommendationStatus)),
    priority: optionalKey(optionalRestJsonMember(RecommendationPriority)),
    limit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListRecommendationsRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly taskId?: typeof Schema_String.Type;
  readonly goalId?: typeof Schema_String.Type;
  readonly status?: RecommendationStatus;
  readonly priority?: RecommendationPriority;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListServicesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    filterServiceType: optionalKey(optionalRestJsonMember(Service)),
  }),
);

export type ListServicesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filterServiceType?: Service;
};

export const ApprovalAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolUseId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    interruptId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    approvalId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
    ),
    buttonText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(ApprovalActionType)),
  }).annotate({ identifier: "ApprovalAction" }),
);

export type ApprovalAction = {
  readonly toolUseId?: typeof Schema_String.Type;
  readonly interruptId?: typeof Schema_String.Type;
  readonly approvalId?: typeof Schema_String.Type;
  readonly buttonText?: typeof Schema_String.Type;
  readonly action?: ApprovalActionType;
};

export const UpdateApprovalActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      approvalId: Schema_String.check(schemaPattern_23),
      status: ApprovalStatus,
      expiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateApprovalActionResponseContent = {
  readonly approvalId: typeof Schema_String.Type;
  readonly status: ApprovalStatus;
  readonly expiresAt?: typeof Schema_Number.Type;
};

export const UpdateBacklogTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    taskId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    taskStatus: optionalKey(optionalRestJsonMember(TaskStatus)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type UpdateBacklogTaskRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly taskStatus?: TaskStatus;
  readonly clientToken?: typeof Schema_String.Type;
};

export const TaskFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Priority).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaskStatus).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    taskType: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaskType).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    primaryTaskId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "TaskFilter" }),
);

export type TaskFilter = {
  readonly createdAfter?: typeof Schema_String.Type;
  readonly createdBefore?: typeof Schema_String.Type;
  readonly priority?: ReadonlyArray<Priority>;
  readonly status?: ReadonlyArray<TaskStatus>;
  readonly taskType?: ReadonlyArray<TaskType>;
  readonly primaryTaskId?: typeof Schema_String.Type;
};

export const GenericWebhook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webhookUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    webhookId: optionalKey(optionalRestJsonMember(Schema_String)),
    webhookType: optionalKey(optionalRestJsonMember(WebhookType)),
    webhookSecret: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    apiKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "GenericWebhook" }),
);

export type GenericWebhook = {
  readonly webhookUrl?: typeof Schema_String.Type;
  readonly webhookId?: typeof Schema_String.Type;
  readonly webhookType?: WebhookType;
  readonly webhookSecret?: typeof Schema_String.Type;
  readonly apiKey?: typeof Schema_String.Type;
};

export const Webhook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webhookUrl: Schema_String.check(schemaPattern_24),
    webhookType: optionalKey(optionalRestJsonMember(WebhookType)),
    webhookId: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }).annotate({ identifier: "Webhook" }),
);

export type Webhook = {
  readonly webhookUrl: typeof Schema_String.Type;
  readonly webhookType?: WebhookType;
  readonly webhookId: typeof Schema_String.Type;
};

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String,
    taskId: Schema_String,
    executionId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    reference: optionalKey(optionalRestJsonMember(ReferenceOutput)),
    taskType: TaskType,
    priority: Priority,
    status: TaskStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    version: Schema_Number.check(Schema_isFinite()),
    supportMetadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    primaryTaskId: optionalKey(optionalRestJsonMember(Schema_String)),
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    hasLinkedTasks: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Task" }),
);

export type Task = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly executionId?: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly reference?: ReferenceOutput;
  readonly taskType: TaskType;
  readonly priority: Priority;
  readonly status: TaskStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly version: typeof Schema_Number.Type;
  readonly supportMetadata?: typeof Json.Type;
  readonly metadata?: typeof Json.Type;
  readonly primaryTaskId?: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly hasLinkedTasks?: typeof Schema_Boolean.Type;
};

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceArn: Schema_String,
    recommendationId: Schema_String,
    taskId: Schema_String,
    goalId: optionalKey(optionalRestJsonMember(Schema_String)),
    title: Schema_String,
    content: RecommendationContent,
    status: RecommendationStatus,
    priority: RecommendationPriority,
    goalVersion: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    additionalContext: optionalKey(optionalRestJsonMember(Schema_String)),
    rankPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    rankedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    version: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = {
  readonly agentSpaceArn: typeof Schema_String.Type;
  readonly recommendationId: typeof Schema_String.Type;
  readonly taskId: typeof Schema_String.Type;
  readonly goalId?: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly content: RecommendationContent;
  readonly status: RecommendationStatus;
  readonly priority: RecommendationPriority;
  readonly goalVersion?: typeof Schema_Number.Type;
  readonly additionalContext?: typeof Schema_String.Type;
  readonly rankPosition?: typeof Schema_Number.Type;
  readonly rankedAt?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly version: typeof Schema_Number.Type;
};

export const Execution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String,
    executionId: Schema_String,
    parentExecutionId: optionalKey(optionalRestJsonMember(Schema_String)),
    agentSubTask: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    executionStatus: ExecutionStatus,
    agentType: optionalKey(optionalRestJsonMember(Schema_String)),
    uid: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Execution" }),
);

export type Execution = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
  readonly parentExecutionId?: typeof Schema_String.Type;
  readonly agentSubTask: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly executionStatus: ExecutionStatus;
  readonly agentType?: typeof Schema_String.Type;
  readonly uid?: typeof Schema_String.Type;
};

export const AdditionalServiceRegistrationStep =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oauth: OAuthAdditionalStepDetails,
        }).annotate({ title: "oauth" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AdditionalServiceRegistrationStep" }),
  );

export type AdditionalServiceRegistrationStep = {
  readonly oauth: OAuthAdditionalStepDetails;
};

export const ApprovalPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tool: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    argumentPins: ApprovalArgumentPins,
  }).annotate({ identifier: "ApprovalPattern" }),
);

export type ApprovalPattern = {
  readonly tool: typeof Schema_String.Type;
  readonly argumentPins: ApprovalArgumentPins;
};

export const GoalScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: SchedulerState,
  }).annotate({ identifier: "GoalScheduleInput" }),
);

export type GoalScheduleInput = {
  readonly state: SchedulerState;
};

export const GoalSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: SchedulerState,
    expression: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GoalSchedule" }),
);

export type GoalSchedule = {
  readonly state: SchedulerState;
  readonly expression?: typeof Schema_String.Type;
};

export const SendMessageResponseCompletedEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      responseId: optionalKey(optionalRestJsonMember(Schema_String)),
      usage: optionalKey(optionalRestJsonMember(SendMessageUsageInfo)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageResponseCompletedEvent" }),
  );

export type SendMessageResponseCompletedEvent = {
  readonly responseId?: typeof Schema_String.Type;
  readonly usage?: SendMessageUsageInfo;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SourceAwsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(schemaPattern_25),
    accountType: SourceAccountType,
    assumableRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_16,
    ),
    externalId: optionalKey(optionalRestJsonMember(Schema_String)),
    agentElevatedRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    agentElevatedRoleArnStatus: optionalKey(
      optionalRestJsonMember(ValidationStatus),
    ),
  }).annotate({ identifier: "SourceAwsConfiguration" }),
);

export type SourceAwsConfiguration = {
  readonly accountId: typeof Schema_String.Type;
  readonly accountType: SourceAccountType;
  readonly assumableRoleArn: typeof Schema_String.Type;
  readonly externalId?: typeof Schema_String.Type;
  readonly agentElevatedRoleArn?: typeof Schema_String.Type;
  readonly agentElevatedRoleArnStatus?: ValidationStatus;
};

export const AWSConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assumableRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_16,
    ),
    accountId: Schema_String.check(schemaPattern_25),
    accountType: MonitorAccountType,
    agentElevatedRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    agentElevatedRoleArnStatus: optionalKey(
      optionalRestJsonMember(ValidationStatus),
    ),
    serviceManagementRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "AWSConfiguration" }),
);

export type AWSConfiguration = {
  readonly assumableRoleArn: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly accountType: MonitorAccountType;
  readonly agentElevatedRoleArn?: typeof Schema_String.Type;
  readonly agentElevatedRoleArnStatus?: ValidationStatus;
  readonly serviceManagementRoleArn?: typeof Schema_String.Type;
};

export const GitHubConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repoName: Schema_String,
    repoId: Schema_String,
    owner: Schema_String,
    ownerType: GithubRepoOwnerType,
    instanceIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    runtimeRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    releaseManagementAssociationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "GitHubConfiguration" }),
);

export type GitHubConfiguration = {
  readonly repoName: typeof Schema_String.Type;
  readonly repoId: typeof Schema_String.Type;
  readonly owner: typeof Schema_String.Type;
  readonly ownerType: GithubRepoOwnerType;
  readonly instanceIdentifier?: typeof Schema_String.Type;
  readonly runtimeRoleArn?: typeof Schema_String.Type;
  readonly releaseManagementAssociationId?: typeof Schema_String.Type;
};

export const RegisteredGithubServiceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      owner: Schema_String,
      ownerType: GithubRepoOwnerType,
      targetUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RegisteredGithubServiceDetails" }),
);

export type RegisteredGithubServiceDetails = {
  readonly owner: typeof Schema_String.Type;
  readonly ownerType: GithubRepoOwnerType;
  readonly targetUrl?: typeof Schema_String.Type;
};

export const AgentSpaceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetAgentSpaceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_31,
    ),
    relationshipType: AgentSpaceRelationshipType,
    targetAgentSpaceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    targetAgentSpaceDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AgentSpaceConfiguration" }),
);

export type AgentSpaceConfiguration = {
  readonly targetAgentSpaceArn: typeof Schema_String.Type;
  readonly relationshipType: AgentSpaceRelationshipType;
  readonly targetAgentSpaceName?: typeof Schema_String.Type;
  readonly targetAgentSpaceDescription?: typeof Schema_String.Type;
};

export const NotificationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    priorities: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationFilterPriority).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    sourceAssociationIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_15,
          ),
        ).check(
          isMinLength(1),
          isMaxLength(25),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    excludedTriageOutcomes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NotificationFilterTriageOutcome).check(
          isMinLength(1),
          isMaxLength(2),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "NotificationFilter" }),
);

export type NotificationFilter = {
  readonly priorities?: ReadonlyArray<NotificationFilterPriority>;
  readonly sourceAssociationIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly excludedTriageOutcomes?: ReadonlyArray<NotificationFilterTriageOutcome>;
};

export const ServiceManagedInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostAddress: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    vpcId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(50),
      schemaPattern_13,
    ),
    subnetIds: Schema_Array(
      Schema_String.check(
        isMinCodePoints(15),
        isMaxCodePoints(24),
        schemaPattern_33,
      ),
    ).check(isMinLength(1), isMaxLength(20)),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(11),
            isMaxCodePoints(20),
            schemaPattern_34,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    ipAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
    ipv4AddressesPerEni: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(62).annotate({
            expected: "a value less than or equal to 62",
          }),
        ),
      ),
    ),
    portRanges: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), schemaPattern_35),
        ).check(isMinLength(1), isMaxLength(11)),
      ),
    ),
    certificate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
    dnsResolution: optionalKey(
      optionalRestJsonMember(ResourceConfigDnsResolution),
    ),
  }).annotate({ identifier: "ServiceManagedInput" }),
);

export type ServiceManagedInput = {
  readonly hostAddress: typeof Schema_String.Type;
  readonly vpcId: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipAddressType?: IpAddressType;
  readonly ipv4AddressesPerEni?: typeof Schema_Number.Type;
  readonly portRanges?: ReadonlyArray<typeof Schema_String.Type>;
  readonly certificate?: typeof Schema_String.Type;
  readonly dnsResolution?: ResourceConfigDnsResolution;
};

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        userMessage: Schema_Array(UserMessageBlock),
      }).annotate({ title: "userMessage" }),
      Struct({
        assistantMessage: Schema_Array(AssistantMessageBlock),
      }).annotate({ title: "assistantMessage" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Message" }),
);

export type Message =
  | {
      readonly userMessage: ReadonlyArray<UserMessageBlock>;
    }
  | {
      readonly assistantMessage: ReadonlyArray<AssistantMessageBlock>;
    };

export const GitLabDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetUrl: Schema_String.check(schemaPattern_38),
    tokenType: GitLabTokenType,
    tokenValue: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_39,
    ),
    groupId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GitLabDetails" }),
);

export type GitLabDetails = {
  readonly targetUrl: typeof Schema_String.Type;
  readonly tokenType: GitLabTokenType;
  readonly tokenValue: typeof Schema_String.Type;
  readonly groupId?: typeof Schema_String.Type;
};

export const RegisteredGitLabServiceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      targetUrl: Schema_String,
      tokenType: GitLabTokenType,
      groupId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RegisteredGitLabServiceDetails" }),
);

export type RegisteredGitLabServiceDetails = {
  readonly targetUrl: typeof Schema_String.Type;
  readonly tokenType: GitLabTokenType;
  readonly groupId?: typeof Schema_String.Type;
};

export const EventChannelDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(EventChannelType)),
  }).annotate({ identifier: "EventChannelDetails" }),
);

export type EventChannelDetails = {
  readonly type?: EventChannelType;
};

export const RemoteAgentSigV4ServiceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      authorizationConfig: RemoteAgentSigV4AuthorizationConfig,
    }).annotate({ identifier: "RemoteAgentSigV4ServiceDetails" }),
);

export type RemoteAgentSigV4ServiceDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationConfig: RemoteAgentSigV4AuthorizationConfig;
};

export const SendMessageContentBlockDelta = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          textDelta: SendMessageTextDelta,
        }).annotate({ title: "textDelta" }),
        Struct({
          jsonDelta: SendMessageJsonDelta,
        }).annotate({ title: "jsonDelta" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SendMessageContentBlockDelta" }),
);

export type SendMessageContentBlockDelta =
  | {
      readonly textDelta: SendMessageTextDelta;
    }
  | {
      readonly jsonDelta: SendMessageJsonDelta;
    };

export const SlackTransmissionTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    opsOncallTarget: SlackChannel,
    opsSRETarget: optionalKey(optionalRestJsonMember(SlackChannel)),
  }).annotate({ identifier: "SlackTransmissionTarget" }),
);

export type SlackTransmissionTarget = {
  readonly opsOncallTarget: SlackChannel;
  readonly opsSRETarget?: SlackChannel;
};

export const MCPToolDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    toolClassification: optionalKey(optionalRestJsonMember(ToolClassification)),
  }).annotate({ identifier: "MCPToolDetail" }),
);

export type MCPToolDetail = {
  readonly name: typeof Schema_String.Type;
  readonly toolClassification?: ToolClassification;
};

export const MSTeamsTransmissionTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    opsOncallTarget: optionalKey(optionalRestJsonMember(MSTeamsChannel)),
    opsSRETarget: optionalKey(optionalRestJsonMember(MSTeamsChannel)),
  }).annotate({ identifier: "MSTeamsTransmissionTarget" }),
);

export type MSTeamsTransmissionTarget = {
  readonly opsOncallTarget?: MSTeamsChannel;
  readonly opsSRETarget?: MSTeamsChannel;
};

export const NetworkAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        privateAccess: PrivateNetworkAccess,
      }).annotate({ title: "privateAccess" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NetworkAccessConfiguration" }),
);

export type NetworkAccessConfiguration = {
  readonly privateAccess: PrivateNetworkAccess;
};

export const TriggerFilterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TriggerEvent).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    targetBranches: optionalKey(optionalRestJsonMember(PatternFilter)),
  }).annotate({ identifier: "TriggerFilterGroup" }),
);

export type TriggerFilterGroup = {
  readonly events?: ReadonlyArray<TriggerEvent>;
  readonly targetBranches?: PatternFilter;
};

export const RegisteredMCPServerDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    endpoint: Schema_String,
    authorizationMethod: MCPServerAuthorizationMethod,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
    apiKeyHeader: optionalKey(optionalRestJsonMember(Schema_String)),
    customHeaderNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_41,
          ),
        ).check(isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "RegisteredMCPServerDetails" }),
);

export type RegisteredMCPServerDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly authorizationMethod: MCPServerAuthorizationMethod;
  readonly description?: typeof Schema_String.Type;
  readonly apiKeyHeader?: typeof Schema_String.Type;
  readonly customHeaderNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RegisteredGrafanaServerDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      authorizationMethod: MCPServerAuthorizationMethod,
    }).annotate({ identifier: "RegisteredGrafanaServerDetails" }),
);

export type RegisteredGrafanaServerDetails = {
  readonly endpoint: typeof Schema_String.Type;
  readonly authorizationMethod: MCPServerAuthorizationMethod;
};

export const RegisteredNewRelicDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String,
    region: NewRelicRegion,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "RegisteredNewRelicDetails" }),
);

export type RegisteredNewRelicDetails = {
  readonly accountId: typeof Schema_String.Type;
  readonly region: NewRelicRegion;
  readonly description?: typeof Schema_String.Type;
};

export const NewRelicApiKeyConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKey: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_54,
    ),
    accountId: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(7),
      schemaPattern_27,
    ),
    region: NewRelicRegion,
    applicationIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_27)),
      ),
    ),
    entityGuids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_7)),
      ),
    ),
    alertPolicyIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_27)),
      ),
    ),
  }).annotate({ identifier: "NewRelicApiKeyConfig" }),
);

export type NewRelicApiKeyConfig = {
  readonly apiKey: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly region: NewRelicRegion;
  readonly applicationIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly entityGuids?: ReadonlyArray<typeof Schema_String.Type>;
  readonly alertPolicyIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RegisteredMCPServerSigV4Details = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      region: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_42,
      ),
      service: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      roleArn: Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
      ),
      mcpRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
      customHeaders: optionalKey(optionalRestJsonMember(CustomHeaders)),
    }).annotate({ identifier: "RegisteredMCPServerSigV4Details" }),
);

export type RegisteredMCPServerSigV4Details = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly region: typeof Schema_String.Type;
  readonly service: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly mcpRoleArn?: typeof Schema_String.Type;
  readonly customHeaders?: CustomHeaders;
};

export const MCPServerSigV4AuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      region: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_42,
      ),
      service: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
          ),
        ),
      ),
      mcpRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
      customHeaders: optionalKey(optionalRestJsonMember(CustomHeaders)),
    }).annotate({ identifier: "MCPServerSigV4AuthorizationConfig" }),
  );

export type MCPServerSigV4AuthorizationConfig = {
  readonly region: typeof Schema_String.Type;
  readonly service: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly mcpRoleArn?: typeof Schema_String.Type;
  readonly customHeaders?: CustomHeaders;
};

export const MCPServerCustomHeadersConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      headers: CustomHeaders,
    }).annotate({ identifier: "MCPServerCustomHeadersConfig" }),
);

export type MCPServerCustomHeadersConfig = {
  readonly headers: CustomHeaders;
};

export const RegisteredRemoteAgentDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      authorizationMethod: RemoteAgentAuthorizationMethod,
      apiKeyHeader: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RegisteredRemoteAgentDetails" }),
);

export type RegisteredRemoteAgentDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationMethod: RemoteAgentAuthorizationMethod;
  readonly apiKeyHeader?: typeof Schema_String.Type;
};

export const DatadogAuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        authorizationDiscovery: MCPServerAuthorizationDiscoveryConfig,
      }).annotate({ title: "authorizationDiscovery" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DatadogAuthorizationConfig" }),
);

export type DatadogAuthorizationConfig = {
  readonly authorizationDiscovery: MCPServerAuthorizationDiscoveryConfig;
};

export const OrgSourceIssue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reasonCode: OrgSourceAccountReasonCode,
    accountCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    accountIds: Schema_Array(Schema_String.check(schemaPattern_25)).check(
      isMinLength(1),
      isMaxLength(1000),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "OrgSourceIssue" }),
);

export type OrgSourceIssue = {
  readonly reasonCode: OrgSourceAccountReasonCode;
  readonly accountCount: typeof Schema_Number.Type;
  readonly accountIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly message?: typeof Schema_String.Type;
};

export const DynatraceOAuthClientCredentialsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_47,
          ),
        ),
      ),
      clientId: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_48,
      ),
      exchangeParameters: optionalKey(
        optionalRestJsonMember(ExchangeParameters),
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_49,
      ),
    }).annotate({ identifier: "DynatraceOAuthClientCredentialsConfig" }),
  );

export type DynatraceOAuthClientCredentialsConfig = {
  readonly clientName?: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly exchangeParameters?: ExchangeParameters;
  readonly clientSecret: typeof Schema_String.Type;
};

export const ServiceNowOAuthClientCredentialsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_47,
          ),
        ),
      ),
      clientId: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_48,
      ),
      exchangeParameters: optionalKey(
        optionalRestJsonMember(ExchangeParameters),
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_49,
      ),
    }).annotate({ identifier: "ServiceNowOAuthClientCredentialsConfig" }),
  );

export type ServiceNowOAuthClientCredentialsConfig = {
  readonly clientName?: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly exchangeParameters?: ExchangeParameters;
  readonly clientSecret: typeof Schema_String.Type;
};

export const MCPServerOAuthClientCredentialsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_47,
          ),
        ),
      ),
      clientId: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_48,
      ),
      exchangeParameters: optionalKey(
        optionalRestJsonMember(ExchangeParameters),
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_49,
      ),
      exchangeUrl: Schema_String.check(schemaPattern_28),
      scopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_51,
            ),
          ).check(isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "MCPServerOAuthClientCredentialsConfig" }),
  );

export type MCPServerOAuthClientCredentialsConfig = {
  readonly clientName?: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly exchangeParameters?: ExchangeParameters;
  readonly clientSecret: typeof Schema_String.Type;
  readonly exchangeUrl: typeof Schema_String.Type;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const MCPServerOAuth3LOConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_47,
        ),
      ),
    ),
    clientId: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_48,
    ),
    exchangeParameters: optionalKey(optionalRestJsonMember(ExchangeParameters)),
    returnToEndpoint: Schema_String.check(schemaPattern_50),
    authorizationUrl: Schema_String.check(schemaPattern_28),
    exchangeUrl: Schema_String.check(schemaPattern_28),
    clientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_52,
        ),
      ),
    ),
    supportCodeChallenge: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    scopes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_51,
          ),
        ).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "MCPServerOAuth3LOConfig" }),
);

export type MCPServerOAuth3LOConfig = {
  readonly clientName?: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly exchangeParameters?: ExchangeParameters;
  readonly returnToEndpoint: typeof Schema_String.Type;
  readonly authorizationUrl: typeof Schema_String.Type;
  readonly exchangeUrl: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly supportCodeChallenge?: typeof Schema_Boolean.Type;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PagerDutyOAuthClientCredentialsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_47,
          ),
        ),
      ),
      clientId: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_48,
      ),
      exchangeParameters: optionalKey(
        optionalRestJsonMember(ExchangeParameters),
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_49,
      ),
    }).annotate({ identifier: "PagerDutyOAuthClientCredentialsConfig" }),
  );

export type PagerDutyOAuthClientCredentialsConfig = {
  readonly clientName?: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly exchangeParameters?: ExchangeParameters;
  readonly clientSecret: typeof Schema_String.Type;
};

export const RemoteAgentOAuthClientCredentialsConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_47,
          ),
        ),
      ),
      clientId: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_48,
      ),
      exchangeParameters: optionalKey(
        optionalRestJsonMember(ExchangeParameters),
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_49,
      ),
      exchangeUrl: Schema_String.check(schemaPattern_28),
      scopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_51,
            ),
          ).check(isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "RemoteAgentOAuthClientCredentialsConfig" }),
  );

export type RemoteAgentOAuthClientCredentialsConfig = {
  readonly clientName?: typeof Schema_String.Type;
  readonly clientId: typeof Schema_String.Type;
  readonly exchangeParameters?: ExchangeParameters;
  readonly clientSecret: typeof Schema_String.Type;
  readonly exchangeUrl: typeof Schema_String.Type;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const WeeklyRecurrence = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dayOfWeek: DayOfWeek,
  }).annotate({ identifier: "WeeklyRecurrence" }),
);

export type WeeklyRecurrence = {
  readonly dayOfWeek: DayOfWeek;
};

export const CreateAgentSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentSpace: AgentSpace,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateAgentSpaceResponseContent = {
  readonly agentSpace: AgentSpace;
  readonly tags?: Tags;
};

export const GetAgentSpaceResponseContent = CreateAgentSpaceResponseContent;

export type GetAgentSpaceResponseContent = {
  readonly agentSpace: AgentSpace;
  readonly tags?: Tags;
};

export const ListAgentSpacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      agentSpaces: Schema_Array(AgentSpace),
    }),
);

export type ListAgentSpacesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly agentSpaces: ReadonlyArray<AgentSpace>;
};

export const UpdateAgentSpaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentSpace: AgentSpace,
    }),
);

export type UpdateAgentSpaceResponseContent = {
  readonly agentSpace: AgentSpace;
};

export const CreateAssetFileResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      file: AssetFile,
    }),
);

export type CreateAssetFileResponseContent = {
  readonly file: AssetFile;
};

export const GetAssetFileResponseContent = CreateAssetFileResponseContent;

export type GetAssetFileResponseContent = {
  readonly file: AssetFile;
};

export const UpdateAssetFileResponseContent = CreateAssetFileResponseContent;

export type UpdateAssetFileResponseContent = {
  readonly file: AssetFile;
};

export const AssetContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        file: AssetFileContent,
      }).annotate({ title: "file" }),
      Struct({
        zip: AssetZipContent,
      }).annotate({ title: "zip" }),
      Struct({
        sourceUrl: AssetSourceUrlContent,
      }).annotate({ title: "sourceUrl" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AssetContent" }),
);

export type AssetContent =
  | {
      readonly file: AssetFileContent;
    }
  | {
      readonly zip: AssetZipContent;
    }
  | {
      readonly sourceUrl: AssetSourceUrlContent;
    };

export const JournalRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String,
    executionId: Schema_String,
    recordId: Schema_String,
    content: Json.annotate({ expected: "JSON value" }),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    recordType: Schema_String,
    userReference: optionalKey(optionalRestJsonMember(UserReference)),
  }).annotate({ identifier: "JournalRecord" }),
);

export type JournalRecord = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly content: typeof Json.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly recordType: typeof Schema_String.Type;
  readonly userReference?: UserReference;
};

export const ListPrivateConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      privateConnections: Schema_Array(PrivateConnectionSummary),
    }),
  );

export type ListPrivateConnectionsResponseContent = {
  readonly privateConnections: ReadonlyArray<PrivateConnectionSummary>;
};

export const ListChatsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    executions: Schema_Array(ChatExecution),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChatsResponseContent = {
  readonly executions: ReadonlyArray<ChatExecution>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SendMessageContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currentPage: optionalKey(optionalRestJsonMember(Schema_String)),
    lastMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    userActionResponse: optionalKey(optionalRestJsonMember(Schema_String)),
    approvalAction: optionalKey(optionalRestJsonMember(ApprovalAction)),
  }).annotate({ identifier: "SendMessageContext" }),
);

export type SendMessageContext = {
  readonly currentPage?: typeof Schema_String.Type;
  readonly lastMessage?: typeof Schema_String.Type;
  readonly userActionResponse?: typeof Schema_String.Type;
  readonly approvalAction?: ApprovalAction;
};

export const ListBacklogTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    filter: optionalKey(optionalRestJsonMember(TaskFilter)),
    limit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    sortField: optionalKey(optionalRestJsonMember(TaskSortField)),
    order: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<TaskSortOrder> => TaskSortOrder).annotate({
          default: "DESC",
        }),
      ),
    ),
  }),
);

export type ListBacklogTasksRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly filter?: TaskFilter;
  readonly limit?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly sortField?: TaskSortField;
  readonly order?: TaskSortOrder;
};

export const ListWebhooksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      webhooks: Schema_Array(Webhook),
    }),
);

export type ListWebhooksResponseContent = {
  readonly webhooks: ReadonlyArray<Webhook>;
};

export const CreateBacklogTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      task: Task,
    }),
  );

export type CreateBacklogTaskResponseContent = {
  readonly task: Task;
};

export const GetBacklogTaskResponseContent = CreateBacklogTaskResponseContent;

export type GetBacklogTaskResponseContent = {
  readonly task: Task;
};

export const ListBacklogTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tasks: Schema_Array(Task),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBacklogTasksResponseContent = {
  readonly tasks: ReadonlyArray<Task>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateBacklogTaskResponseContent =
  CreateBacklogTaskResponseContent;

export type UpdateBacklogTaskResponseContent = {
  readonly task: Task;
};

export const GetRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendation: Recommendation,
    }),
  );

export type GetRecommendationResponseContent = {
  readonly recommendation: Recommendation;
};

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendations: Schema_Array(Recommendation),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRecommendationsResponseContent = {
  readonly recommendations: ReadonlyArray<Recommendation>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateRecommendationResponseContent =
  GetRecommendationResponseContent;

export type UpdateRecommendationResponseContent = {
  readonly recommendation: Recommendation;
};

export const ListExecutionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      executions: Schema_Array(Execution),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListExecutionsResponseContent = {
  readonly executions: ReadonlyArray<Execution>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RegisterServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      additionalStep: optionalKey(
        optionalRestJsonMember(AdditionalServiceRegistrationStep),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), schemaPattern_5),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type RegisterServiceResponseContent = {
  readonly serviceId?: typeof Schema_String.Type;
  readonly additionalStep?: AdditionalServiceRegistrationStep;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const UpdateApprovalActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      approvalId: Schema_String.check(schemaPattern_23),
      action: ApprovalActionType,
      finalPattern: optionalKey(optionalRestJsonMember(ApprovalPattern)),
      reason: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
      ttlSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(14400).annotate({
              expected: "a value less than or equal to 14400",
            }),
          ),
        ),
      ),
      singleUse: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateApprovalActionRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly approvalId: typeof Schema_String.Type;
  readonly action: ApprovalActionType;
  readonly finalPattern?: ApprovalPattern;
  readonly reason?: typeof Schema_String.Type;
  readonly ttlSeconds?: typeof Schema_Number.Type;
  readonly singleUse?: typeof Schema_Boolean.Type;
};

export const UpdateGoalRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    goalId: Schema_String,
    evaluationSchedule: optionalKey(optionalRestJsonMember(GoalScheduleInput)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type UpdateGoalRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly goalId: typeof Schema_String.Type;
  readonly evaluationSchedule?: GoalScheduleInput;
  readonly clientToken?: typeof Schema_String.Type;
};

export const Goal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceArn: Schema_String,
    goalId: Schema_String,
    title: Schema_String,
    content: GoalContent,
    status: GoalStatus,
    goalType: suspend((): Codec<GoalType> => GoalType).annotate({
      default: "ONCALL_REPORT",
    }),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    lastEvaluatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastTaskId: optionalKey(optionalRestJsonMember(Schema_String)),
    lastSuccessfulTaskId: optionalKey(optionalRestJsonMember(Schema_String)),
    version: Schema_Number.check(Schema_isFinite()),
    evaluationSchedule: optionalKey(optionalRestJsonMember(GoalSchedule)),
  }).annotate({ identifier: "Goal" }),
);

export type Goal = {
  readonly agentSpaceArn: typeof Schema_String.Type;
  readonly goalId: typeof Schema_String.Type;
  readonly title: typeof Schema_String.Type;
  readonly content: GoalContent;
  readonly status: GoalStatus;
  readonly goalType: GoalType;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly lastEvaluatedAt?: typeof Schema_String.Type;
  readonly lastTaskId?: typeof Schema_String.Type;
  readonly lastSuccessfulTaskId?: typeof Schema_String.Type;
  readonly version: typeof Schema_Number.Type;
  readonly evaluationSchedule?: GoalSchedule;
};

export const NotificationPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    delivery: optionalKey(optionalRestJsonMember(NotificationDeliveryStatus)),
    filter: optionalKey(optionalRestJsonMember(NotificationFilter)),
  }).annotate({ identifier: "NotificationPolicy" }),
);

export type NotificationPolicy = {
  readonly delivery?: NotificationDeliveryStatus;
  readonly filter?: NotificationFilter;
};

export const PrivateConnectionMode = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        serviceManaged: ServiceManagedInput,
      }).annotate({ title: "serviceManaged" }),
      Struct({
        selfManaged: SelfManagedInput,
      }).annotate({ title: "selfManaged" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivateConnectionMode" }),
);

export type PrivateConnectionMode =
  | {
      readonly serviceManaged: ServiceManagedInput;
    }
  | {
      readonly selfManaged: SelfManagedInput;
    };

export const PendingMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageId: Schema_String,
    message: Message,
  }).annotate({ identifier: "PendingMessage" }),
);

export type PendingMessage = {
  readonly messageId: typeof Schema_String.Type;
  readonly message: Message;
};

export const SendMessageContentBlockDeltaEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      index: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      delta: optionalKey(optionalRestJsonMember(SendMessageContentBlockDelta)),
      sequenceNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "SendMessageContentBlockDeltaEvent" }),
  );

export type SendMessageContentBlockDeltaEvent = {
  readonly index?: typeof Schema_Number.Type;
  readonly delta?: SendMessageContentBlockDelta;
  readonly sequenceNumber?: typeof Schema_Number.Type;
};

export const SlackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workspaceId: Schema_String.check(schemaPattern_26),
    workspaceName: Schema_String,
    transmissionTarget: SlackTransmissionTarget,
    bidirectional: optionalKey(
      optionalRestJsonMember(SlackBidirectionalConfiguration),
    ),
  }).annotate({ identifier: "SlackConfiguration" }),
);

export type SlackConfiguration = {
  readonly workspaceId: typeof Schema_String.Type;
  readonly workspaceName: typeof Schema_String.Type;
  readonly transmissionTarget: SlackTransmissionTarget;
  readonly bidirectional?: SlackBidirectionalConfiguration;
};

export const MCPServerDatadogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enabledElevatedTools: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MCPToolDetail).check(isMaxLength(500)),
        ),
      ),
    }).annotate({ identifier: "MCPServerDatadogConfiguration" }),
);

export type MCPServerDatadogConfiguration = {
  readonly enabledElevatedTools?: ReadonlyArray<MCPToolDetail>;
};

export const MCPServerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tools: Schema_Array(Schema_String.check(schemaPattern_2)),
    toolDetails: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MCPToolDetail).check(isMaxLength(500)),
      ),
    ),
  }).annotate({ identifier: "MCPServerConfiguration" }),
);

export type MCPServerConfiguration = {
  readonly tools: ReadonlyArray<typeof Schema_String.Type>;
  readonly toolDetails?: ReadonlyArray<MCPToolDetail>;
};

export const MCPServerGrafanaConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: Schema_String.check(schemaPattern_28),
      organizationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      tools: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)),
        ),
      ),
      enabledElevatedTools: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MCPToolDetail).check(isMaxLength(500)),
        ),
      ),
    }).annotate({ identifier: "MCPServerGrafanaConfiguration" }),
);

export type MCPServerGrafanaConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly organizationId?: typeof Schema_String.Type;
  readonly tools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly enabledElevatedTools?: ReadonlyArray<MCPToolDetail>;
};

export const MCPServerSigV4Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tools: Schema_Array(Schema_String.check(schemaPattern_2)),
      toolDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MCPToolDetail).check(isMaxLength(500)),
        ),
      ),
    }).annotate({ identifier: "MCPServerSigV4Configuration" }),
);

export type MCPServerSigV4Configuration = {
  readonly tools: ReadonlyArray<typeof Schema_String.Type>;
  readonly toolDetails?: ReadonlyArray<MCPToolDetail>;
};

export const MSTeamsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    teamId: Schema_String.check(isMaxCodePoints(36), schemaPattern_30),
    teamName: Schema_String,
    transmissionTarget: MSTeamsTransmissionTarget,
    bidirectional: optionalKey(
      optionalRestJsonMember(MSTeamsBidirectionalConfiguration),
    ),
  }).annotate({ identifier: "MSTeamsConfiguration" }),
);

export type MSTeamsConfiguration = {
  readonly teamId: typeof Schema_String.Type;
  readonly teamName: typeof Schema_String.Type;
  readonly transmissionTarget: MSTeamsTransmissionTarget;
  readonly bidirectional?: MSTeamsBidirectionalConfiguration;
};

export const ReleaseManagementConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      networkAccess: NetworkAccessConfiguration,
    }).annotate({ identifier: "ReleaseManagementConfiguration" }),
);

export type ReleaseManagementConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly networkAccess: NetworkAccessConfiguration;
};

export const CapabilityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    triggerFilterGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TriggerFilterGroup).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "CapabilityConfiguration" }),
);

export type CapabilityConfiguration = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly triggerFilterGroups?: ReadonlyArray<TriggerFilterGroup>;
};

export const NewRelicServiceAuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          apiKey: NewRelicApiKeyConfig,
        }).annotate({ title: "apiKey" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "NewRelicServiceAuthorizationConfig" }),
  );

export type NewRelicServiceAuthorizationConfig = {
  readonly apiKey: NewRelicApiKeyConfig;
};

export const MCPServerSigV4ServiceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_28,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_3,
          ),
        ),
      ),
      authorizationConfig: MCPServerSigV4AuthorizationConfig,
    }).annotate({ identifier: "MCPServerSigV4ServiceDetails" }),
);

export type MCPServerSigV4ServiceDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationConfig: MCPServerSigV4AuthorizationConfig;
};

export const AdditionalServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        github: RegisteredGithubServiceDetails,
      }).annotate({ title: "github" }),
      Struct({
        slack: RegisteredSlackServiceDetails,
      }).annotate({ title: "slack" }),
      Struct({
        mcpserverdatadog: RegisteredMCPServerDetails,
      }).annotate({ title: "mcpserverdatadog" }),
      Struct({
        mcpserver: RegisteredMCPServerDetails,
      }).annotate({ title: "mcpserver" }),
      Struct({
        servicenow: RegisteredServiceNowDetails,
      }).annotate({ title: "servicenow" }),
      Struct({
        gitlab: RegisteredGitLabServiceDetails,
      }).annotate({ title: "gitlab" }),
      Struct({
        mcpserversplunk: RegisteredMCPServerDetails,
      }).annotate({ title: "mcpserversplunk" }),
      Struct({
        mcpservernewrelic: RegisteredNewRelicDetails,
      }).annotate({ title: "mcpservernewrelic" }),
      Struct({
        azuredevops: RegisteredAzureDevOpsServiceDetails,
      }).annotate({ title: "azuredevops" }),
      Struct({
        azureidentity: RegisteredAzureIdentityDetails,
      }).annotate({ title: "azureidentity" }),
      Struct({
        mcpservergrafana: RegisteredGrafanaServerDetails,
      }).annotate({ title: "mcpservergrafana" }),
      Struct({
        pagerduty: RegisteredPagerDutyDetails,
      }).annotate({ title: "pagerduty" }),
      Struct({
        mcpserversigv4: RegisteredMCPServerSigV4Details,
      }).annotate({ title: "mcpserversigv4" }),
      Struct({
        remoteagent: RegisteredRemoteAgentDetails,
      }).annotate({ title: "remoteagent" }),
      Struct({
        remoteagentsigv4: RegisteredRemoteAgentSigV4Details,
      }).annotate({ title: "remoteagentsigv4" }),
      Struct({
        agentspace: RegisteredAgentSpaceServiceDetails,
      }).annotate({ title: "agentspace" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AdditionalServiceDetails" }),
);

export type AdditionalServiceDetails =
  | {
      readonly github: RegisteredGithubServiceDetails;
    }
  | {
      readonly slack: RegisteredSlackServiceDetails;
    }
  | {
      readonly mcpserverdatadog: RegisteredMCPServerDetails;
    }
  | {
      readonly mcpserver: RegisteredMCPServerDetails;
    }
  | {
      readonly servicenow: RegisteredServiceNowDetails;
    }
  | {
      readonly gitlab: RegisteredGitLabServiceDetails;
    }
  | {
      readonly mcpserversplunk: RegisteredMCPServerDetails;
    }
  | {
      readonly mcpservernewrelic: RegisteredNewRelicDetails;
    }
  | {
      readonly azuredevops: RegisteredAzureDevOpsServiceDetails;
    }
  | {
      readonly azureidentity: RegisteredAzureIdentityDetails;
    }
  | {
      readonly mcpservergrafana: RegisteredGrafanaServerDetails;
    }
  | {
      readonly pagerduty: RegisteredPagerDutyDetails;
    }
  | {
      readonly mcpserversigv4: RegisteredMCPServerSigV4Details;
    }
  | {
      readonly remoteagent: RegisteredRemoteAgentDetails;
    }
  | {
      readonly remoteagentsigv4: RegisteredRemoteAgentSigV4Details;
    }
  | {
      readonly agentspace: RegisteredAgentSpaceServiceDetails;
    };

export const DatadogServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    endpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_28,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    authorizationConfig: DatadogAuthorizationConfig,
  }).annotate({ identifier: "DatadogServiceDetails" }),
);

export type DatadogServiceDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationConfig: DatadogAuthorizationConfig;
};

export const OrgSourceDeploymentState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deployedAccountCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    issues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OrgSourceIssue).check(isMaxLength(20)),
      ),
    ),
    lastEvaluatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "OrgSourceDeploymentState" }),
);

export type OrgSourceDeploymentState = {
  readonly deployedAccountCount?: typeof Schema_Number.Type;
  readonly issues?: ReadonlyArray<OrgSourceIssue>;
  readonly lastEvaluatedAt?: typeof Schema_String.Type;
};

export const DynatraceServiceAuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oAuthClientCredentials: DynatraceOAuthClientCredentialsConfig,
        }).annotate({ title: "oAuthClientCredentials" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "DynatraceServiceAuthorizationConfig",
      format: "password",
    }),
  );

export type DynatraceServiceAuthorizationConfig = {
  readonly oAuthClientCredentials: DynatraceOAuthClientCredentialsConfig;
};

export const ServiceNowServiceAuthorizationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oAuthClientCredentials: ServiceNowOAuthClientCredentialsConfig,
        }).annotate({ title: "oAuthClientCredentials" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ServiceNowServiceAuthorizationConfig" }),
  );

export type ServiceNowServiceAuthorizationConfig = {
  readonly oAuthClientCredentials: ServiceNowOAuthClientCredentialsConfig;
};

export const MCPServerAuthorizationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          oAuthClientCredentials: MCPServerOAuthClientCredentialsConfig,
        }).annotate({ title: "oAuthClientCredentials" }),
        Struct({
          oAuth3LO: MCPServerOAuth3LOConfig,
        }).annotate({ title: "oAuth3LO" }),
        Struct({
          apiKey: MCPServerAPIKeyConfig,
        }).annotate({ title: "apiKey" }),
        Struct({
          bearerToken: MCPServerBearerTokenConfig,
        }).annotate({ title: "bearerToken" }),
        Struct({
          customHeaders: MCPServerCustomHeadersConfig,
        }).annotate({ title: "customHeaders" }),
        Struct({
          authorizationDiscovery: MCPServerAuthorizationDiscoveryConfig,
        }).annotate({ title: "authorizationDiscovery" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MCPServerAuthorizationConfig" }),
);

export type MCPServerAuthorizationConfig =
  | {
      readonly oAuthClientCredentials: MCPServerOAuthClientCredentialsConfig;
    }
  | {
      readonly oAuth3LO: MCPServerOAuth3LOConfig;
    }
  | {
      readonly apiKey: MCPServerAPIKeyConfig;
    }
  | {
      readonly bearerToken: MCPServerBearerTokenConfig;
    }
  | {
      readonly customHeaders: MCPServerCustomHeadersConfig;
    }
  | {
      readonly authorizationDiscovery: MCPServerAuthorizationDiscoveryConfig;
    };

export const PagerDutyAuthorizationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          oAuthClientCredentials: PagerDutyOAuthClientCredentialsConfig,
        }).annotate({ title: "oAuthClientCredentials" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PagerDutyAuthorizationConfig" }),
);

export type PagerDutyAuthorizationConfig = {
  readonly oAuthClientCredentials: PagerDutyOAuthClientCredentialsConfig;
};

export const RemoteAgentAuthorizationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          apiKey: RemoteAgentAPIKeyConfig,
        }).annotate({ title: "apiKey" }),
        Struct({
          oAuthClientCredentials: RemoteAgentOAuthClientCredentialsConfig,
        }).annotate({ title: "oAuthClientCredentials" }),
        Struct({
          bearerToken: RemoteAgentBearerTokenConfig,
        }).annotate({ title: "bearerToken" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RemoteAgentAuthorizationConfig" }),
);

export type RemoteAgentAuthorizationConfig =
  | {
      readonly apiKey: RemoteAgentAPIKeyConfig;
    }
  | {
      readonly oAuthClientCredentials: RemoteAgentOAuthClientCredentialsConfig;
    }
  | {
      readonly bearerToken: RemoteAgentBearerTokenConfig;
    };

export const Recurrence = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        daily: DailyRecurrence,
      }).annotate({ title: "daily" }),
      Struct({
        weekly: WeeklyRecurrence,
      }).annotate({ title: "weekly" }),
      Struct({
        monthly: MonthlyRecurrence,
      }).annotate({ title: "monthly" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Recurrence" }),
);

export type Recurrence =
  | {
      readonly daily: DailyRecurrence;
    }
  | {
      readonly weekly: WeeklyRecurrence;
    }
  | {
      readonly monthly: MonthlyRecurrence;
    };

export const CreateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetType: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    content: AssetContent,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type CreateAssetRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetType: typeof Schema_String.Type;
  readonly metadata?: typeof Json.Type;
  readonly content: AssetContent;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    assetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    metadata: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    content: optionalKey(optionalRestJsonMember(AssetContent)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type UpdateAssetRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly assetId: typeof Schema_String.Type;
  readonly metadata?: typeof Json.Type;
  readonly content?: AssetContent;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ListJournalRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      records: Schema_Array(JournalRecord),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJournalRecordsResponseContent = {
  readonly records: ReadonlyArray<JournalRecord>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SendMessageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    executionId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(50),
      schemaPattern_21,
    ),
    content: Schema_String.check(isMaxCodePoints(32768)),
    context: optionalKey(optionalRestJsonMember(SendMessageContext)),
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    assetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(20)),
      ),
    ),
    modelTier: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SendMessageRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
  readonly content: typeof Schema_String.Type;
  readonly context?: SendMessageContext;
  readonly userId?: typeof Schema_String.Type;
  readonly assetIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly modelTier?: typeof Schema_String.Type;
};

export const ListGoalsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    goals: Schema_Array(Goal),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListGoalsResponseContent = {
  readonly goals: ReadonlyArray<Goal>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateGoalResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    goal: Goal,
  }),
);

export type UpdateGoalResponseContent = {
  readonly goal: Goal;
};

export const CreatePrivateConnectionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(30),
        schemaPattern_10,
      ),
      mode: PrivateConnectionMode,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreatePrivateConnectionInput = {
  readonly name: typeof Schema_String.Type;
  readonly mode: PrivateConnectionMode;
  readonly tags?: Tags;
};

export const ListPendingMessagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentSpaceId: Schema_String.check(schemaPattern),
      executionId: Schema_String,
      messages: Schema_Array(PendingMessage).annotate({ default: [] }),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type ListPendingMessagesResponseContent = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly executionId: typeof Schema_String.Type;
  readonly messages: ReadonlyArray<PendingMessage>;
  readonly createdAt: typeof Schema_Number.Type;
};

export const SendMessageEvents = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        responseCreated: SendMessageResponseCreatedEvent,
      }).annotate({ title: "responseCreated" }),
      Struct({
        responseInProgress: SendMessageResponseInProgressEvent,
      }).annotate({ title: "responseInProgress" }),
      Struct({
        responseCompleted: SendMessageResponseCompletedEvent,
      }).annotate({ title: "responseCompleted" }),
      Struct({
        responseFailed: SendMessageResponseFailedEvent,
      }).annotate({ title: "responseFailed" }),
      Struct({
        summary: SendMessageSummaryEvent,
      }).annotate({ title: "summary" }),
      Struct({
        heartbeat: SendMessageHeartbeatEvent,
      }).annotate({ title: "heartbeat" }),
      Struct({
        contentBlockStart: SendMessageContentBlockStartEvent,
      }).annotate({ title: "contentBlockStart" }),
      Struct({
        contentBlockDelta: SendMessageContentBlockDeltaEvent,
      }).annotate({ title: "contentBlockDelta" }),
      Struct({
        contentBlockStop: SendMessageContentBlockStopEvent,
      }).annotate({ title: "contentBlockStop" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SendMessageEvents" }),
);

export type SendMessageEvents =
  | {
      readonly responseCreated: SendMessageResponseCreatedEvent;
    }
  | {
      readonly responseInProgress: SendMessageResponseInProgressEvent;
    }
  | {
      readonly responseCompleted: SendMessageResponseCompletedEvent;
    }
  | {
      readonly responseFailed: SendMessageResponseFailedEvent;
    }
  | {
      readonly summary: SendMessageSummaryEvent;
    }
  | {
      readonly heartbeat: SendMessageHeartbeatEvent;
    }
  | {
      readonly contentBlockStart: SendMessageContentBlockStartEvent;
    }
  | {
      readonly contentBlockDelta: SendMessageContentBlockDeltaEvent;
    }
  | {
      readonly contentBlockStop: SendMessageContentBlockStopEvent;
    };

export const AssociationCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CapabilityConfiguration).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "AssociationCapabilities",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssociationCapabilities = Readonly<
  Record<typeof Schema_String.Type, CapabilityConfiguration>
>;

export const NewRelicServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationConfig: NewRelicServiceAuthorizationConfig,
  }).annotate({ identifier: "NewRelicServiceDetails" }),
);

export type NewRelicServiceDetails = {
  readonly authorizationConfig: NewRelicServiceAuthorizationConfig;
};

export const RegisteredService = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    serviceType: Service,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    accessibleResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Json.annotate({ expected: "JSON value" })),
      ),
    ),
    additionalServiceDetails: optionalKey(
      optionalRestJsonMember(AdditionalServiceDetails),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), schemaPattern_5),
      ),
    ),
    privateConnectionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(30),
          schemaPattern_10,
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "RegisteredService" }),
);

export type RegisteredService = {
  readonly serviceId: typeof Schema_String.Type;
  readonly serviceType: Service;
  readonly name?: typeof Schema_String.Type;
  readonly accessibleResources?: ReadonlyArray<typeof Json.Type>;
  readonly additionalServiceDetails?: AdditionalServiceDetails;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly privateConnectionName?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const SourceAwsOrgConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountType: SourceAccountType,
    organizationalUnit: SourceAwsOrgUnit,
    deploymentState: optionalKey(
      optionalRestJsonMember(OrgSourceDeploymentState),
    ),
  }).annotate({ identifier: "SourceAwsOrgConfiguration" }),
);

export type SourceAwsOrgConfiguration = {
  readonly accountType: SourceAccountType;
  readonly organizationalUnit: SourceAwsOrgUnit;
  readonly deploymentState?: OrgSourceDeploymentState;
};

export const DynatraceServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountUrn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_36,
    ),
    authorizationConfig: optionalKey(
      optionalRestJsonMember(DynatraceServiceAuthorizationConfig),
    ),
  }).annotate({ identifier: "DynatraceServiceDetails" }),
);

export type DynatraceServiceDetails = {
  readonly accountUrn: typeof Schema_String.Type;
  readonly authorizationConfig?: DynatraceServiceAuthorizationConfig;
};

export const ServiceNowServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_37,
    ),
    authorizationConfig: optionalKey(
      optionalRestJsonMember(ServiceNowServiceAuthorizationConfig),
    ),
  }).annotate({ identifier: "ServiceNowServiceDetails" }),
);

export type ServiceNowServiceDetails = {
  readonly instanceUrl: typeof Schema_String.Type;
  readonly authorizationConfig?: ServiceNowServiceAuthorizationConfig;
};

export const MCPServerDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    endpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_28,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    authorizationConfig: MCPServerAuthorizationConfig,
  }).annotate({ identifier: "MCPServerDetails" }),
);

export type MCPServerDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationConfig: MCPServerAuthorizationConfig;
};

export const GrafanaServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    endpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_28,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    authorizationConfig: MCPServerAuthorizationConfig,
  }).annotate({ identifier: "GrafanaServiceDetails" }),
);

export type GrafanaServiceDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationConfig: MCPServerAuthorizationConfig;
};

export const PagerDutyDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopes: Schema_Array(Schema_String),
    authorizationConfig: PagerDutyAuthorizationConfig,
  }).annotate({ identifier: "PagerDutyDetails" }),
);

export type PagerDutyDetails = {
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
  readonly authorizationConfig: PagerDutyAuthorizationConfig;
};

export const RemoteAgentServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    endpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_28,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_3,
        ),
      ),
    ),
    authorizationConfig: RemoteAgentAuthorizationConfig,
  }).annotate({ identifier: "RemoteAgentServiceDetails" }),
);

export type RemoteAgentServiceDetails = {
  readonly name: typeof Schema_String.Type;
  readonly endpoint: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationConfig: RemoteAgentAuthorizationConfig;
};

export const TimeRangeSchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startAfter: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_45,
    ),
    startBefore: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(5),
      schemaPattern_45,
    ),
    recurrence: Recurrence,
  }).annotate({ identifier: "TimeRangeSchedule" }),
);

export type TimeRangeSchedule = {
  readonly startAfter: typeof Schema_String.Type;
  readonly startBefore: typeof Schema_String.Type;
  readonly recurrence: Recurrence;
};

export const SendMessageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: SendMessageEvents,
  }),
);

export type SendMessageResponse = {
  readonly events: SendMessageEvents;
};

export const GetServiceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: RegisteredService,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetServiceResponseContent = {
  readonly service: RegisteredService;
  readonly tags?: Tags;
};

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      services: Schema_Array(RegisteredService),
    }),
);

export type ListServicesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly services: ReadonlyArray<RegisteredService>;
};

export const ServiceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        sourceAws: SourceAwsConfiguration,
      }).annotate({ title: "sourceAws" }),
      Struct({
        sourceAwsOrg: SourceAwsOrgConfiguration,
      }).annotate({ title: "sourceAwsOrg" }),
      Struct({
        aws: AWSConfiguration,
      }).annotate({ title: "aws" }),
      Struct({
        github: GitHubConfiguration,
      }).annotate({ title: "github" }),
      Struct({
        slack: SlackConfiguration,
      }).annotate({ title: "slack" }),
      Struct({
        dynatrace: DynatraceConfiguration,
      }).annotate({ title: "dynatrace" }),
      Struct({
        servicenow: ServiceNowConfiguration,
      }).annotate({ title: "servicenow" }),
      Struct({
        mcpservernewrelic: MCPServerNewRelicConfiguration,
      }).annotate({ title: "mcpservernewrelic" }),
      Struct({
        mcpserverdatadog: MCPServerDatadogConfiguration,
      }).annotate({ title: "mcpserverdatadog" }),
      Struct({
        mcpserver: MCPServerConfiguration,
      }).annotate({ title: "mcpserver" }),
      Struct({
        gitlab: GitLabConfiguration,
      }).annotate({ title: "gitlab" }),
      Struct({
        mcpserversplunk: MCPServerSplunkConfiguration,
      }).annotate({ title: "mcpserversplunk" }),
      Struct({
        eventChannel: EventChannelConfiguration,
      }).annotate({ title: "eventChannel" }),
      Struct({
        azure: AzureConfiguration,
      }).annotate({ title: "azure" }),
      Struct({
        azuredevops: AzureDevOpsConfiguration,
      }).annotate({ title: "azuredevops" }),
      Struct({
        mcpservergrafana: MCPServerGrafanaConfiguration,
      }).annotate({ title: "mcpservergrafana" }),
      Struct({
        pagerduty: PagerDutyConfiguration,
      }).annotate({ title: "pagerduty" }),
      Struct({
        mcpserversigv4: MCPServerSigV4Configuration,
      }).annotate({ title: "mcpserversigv4" }),
      Struct({
        remoteagent: RemoteAgentConfiguration,
      }).annotate({ title: "remoteagent" }),
      Struct({
        remoteagentsigv4: RemoteAgentSigV4Configuration,
      }).annotate({ title: "remoteagentsigv4" }),
      Struct({
        msteams: MSTeamsConfiguration,
      }).annotate({ title: "msteams" }),
      Struct({
        agentspace: AgentSpaceConfiguration,
      }).annotate({ title: "agentspace" }),
      Struct({
        releaseManagement: ReleaseManagementConfiguration,
      }).annotate({ title: "releaseManagement" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServiceConfiguration" }),
);

export type ServiceConfiguration =
  | {
      readonly sourceAws: SourceAwsConfiguration;
    }
  | {
      readonly sourceAwsOrg: SourceAwsOrgConfiguration;
    }
  | {
      readonly aws: AWSConfiguration;
    }
  | {
      readonly github: GitHubConfiguration;
    }
  | {
      readonly slack: SlackConfiguration;
    }
  | {
      readonly dynatrace: DynatraceConfiguration;
    }
  | {
      readonly servicenow: ServiceNowConfiguration;
    }
  | {
      readonly mcpservernewrelic: MCPServerNewRelicConfiguration;
    }
  | {
      readonly mcpserverdatadog: MCPServerDatadogConfiguration;
    }
  | {
      readonly mcpserver: MCPServerConfiguration;
    }
  | {
      readonly gitlab: GitLabConfiguration;
    }
  | {
      readonly mcpserversplunk: MCPServerSplunkConfiguration;
    }
  | {
      readonly eventChannel: EventChannelConfiguration;
    }
  | {
      readonly azure: AzureConfiguration;
    }
  | {
      readonly azuredevops: AzureDevOpsConfiguration;
    }
  | {
      readonly mcpservergrafana: MCPServerGrafanaConfiguration;
    }
  | {
      readonly pagerduty: PagerDutyConfiguration;
    }
  | {
      readonly mcpserversigv4: MCPServerSigV4Configuration;
    }
  | {
      readonly remoteagent: RemoteAgentConfiguration;
    }
  | {
      readonly remoteagentsigv4: RemoteAgentSigV4Configuration;
    }
  | {
      readonly msteams: MSTeamsConfiguration;
    }
  | {
      readonly agentspace: AgentSpaceConfiguration;
    }
  | {
      readonly releaseManagement: ReleaseManagementConfiguration;
    };

export const ServiceDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        dynatrace: DynatraceServiceDetails,
      }).annotate({ title: "dynatrace" }),
      Struct({
        servicenow: ServiceNowServiceDetails,
      }).annotate({ title: "servicenow" }),
      Struct({
        mcpserverdatadog: DatadogServiceDetails,
      }).annotate({ title: "mcpserverdatadog" }),
      Struct({
        mcpserver: MCPServerDetails,
      }).annotate({ title: "mcpserver" }),
      Struct({
        gitlab: GitLabDetails,
      }).annotate({ title: "gitlab" }),
      Struct({
        mcpserversplunk: MCPServerDetails,
      }).annotate({ title: "mcpserversplunk" }),
      Struct({
        mcpservernewrelic: NewRelicServiceDetails,
      }).annotate({ title: "mcpservernewrelic" }),
      Struct({
        eventChannel: EventChannelDetails,
      }).annotate({ title: "eventChannel" }),
      Struct({
        mcpservergrafana: GrafanaServiceDetails,
      }).annotate({ title: "mcpservergrafana" }),
      Struct({
        pagerduty: PagerDutyDetails,
      }).annotate({ title: "pagerduty" }),
      Struct({
        azureidentity: RegisteredAzureIdentityDetails,
      }).annotate({ title: "azureidentity" }),
      Struct({
        mcpserversigv4: MCPServerSigV4ServiceDetails,
      }).annotate({ title: "mcpserversigv4" }),
      Struct({
        remoteagent: RemoteAgentServiceDetails,
      }).annotate({ title: "remoteagent" }),
      Struct({
        remoteagentsigv4: RemoteAgentSigV4ServiceDetails,
      }).annotate({ title: "remoteagentsigv4" }),
      Struct({
        agentspace: AgentSpaceServiceDetails,
      }).annotate({ title: "agentspace" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServiceDetails" }),
);

export type ServiceDetails =
  | {
      readonly dynatrace: DynatraceServiceDetails;
    }
  | {
      readonly servicenow: ServiceNowServiceDetails;
    }
  | {
      readonly mcpserverdatadog: DatadogServiceDetails;
    }
  | {
      readonly mcpserver: MCPServerDetails;
    }
  | {
      readonly gitlab: GitLabDetails;
    }
  | {
      readonly mcpserversplunk: MCPServerDetails;
    }
  | {
      readonly mcpservernewrelic: NewRelicServiceDetails;
    }
  | {
      readonly eventChannel: EventChannelDetails;
    }
  | {
      readonly mcpservergrafana: GrafanaServiceDetails;
    }
  | {
      readonly pagerduty: PagerDutyDetails;
    }
  | {
      readonly azureidentity: RegisteredAzureIdentityDetails;
    }
  | {
      readonly mcpserversigv4: MCPServerSigV4ServiceDetails;
    }
  | {
      readonly remoteagent: RemoteAgentServiceDetails;
    }
  | {
      readonly remoteagentsigv4: RemoteAgentSigV4ServiceDetails;
    }
  | {
      readonly agentspace: AgentSpaceServiceDetails;
    };

export const ScheduleSpec = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cron: CronSchedule,
      }).annotate({ title: "cron" }),
      Struct({
        timeRange: TimeRangeSchedule,
      }).annotate({ title: "timeRange" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ScheduleSpec" }),
);

export type ScheduleSpec =
  | {
      readonly cron: CronSchedule;
    }
  | {
      readonly timeRange: TimeRangeSchedule;
    };

export const AssociateServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    serviceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    configuration: ServiceConfiguration,
    capabilities: optionalKey(optionalRestJsonMember(AssociationCapabilities)),
    notificationPolicy: optionalKey(optionalRestJsonMember(NotificationPolicy)),
  }),
);

export type AssociateServiceInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly serviceId: typeof Schema_String.Type;
  readonly configuration: ServiceConfiguration;
  readonly capabilities?: AssociationCapabilities;
  readonly notificationPolicy?: NotificationPolicy;
};

export const UpdateAssociationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    associationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15,
    ),
    configuration: ServiceConfiguration,
    capabilities: optionalKey(optionalRestJsonMember(AssociationCapabilities)),
    notificationPolicy: optionalKey(optionalRestJsonMember(NotificationPolicy)),
  }),
);

export type UpdateAssociationInput = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly associationId: typeof Schema_String.Type;
  readonly configuration: ServiceConfiguration;
  readonly capabilities?: AssociationCapabilities;
  readonly notificationPolicy?: NotificationPolicy;
};

export const Association = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(schemaPattern),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: optionalKey(optionalRestJsonMember(ValidationStatus)),
    associationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_15,
    ),
    serviceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    configuration: ServiceConfiguration,
    capabilities: optionalKey(optionalRestJsonMember(AssociationCapabilities)),
    notificationPolicy: optionalKey(optionalRestJsonMember(NotificationPolicy)),
  }).annotate({ identifier: "Association" }),
);

export type Association = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status?: ValidationStatus;
  readonly associationId: typeof Schema_String.Type;
  readonly serviceId: typeof Schema_String.Type;
  readonly configuration: ServiceConfiguration;
  readonly capabilities?: AssociationCapabilities;
  readonly notificationPolicy?: NotificationPolicy;
};

export const RegisterServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: PostRegisterServiceSupportedService,
    serviceDetails: ServiceDetails,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), schemaPattern_5),
      ),
    ),
    privateConnectionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(30),
          schemaPattern_10,
        ),
      ),
    ),
    targetUrlPrivateConnectionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(30),
          schemaPattern_10,
        ),
      ),
    ),
    exchangeUrlPrivateConnectionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(30),
          schemaPattern_10,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_20,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type RegisterServiceInput = {
  readonly service: PostRegisterServiceSupportedService;
  readonly serviceDetails: ServiceDetails;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly privateConnectionName?: typeof Schema_String.Type;
  readonly targetUrlPrivateConnectionName?: typeof Schema_String.Type;
  readonly exchangeUrlPrivateConnectionName?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const ScheduleCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    spec: optionalKey(optionalRestJsonMember(ScheduleSpec)),
  }).annotate({ identifier: "ScheduleCondition" }),
);

export type ScheduleCondition = {
  readonly expression?: typeof Schema_String.Type;
  readonly spec?: ScheduleSpec;
};

export const AssociateServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      association: Association,
      webhook: optionalKey(optionalRestJsonMember(GenericWebhook)),
    }),
);

export type AssociateServiceResponseContent = {
  readonly association: Association;
  readonly webhook?: GenericWebhook;
};

export const GetAssociationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      association: Association,
    }),
);

export type GetAssociationResponseContent = {
  readonly association: Association;
};

export const ListAssociationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      associations: Schema_Array(Association),
    }),
);

export type ListAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly associations: ReadonlyArray<Association>;
};

export const UpdateAssociationResponseContent = AssociateServiceResponseContent;

export type UpdateAssociationResponseContent = {
  readonly association: Association;
  readonly webhook?: GenericWebhook;
};

export const TriggerCondition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        schedule: ScheduleCondition,
      }).annotate({ title: "schedule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TriggerCondition" }),
);

export type TriggerCondition = {
  readonly schedule: ScheduleCondition;
};

export const CreateTriggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    type: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    condition: TriggerCondition,
    action: Json.annotate({ expected: "JSON value" }),
    status: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
  }),
);

export type CreateTriggerRequest = {
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly condition: TriggerCondition;
  readonly action: typeof Json.Type;
  readonly status?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const Trigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    triggerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_7,
    ),
    agentSpaceId: Schema_String.check(schemaPattern),
    type: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    condition: TriggerCondition,
    action: Json.annotate({ expected: "JSON value" }),
    status: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Trigger" }),
);

export type Trigger = {
  readonly triggerId: typeof Schema_String.Type;
  readonly agentSpaceId: typeof Schema_String.Type;
  readonly type: typeof Schema_String.Type;
  readonly condition: TriggerCondition;
  readonly action: typeof Json.Type;
  readonly status: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const CreateTriggerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      trigger: Trigger,
    }),
);

export type CreateTriggerResponseContent = {
  readonly trigger: Trigger;
};

export const GetTriggerResponseContent = CreateTriggerResponseContent;

export type GetTriggerResponseContent = {
  readonly trigger: Trigger;
};

export const ListTriggersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(Trigger),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListTriggersResponseContent = {
  readonly items: ReadonlyArray<Trigger>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateTriggerResponseContent = CreateTriggerResponseContent;

export type UpdateTriggerResponseContent = {
  readonly trigger: Trigger;
};
