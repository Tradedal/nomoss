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
  Json,
  Literal,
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
  isPattern(new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:config:([^:]+):\\d{12}:connector\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(AWS|Custom):.*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:ssm:([^:]+):\\d{12}:cloud-connector\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|[$]ALL)$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z0-9:/_-]+)$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,256}$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(^[1-9][0-9]*$)$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@/-]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((ou-[a-z0-9]{4,32}-[a-z0-9]{8,32})|(\\d{12}))$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]+)\\.([0-9]+)$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,50}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aws:[a-zA-Z]{3,40}$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,128}$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/.+$|^s3:\\/\\/([^/]+)\\/(.*?([^/]+))$",
      "u",
    ),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.{1,100000}$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType)$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w{16,128}$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(range|count|sum)$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]{0,18}$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^projects\\/[1-9][0-9]{0,18}\\/locations\\/global\\/workloadIdentityPools\\/[a-z0-9-]{4,32}\\/providers\\/[a-z0-9-]{4,32}$",
      "u",
    ),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z][a-z0-9\\-]*[a-z0-9]@[a-z][a-z0-9\\-]*[a-z0-9]\\.iam\\.gserviceaccount\\.com$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]{4,28}[a-z0-9]$", "u")),
);

export const InvalidResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type InvalidResourceId = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidResourceType = InvalidResourceId;

export type InvalidResourceType = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const TooManyTagsError = InvalidResourceId;

export type TooManyTagsError = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const TooManyUpdates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type TooManyUpdates = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServerError = TooManyUpdates;

export type InternalServerError = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociateOpsItemRelatedItemResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: optionalKey(Schema_String),
    }),
  );

export type AssociateOpsItemRelatedItemResponse = {
  readonly AssociationId?: typeof Schema_String.Type;
};

export const OpsItemConflictException = TooManyUpdates;

export type OpsItemConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const OpsItemInvalidParameterException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ParameterNames: optionalKey(Schema_Array(Schema_String)),
      Message: optionalKey(Schema_String),
    }),
  );

export type OpsItemInvalidParameterException = {
  readonly ParameterNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Message?: typeof Schema_String.Type;
};

export const OpsItemLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceTypes: optionalKey(Schema_Array(Schema_String)),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      LimitType: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }),
);

export type OpsItemLimitExceededException = {
  readonly ResourceTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly LimitType?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const OpsItemNotFoundException = TooManyUpdates;

export type OpsItemNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateInstanceId = InvalidResourceId;

export type DuplicateInstanceId = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidCommandId = InvalidResourceId;

export type InvalidCommandId = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidInstanceId = TooManyUpdates;

export type InvalidInstanceId = {
  readonly Message?: typeof Schema_String.Type;
};

export const DoesNotExistException = TooManyUpdates;

export type DoesNotExistException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidParameters = TooManyUpdates;

export type InvalidParameters = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociationAlreadyExists = InvalidResourceId;

export type AssociationAlreadyExists = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AssociationLimitExceeded = InvalidResourceId;

export type AssociationLimitExceeded = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidDocument = TooManyUpdates;

export type InvalidDocument = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidDocumentVersion = TooManyUpdates;

export type InvalidDocumentVersion = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidOutputLocation = InvalidResourceId;

export type InvalidOutputLocation = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidSchedule = TooManyUpdates;

export type InvalidSchedule = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidTag = TooManyUpdates;

export type InvalidTag = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidTarget = TooManyUpdates;

export type InvalidTarget = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidTargetMaps = TooManyUpdates;

export type InvalidTargetMaps = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnsupportedPlatformType = TooManyUpdates;

export type UnsupportedPlatformType = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = TooManyUpdates;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      ResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(Schema_String),
      QuotaCode: Schema_String,
      ServiceCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly Message: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly QuotaCode: typeof Schema_String.Type;
  readonly ServiceCode: typeof Schema_String.Type;
};

export const DocumentAlreadyExists = TooManyUpdates;

export type DocumentAlreadyExists = {
  readonly Message?: typeof Schema_String.Type;
};

export const DocumentLimitExceeded = TooManyUpdates;

export type DocumentLimitExceeded = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidDocumentContent = TooManyUpdates;

export type InvalidDocumentContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidDocumentSchemaVersion = TooManyUpdates;

export type InvalidDocumentSchemaVersion = {
  readonly Message?: typeof Schema_String.Type;
};

export const MaxDocumentSizeExceeded = TooManyUpdates;

export type MaxDocumentSizeExceeded = {
  readonly Message?: typeof Schema_String.Type;
};

export const NoLongerSupportedException = TooManyUpdates;

export type NoLongerSupportedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const IdempotentParameterMismatch = TooManyUpdates;

export type IdempotentParameterMismatch = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceLimitExceededException = TooManyUpdates;

export type ResourceLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const OpsItemAccessDeniedException = TooManyUpdates;

export type OpsItemAccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const OpsItemAlreadyExistsException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      OpsItemId: optionalKey(Schema_String),
    }),
);

export type OpsItemAlreadyExistsException = {
  readonly Message?: typeof Schema_String.Type;
  readonly OpsItemId?: typeof Schema_String.Type;
};

export const OpsMetadataAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(Schema_String),
    }),
  );

export type OpsMetadataAlreadyExistsException = {
  readonly message?: typeof Schema_String.Type;
};

export const OpsMetadataInvalidArgumentException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataInvalidArgumentException = {
  readonly message?: typeof Schema_String.Type;
};

export const OpsMetadataLimitExceededException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const OpsMetadataTooManyUpdatesException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataTooManyUpdatesException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceDataSyncCountExceededException = TooManyUpdates;

export type ResourceDataSyncCountExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceDataSyncInvalidConfigurationException = TooManyUpdates;

export type ResourceDataSyncInvalidConfigurationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidActivation = TooManyUpdates;

export type InvalidActivation = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidActivationId = TooManyUpdates;

export type InvalidActivationId = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociationDoesNotExist = TooManyUpdates;

export type AssociationDoesNotExist = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = TooManyUpdates;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociatedInstances = InvalidResourceId;

export type AssociatedInstances = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidDocumentOperation = TooManyUpdates;

export type InvalidDocumentOperation = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidDeleteInventoryParametersException = TooManyUpdates;

export type InvalidDeleteInventoryParametersException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidInventoryRequestException = TooManyUpdates;

export type InvalidInventoryRequestException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidOptionException = TooManyUpdates;

export type InvalidOptionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidTypeNameException = TooManyUpdates;

export type InvalidTypeNameException = {
  readonly Message?: typeof Schema_String.Type;
};

export const OpsMetadataNotFoundException = OpsMetadataAlreadyExistsException;

export type OpsMetadataNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ParameterNotFound = OpsMetadataAlreadyExistsException;

export type ParameterNotFound = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceInUseException = TooManyUpdates;

export type ResourceInUseException = {
  readonly Message?: typeof Schema_String.Type;
};

export const MalformedResourcePolicyDocumentException = TooManyUpdates;

export type MalformedResourcePolicyDocumentException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourcePolicyConflictException = TooManyUpdates;

export type ResourcePolicyConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourcePolicyInvalidParameterException =
  OpsItemInvalidParameterException;

export type ResourcePolicyInvalidParameterException = {
  readonly ParameterNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Message?: typeof Schema_String.Type;
};

export const ResourcePolicyNotFoundException = TooManyUpdates;

export type ResourcePolicyNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeregisterDefaultHostManagementConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DeregisterDefaultHostManagementConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const TargetInUseException = TooManyUpdates;

export type TargetInUseException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidFilter = TooManyUpdates;

export type InvalidFilter = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidNextToken = TooManyUpdates;

export type InvalidNextToken = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidAssociationVersion = TooManyUpdates;

export type InvalidAssociationVersion = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociationExecutionDoesNotExist = TooManyUpdates;

export type AssociationExecutionDoesNotExist = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidFilterKey = InvalidResourceId;

export type InvalidFilterKey = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidFilterValue = TooManyUpdates;

export type InvalidFilterValue = {
  readonly Message?: typeof Schema_String.Type;
};

export const AutomationExecutionNotFoundException = TooManyUpdates;

export type AutomationExecutionNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidPermissionType = TooManyUpdates;

export type InvalidPermissionType = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnsupportedOperatingSystem = TooManyUpdates;

export type UnsupportedOperatingSystem = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidInstanceInformationFilterValue =
  OpsMetadataAlreadyExistsException;

export type InvalidInstanceInformationFilterValue = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidInstancePropertyFilterValue =
  OpsMetadataAlreadyExistsException;

export type InvalidInstancePropertyFilterValue = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidDeletionIdException = TooManyUpdates;

export type InvalidDeletionIdException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidFilterOption = OpsMetadataAlreadyExistsException;

export type InvalidFilterOption = {
  readonly message?: typeof Schema_String.Type;
};

export const DescribePatchGroupStateResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Instances: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      InstancesWithInstalledPatches: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      InstancesWithInstalledOtherPatches: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      InstancesWithInstalledPendingRebootPatches: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      InstancesWithInstalledRejectedPatches: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      InstancesWithMissingPatches: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      InstancesWithFailedPatches: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      InstancesWithNotApplicablePatches: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      InstancesWithUnreportedNotApplicablePatches: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      InstancesWithCriticalNonCompliantPatches: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      InstancesWithSecurityNonCompliantPatches: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      InstancesWithOtherNonCompliantPatches: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      InstancesWithAvailableSecurityUpdates: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type DescribePatchGroupStateResult = {
  readonly Instances?: typeof Schema_Number.Type;
  readonly InstancesWithInstalledPatches?: typeof Schema_Number.Type;
  readonly InstancesWithInstalledOtherPatches?: typeof Schema_Number.Type;
  readonly InstancesWithInstalledPendingRebootPatches?: typeof Schema_Number.Type;
  readonly InstancesWithInstalledRejectedPatches?: typeof Schema_Number.Type;
  readonly InstancesWithMissingPatches?: typeof Schema_Number.Type;
  readonly InstancesWithFailedPatches?: typeof Schema_Number.Type;
  readonly InstancesWithNotApplicablePatches?: typeof Schema_Number.Type;
  readonly InstancesWithUnreportedNotApplicablePatches?: typeof Schema_Number.Type;
  readonly InstancesWithCriticalNonCompliantPatches?: typeof Schema_Number.Type;
  readonly InstancesWithSecurityNonCompliantPatches?: typeof Schema_Number.Type;
  readonly InstancesWithOtherNonCompliantPatches?: typeof Schema_Number.Type;
  readonly InstancesWithAvailableSecurityUpdates?: typeof Schema_Number.Type;
};

export const OpsItemRelatedItemAssociationNotFoundException = TooManyUpdates;

export type OpsItemRelatedItemAssociationNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly Message: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    QuotaCode: optionalKey(Schema_String),
    ServiceCode: optionalKey(Schema_String),
  }),
);

export type ThrottlingException = {
  readonly Message: typeof Schema_String.Type;
  readonly QuotaCode?: typeof Schema_String.Type;
  readonly ServiceCode?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    ReasonCode: optionalKey(Schema_String),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ReasonCode?: typeof Schema_String.Type;
};

export const GetCalendarStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CalendarNames: Schema_Array(Schema_String),
    AtTime: optionalKey(Schema_String),
  }),
);

export type GetCalendarStateRequest = {
  readonly CalendarNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly AtTime?: typeof Schema_String.Type;
};

export const InvalidDocumentType = TooManyUpdates;

export type InvalidDocumentType = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnsupportedCalendarException = TooManyUpdates;

export type UnsupportedCalendarException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidPluginName = InvalidResourceId;

export type InvalidPluginName = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvocationDoesNotExist = InvalidResourceId;

export type InvocationDoesNotExist = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const UnsupportedFeatureRequiredException = TooManyUpdates;

export type UnsupportedFeatureRequiredException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidAggregatorException = TooManyUpdates;

export type InvalidAggregatorException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidInventoryGroupException = TooManyUpdates;

export type InvalidInventoryGroupException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidResultAttributeException = TooManyUpdates;

export type InvalidResultAttributeException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidKeyId = OpsMetadataAlreadyExistsException;

export type InvalidKeyId = {
  readonly message?: typeof Schema_String.Type;
};

export const ParameterVersionNotFound = OpsMetadataAlreadyExistsException;

export type ParameterVersionNotFound = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceSettingNotFound = TooManyUpdates;

export type ServiceSettingNotFound = {
  readonly Message?: typeof Schema_String.Type;
};

export const ParameterVersionLabelLimitExceeded =
  OpsMetadataAlreadyExistsException;

export type ParameterVersionLabelLimitExceeded = {
  readonly message?: typeof Schema_String.Type;
};

export const UnsupportedOperationException = TooManyUpdates;

export type UnsupportedOperationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DocumentPermissionLimit = TooManyUpdates;

export type DocumentPermissionLimit = {
  readonly Message?: typeof Schema_String.Type;
};

export const ComplianceTypeCountLimitExceededException = TooManyUpdates;

export type ComplianceTypeCountLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const TotalSizeLimitExceededException = TooManyUpdates;

export type TotalSizeLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PutInventoryResult = TooManyUpdates;

export type PutInventoryResult = {
  readonly Message?: typeof Schema_String.Type;
};

export const CustomSchemaCountLimitExceededException = TooManyUpdates;

export type CustomSchemaCountLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidInventoryItemContextException = TooManyUpdates;

export type InvalidInventoryItemContextException = {
  readonly Message?: typeof Schema_String.Type;
};

export const SubTypeCountLimitExceededException = TooManyUpdates;

export type SubTypeCountLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnsupportedInventorySchemaVersionException = TooManyUpdates;

export type UnsupportedInventorySchemaVersionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const HierarchyLevelLimitExceededException =
  OpsMetadataAlreadyExistsException;

export type HierarchyLevelLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const HierarchyTypeMismatchException = OpsMetadataAlreadyExistsException;

export type HierarchyTypeMismatchException = {
  readonly message?: typeof Schema_String.Type;
};

export const IncompatiblePolicyException = OpsMetadataAlreadyExistsException;

export type IncompatiblePolicyException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidAllowedPatternException = OpsMetadataAlreadyExistsException;

export type InvalidAllowedPatternException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidPolicyAttributeException =
  OpsMetadataAlreadyExistsException;

export type InvalidPolicyAttributeException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidPolicyTypeException = OpsMetadataAlreadyExistsException;

export type InvalidPolicyTypeException = {
  readonly message?: typeof Schema_String.Type;
};

export const ParameterAlreadyExists = OpsMetadataAlreadyExistsException;

export type ParameterAlreadyExists = {
  readonly message?: typeof Schema_String.Type;
};

export const ParameterLimitExceeded = OpsMetadataAlreadyExistsException;

export type ParameterLimitExceeded = {
  readonly message?: typeof Schema_String.Type;
};

export const ParameterMaxVersionLimitExceeded =
  OpsMetadataAlreadyExistsException;

export type ParameterMaxVersionLimitExceeded = {
  readonly message?: typeof Schema_String.Type;
};

export const ParameterPatternMismatchException =
  OpsMetadataAlreadyExistsException;

export type ParameterPatternMismatchException = {
  readonly message?: typeof Schema_String.Type;
};

export const PoliciesLimitExceededException = OpsMetadataAlreadyExistsException;

export type PoliciesLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnsupportedParameterType = OpsMetadataAlreadyExistsException;

export type UnsupportedParameterType = {
  readonly message?: typeof Schema_String.Type;
};

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyId: optionalKey(Schema_String),
    PolicyHash: optionalKey(Schema_String),
  }),
);

export type PutResourcePolicyResponse = {
  readonly PolicyId?: typeof Schema_String.Type;
  readonly PolicyHash?: typeof Schema_String.Type;
};

export const ResourcePolicyLimitExceededException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      LimitType: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }),
  );

export type ResourcePolicyLimitExceededException = {
  readonly Limit?: typeof Schema_Number.Type;
  readonly LimitType?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const AlreadyExistsException = TooManyUpdates;

export type AlreadyExistsException = {
  readonly Message?: typeof Schema_String.Type;
};

export const FeatureNotAvailableException = TooManyUpdates;

export type FeatureNotAvailableException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AutomationStepNotFoundException = TooManyUpdates;

export type AutomationStepNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidAutomationSignalException = TooManyUpdates;

export type InvalidAutomationSignalException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidNotificationConfig = TooManyUpdates;

export type InvalidNotificationConfig = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidOutputFolder = InvalidResourceId;

export type InvalidOutputFolder = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const InvalidRole = TooManyUpdates;

export type InvalidRole = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidAssociation = TooManyUpdates;

export type InvalidAssociation = {
  readonly Message?: typeof Schema_String.Type;
};

export const AutomationDefinitionNotFoundException = TooManyUpdates;

export type AutomationDefinitionNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AutomationDefinitionVersionNotFoundException = TooManyUpdates;

export type AutomationDefinitionVersionNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AutomationExecutionLimitExceededException = TooManyUpdates;

export type AutomationExecutionLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidAutomationExecutionParametersException = TooManyUpdates;

export type InvalidAutomationExecutionParametersException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AutomationDefinitionNotApprovedException = TooManyUpdates;

export type AutomationDefinitionNotApprovedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const TargetNotConnected = TooManyUpdates;

export type TargetNotConnected = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidAutomationStatusUpdateException = TooManyUpdates;

export type InvalidAutomationStatusUpdateException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AssociationVersionLimitExceeded = TooManyUpdates;

export type AssociationVersionLimitExceeded = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidUpdate = TooManyUpdates;

export type InvalidUpdate = {
  readonly Message?: typeof Schema_String.Type;
};

export const StatusUnchanged = InvalidResourceId;

export type StatusUnchanged = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const DocumentVersionLimitExceeded = TooManyUpdates;

export type DocumentVersionLimitExceeded = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateDocumentContent = TooManyUpdates;

export type DuplicateDocumentContent = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateDocumentVersionName = TooManyUpdates;

export type DuplicateDocumentVersionName = {
  readonly Message?: typeof Schema_String.Type;
};

export const OpsMetadataKeyLimitExceededException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataKeyLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceDataSyncConflictException = TooManyUpdates;

export type ResourceDataSyncConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceTypeForTagging = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Document"),
    Literal("ManagedInstance"),
    Literal("MaintenanceWindow"),
    Literal("Parameter"),
    Literal("PatchBaseline"),
    Literal("OpsItem"),
    Literal("OpsMetadata"),
    Literal("Automation"),
    Literal("Association"),
    Literal("CloudConnector"),
  ]).annotate({ identifier: "ResourceTypeForTagging" }),
);

export type ResourceTypeForTagging =
  | "Document"
  | "ManagedInstance"
  | "MaintenanceWindow"
  | "Parameter"
  | "PatchBaseline"
  | "OpsItem"
  | "OpsMetadata"
  | "Automation"
  | "Association"
  | "CloudConnector";

export const OpsItemId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "OpsItemId" })),
);

export type OpsItemId = typeof Schema_String.Type;

export const CommandId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "CommandId" }),
  ),
);

export type CommandId = typeof Schema_String.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "InstanceId" })),
);

export type InstanceId = typeof Schema_String.Type;

export const MaintenanceWindowExecutionId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_3.annotate({ identifier: "MaintenanceWindowExecutionId" }),
    ),
);

export type MaintenanceWindowExecutionId = typeof Schema_String.Type;

export const ActivationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ActivationDescription" }),
  ),
);

export type ActivationDescription = typeof Schema_String.Type;

export const DefaultInstanceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "DefaultInstanceName" }),
  ),
);

export type DefaultInstanceName = typeof Schema_String.Type;

export const IamRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "IamRole" }),
  ),
);

export type IamRole = typeof Schema_String.Type;

export const ActivationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_5.annotate({ identifier: "ActivationId" })),
);

export type ActivationId = typeof Schema_String.Type;

export const ActivationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(250).annotate({ identifier: "ActivationCode" }),
  ),
);

export type ActivationCode = typeof Schema_String.Type;

export const DocumentARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "DocumentARN" })),
);

export type DocumentARN = typeof Schema_String.Type;

export const DocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "DocumentVersion" }),
  ),
);

export type DocumentVersion = typeof Schema_String.Type;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String))
    .annotate({ format: "password" })
    .check(
      isPropertyNames(Schema_String).annotate({
        identifier: "Parameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Parameters = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ScheduleExpression" }),
  ),
);

export type ScheduleExpression = typeof Schema_String.Type;

export const AssociationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "AssociationName" }),
  ),
);

export type AssociationName = typeof Schema_String.Type;

export const AutomationTargetParameterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50).annotate({
        identifier: "AutomationTargetParameterName",
      }),
    ),
);

export type AutomationTargetParameterName = typeof Schema_String.Type;

export const MaxErrors = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(7),
    schemaPattern_9.annotate({ identifier: "MaxErrors" }),
  ),
);

export type MaxErrors = typeof Schema_String.Type;

export const MaxConcurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(7),
    schemaPattern_10.annotate({ identifier: "MaxConcurrency" }),
  ),
);

export type MaxConcurrency = typeof Schema_String.Type;

export const AssociationComplianceSeverity = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CRITICAL"),
      Literal("HIGH"),
      Literal("MEDIUM"),
      Literal("LOW"),
      Literal("UNSPECIFIED"),
    ]).annotate({ identifier: "AssociationComplianceSeverity" }),
);

export type AssociationComplianceSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "UNSPECIFIED";

export const AssociationSyncCompliance = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTO"), Literal("MANUAL")]).annotate({
    identifier: "AssociationSyncCompliance",
  }),
);

export type AssociationSyncCompliance = "AUTO" | "MANUAL";

export const AssociationDispatchAssumeRoleArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_11.annotate({
        identifier: "AssociationDispatchAssumeRoleArn",
      }),
    ),
  );

export type AssociationDispatchAssumeRoleArn = typeof Schema_String.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof Schema_String.Type;

export const CloudConnectorIamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "CloudConnectorIamRoleArn" }),
  ),
);

export type CloudConnectorIamRoleArn = typeof Schema_String.Type;

export const CloudConnectorDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_12.annotate({ identifier: "CloudConnectorDescription" }),
  ),
);

export type CloudConnectorDescription = typeof Schema_String.Type;

export const ConfigConnectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "ConfigConnectorArn" }),
  ),
);

export type ConfigConnectorArn = typeof Schema_String.Type;

export const CloudConnectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "CloudConnectorId" }),
  ),
);

export type CloudConnectorId = typeof Schema_String.Type;

export const DocumentContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "DocumentContent" }),
  ),
);

export type DocumentContent = typeof Schema_String.Type;

export const DocumentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_8.annotate({ identifier: "DocumentName" })),
);

export type DocumentName = typeof Schema_String.Type;

export const DocumentDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_15.annotate({ identifier: "DocumentDisplayName" }),
  ),
);

export type DocumentDisplayName = typeof Schema_String.Type;

export const DocumentVersionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "DocumentVersionName" }),
  ),
);

export type DocumentVersionName = typeof Schema_String.Type;

export const DocumentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Command"),
    Literal("Policy"),
    Literal("Automation"),
    Literal("Session"),
    Literal("Package"),
    Literal("ApplicationConfiguration"),
    Literal("ApplicationConfigurationSchema"),
    Literal("DeploymentStrategy"),
    Literal("ChangeCalendar"),
    Literal("Automation.ChangeTemplate"),
    Literal("ProblemAnalysis"),
    Literal("ProblemAnalysisTemplate"),
    Literal("CloudFormation"),
    Literal("ConformancePackTemplate"),
    Literal("QuickSetup"),
    Literal("ManualApprovalPolicy"),
    Literal("AutoApprovalPolicy"),
  ]).annotate({ identifier: "DocumentType" }),
);

export type DocumentType =
  | "Command"
  | "Policy"
  | "Automation"
  | "Session"
  | "Package"
  | "ApplicationConfiguration"
  | "ApplicationConfigurationSchema"
  | "DeploymentStrategy"
  | "ChangeCalendar"
  | "Automation.ChangeTemplate"
  | "ProblemAnalysis"
  | "ProblemAnalysisTemplate"
  | "CloudFormation"
  | "ConformancePackTemplate"
  | "QuickSetup"
  | "ManualApprovalPolicy"
  | "AutoApprovalPolicy";

export const DocumentFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("YAML"), Literal("JSON"), Literal("TEXT")]).annotate({
    identifier: "DocumentFormat",
  }),
);

export type DocumentFormat = "YAML" | "JSON" | "TEXT";

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_17.annotate({ identifier: "TargetType" }),
  ),
);

export type TargetType = typeof Schema_String.Type;

export const CloudProvider = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWS"), Literal("Azure"), Literal("GCP")]).annotate({
    identifier: "CloudProvider",
  }),
);

export type CloudProvider = "AWS" | "Azure" | "GCP";

export const MaintenanceWindowName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "MaintenanceWindowName" }),
  ),
);

export type MaintenanceWindowName = typeof Schema_String.Type;

export const MaintenanceWindowDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "MaintenanceWindowDescription",
      }),
    ),
);

export type MaintenanceWindowDescription = typeof Schema_String.Type;

export const MaintenanceWindowSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "MaintenanceWindowSchedule" }),
  ),
);

export type MaintenanceWindowSchedule = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const MaintenanceWindowId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(20),
    schemaPattern_18.annotate({ identifier: "MaintenanceWindowId" }),
  ),
);

export type MaintenanceWindowId = typeof Schema_String.Type;

export const OpsItemDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_19.annotate({ identifier: "OpsItemDescription" }),
  ),
);

export type OpsItemDescription = typeof Schema_String.Type;

export const OpsItemNotification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Schema_String),
  }).annotate({ identifier: "OpsItemNotification" }),
);

export type OpsItemNotification = {
  readonly Arn?: typeof Schema_String.Type;
};

export const RelatedOpsItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemId: Schema_String,
  }).annotate({ identifier: "RelatedOpsItem" }),
);

export type RelatedOpsItem = {
  readonly OpsItemId: typeof Schema_String.Type;
};

export const OpsItemSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_20.annotate({ identifier: "OpsItemSource" }),
  ),
);

export type OpsItemSource = typeof Schema_String.Type;

export const OpsItemTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "OpsItemTitle" }),
  ),
);

export type OpsItemTitle = typeof Schema_String.Type;

export const OpsItemCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_20.annotate({ identifier: "OpsItemCategory" }),
  ),
);

export type OpsItemCategory = typeof Schema_String.Type;

export const OpsItemSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_20.annotate({ identifier: "OpsItemSeverity" }),
  ),
);

export type OpsItemSeverity = typeof Schema_String.Type;

export const OpsItemAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "OpsItemAccountId" }),
  ),
);

export type OpsItemAccountId = typeof Schema_String.Type;

export const OpsItemArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_22.annotate({ identifier: "OpsItemArn" }),
  ),
);

export type OpsItemArn = typeof Schema_String.Type;

export const OpsMetadataResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "OpsMetadataResourceId" }),
  ),
);

export type OpsMetadataResourceId = typeof Schema_String.Type;

export const OpsMetadataArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_23.annotate({ identifier: "OpsMetadataArn" }),
  ),
);

export type OpsMetadataArn = typeof Schema_String.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WINDOWS"),
    Literal("AMAZON_LINUX"),
    Literal("AMAZON_LINUX_2"),
    Literal("AMAZON_LINUX_2022"),
    Literal("UBUNTU"),
    Literal("REDHAT_ENTERPRISE_LINUX"),
    Literal("SUSE"),
    Literal("CENTOS"),
    Literal("ORACLE_LINUX"),
    Literal("DEBIAN"),
    Literal("MACOS"),
    Literal("RASPBIAN"),
    Literal("ROCKY_LINUX"),
    Literal("ALMA_LINUX"),
    Literal("AMAZON_LINUX_2023"),
  ]).annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem =
  | "WINDOWS"
  | "AMAZON_LINUX"
  | "AMAZON_LINUX_2"
  | "AMAZON_LINUX_2022"
  | "UBUNTU"
  | "REDHAT_ENTERPRISE_LINUX"
  | "SUSE"
  | "CENTOS"
  | "ORACLE_LINUX"
  | "DEBIAN"
  | "MACOS"
  | "RASPBIAN"
  | "ROCKY_LINUX"
  | "ALMA_LINUX"
  | "AMAZON_LINUX_2023";

export const BaselineName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "BaselineName" }),
  ),
);

export type BaselineName = typeof Schema_String.Type;

export const PatchId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "PatchId" }),
  ),
);

export type PatchId = typeof Schema_String.Type;

export const PatchComplianceLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CRITICAL"),
    Literal("HIGH"),
    Literal("MEDIUM"),
    Literal("LOW"),
    Literal("INFORMATIONAL"),
    Literal("UNSPECIFIED"),
  ]).annotate({ identifier: "PatchComplianceLevel" }),
);

export type PatchComplianceLevel =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "INFORMATIONAL"
  | "UNSPECIFIED";

export const PatchAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOW_AS_DEPENDENCY"), Literal("BLOCK")]).annotate({
    identifier: "PatchAction",
  }),
);

export type PatchAction = "ALLOW_AS_DEPENDENCY" | "BLOCK";

export const BaselineDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "BaselineDescription" }),
  ),
);

export type BaselineDescription = typeof Schema_String.Type;

export const PatchComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLIANT"), Literal("NON_COMPLIANT")]).annotate({
    identifier: "PatchComplianceStatus",
  }),
);

export type PatchComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const BaselineId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(128),
    schemaPattern_24.annotate({ identifier: "BaselineId" }),
  ),
);

export type BaselineId = typeof Schema_String.Type;

export const ResourceDataSyncName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceDataSyncName" }),
  ),
);

export type ResourceDataSyncName = typeof Schema_String.Type;

export const ResourceDataSyncType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceDataSyncType" }),
  ),
);

export type ResourceDataSyncType = typeof Schema_String.Type;

export const AssociationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "AssociationId" }),
  ),
);

export type AssociationId = typeof Schema_String.Type;

export const InventoryItemTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_25.annotate({ identifier: "InventoryItemTypeName" }),
  ),
);

export type InventoryItemTypeName = typeof Schema_String.Type;

export const InventorySchemaDeleteOption = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DisableSchema"), Literal("DeleteSchema")]).annotate({
      identifier: "InventorySchemaDeleteOption",
    }),
);

export type InventorySchemaDeleteOption = "DisableSchema" | "DeleteSchema";

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_26.annotate({ identifier: "UUID" })),
);

export type UUID = typeof Schema_String.Type;

export const PSParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "PSParameterName" }),
  ),
);

export type PSParameterName = typeof Schema_String.Type;

export const ResourceArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "ResourceArnString" }),
  ),
);

export type ResourceArnString = typeof Schema_String.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RemoveSharing"), Literal("RollbackMigration")]).annotate({
    identifier: "DeletionMode",
  }),
);

export type DeletionMode = "RemoveSharing" | "RollbackMigration";

export const ManagedInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(124),
    schemaPattern_27.annotate({ identifier: "ManagedInstanceId" }),
  ),
);

export type ManagedInstanceId = typeof Schema_String.Type;

export const PatchGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "PatchGroup" }),
  ),
);

export type PatchGroup = typeof Schema_String.Type;

export const MaintenanceWindowTargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "MaintenanceWindowTargetId" }),
  ),
);

export type MaintenanceWindowTargetId = typeof Schema_String.Type;

export const MaintenanceWindowTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "MaintenanceWindowTaskId" }),
  ),
);

export type MaintenanceWindowTaskId = typeof Schema_String.Type;

export const AssociationVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "AssociationVersion" }),
  ),
);

export type AssociationVersion = typeof Schema_String.Type;

export const AssociationExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "AssociationExecutionId" }),
  ),
);

export type AssociationExecutionId = typeof Schema_String.Type;

export const AutomationExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "AutomationExecutionId" }),
  ),
);

export type AutomationExecutionId = typeof Schema_String.Type;

export const DocumentPermissionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Share").annotate({ identifier: "DocumentPermissionType" }),
);

export type DocumentPermissionType = "Share";

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_29.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof Schema_String.Type;

export const MaintenanceWindowExecutionTaskId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_3.annotate({
        identifier: "MaintenanceWindowExecutionTaskId",
      }),
    ),
  );

export type MaintenanceWindowExecutionTaskId = typeof Schema_String.Type;

export const MaintenanceWindowResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("INSTANCE"), Literal("RESOURCE_GROUP")]).annotate({
      identifier: "MaintenanceWindowResourceType",
    }),
);

export type MaintenanceWindowResourceType = "INSTANCE" | "RESOURCE_GROUP";

export const PatchProperty = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PRODUCT"),
    Literal("PRODUCT_FAMILY"),
    Literal("CLASSIFICATION"),
    Literal("MSRC_SEVERITY"),
    Literal("PRIORITY"),
    Literal("SEVERITY"),
  ]).annotate({ identifier: "PatchProperty" }),
);

export type PatchProperty =
  | "PRODUCT"
  | "PRODUCT_FAMILY"
  | "CLASSIFICATION"
  | "MSRC_SEVERITY"
  | "PRIORITY"
  | "SEVERITY";

export const PatchSet = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OS"), Literal("APPLICATION")]).annotate({
    identifier: "PatchSet",
  }),
);

export type PatchSet = "OS" | "APPLICATION";

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("History")]).annotate({
    identifier: "SessionState",
  }),
);

export type SessionState = "Active" | "History";

export const AccessRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern.annotate({ identifier: "AccessRequestId" }),
  ),
);

export type AccessRequestId = typeof Schema_String.Type;

export const AccessRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Approved"),
    Literal("Rejected"),
    Literal("Revoked"),
    Literal("Expired"),
    Literal("Pending"),
  ]).annotate({ identifier: "AccessRequestStatus" }),
);

export type AccessRequestStatus =
  | "Approved"
  | "Rejected"
  | "Revoked"
  | "Expired"
  | "Pending";

export const CalendarState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OPEN"), Literal("CLOSED")]).annotate({
    identifier: "CalendarState",
  }),
);

export type CalendarState = "OPEN" | "CLOSED";

export const CloudConnectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_30.annotate({ identifier: "CloudConnectorArn" }),
  ),
);

export type CloudConnectorArn = typeof Schema_String.Type;

export const CommandPluginName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4).annotate({ identifier: "CommandPluginName" }),
  ),
);

export type CommandPluginName = typeof Schema_String.Type;

export const Comment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "Comment" }),
  ),
);

export type Comment = typeof Schema_String.Type;

export const StringDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_31.annotate({ identifier: "StringDateTime" }),
  ),
);

export type StringDateTime = typeof Schema_String.Type;

export const CommandInvocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Delayed"),
    Literal("Success"),
    Literal("Cancelled"),
    Literal("TimedOut"),
    Literal("Failed"),
    Literal("Cancelling"),
  ]).annotate({ identifier: "CommandInvocationStatus" }),
);

export type CommandInvocationStatus =
  | "Pending"
  | "InProgress"
  | "Delayed"
  | "Success"
  | "Cancelled"
  | "TimedOut"
  | "Failed"
  | "Cancelling";

export const StatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "StatusDetails" }),
  ),
);

export type StatusDetails = typeof Schema_String.Type;

export const StandardOutputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(24000).annotate({ identifier: "StandardOutputContent" }),
  ),
);

export type StandardOutputContent = typeof Schema_String.Type;

export const StandardErrorContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8000).annotate({ identifier: "StandardErrorContent" }),
  ),
);

export type StandardErrorContent = typeof Schema_String.Type;

export const SessionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(400).annotate({ identifier: "SessionTarget" }),
  ),
);

export type SessionTarget = typeof Schema_String.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("connected"), Literal("notconnected")]).annotate({
    identifier: "ConnectionStatus",
  }),
);

export type ConnectionStatus = "connected" | "notconnected";

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "SnapshotId" }),
  ),
);

export type SnapshotId = typeof Schema_String.Type;

export const DocumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Creating"),
    Literal("Active"),
    Literal("Updating"),
    Literal("Deleting"),
    Literal("Failed"),
  ]).annotate({ identifier: "DocumentStatus" }),
);

export type DocumentStatus =
  | "Creating"
  | "Active"
  | "Updating"
  | "Deleting"
  | "Failed";

export const ReviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPROVED"),
    Literal("NOT_REVIEWED"),
    Literal("PENDING"),
    Literal("REJECTED"),
  ]).annotate({ identifier: "ReviewStatus" }),
);

export type ReviewStatus = "APPROVED" | "NOT_REVIEWED" | "PENDING" | "REJECTED";

export const ExecutionPreviewId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_32.annotate({ identifier: "ExecutionPreviewId" }),
  ),
);

export type ExecutionPreviewId = typeof Schema_String.Type;

export const ExecutionPreviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Success"),
    Literal("Failed"),
  ]).annotate({ identifier: "ExecutionPreviewStatus" }),
);

export type ExecutionPreviewStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "Failed";

export const InventoryItemTypeNameFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100).annotate({
        identifier: "InventoryItemTypeNameFilter",
      }),
    ),
);

export type InventoryItemTypeNameFilter = typeof Schema_String.Type;

export const MaintenanceWindowExecutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING"),
      Literal("IN_PROGRESS"),
      Literal("SUCCESS"),
      Literal("FAILED"),
      Literal("TIMED_OUT"),
      Literal("CANCELLING"),
      Literal("CANCELLED"),
      Literal("SKIPPED_OVERLAPPING"),
    ]).annotate({ identifier: "MaintenanceWindowExecutionStatus" }),
  );

export type MaintenanceWindowExecutionStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "SUCCESS"
  | "FAILED"
  | "TIMED_OUT"
  | "CANCELLING"
  | "CANCELLED"
  | "SKIPPED_OVERLAPPING";

export const MaintenanceWindowExecutionStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(250).annotate({
        identifier: "MaintenanceWindowExecutionStatusDetails",
      }),
    ),
  );

export type MaintenanceWindowExecutionStatusDetails = typeof Schema_String.Type;

export const MaintenanceWindowTaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600).annotate({ identifier: "MaintenanceWindowTaskArn" }),
  ),
);

export type MaintenanceWindowTaskArn = typeof Schema_String.Type;

export const MaintenanceWindowTaskType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RUN_COMMAND"),
    Literal("AUTOMATION"),
    Literal("STEP_FUNCTIONS"),
    Literal("LAMBDA"),
  ]).annotate({ identifier: "MaintenanceWindowTaskType" }),
);

export type MaintenanceWindowTaskType =
  | "RUN_COMMAND"
  | "AUTOMATION"
  | "STEP_FUNCTIONS"
  | "LAMBDA";

export const MaintenanceWindowExecutionTaskInvocationId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_3.annotate({
        identifier: "MaintenanceWindowExecutionTaskInvocationId",
      }),
    ),
  );

export type MaintenanceWindowExecutionTaskInvocationId =
  typeof Schema_String.Type;

export const OwnerInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "OwnerInformation" }),
  ),
);

export type OwnerInformation = typeof Schema_String.Type;

export const MaintenanceWindowTaskTargetId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(36).annotate({
        identifier: "MaintenanceWindowTaskTargetId",
      }),
    ),
);

export type MaintenanceWindowTaskTargetId = typeof Schema_String.Type;

export const MaintenanceWindowTaskCutoffBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("CONTINUE_TASK"), Literal("CANCEL_TASK")]).annotate({
      identifier: "MaintenanceWindowTaskCutoffBehavior",
    }),
  );

export type MaintenanceWindowTaskCutoffBehavior =
  | "CONTINUE_TASK"
  | "CANCEL_TASK";

export const ServiceSettingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "ServiceSettingId" }),
  ),
);

export type ServiceSettingId = typeof Schema_String.Type;

export const ParameterLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ParameterLabel" }),
  ),
);

export type ParameterLabel = typeof Schema_String.Type;

export const ComplianceResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ComplianceResourceId" }),
  ),
);

export type ComplianceResourceId = typeof Schema_String.Type;

export const ComplianceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "ComplianceResourceType" }),
  ),
);

export type ComplianceResourceType = typeof Schema_String.Type;

export const DocumentMetadataEnum = /* @__PURE__ */ initializeSchema(() =>
  Literal("DocumentReviews").annotate({ identifier: "DocumentMetadataEnum" }),
);

export type DocumentMetadataEnum = "DocumentReviews";

export const InventoryItemSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_33.annotate({ identifier: "InventoryItemSchemaVersion" }),
  ),
);

export type InventoryItemSchemaVersion = typeof Schema_String.Type;

export const InventoryItemCaptureTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_34.annotate({ identifier: "InventoryItemCaptureTime" }),
  ),
);

export type InventoryItemCaptureTime = typeof Schema_String.Type;

export const SharedDocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8),
    schemaPattern_35.annotate({ identifier: "SharedDocumentVersion" }),
  ),
);

export type SharedDocumentVersion = typeof Schema_String.Type;

export const ComplianceTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_36.annotate({ identifier: "ComplianceTypeName" }),
  ),
);

export type ComplianceTypeName = typeof Schema_String.Type;

export const ComplianceItemContentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ComplianceItemContentHash" }),
  ),
);

export type ComplianceItemContentHash = typeof Schema_String.Type;

export const ComplianceUploadType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETE"), Literal("PARTIAL")]).annotate({
    identifier: "ComplianceUploadType",
  }),
);

export type ComplianceUploadType = "COMPLETE" | "PARTIAL";

export const ParameterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "ParameterDescription" }),
  ),
);

export type ParameterDescription = typeof Schema_String.Type;

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("String"),
    Literal("StringList"),
    Literal("SecureString"),
  ]).annotate({ identifier: "ParameterType" }),
);

export type ParameterType = "String" | "StringList" | "SecureString";

export const ParameterKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_37.annotate({ identifier: "ParameterKeyId" }),
  ),
);

export type ParameterKeyId = typeof Schema_String.Type;

export const AllowedPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "AllowedPattern" }),
  ),
);

export type AllowedPattern = typeof Schema_String.Type;

export const ParameterTier = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Standard"),
    Literal("Advanced"),
    Literal("Intelligent-Tiering"),
  ]).annotate({ identifier: "ParameterTier" }),
);

export type ParameterTier = "Standard" | "Advanced" | "Intelligent-Tiering";

export const ParameterPolicies = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "ParameterPolicies" }),
  ),
);

export type ParameterPolicies = typeof Schema_String.Type;

export const ParameterDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "ParameterDataType" }),
  ),
);

export type ParameterDataType = typeof Schema_String.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_20.annotate({ identifier: "Policy" })),
);

export type Policy = typeof Schema_String.Type;

export const DHMCPermissionModel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SERVICE_MANAGED"), Literal("SELF_MANAGED")]).annotate({
    identifier: "DHMCPermissionModel",
  }),
);

export type DHMCPermissionModel = "SERVICE_MANAGED" | "SELF_MANAGED";

export const DHMCRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_38.annotate({ identifier: "DHMCRoleArn" }),
  ),
);

export type DHMCRoleArn = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(96).annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof Schema_String.Type;

export const TokenValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(300).annotate({ identifier: "TokenValue" }),
  ),
);

export type TokenValue = typeof Schema_String.Type;

export const SignalType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Approve"),
    Literal("Reject"),
    Literal("StartStep"),
    Literal("StopStep"),
    Literal("Resume"),
    Literal("Revoke"),
  ]).annotate({ identifier: "SignalType" }),
);

export type SignalType =
  | "Approve"
  | "Reject"
  | "StartStep"
  | "StopStep"
  | "Resume"
  | "Revoke";

export const DocumentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "DocumentHash" }),
  ),
);

export type DocumentHash = typeof Schema_String.Type;

export const DocumentHashType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Sha256"), Literal("Sha1")]).annotate({
    identifier: "DocumentHashType",
  }),
);

export type DocumentHashType = "Sha256" | "Sha1";

export const S3Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(20).annotate({ identifier: "S3Region" }),
  ),
);

export type S3Region = typeof Schema_String.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63).annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof Schema_String.Type;

export const S3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(500).annotate({ identifier: "S3KeyPrefix" }),
  ),
);

export type S3KeyPrefix = typeof Schema_String.Type;

export const String1to256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "String1to256" }),
  ),
);

export type String1to256 = typeof Schema_String.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_32.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Auto"), Literal("Interactive")]).annotate({
    identifier: "ExecutionMode",
  }),
);

export type ExecutionMode = "Auto" | "Interactive";

export const AutomationParameterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "AutomationParameterKey" }),
  ),
);

export type AutomationParameterKey = typeof Schema_String.Type;

export const TargetLocationsURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_39.annotate({ identifier: "TargetLocationsURL" }),
  ),
);

export type TargetLocationsURL = typeof Schema_String.Type;

export const ChangeRequestName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ChangeRequestName" }),
  ),
);

export type ChangeRequestName = typeof Schema_String.Type;

export const ChangeDetailsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "ChangeDetailsValue" }),
  ),
);

export type ChangeDetailsValue = typeof Schema_String.Type;

export const SessionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_40.annotate({ identifier: "SessionReason" }),
  ),
);

export type SessionReason = typeof Schema_String.Type;

export const StopType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Complete"), Literal("Cancel")]).annotate({
    identifier: "StopType",
  }),
);

export type StopType = "Complete" | "Cancel";

export const DocumentVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_41.annotate({ identifier: "DocumentVersionNumber" }),
  ),
);

export type DocumentVersionNumber = typeof Schema_String.Type;

export const OpsItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Open"),
    Literal("InProgress"),
    Literal("Resolved"),
    Literal("Pending"),
    Literal("TimedOut"),
    Literal("Cancelling"),
    Literal("Cancelled"),
    Literal("Failed"),
    Literal("CompletedWithSuccess"),
    Literal("CompletedWithFailure"),
    Literal("Scheduled"),
    Literal("RunbookInProgress"),
    Literal("PendingChangeCalendarOverride"),
    Literal("ChangeCalendarOverrideApproved"),
    Literal("ChangeCalendarOverrideRejected"),
    Literal("PendingApproval"),
    Literal("Approved"),
    Literal("Revoked"),
    Literal("Rejected"),
    Literal("Closed"),
  ]).annotate({ identifier: "OpsItemStatus" }),
);

export type OpsItemStatus =
  | "Open"
  | "InProgress"
  | "Resolved"
  | "Pending"
  | "TimedOut"
  | "Cancelling"
  | "Cancelled"
  | "Failed"
  | "CompletedWithSuccess"
  | "CompletedWithFailure"
  | "Scheduled"
  | "RunbookInProgress"
  | "PendingChangeCalendarOverride"
  | "ChangeCalendarOverrideApproved"
  | "ChangeCalendarOverrideRejected"
  | "PendingApproval"
  | "Approved"
  | "Revoked"
  | "Rejected"
  | "Closed";

export const MetadataKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_20.annotate({ identifier: "MetadataKey" }),
  ),
);

export type MetadataKey = typeof Schema_String.Type;

export const ServiceSettingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "ServiceSettingValue" }),
  ),
);

export type ServiceSettingValue = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const RegistrationMetadataKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_20.annotate({ identifier: "RegistrationMetadataKey" }),
  ),
);

export type RegistrationMetadataKey = typeof Schema_String.Type;

export const RegistrationMetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "RegistrationMetadataValue" }),
  ),
);

export type RegistrationMetadataValue = typeof Schema_String.Type;

export const TargetKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(163),
    schemaPattern_42.annotate({ identifier: "TargetKey" }),
  ),
);

export type TargetKey = typeof Schema_String.Type;

export const ExecutionRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_43.annotate({ identifier: "ExecutionRoleName" }),
  ),
);

export type ExecutionRoleName = typeof Schema_String.Type;

export const ExcludeAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(68),
    schemaPattern_44.annotate({ identifier: "ExcludeAccount" }),
  ),
);

export type ExcludeAccount = typeof Schema_String.Type;

export const TargetMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "TargetMapValue" }),
  ),
);

export type TargetMapValue = typeof Schema_String.Type;

export const Fault = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Client"), Literal("Server"), Literal("Unknown")]).annotate({
    identifier: "Fault",
  }),
);

export type Fault = "Client" | "Server" | "Unknown";

export const RequireType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "RequireType" }),
  ),
);

export type RequireType = typeof Schema_String.Type;

export const AttachmentsSourceKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SourceUrl"),
    Literal("S3FileUrl"),
    Literal("AttachmentReference"),
  ]).annotate({ identifier: "AttachmentsSourceKey" }),
);

export type AttachmentsSourceKey =
  | "SourceUrl"
  | "S3FileUrl"
  | "AttachmentReference";

export const AttachmentsSourceValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "AttachmentsSourceValue" }),
  ),
);

export type AttachmentsSourceValue = typeof Schema_String.Type;

export const AttachmentIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "AttachmentIdentifier" }),
  ),
);

export type AttachmentIdentifier = typeof Schema_String.Type;

export const PlatformType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Windows"), Literal("Linux"), Literal("MacOS")]).annotate({
    identifier: "PlatformType",
  }),
);

export type PlatformType = "Windows" | "Linux" | "MacOS";

export const DocumentSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_45.annotate({ identifier: "DocumentSchemaVersion" }),
  ),
);

export type DocumentSchemaVersion = typeof Schema_String.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "Category" }),
  ),
);

export type Category = typeof Schema_String.Type;

export const PatchSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_46.annotate({ identifier: "PatchSourceName" }),
  ),
);

export type PatchSourceName = typeof Schema_String.Type;

export const PatchSourceProduct = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "PatchSourceProduct" }),
  ),
);

export type PatchSourceProduct = typeof Schema_String.Type;

export const PatchSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "PatchSourceConfiguration" }),
  ),
);

export type PatchSourceConfiguration = typeof Schema_String.Type;

export const ResourceDataSyncS3BucketName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "ResourceDataSyncS3BucketName",
      }),
    ),
);

export type ResourceDataSyncS3BucketName = typeof Schema_String.Type;

export const ResourceDataSyncS3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ResourceDataSyncS3Prefix" }),
  ),
);

export type ResourceDataSyncS3Prefix = typeof Schema_String.Type;

export const ResourceDataSyncS3Format = /* @__PURE__ */ initializeSchema(() =>
  Literal("JsonSerDe").annotate({ identifier: "ResourceDataSyncS3Format" }),
);

export type ResourceDataSyncS3Format = "JsonSerDe";

export const ResourceDataSyncS3Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceDataSyncS3Region" }),
  ),
);

export type ResourceDataSyncS3Region = typeof Schema_String.Type;

export const ResourceDataSyncAWSKMSKeyARN = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_47.annotate({ identifier: "ResourceDataSyncAWSKMSKeyARN" }),
    ),
);

export type ResourceDataSyncAWSKMSKeyARN = typeof Schema_String.Type;

export const ResourceDataSyncSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceDataSyncSourceType" }),
  ),
);

export type ResourceDataSyncSourceType = typeof Schema_String.Type;

export const ResourceDataSyncSourceRegion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "ResourceDataSyncSourceRegion",
      }),
    ),
);

export type ResourceDataSyncSourceRegion = typeof Schema_String.Type;

export const DescribeActivationsFilterKeys = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ActivationIds"),
      Literal("DefaultInstanceName"),
      Literal("IamRole"),
    ]).annotate({ identifier: "DescribeActivationsFilterKeys" }),
);

export type DescribeActivationsFilterKeys =
  | "ActivationIds"
  | "DefaultInstanceName"
  | "IamRole";

export const AssociationExecutionTargetsFilterKey =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("Status"),
      Literal("ResourceId"),
      Literal("ResourceType"),
    ]).annotate({ identifier: "AssociationExecutionTargetsFilterKey" }),
  );

export type AssociationExecutionTargetsFilterKey =
  | "Status"
  | "ResourceId"
  | "ResourceType";

export const AssociationExecutionTargetsFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1).annotate({
        identifier: "AssociationExecutionTargetsFilterValue",
      }),
    ),
  );

export type AssociationExecutionTargetsFilterValue = typeof Schema_String.Type;

export const AssociationResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "AssociationResourceId" }),
  ),
);

export type AssociationResourceId = typeof Schema_String.Type;

export const AssociationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "AssociationResourceType" }),
  ),
);

export type AssociationResourceType = typeof Schema_String.Type;

export const AssociationExecutionFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ExecutionId"),
      Literal("Status"),
      Literal("CreatedTime"),
    ]).annotate({ identifier: "AssociationExecutionFilterKey" }),
);

export type AssociationExecutionFilterKey =
  | "ExecutionId"
  | "Status"
  | "CreatedTime";

export const AssociationExecutionFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1).annotate({
        identifier: "AssociationExecutionFilterValue",
      }),
    ),
);

export type AssociationExecutionFilterValue = typeof Schema_String.Type;

export const AssociationFilterOperatorType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("EQUAL"),
      Literal("LESS_THAN"),
      Literal("GREATER_THAN"),
    ]).annotate({ identifier: "AssociationFilterOperatorType" }),
);

export type AssociationFilterOperatorType =
  | "EQUAL"
  | "LESS_THAN"
  | "GREATER_THAN";

export const AutomationExecutionFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("DocumentNamePrefix"),
      Literal("ExecutionStatus"),
      Literal("ExecutionId"),
      Literal("ParentExecutionId"),
      Literal("CurrentAction"),
      Literal("StartTimeBefore"),
      Literal("StartTimeAfter"),
      Literal("AutomationType"),
      Literal("TagKey"),
      Literal("TargetResourceGroup"),
      Literal("AutomationSubtype"),
      Literal("OpsItemId"),
    ]).annotate({ identifier: "AutomationExecutionFilterKey" }),
);

export type AutomationExecutionFilterKey =
  | "DocumentNamePrefix"
  | "ExecutionStatus"
  | "ExecutionId"
  | "ParentExecutionId"
  | "CurrentAction"
  | "StartTimeBefore"
  | "StartTimeAfter"
  | "AutomationType"
  | "TagKey"
  | "TargetResourceGroup"
  | "AutomationSubtype"
  | "OpsItemId";

export const AutomationExecutionFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(150).annotate({
        identifier: "AutomationExecutionFilterValue",
      }),
    ),
);

export type AutomationExecutionFilterValue = typeof Schema_String.Type;

export const AutomationExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Waiting"),
    Literal("Success"),
    Literal("TimedOut"),
    Literal("Cancelling"),
    Literal("Cancelled"),
    Literal("Failed"),
    Literal("PendingApproval"),
    Literal("Approved"),
    Literal("Rejected"),
    Literal("Scheduled"),
    Literal("RunbookInProgress"),
    Literal("PendingChangeCalendarOverride"),
    Literal("ChangeCalendarOverrideApproved"),
    Literal("ChangeCalendarOverrideRejected"),
    Literal("CompletedWithSuccess"),
    Literal("CompletedWithFailure"),
    Literal("Exited"),
  ]).annotate({ identifier: "AutomationExecutionStatus" }),
);

export type AutomationExecutionStatus =
  | "Pending"
  | "InProgress"
  | "Waiting"
  | "Success"
  | "TimedOut"
  | "Cancelling"
  | "Cancelled"
  | "Failed"
  | "PendingApproval"
  | "Approved"
  | "Rejected"
  | "Scheduled"
  | "RunbookInProgress"
  | "PendingChangeCalendarOverride"
  | "ChangeCalendarOverrideApproved"
  | "ChangeCalendarOverrideRejected"
  | "CompletedWithSuccess"
  | "CompletedWithFailure"
  | "Exited";

export const ResolvedTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParameterValues: optionalKey(Schema_Array(Schema_String)),
    Truncated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ResolvedTargets" }),
);

export type ResolvedTargets = {
  readonly ParameterValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Truncated?: typeof Schema_Boolean.Type;
};

export const AutomationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CrossAccount"), Literal("Local")]).annotate({
    identifier: "AutomationType",
  }),
);

export type AutomationType = "CrossAccount" | "Local";

export const AutomationSubtype = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ChangeRequest"), Literal("AccessRequest")]).annotate({
    identifier: "AutomationSubtype",
  }),
);

export type AutomationSubtype = "ChangeRequest" | "AccessRequest";

export const StepExecutionFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("StartTimeBefore"),
    Literal("StartTimeAfter"),
    Literal("StepExecutionStatus"),
    Literal("StepExecutionId"),
    Literal("StepName"),
    Literal("Action"),
    Literal("ParentStepExecutionId"),
    Literal("ParentStepIteration"),
    Literal("ParentStepIteratorValue"),
  ]).annotate({ identifier: "StepExecutionFilterKey" }),
);

export type StepExecutionFilterKey =
  | "StartTimeBefore"
  | "StartTimeAfter"
  | "StepExecutionStatus"
  | "StepExecutionId"
  | "StepName"
  | "Action"
  | "ParentStepExecutionId"
  | "ParentStepIteration"
  | "ParentStepIteratorValue";

export const StepExecutionFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(150).annotate({ identifier: "StepExecutionFilterValue" }),
  ),
);

export type StepExecutionFilterValue = typeof Schema_String.Type;

export const AutomationActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_48.annotate({ identifier: "AutomationActionName" }),
  ),
);

export type AutomationActionName = typeof Schema_String.Type;

export const NormalStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "NormalStringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NormalStringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ValidNextStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65535).annotate({ identifier: "ValidNextStep" }),
  ),
);

export type ValidNextStep = typeof Schema_String.Type;

export const PatchOrchestratorFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "PatchOrchestratorFilterKey" }),
  ),
);

export type PatchOrchestratorFilterKey = typeof Schema_String.Type;

export const PatchOrchestratorFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "PatchOrchestratorFilterValue",
      }),
    ),
);

export type PatchOrchestratorFilterValue = typeof Schema_String.Type;

export const InstanceAssociationExecutionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512).annotate({
        identifier: "InstanceAssociationExecutionSummary",
      }),
    ),
  );

export type InstanceAssociationExecutionSummary = typeof Schema_String.Type;

export const AgentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10).annotate({ identifier: "AgentErrorCode" }),
  ),
);

export type AgentErrorCode = typeof Schema_String.Type;

export const InstanceInformationFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("InstanceIds"),
      Literal("AgentVersion"),
      Literal("PingStatus"),
      Literal("PlatformTypes"),
      Literal("ActivationIds"),
      Literal("IamRole"),
      Literal("ResourceType"),
      Literal("AssociationStatus"),
    ]).annotate({ identifier: "InstanceInformationFilterKey" }),
);

export type InstanceInformationFilterKey =
  | "InstanceIds"
  | "AgentVersion"
  | "PingStatus"
  | "PlatformTypes"
  | "ActivationIds"
  | "IamRole"
  | "ResourceType"
  | "AssociationStatus";

export const InstanceInformationFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1).annotate({ identifier: "InstanceInformationFilterValue" }),
    ),
);

export type InstanceInformationFilterValue = typeof Schema_String.Type;

export const InstanceInformationStringFilterKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1).annotate({
        identifier: "InstanceInformationStringFilterKey",
      }),
    ),
  );

export type InstanceInformationStringFilterKey = typeof Schema_String.Type;

export const PingStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Online"),
    Literal("ConnectionLost"),
    Literal("Inactive"),
  ]).annotate({ identifier: "PingStatus" }),
);

export type PingStatus = "Online" | "ConnectionLost" | "Inactive";

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_49.annotate({ identifier: "Version" })),
);

export type Version = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ManagedInstance"), Literal("EC2Instance")]).annotate({
    identifier: "ResourceType",
  }),
);

export type ResourceType = "ManagedInstance" | "EC2Instance";

export const IPAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(46).annotate({ identifier: "IPAddress" }),
  ),
);

export type IPAddress = typeof Schema_String.Type;

export const ComputerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ComputerName" }),
  ),
);

export type ComputerName = typeof Schema_String.Type;

export const SourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_50.annotate({ identifier: "SourceId" }),
  ),
);

export type SourceId = typeof Schema_String.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS::EC2::Instance"),
    Literal("AWS::IoT::Thing"),
    Literal("AWS::SSM::ManagedInstance"),
    Literal("Microsoft.Compute/virtualMachines"),
    Literal("compute.googleapis.com/Instance"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType =
  | "AWS::EC2::Instance"
  | "AWS::IoT::Thing"
  | "AWS::SSM::ManagedInstance"
  | "Microsoft.Compute/virtualMachines"
  | "compute.googleapis.com/Instance";

export const SourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_51.annotate({ identifier: "SourceLocation" }),
  ),
);

export type SourceLocation = typeof Schema_String.Type;

export const InstallOverrideList = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_52.annotate({ identifier: "InstallOverrideList" }),
  ),
);

export type InstallOverrideList = typeof Schema_String.Type;

export const PatchOperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Scan"), Literal("Install")]).annotate({
    identifier: "PatchOperationType",
  }),
);

export type PatchOperationType = "Scan" | "Install";

export const RebootOption = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RebootIfNeeded"), Literal("NoReboot")]).annotate({
    identifier: "RebootOption",
  }),
);

export type RebootOption = "RebootIfNeeded" | "NoReboot";

export const InstancePatchStateFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200).annotate({
        identifier: "InstancePatchStateFilterKey",
      }),
    ),
);

export type InstancePatchStateFilterKey = typeof Schema_String.Type;

export const InstancePatchStateOperatorType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Equal"),
      Literal("NotEqual"),
      Literal("LessThan"),
      Literal("GreaterThan"),
    ]).annotate({ identifier: "InstancePatchStateOperatorType" }),
);

export type InstancePatchStateOperatorType =
  | "Equal"
  | "NotEqual"
  | "LessThan"
  | "GreaterThan";

export const PatchComplianceDataState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INSTALLED"),
    Literal("INSTALLED_OTHER"),
    Literal("INSTALLED_PENDING_REBOOT"),
    Literal("INSTALLED_REJECTED"),
    Literal("MISSING"),
    Literal("NOT_APPLICABLE"),
    Literal("FAILED"),
    Literal("AVAILABLE_SECURITY_UPDATE"),
  ]).annotate({ identifier: "PatchComplianceDataState" }),
);

export type PatchComplianceDataState =
  | "INSTALLED"
  | "INSTALLED_OTHER"
  | "INSTALLED_PENDING_REBOOT"
  | "INSTALLED_REJECTED"
  | "MISSING"
  | "NOT_APPLICABLE"
  | "FAILED"
  | "AVAILABLE_SECURITY_UPDATE";

export const InstancePropertyFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InstanceIds"),
    Literal("AgentVersion"),
    Literal("PingStatus"),
    Literal("PlatformTypes"),
    Literal("DocumentName"),
    Literal("ActivationIds"),
    Literal("IamRole"),
    Literal("ResourceType"),
    Literal("AssociationStatus"),
  ]).annotate({ identifier: "InstancePropertyFilterKey" }),
);

export type InstancePropertyFilterKey =
  | "InstanceIds"
  | "AgentVersion"
  | "PingStatus"
  | "PlatformTypes"
  | "DocumentName"
  | "ActivationIds"
  | "IamRole"
  | "ResourceType"
  | "AssociationStatus";

export const InstancePropertyFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100000),
      schemaPattern_53.annotate({ identifier: "InstancePropertyFilterValue" }),
    ),
);

export type InstancePropertyFilterValue = typeof Schema_String.Type;

export const InstancePropertyStringFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100000),
      schemaPattern_53.annotate({
        identifier: "InstancePropertyStringFilterKey",
      }),
    ),
);

export type InstancePropertyStringFilterKey = typeof Schema_String.Type;

export const InstancePropertyFilterOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Equal"),
      Literal("NotEqual"),
      Literal("BeginWith"),
      Literal("LessThan"),
      Literal("GreaterThan"),
    ]).annotate({ identifier: "InstancePropertyFilterOperator" }),
);

export type InstancePropertyFilterOperator =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan";

export const InstanceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "InstanceName" }),
  ),
);

export type InstanceName = typeof Schema_String.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "InstanceType" }),
  ),
);

export type InstanceType = typeof Schema_String.Type;

export const InstanceRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "InstanceRole" }),
  ),
);

export type InstanceRole = typeof Schema_String.Type;

export const KeyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "KeyName" }),
  ),
);

export type KeyName = typeof Schema_String.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "InstanceState" }),
  ),
);

export type InstanceState = typeof Schema_String.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "Architecture" }),
  ),
);

export type Architecture = typeof Schema_String.Type;

export const PlatformName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "PlatformName" }),
  ),
);

export type PlatformName = typeof Schema_String.Type;

export const PlatformVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "PlatformVersion" }),
  ),
);

export type PlatformVersion = typeof Schema_String.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(120).annotate({ identifier: "AvailabilityZone" }),
  ),
);

export type AvailabilityZone = typeof Schema_String.Type;

export const InventoryDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("InProgress"), Literal("Complete")]).annotate({
    identifier: "InventoryDeletionStatus",
  }),
);

export type InventoryDeletionStatus = "InProgress" | "Complete";

export const MaintenanceWindowFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "MaintenanceWindowFilterKey" }),
  ),
);

export type MaintenanceWindowFilterKey = typeof Schema_String.Type;

export const MaintenanceWindowFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "MaintenanceWindowFilterValue",
      }),
    ),
);

export type MaintenanceWindowFilterValue = typeof Schema_String.Type;

export const OpsItemFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Status"),
    Literal("CreatedBy"),
    Literal("Source"),
    Literal("Priority"),
    Literal("Title"),
    Literal("OpsItemId"),
    Literal("CreatedTime"),
    Literal("LastModifiedTime"),
    Literal("ActualStartTime"),
    Literal("ActualEndTime"),
    Literal("PlannedStartTime"),
    Literal("PlannedEndTime"),
    Literal("OperationalData"),
    Literal("OperationalDataKey"),
    Literal("OperationalDataValue"),
    Literal("ResourceId"),
    Literal("AutomationId"),
    Literal("Category"),
    Literal("Severity"),
    Literal("OpsItemType"),
    Literal("AccessRequestByRequesterArn"),
    Literal("AccessRequestByRequesterId"),
    Literal("AccessRequestByApproverArn"),
    Literal("AccessRequestByApproverId"),
    Literal("AccessRequestBySourceAccountId"),
    Literal("AccessRequestBySourceOpsItemId"),
    Literal("AccessRequestBySourceRegion"),
    Literal("AccessRequestByIsReplica"),
    Literal("AccessRequestByTargetResourceId"),
    Literal("ChangeRequestByRequesterArn"),
    Literal("ChangeRequestByRequesterName"),
    Literal("ChangeRequestByApproverArn"),
    Literal("ChangeRequestByApproverName"),
    Literal("ChangeRequestByTemplate"),
    Literal("ChangeRequestByTargetsResourceGroup"),
    Literal("InsightByType"),
    Literal("AccountId"),
  ]).annotate({ identifier: "OpsItemFilterKey" }),
);

export type OpsItemFilterKey =
  | "Status"
  | "CreatedBy"
  | "Source"
  | "Priority"
  | "Title"
  | "OpsItemId"
  | "CreatedTime"
  | "LastModifiedTime"
  | "ActualStartTime"
  | "ActualEndTime"
  | "PlannedStartTime"
  | "PlannedEndTime"
  | "OperationalData"
  | "OperationalDataKey"
  | "OperationalDataValue"
  | "ResourceId"
  | "AutomationId"
  | "Category"
  | "Severity"
  | "OpsItemType"
  | "AccessRequestByRequesterArn"
  | "AccessRequestByRequesterId"
  | "AccessRequestByApproverArn"
  | "AccessRequestByApproverId"
  | "AccessRequestBySourceAccountId"
  | "AccessRequestBySourceOpsItemId"
  | "AccessRequestBySourceRegion"
  | "AccessRequestByIsReplica"
  | "AccessRequestByTargetResourceId"
  | "ChangeRequestByRequesterArn"
  | "ChangeRequestByRequesterName"
  | "ChangeRequestByApproverArn"
  | "ChangeRequestByApproverName"
  | "ChangeRequestByTemplate"
  | "ChangeRequestByTargetsResourceGroup"
  | "InsightByType"
  | "AccountId";

export const OpsItemFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Equal"),
    Literal("Contains"),
    Literal("GreaterThan"),
    Literal("LessThan"),
  ]).annotate({ identifier: "OpsItemFilterOperator" }),
);

export type OpsItemFilterOperator =
  | "Equal"
  | "Contains"
  | "GreaterThan"
  | "LessThan";

export const ParametersFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Name"), Literal("Type"), Literal("KeyId")]).annotate({
    identifier: "ParametersFilterKey",
  }),
);

export type ParametersFilterKey = "Name" | "Type" | "KeyId";

export const ParametersFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ParametersFilterValue" }),
  ),
);

export type ParametersFilterValue = typeof Schema_String.Type;

export const ParameterStringFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(132),
    schemaPattern_54.annotate({ identifier: "ParameterStringFilterKey" }),
  ),
);

export type ParameterStringFilterKey = typeof Schema_String.Type;

export const ParameterStringQueryOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10).annotate({ identifier: "ParameterStringQueryOption" }),
  ),
);

export type ParameterStringQueryOption = typeof Schema_String.Type;

export const ParameterStringFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({
      identifier: "ParameterStringFilterValue",
    }),
  ),
);

export type ParameterStringFilterValue = typeof Schema_String.Type;

export const ParameterInlinePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyText: optionalKey(Schema_String),
    PolicyType: optionalKey(Schema_String),
    PolicyStatus: optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterInlinePolicy" }),
);

export type ParameterInlinePolicy = {
  readonly PolicyText?: typeof Schema_String.Type;
  readonly PolicyType?: typeof Schema_String.Type;
  readonly PolicyStatus?: typeof Schema_String.Type;
};

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof Schema_String.Type;

export const SessionFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvokedAfter"),
    Literal("InvokedBefore"),
    Literal("Target"),
    Literal("Owner"),
    Literal("Status"),
    Literal("SessionId"),
    Literal("AccessType"),
  ]).annotate({ identifier: "SessionFilterKey" }),
);

export type SessionFilterKey =
  | "InvokedAfter"
  | "InvokedBefore"
  | "Target"
  | "Owner"
  | "Status"
  | "SessionId"
  | "AccessType";

export const SessionFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(400).annotate({ identifier: "SessionFilterValue" }),
  ),
);

export type SessionFilterValue = typeof Schema_String.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Connected"),
    Literal("Connecting"),
    Literal("Disconnected"),
    Literal("Terminated"),
    Literal("Terminating"),
    Literal("Failed"),
  ]).annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus =
  | "Connected"
  | "Connecting"
  | "Disconnected"
  | "Terminated"
  | "Terminating"
  | "Failed";

export const SessionOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SessionOwner" }),
  ),
);

export type SessionOwner = typeof Schema_String.Type;

export const SessionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "SessionDetails" }),
  ),
);

export type SessionDetails = typeof Schema_String.Type;

export const MaxSessionDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4),
    schemaPattern_55.annotate({ identifier: "MaxSessionDuration" }),
  ),
);

export type MaxSessionDuration = typeof Schema_String.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Standard"), Literal("JustInTime")]).annotate({
    identifier: "AccessType",
  }),
);

export type AccessType = "Standard" | "JustInTime";

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_56.annotate({ identifier: "AccessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof Schema_String.Type;

export const ProgressCounters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalSteps: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    SuccessSteps: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    FailedSteps: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    CancelledSteps: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    TimedOutSteps: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "ProgressCounters" }),
);

export type ProgressCounters = {
  readonly TotalSteps?: typeof Schema_Number.Type;
  readonly SuccessSteps?: typeof Schema_Number.Type;
  readonly FailedSteps?: typeof Schema_Number.Type;
  readonly CancelledSteps?: typeof Schema_Number.Type;
  readonly TimedOutSteps?: typeof Schema_Number.Type;
};

export const TargetsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    StartedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    CompletedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    SuccessfulCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    FailedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "TargetsSummary" }),
);

export type TargetsSummary = {
  readonly TotalCount?: typeof Schema_Number.Type;
  readonly StartedCount?: typeof Schema_Number.Type;
  readonly CompletedCount?: typeof Schema_Number.Type;
  readonly SuccessfulCount?: typeof Schema_Number.Type;
  readonly FailedCount?: typeof Schema_Number.Type;
};

export const CloudWatchLogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "CloudWatchLogGroupName" }),
  ),
);

export type CloudWatchLogGroupName = typeof Schema_String.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof Schema_String.Type;

export const AttachmentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "AttachmentHash" }),
  ),
);

export type AttachmentHash = typeof Schema_String.Type;

export const AttachmentHashType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Sha256").annotate({ identifier: "AttachmentHashType" }),
);

export type AttachmentHashType = "Sha256";

export const InventoryFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "InventoryFilterKey" }),
  ),
);

export type InventoryFilterKey = typeof Schema_String.Type;

export const InventoryQueryOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Equal"),
    Literal("NotEqual"),
    Literal("BeginWith"),
    Literal("LessThan"),
    Literal("GreaterThan"),
    Literal("Exists"),
  ]).annotate({ identifier: "InventoryQueryOperatorType" }),
);

export type InventoryQueryOperatorType =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan"
  | "Exists";

export const InventoryAggregatorExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000).annotate({
        identifier: "InventoryAggregatorExpression",
      }),
    ),
);

export type InventoryAggregatorExpression = typeof Schema_String.Type;

export const AlarmName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_20.annotate({ identifier: "AlarmName" }),
  ),
);

export type AlarmName = typeof Schema_String.Type;

export const ExternalAlarmState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("UNKNOWN"), Literal("ALARM")]).annotate({
    identifier: "ExternalAlarmState",
  }),
);

export type ExternalAlarmState = "UNKNOWN" | "ALARM";

export const OpsFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "OpsFilterKey" }),
  ),
);

export type OpsFilterKey = typeof Schema_String.Type;

export const OpsFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "OpsFilterValue" }),
  ),
);

export type OpsFilterValue = typeof Schema_String.Type;

export const OpsFilterOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Equal"),
    Literal("NotEqual"),
    Literal("BeginWith"),
    Literal("LessThan"),
    Literal("GreaterThan"),
    Literal("Exists"),
  ]).annotate({ identifier: "OpsFilterOperatorType" }),
);

export type OpsFilterOperatorType =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan"
  | "Exists";

export const OpsAggregatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20),
    schemaPattern_57.annotate({ identifier: "OpsAggregatorType" }),
  ),
);

export type OpsAggregatorType = typeof Schema_String.Type;

export const OpsDataTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_25.annotate({ identifier: "OpsDataTypeName" }),
  ),
);

export type OpsDataTypeName = typeof Schema_String.Type;

export const OpsDataAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "OpsDataAttributeName" }),
  ),
);

export type OpsDataAttributeName = typeof Schema_String.Type;

export const PSParameterSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "PSParameterSelector" }),
  ),
);

export type PSParameterSelector = typeof Schema_String.Type;

export const AssociationFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InstanceId"),
    Literal("Name"),
    Literal("AssociationId"),
    Literal("AssociationStatusName"),
    Literal("LastExecutedBefore"),
    Literal("LastExecutedAfter"),
    Literal("AssociationName"),
    Literal("ResourceGroupName"),
    Literal("CloudConnectorId"),
  ]).annotate({ identifier: "AssociationFilterKey" }),
);

export type AssociationFilterKey =
  | "InstanceId"
  | "Name"
  | "AssociationId"
  | "AssociationStatusName"
  | "LastExecutedBefore"
  | "LastExecutedAfter"
  | "AssociationName"
  | "ResourceGroupName"
  | "CloudConnectorId";

export const AssociationFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "AssociationFilterValue" }),
  ),
);

export type AssociationFilterValue = typeof Schema_String.Type;

export const CloudConnectorFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SubscriptionId"),
    Literal("TenantId"),
    Literal("ProjectId"),
    Literal("OrganizationId"),
  ]).annotate({ identifier: "CloudConnectorFilterKey" }),
);

export type CloudConnectorFilterKey =
  | "SubscriptionId"
  | "TenantId"
  | "ProjectId"
  | "OrganizationId";

export const CloudConnectorFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "CloudConnectorFilterValue" }),
  ),
);

export type CloudConnectorFilterValue = typeof Schema_String.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Azure"), Literal("GCP")]).annotate({
    identifier: "Provider",
  }),
);

export type Provider = "Azure" | "GCP";

export const CommandFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("InvokedAfter"),
    Literal("InvokedBefore"),
    Literal("Status"),
    Literal("ExecutionStage"),
    Literal("DocumentName"),
  ]).annotate({ identifier: "CommandFilterKey" }),
);

export type CommandFilterKey =
  | "InvokedAfter"
  | "InvokedBefore"
  | "Status"
  | "ExecutionStage"
  | "DocumentName";

export const CommandFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "CommandFilterValue" }),
  ),
);

export type CommandFilterValue = typeof Schema_String.Type;

export const InstanceTagName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "InstanceTagName" }),
  ),
);

export type InstanceTagName = typeof Schema_String.Type;

export const InvocationTraceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2500).annotate({ identifier: "InvocationTraceOutput" }),
  ),
);

export type InvocationTraceOutput = typeof Schema_String.Type;

export const CommandStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Success"),
    Literal("Cancelled"),
    Literal("Failed"),
    Literal("TimedOut"),
    Literal("Cancelling"),
  ]).annotate({ identifier: "CommandStatus" }),
);

export type CommandStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "Cancelled"
  | "Failed"
  | "TimedOut"
  | "Cancelling";

export const ComplianceStringFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "ComplianceStringFilterKey" }),
  ),
);

export type ComplianceStringFilterKey = typeof Schema_String.Type;

export const ComplianceQueryOperatorType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("EQUAL"),
      Literal("NOT_EQUAL"),
      Literal("BEGIN_WITH"),
      Literal("LESS_THAN"),
      Literal("GREATER_THAN"),
    ]).annotate({ identifier: "ComplianceQueryOperatorType" }),
);

export type ComplianceQueryOperatorType =
  | "EQUAL"
  | "NOT_EQUAL"
  | "BEGIN_WITH"
  | "LESS_THAN"
  | "GREATER_THAN";

export const ComplianceItemTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(500).annotate({ identifier: "ComplianceItemTitle" }),
  ),
);

export type ComplianceItemTitle = typeof Schema_String.Type;

export const ComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLIANT"), Literal("NON_COMPLIANT")]).annotate({
    identifier: "ComplianceStatus",
  }),
);

export type ComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const ComplianceSeverity = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CRITICAL"),
    Literal("HIGH"),
    Literal("MEDIUM"),
    Literal("LOW"),
    Literal("INFORMATIONAL"),
    Literal("UNSPECIFIED"),
  ]).annotate({ identifier: "ComplianceSeverity" }),
);

export type ComplianceSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "INFORMATIONAL"
  | "UNSPECIFIED";

export const DocumentFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Name"),
    Literal("Owner"),
    Literal("PlatformTypes"),
    Literal("DocumentType"),
  ]).annotate({ identifier: "DocumentFilterKey" }),
);

export type DocumentFilterKey =
  | "Name"
  | "Owner"
  | "PlatformTypes"
  | "DocumentType";

export const DocumentFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "DocumentFilterValue" }),
  ),
);

export type DocumentFilterValue = typeof Schema_String.Type;

export const DocumentKeyValuesFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "DocumentKeyValuesFilterKey" }),
  ),
);

export type DocumentKeyValuesFilterKey = typeof Schema_String.Type;

export const DocumentKeyValuesFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "DocumentKeyValuesFilterValue",
      }),
    ),
);

export type DocumentKeyValuesFilterValue = typeof Schema_String.Type;

export const NodeFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AgentType"),
    Literal("AgentVersion"),
    Literal("ComputerName"),
    Literal("InstanceId"),
    Literal("InstanceStatus"),
    Literal("IpAddress"),
    Literal("ManagedStatus"),
    Literal("PlatformName"),
    Literal("PlatformType"),
    Literal("PlatformVersion"),
    Literal("ResourceType"),
    Literal("OrganizationalUnitId"),
    Literal("OrganizationalUnitPath"),
    Literal("Region"),
    Literal("AccountId"),
    Literal("SourceType"),
    Literal("SourceId"),
    Literal("SourceLocation"),
    Literal("AvailabilityZone"),
    Literal("AvailabilityZoneId"),
  ]).annotate({ identifier: "NodeFilterKey" }),
);

export type NodeFilterKey =
  | "AgentType"
  | "AgentVersion"
  | "ComputerName"
  | "InstanceId"
  | "InstanceStatus"
  | "IpAddress"
  | "ManagedStatus"
  | "PlatformName"
  | "PlatformType"
  | "PlatformVersion"
  | "ResourceType"
  | "OrganizationalUnitId"
  | "OrganizationalUnitPath"
  | "Region"
  | "AccountId"
  | "SourceType"
  | "SourceId"
  | "SourceLocation"
  | "AvailabilityZone"
  | "AvailabilityZoneId";

export const NodeFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "NodeFilterValue" }),
  ),
);

export type NodeFilterValue = typeof Schema_String.Type;

export const NodeFilterOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Equal"), Literal("NotEqual"), Literal("BeginWith")]).annotate(
    { identifier: "NodeFilterOperatorType" },
  ),
);

export type NodeFilterOperatorType = "Equal" | "NotEqual" | "BeginWith";

export const NodeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "NodeId" })),
);

export type NodeId = typeof Schema_String.Type;

export const NodeRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "NodeRegion" }),
  ),
);

export type NodeRegion = typeof Schema_String.Type;

export const NodeAggregatorType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Count").annotate({ identifier: "NodeAggregatorType" }),
);

export type NodeAggregatorType = "Count";

export const NodeTypeName = /* @__PURE__ */ initializeSchema(() =>
  Literal("Instance").annotate({ identifier: "NodeTypeName" }),
);

export type NodeTypeName = "Instance";

export const NodeAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AgentVersion"),
    Literal("PlatformName"),
    Literal("PlatformType"),
    Literal("PlatformVersion"),
    Literal("Region"),
    Literal("ResourceType"),
    Literal("SourceType"),
    Literal("AvailabilityZone"),
  ]).annotate({ identifier: "NodeAttributeName" }),
);

export type NodeAttributeName =
  | "AgentVersion"
  | "PlatformName"
  | "PlatformType"
  | "PlatformVersion"
  | "Region"
  | "ResourceType"
  | "SourceType"
  | "AvailabilityZone";

export const OpsItemEventFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Literal("OpsItemId").annotate({ identifier: "OpsItemEventFilterKey" }),
);

export type OpsItemEventFilterKey = "OpsItemId";

export const OpsItemEventFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(15),
    schemaPattern.annotate({ identifier: "OpsItemEventFilterValue" }),
  ),
);

export type OpsItemEventFilterValue = typeof Schema_String.Type;

export const OpsItemEventFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Literal("Equal").annotate({ identifier: "OpsItemEventFilterOperator" }),
);

export type OpsItemEventFilterOperator = "Equal";

export const OpsItemIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(Schema_String),
  }).annotate({ identifier: "OpsItemIdentity" }),
);

export type OpsItemIdentity = {
  readonly Arn?: typeof Schema_String.Type;
};

export const OpsItemRelatedItemsFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ResourceType"),
      Literal("AssociationId"),
      Literal("ResourceUri"),
    ]).annotate({ identifier: "OpsItemRelatedItemsFilterKey" }),
);

export type OpsItemRelatedItemsFilterKey =
  | "ResourceType"
  | "AssociationId"
  | "ResourceUri";

export const OpsItemRelatedItemsFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("Equal").annotate({
      identifier: "OpsItemRelatedItemsFilterOperator",
    }),
  );

export type OpsItemRelatedItemsFilterOperator = "Equal";

export const OpsMetadataFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_20.annotate({ identifier: "OpsMetadataFilterKey" }),
  ),
);

export type OpsMetadataFilterKey = typeof Schema_String.Type;

export const OpsMetadataFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "OpsMetadataFilterValue" }),
  ),
);

export type OpsMetadataFilterValue = typeof Schema_String.Type;

export const LastResourceDataSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Successful"),
    Literal("Failed"),
    Literal("InProgress"),
  ]).annotate({ identifier: "LastResourceDataSyncStatus" }),
);

export type LastResourceDataSyncStatus = "Successful" | "Failed" | "InProgress";

export const ComplianceExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(100).annotate({ identifier: "ComplianceExecutionId" }),
  ),
);

export type ComplianceExecutionId = typeof Schema_String.Type;

export const ComplianceExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50).annotate({ identifier: "ComplianceExecutionType" }),
  ),
);

export type ComplianceExecutionType = typeof Schema_String.Type;

export const InventoryItemContentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "InventoryItemContentHash" }),
  ),
);

export type InventoryItemContentHash = typeof Schema_String.Type;

export const AutomationParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "AutomationParameterValue" }),
  ),
);

export type AutomationParameterValue = typeof Schema_String.Type;

export const NotificationEvent = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("All"),
    Literal("InProgress"),
    Literal("Success"),
    Literal("TimedOut"),
    Literal("Cancelled"),
    Literal("Failed"),
  ]).annotate({ identifier: "NotificationEvent" }),
);

export type NotificationEvent =
  | "All"
  | "InProgress"
  | "Success"
  | "TimedOut"
  | "Cancelled"
  | "Failed";

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Command"), Literal("Invocation")]).annotate({
    identifier: "NotificationType",
  }),
);

export type NotificationType = "Command" | "Invocation";

export const SessionManagerParameterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(65535).annotate({
        identifier: "SessionManagerParameterValue",
      }),
    ),
);

export type SessionManagerParameterValue = typeof Schema_String.Type;

export const AssociationStatusName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Pending"), Literal("Success"), Literal("Failed")]).annotate({
    identifier: "AssociationStatusName",
  }),
);

export type AssociationStatusName = "Pending" | "Success" | "Failed";

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "StatusMessage" }),
  ),
);

export type StatusMessage = typeof Schema_String.Type;

export const StatusAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "StatusAdditionalInfo" }),
  ),
);

export type StatusAdditionalInfo = typeof Schema_String.Type;

export const DocumentReviewAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SendForReview"),
    Literal("UpdateReview"),
    Literal("Approve"),
    Literal("Reject"),
  ]).annotate({ identifier: "DocumentReviewAction" }),
);

export type DocumentReviewAction =
  | "SendForReview"
  | "UpdateReview"
  | "Approve"
  | "Reject";

export const ValidationFindingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INFO"), Literal("WARN"), Literal("ERROR")]).annotate({
    identifier: "ValidationFindingType",
  }),
);

export type ValidationFindingType = "INFO" | "WARN" | "ERROR";

export const ValidationFindingCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TargetInaccessible"),
    Literal("TargetUnusable"),
    Literal("TargetMissingPermissions"),
    Literal("TargetApiDisabled"),
    Literal("TargetStateWarning"),
    Literal("AwsRoleAssumptionFailed"),
    Literal("WebIdentityTokenFailed"),
    Literal("OutboundWebIdentityFederationDisabled"),
    Literal("ProviderCredentialCreationFailed"),
    Literal("TenantSummary"),
    Literal("SubscriptionAccessible"),
  ]).annotate({ identifier: "ValidationFindingCode" }),
);

export type ValidationFindingCode =
  | "TargetInaccessible"
  | "TargetUnusable"
  | "TargetMissingPermissions"
  | "TargetApiDisabled"
  | "TargetStateWarning"
  | "AwsRoleAssumptionFailed"
  | "WebIdentityTokenFailed"
  | "OutboundWebIdentityFederationDisabled"
  | "ProviderCredentialCreationFailed"
  | "TenantSummary"
  | "SubscriptionAccessible";

export const AssociationStatusAggregatedCount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "AssociationStatusAggregatedCount",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AssociationStatusAggregatedCount = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const AzureTenantId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "AzureTenantId" }),
  ),
);

export type AzureTenantId = typeof Schema_String.Type;

export const AzureTenantDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "AzureTenantDisplayName" }),
  ),
);

export type AzureTenantDisplayName = typeof Schema_String.Type;

export const AzureApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "AzureApplicationId" }),
  ),
);

export type AzureApplicationId = typeof Schema_String.Type;

export const AzureApplicationDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_12.annotate({ identifier: "AzureApplicationDisplayName" }),
    ),
);

export type AzureApplicationDisplayName = typeof Schema_String.Type;

export const GcpOrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(19),
    schemaPattern_58.annotate({ identifier: "GcpOrganizationId" }),
  ),
);

export type GcpOrganizationId = typeof Schema_String.Type;

export const GcpWorkloadIdentityPoolProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_59.annotate({
        identifier: "GcpWorkloadIdentityPoolProvider",
      }),
    ),
);

export type GcpWorkloadIdentityPoolProvider = typeof Schema_String.Type;

export const GcpServiceAccountEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_60.annotate({ identifier: "GcpServiceAccountEmail" }),
  ),
);

export type GcpServiceAccountEmail = typeof Schema_String.Type;

export const DocumentParameterType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("String"), Literal("StringList")]).annotate({
    identifier: "DocumentParameterType",
  }),
);

export type DocumentParameterType = "String" | "StringList";

export const Reviewer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50),
    schemaPattern_16.annotate({ identifier: "Reviewer" }),
  ),
);

export type Reviewer = typeof Schema_String.Type;

export const OpsItemDataValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_19.annotate({ identifier: "OpsItemDataValueString" }),
  ),
);

export type OpsItemDataValueString = typeof Schema_String.Type;

export const OpsItemDataType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SearchableString"), Literal("String")]).annotate({
    identifier: "OpsItemDataType",
  }),
);

export type OpsItemDataType = "SearchableString" | "String";

export const MetadataValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "MetadataValueString" }),
  ),
);

export type MetadataValueString = typeof Schema_String.Type;

export const PatchFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ARCH"),
    Literal("ADVISORY_ID"),
    Literal("BUGZILLA_ID"),
    Literal("PATCH_SET"),
    Literal("PRODUCT"),
    Literal("PRODUCT_FAMILY"),
    Literal("CLASSIFICATION"),
    Literal("CVE_ID"),
    Literal("EPOCH"),
    Literal("MSRC_SEVERITY"),
    Literal("NAME"),
    Literal("PATCH_ID"),
    Literal("SECTION"),
    Literal("PRIORITY"),
    Literal("REPOSITORY"),
    Literal("RELEASE"),
    Literal("SEVERITY"),
    Literal("SECURITY"),
    Literal("VERSION"),
  ]).annotate({ identifier: "PatchFilterKey" }),
);

export type PatchFilterKey =
  | "ARCH"
  | "ADVISORY_ID"
  | "BUGZILLA_ID"
  | "PATCH_SET"
  | "PRODUCT"
  | "PRODUCT_FAMILY"
  | "CLASSIFICATION"
  | "CVE_ID"
  | "EPOCH"
  | "MSRC_SEVERITY"
  | "NAME"
  | "PATCH_ID"
  | "SECTION"
  | "PRIORITY"
  | "REPOSITORY"
  | "RELEASE"
  | "SEVERITY"
  | "SECURITY"
  | "VERSION";

export const PatchFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "PatchFilterValue" }),
  ),
);

export type PatchFilterValue = typeof Schema_String.Type;

export const PatchStringDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10).annotate({ identifier: "PatchStringDateTime" }),
  ),
);

export type PatchStringDateTime = typeof Schema_String.Type;

export const ResourceDataSyncDestinationDataSharingType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "ResourceDataSyncDestinationDataSharingType",
      }),
    ),
  );

export type ResourceDataSyncDestinationDataSharingType =
  typeof Schema_String.Type;

export const ResourceDataSyncOrganizationSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "ResourceDataSyncOrganizationSourceType",
      }),
    ),
  );

export type ResourceDataSyncOrganizationSourceType = typeof Schema_String.Type;

export const OutputSourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "OutputSourceId" }),
  ),
);

export type OutputSourceId = typeof Schema_String.Type;

export const PatchDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPROVED"),
    Literal("PENDING_APPROVAL"),
    Literal("EXPLICIT_APPROVED"),
    Literal("EXPLICIT_REJECTED"),
  ]).annotate({ identifier: "PatchDeploymentStatus" }),
);

export type PatchDeploymentStatus =
  | "APPROVED"
  | "PENDING_APPROVAL"
  | "EXPLICIT_APPROVED"
  | "EXPLICIT_REJECTED";

export const S3OutputUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputUrl: optionalKey(Schema_String),
  }).annotate({ identifier: "S3OutputUrl" }),
);

export type S3OutputUrl = {
  readonly OutputUrl?: typeof Schema_String.Type;
};

export const InstanceAssociationStatusAggregatedCount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "InstanceAssociationStatusAggregatedCount",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type InstanceAssociationStatusAggregatedCount = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const SessionManagerS3OutputUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2083).annotate({ identifier: "SessionManagerS3OutputUrl" }),
  ),
);

export type SessionManagerS3OutputUrl = typeof Schema_String.Type;

export const SessionManagerCloudWatchOutputUrl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2083).annotate({
        identifier: "SessionManagerCloudWatchOutputUrl",
      }),
    ),
  );

export type SessionManagerCloudWatchOutputUrl = typeof Schema_String.Type;

export const StepPreviewMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
  ).check(
    isPropertyNames(
      Union([
        Literal("Mutating"),
        Literal("NonMutating"),
        Literal("Undetermined"),
      ]),
    ).annotate({
      identifier: "StepPreviewMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StepPreviewMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const TargetPreview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    TargetType: optionalKey(Schema_String),
  }).annotate({ identifier: "TargetPreview" }),
);

export type TargetPreview = {
  readonly Count?: typeof Schema_Number.Type;
  readonly TargetType?: typeof Schema_String.Type;
};

export const InventoryGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200).annotate({ identifier: "InventoryGroupName" }),
  ),
);

export type InventoryGroupName = typeof Schema_String.Type;

export const InventoryAttributeDataType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("string"), Literal("number")]).annotate({
    identifier: "InventoryAttributeDataType",
  }),
);

export type InventoryAttributeDataType = "string" | "number";

export const MaintenanceWindowTaskParameterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "MaintenanceWindowTaskParameterValue",
      }),
    ),
  );

export type MaintenanceWindowTaskParameterValue = typeof Schema_String.Type;

export const MaintenanceWindowStepFunctionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(4096).annotate({
        identifier: "MaintenanceWindowStepFunctionsInput",
      }),
    ),
  );

export type MaintenanceWindowStepFunctionsInput = typeof Schema_String.Type;

export const MaintenanceWindowStepFunctionsName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80).annotate({
        identifier: "MaintenanceWindowStepFunctionsName",
      }),
    ),
  );

export type MaintenanceWindowStepFunctionsName = typeof Schema_String.Type;

export const MaintenanceWindowLambdaClientContext =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(8000).annotate({
        identifier: "MaintenanceWindowLambdaClientContext",
      }),
    ),
  );

export type MaintenanceWindowLambdaClientContext = typeof Schema_String.Type;

export const MaintenanceWindowLambdaQualifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "MaintenanceWindowLambdaQualifier",
      }),
    ),
  );

export type MaintenanceWindowLambdaQualifier = typeof Schema_String.Type;

export const MaintenanceWindowLambdaPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(4096).annotate({
        identifier: "MaintenanceWindowLambdaPayload",
      }),
    ),
);

export type MaintenanceWindowLambdaPayload = typeof Schema_String.Type;

export const OpsAggregatorValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "OpsAggregatorValue" }),
  ),
);

export type OpsAggregatorValue = typeof Schema_String.Type;

export const CommandPluginStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("InProgress"),
    Literal("Success"),
    Literal("TimedOut"),
    Literal("Cancelled"),
    Literal("Failed"),
  ]).annotate({ identifier: "CommandPluginStatus" }),
);

export type CommandPluginStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "TimedOut"
  | "Cancelled"
  | "Failed";

export const CommandPluginOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2500).annotate({ identifier: "CommandPluginOutput" }),
  ),
);

export type CommandPluginOutput = typeof Schema_String.Type;

export const SeveritySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CriticalCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    HighCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    MediumCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    LowCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    InformationalCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    UnspecifiedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "SeveritySummary" }),
);

export type SeveritySummary = {
  readonly CriticalCount?: typeof Schema_Number.Type;
  readonly HighCount?: typeof Schema_Number.Type;
  readonly MediumCount?: typeof Schema_Number.Type;
  readonly LowCount?: typeof Schema_Number.Type;
  readonly InformationalCount?: typeof Schema_Number.Type;
  readonly UnspecifiedCount?: typeof Schema_Number.Type;
};

export const NodeAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "NodeAccountId" }),
  ),
);

export type NodeAccountId = typeof Schema_String.Type;

export const NodeOrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(68),
    schemaPattern_61.annotate({ identifier: "NodeOrganizationalUnitId" }),
  ),
);

export type NodeOrganizationalUnitId = typeof Schema_String.Type;

export const NodeOrganizationalUnitPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "NodeOrganizationalUnitPath" }),
  ),
);

export type NodeOrganizationalUnitPath = typeof Schema_String.Type;

export const ResourceDataSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceDataSyncState" }),
  ),
);

export type ResourceDataSyncState = typeof Schema_String.Type;

export const DocumentReviewCommentType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Comment").annotate({ identifier: "DocumentReviewCommentType" }),
);

export type DocumentReviewCommentType = "Comment";

export const DocumentReviewComment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "DocumentReviewComment" }),
  ),
);

export type DocumentReviewComment = typeof Schema_String.Type;

export const ValidationFindingScopeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("azure:tenant"),
    Literal("azure:subscription"),
    Literal("gcp:organization"),
    Literal("gcp:project"),
  ]).annotate({ identifier: "ValidationFindingScopeType" }),
);

export type ValidationFindingScopeType =
  | "azure:tenant"
  | "azure:subscription"
  | "gcp:organization"
  | "gcp:project";

export const ResourceDataSyncOrganizationalUnitId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_61.annotate({
        identifier: "ResourceDataSyncOrganizationalUnitId",
      }),
    ),
  );

export type ResourceDataSyncOrganizationalUnitId = typeof Schema_String.Type;

export const OpsEntityItemCaptureTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_34.annotate({ identifier: "OpsEntityItemCaptureTime" }),
  ),
);

export type OpsEntityItemCaptureTime = typeof Schema_String.Type;

export const AgentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "AgentType" }),
  ),
);

export type AgentType = typeof Schema_String.Type;

export const AgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_49.annotate({ identifier: "AgentVersion" }),
  ),
);

export type AgentVersion = typeof Schema_String.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "InstanceStatus" }),
  ),
);

export type InstanceStatus = typeof Schema_String.Type;

export const ManagedStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("All"), Literal("Managed"), Literal("Unmanaged")]).annotate({
    identifier: "ManagedStatus",
  }),
);

export type ManagedStatus = "All" | "Managed" | "Unmanaged";

export const NodeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "NodeName" }),
  ),
);

export type NodeName = typeof Schema_String.Type;

export const AvailabilityZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50).annotate({ identifier: "AvailabilityZoneId" }),
  ),
);

export type AvailabilityZoneId = typeof Schema_String.Type;

export const AzureSubscriptionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "AzureSubscriptionId" }),
  ),
);

export type AzureSubscriptionId = typeof Schema_String.Type;

export const AzureSubscriptionDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(128),
      schemaPattern_12.annotate({ identifier: "AzureSubscriptionDisplayName" }),
    ),
);

export type AzureSubscriptionDisplayName = typeof Schema_String.Type;

export const GcpProjectId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(30),
    schemaPattern_62.annotate({ identifier: "GcpProjectId" }),
  ),
);

export type GcpProjectId = typeof Schema_String.Type;

export const GcpProjectDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "GcpProjectDisplayName" }),
  ),
);

export type GcpProjectDisplayName = typeof Schema_String.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ResourceTypeForTagging,
    ResourceId: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: typeof Schema_String.Type;
};

export const AssociateOpsItemRelatedItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpsItemId: OpsItemId,
      AssociationType: Schema_String,
      ResourceType: Schema_String,
      ResourceUri: Schema_String,
    }),
  );

export type AssociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: OpsItemId;
  readonly AssociationType: typeof Schema_String.Type;
  readonly ResourceType: typeof Schema_String.Type;
  readonly ResourceUri: typeof Schema_String.Type;
};

export const OpsItemRelatedItemAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      ResourceUri: optionalKey(Schema_String),
      OpsItemId: optionalKey(OpsItemId),
    }),
  );

export type OpsItemRelatedItemAlreadyExistsException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceUri?: typeof Schema_String.Type;
  readonly OpsItemId?: OpsItemId;
};

export const DeleteOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemId: OpsItemId,
  }),
);

export type DeleteOpsItemRequest = {
  readonly OpsItemId: OpsItemId;
};

export const DisassociateOpsItemRelatedItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpsItemId: OpsItemId,
      AssociationId: Schema_String,
    }),
  );

export type DisassociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: OpsItemId;
  readonly AssociationId: typeof Schema_String.Type;
};

export const CancelCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommandId: CommandId,
    InstanceIds: optionalKey(
      Schema_Array(InstanceId).check(isMinLength(0), isMaxLength(50)),
    ),
  }),
);

export type CancelCommandRequest = {
  readonly CommandId: CommandId;
  readonly InstanceIds?: ReadonlyArray<InstanceId>;
};

export const DescribeEffectiveInstanceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: InstanceId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeEffectiveInstanceAssociationsRequest = {
  readonly InstanceId: InstanceId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstanceAssociationsStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: InstanceId,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstanceAssociationsStatusRequest = {
  readonly InstanceId: InstanceId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePatchStatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceIds: Schema_Array(InstanceId).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeInstancePatchStatesRequest = {
  readonly InstanceIds: ReadonlyArray<InstanceId>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const CancelMaintenanceWindowExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
    }),
  );

export type CancelMaintenanceWindowExecutionRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
};

export const CancelMaintenanceWindowExecutionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
    }),
  );

export type CancelMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
};

export const GetMaintenanceWindowExecutionRequest =
  CancelMaintenanceWindowExecutionRequest;

export type GetMaintenanceWindowExecutionRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
};

export const DeleteActivationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationId: ActivationId,
  }),
);

export type DeleteActivationRequest = {
  readonly ActivationId: ActivationId;
};

export const CreateActivationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationId: optionalKey(ActivationId),
    ActivationCode: optionalKey(ActivationCode),
  }),
);

export type CreateActivationResult = {
  readonly ActivationId?: ActivationId;
  readonly ActivationCode?: ActivationCode;
};

export const ListDocumentVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: DocumentARN,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListDocumentVersionsRequest = {
  readonly Name: DocumentARN;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateCloudConnectorResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudConnectorId: optionalKey(CloudConnectorId),
  }),
);

export type CreateCloudConnectorResult = {
  readonly CloudConnectorId?: CloudConnectorId;
};

export const DeleteCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CloudConnectorId: CloudConnectorId,
    }),
);

export type DeleteCloudConnectorRequest = {
  readonly CloudConnectorId: CloudConnectorId;
};

export const DeleteCloudConnectorResult = CreateCloudConnectorResult;

export type DeleteCloudConnectorResult = {
  readonly CloudConnectorId?: CloudConnectorId;
};

export const GetCloudConnectorRequest = DeleteCloudConnectorRequest;

export type GetCloudConnectorRequest = {
  readonly CloudConnectorId: CloudConnectorId;
};

export const UpdateCloudConnectorResult = CreateCloudConnectorResult;

export type UpdateCloudConnectorResult = {
  readonly CloudConnectorId?: CloudConnectorId;
};

export const ValidateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CloudConnectorId: CloudConnectorId,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ValidateCloudConnectorRequest = {
  readonly CloudConnectorId: CloudConnectorId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DeleteDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DocumentName,
    DocumentVersion: optionalKey(DocumentVersion),
    VersionName: optionalKey(DocumentVersionName),
    Force: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteDocumentRequest = {
  readonly Name: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly VersionName?: DocumentVersionName;
  readonly Force?: typeof Schema_Boolean.Type;
};

export const DescribeDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DocumentARN,
    DocumentVersion: optionalKey(DocumentVersion),
    VersionName: optionalKey(DocumentVersionName),
  }),
);

export type DescribeDocumentRequest = {
  readonly Name: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly VersionName?: DocumentVersionName;
};

export const DocumentDefaultVersionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(DocumentName),
      DefaultVersion: optionalKey(DocumentVersion),
      DefaultVersionName: optionalKey(DocumentVersionName),
    }).annotate({ identifier: "DocumentDefaultVersionDescription" }),
  );

export type DocumentDefaultVersionDescription = {
  readonly Name?: DocumentName;
  readonly DefaultVersion?: DocumentVersion;
  readonly DefaultVersionName?: DocumentVersionName;
};

export const GetDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DocumentARN,
    VersionName: optionalKey(DocumentVersionName),
    DocumentVersion: optionalKey(DocumentVersion),
    DocumentFormat: optionalKey(DocumentFormat),
  }),
);

export type GetDocumentRequest = {
  readonly Name: DocumentARN;
  readonly VersionName?: DocumentVersionName;
  readonly DocumentVersion?: DocumentVersion;
  readonly DocumentFormat?: DocumentFormat;
};

export const CreateMaintenanceWindowResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
    }),
);

export type CreateMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
};

export const DeleteMaintenanceWindowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WindowId: MaintenanceWindowId,
    }),
);

export type DeleteMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
};

export const DeleteMaintenanceWindowResult = CreateMaintenanceWindowResult;

export type DeleteMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
};

export const GetMaintenanceWindowRequest = DeleteMaintenanceWindowRequest;

export type GetMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
};

export const GetMaintenanceWindowResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowId: optionalKey(MaintenanceWindowId),
    Name: optionalKey(MaintenanceWindowName),
    Description: optionalKey(MaintenanceWindowDescription),
    StartDate: optionalKey(Schema_String),
    EndDate: optionalKey(Schema_String),
    Schedule: optionalKey(MaintenanceWindowSchedule),
    ScheduleTimezone: optionalKey(Schema_String),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    NextExecutionTime: optionalKey(Schema_String),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    Cutoff: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
    ),
    AllowUnassociatedTargets: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema_String.Type;
  readonly EndDate?: typeof Schema_String.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema_String.Type;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly NextExecutionTime?: typeof Schema_String.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly Cutoff?: typeof Schema_Number.Type;
  readonly AllowUnassociatedTargets?: typeof Schema_Boolean.Type;
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly ModifiedDate?: typeof Schema_Number.Type;
};

export const UpdateMaintenanceWindowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WindowId: MaintenanceWindowId,
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      StartDate: optionalKey(Schema_String),
      EndDate: optionalKey(Schema_String),
      Schedule: optionalKey(MaintenanceWindowSchedule),
      ScheduleTimezone: optionalKey(Schema_String),
      ScheduleOffset: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      Cutoff: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      AllowUnassociatedTargets: optionalKey(Schema_Boolean),
      Enabled: optionalKey(Schema_Boolean),
      Replace: optionalKey(Schema_Boolean),
    }),
);

export type UpdateMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema_String.Type;
  readonly EndDate?: typeof Schema_String.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema_String.Type;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly Cutoff?: typeof Schema_Number.Type;
  readonly AllowUnassociatedTargets?: typeof Schema_Boolean.Type;
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Replace?: typeof Schema_Boolean.Type;
};

export const UpdateMaintenanceWindowResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      StartDate: optionalKey(Schema_String),
      EndDate: optionalKey(Schema_String),
      Schedule: optionalKey(MaintenanceWindowSchedule),
      ScheduleTimezone: optionalKey(Schema_String),
      ScheduleOffset: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      Cutoff: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      AllowUnassociatedTargets: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type UpdateMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema_String.Type;
  readonly EndDate?: typeof Schema_String.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema_String.Type;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly Cutoff?: typeof Schema_Number.Type;
  readonly AllowUnassociatedTargets?: typeof Schema_Boolean.Type;
  readonly Enabled?: typeof Schema_Boolean.Type;
};

export const ScheduledWindowExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowId: optionalKey(MaintenanceWindowId),
    Name: optionalKey(MaintenanceWindowName),
    ExecutionTime: optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledWindowExecution" }),
);

export type ScheduledWindowExecution = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly ExecutionTime?: typeof Schema_String.Type;
};

export const MaintenanceWindowIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowId: optionalKey(MaintenanceWindowId),
    Name: optionalKey(MaintenanceWindowName),
    Description: optionalKey(MaintenanceWindowDescription),
    Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    Cutoff: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
    ),
    Schedule: optionalKey(MaintenanceWindowSchedule),
    ScheduleTimezone: optionalKey(Schema_String),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    EndDate: optionalKey(Schema_String),
    StartDate: optionalKey(Schema_String),
    NextExecutionTime: optionalKey(Schema_String),
  }).annotate({ identifier: "MaintenanceWindowIdentity" }),
);

export type MaintenanceWindowIdentity = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly Cutoff?: typeof Schema_Number.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema_String.Type;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly EndDate?: typeof Schema_String.Type;
  readonly StartDate?: typeof Schema_String.Type;
  readonly NextExecutionTime?: typeof Schema_String.Type;
};

export const MaintenanceWindowIdentityForTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      Name: optionalKey(MaintenanceWindowName),
    }).annotate({ identifier: "MaintenanceWindowIdentityForTarget" }),
  );

export type MaintenanceWindowIdentityForTarget = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
};

export const CreateOpsItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemId: optionalKey(Schema_String),
    OpsItemArn: optionalKey(OpsItemArn),
  }),
);

export type CreateOpsItemResponse = {
  readonly OpsItemId?: typeof Schema_String.Type;
  readonly OpsItemArn?: OpsItemArn;
};

export const GetOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemId: OpsItemId,
    OpsItemArn: optionalKey(OpsItemArn),
  }),
);

export type GetOpsItemRequest = {
  readonly OpsItemId: OpsItemId;
  readonly OpsItemArn?: OpsItemArn;
};

export const CreateOpsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsMetadataArn: optionalKey(OpsMetadataArn),
  }),
);

export type CreateOpsMetadataResult = {
  readonly OpsMetadataArn?: OpsMetadataArn;
};

export const DeleteOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsMetadataArn: OpsMetadataArn,
  }),
);

export type DeleteOpsMetadataRequest = {
  readonly OpsMetadataArn: OpsMetadataArn;
};

export const GetOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsMetadataArn: OpsMetadataArn,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetOpsMetadataRequest = {
  readonly OpsMetadataArn: OpsMetadataArn;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const UpdateOpsMetadataResult = CreateOpsMetadataResult;

export type UpdateOpsMetadataResult = {
  readonly OpsMetadataArn?: OpsMetadataArn;
};

export const OpsMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(OpsMetadataResourceId),
    OpsMetadataArn: optionalKey(OpsMetadataArn),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedUser: optionalKey(Schema_String),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OpsMetadata" }),
);

export type OpsMetadata = {
  readonly ResourceId?: OpsMetadataResourceId;
  readonly OpsMetadataArn?: OpsMetadataArn;
  readonly LastModifiedDate?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: typeof Schema_String.Type;
  readonly CreationDate?: typeof Schema_Number.Type;
};

export const GetDefaultPatchBaselineRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OperatingSystem: optionalKey(OperatingSystem),
    }),
);

export type GetDefaultPatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
};

export const Patch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(PatchId),
    ReleaseDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Title: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    ContentUrl: optionalKey(Schema_String),
    Vendor: optionalKey(Schema_String),
    ProductFamily: optionalKey(Schema_String),
    Product: optionalKey(Schema_String),
    Classification: optionalKey(Schema_String),
    MsrcSeverity: optionalKey(Schema_String),
    KbNumber: optionalKey(Schema_String),
    MsrcNumber: optionalKey(Schema_String),
    Language: optionalKey(Schema_String),
    AdvisoryIds: optionalKey(Schema_Array(Schema_String)),
    BugzillaIds: optionalKey(Schema_Array(Schema_String)),
    CVEIds: optionalKey(Schema_Array(Schema_String)),
    Name: optionalKey(Schema_String),
    Epoch: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Version: optionalKey(Schema_String),
    Release: optionalKey(Schema_String),
    Arch: optionalKey(Schema_String),
    Severity: optionalKey(Schema_String),
    Repository: optionalKey(Schema_String),
  }).annotate({ identifier: "Patch" }),
);

export type Patch = {
  readonly Id?: PatchId;
  readonly ReleaseDate?: typeof Schema_Number.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ContentUrl?: typeof Schema_String.Type;
  readonly Vendor?: typeof Schema_String.Type;
  readonly ProductFamily?: typeof Schema_String.Type;
  readonly Product?: typeof Schema_String.Type;
  readonly Classification?: typeof Schema_String.Type;
  readonly MsrcSeverity?: typeof Schema_String.Type;
  readonly KbNumber?: typeof Schema_String.Type;
  readonly MsrcNumber?: typeof Schema_String.Type;
  readonly Language?: typeof Schema_String.Type;
  readonly AdvisoryIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly BugzillaIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CVEIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Name?: typeof Schema_String.Type;
  readonly Epoch?: typeof Schema_Number.Type;
  readonly Version?: typeof Schema_String.Type;
  readonly Release?: typeof Schema_String.Type;
  readonly Arch?: typeof Schema_String.Type;
  readonly Severity?: typeof Schema_String.Type;
  readonly Repository?: typeof Schema_String.Type;
};

export const CreatePatchBaselineResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineId: optionalKey(BaselineId),
  }),
);

export type CreatePatchBaselineResult = {
  readonly BaselineId?: BaselineId;
};

export const DeletePatchBaselineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineId: BaselineId,
  }),
);

export type DeletePatchBaselineRequest = {
  readonly BaselineId: BaselineId;
};

export const DeletePatchBaselineResult = CreatePatchBaselineResult;

export type DeletePatchBaselineResult = {
  readonly BaselineId?: BaselineId;
};

export const DescribeEffectivePatchesForPatchBaselineRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BaselineId: BaselineId,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeEffectivePatchesForPatchBaselineRequest = {
  readonly BaselineId: BaselineId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetDefaultPatchBaselineResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BaselineId: optionalKey(BaselineId),
      OperatingSystem: optionalKey(OperatingSystem),
    }),
);

export type GetDefaultPatchBaselineResult = {
  readonly BaselineId?: BaselineId;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineRequest = DeletePatchBaselineRequest;

export type GetPatchBaselineRequest = {
  readonly BaselineId: BaselineId;
};

export const RegisterDefaultPatchBaselineRequest = DeletePatchBaselineRequest;

export type RegisterDefaultPatchBaselineRequest = {
  readonly BaselineId: BaselineId;
};

export const RegisterDefaultPatchBaselineResult = CreatePatchBaselineResult;

export type RegisterDefaultPatchBaselineResult = {
  readonly BaselineId?: BaselineId;
};

export const PatchBaselineIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineId: optionalKey(BaselineId),
    BaselineName: optionalKey(BaselineName),
    OperatingSystem: optionalKey(OperatingSystem),
    BaselineDescription: optionalKey(BaselineDescription),
    DefaultBaseline: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PatchBaselineIdentity" }),
);

export type PatchBaselineIdentity = {
  readonly BaselineId?: BaselineId;
  readonly BaselineName?: BaselineName;
  readonly OperatingSystem?: OperatingSystem;
  readonly BaselineDescription?: BaselineDescription;
  readonly DefaultBaseline?: typeof Schema_Boolean.Type;
};

export const ResourceDataSyncAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SyncName: optionalKey(ResourceDataSyncName),
    }),
  );

export type ResourceDataSyncAlreadyExistsException = {
  readonly SyncName?: ResourceDataSyncName;
};

export const DeleteResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SyncName: ResourceDataSyncName,
      SyncType: optionalKey(ResourceDataSyncType),
    }),
);

export type DeleteResourceDataSyncRequest = {
  readonly SyncName: ResourceDataSyncName;
  readonly SyncType?: ResourceDataSyncType;
};

export const ResourceDataSyncNotFoundException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SyncName: optionalKey(ResourceDataSyncName),
      SyncType: optionalKey(ResourceDataSyncType),
      Message: optionalKey(Schema_String),
    }),
  );

export type ResourceDataSyncNotFoundException = {
  readonly SyncName?: ResourceDataSyncName;
  readonly SyncType?: ResourceDataSyncType;
  readonly Message?: typeof Schema_String.Type;
};

export const ListResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SyncType: optionalKey(ResourceDataSyncType),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
);

export type ListResourceDataSyncRequest = {
  readonly SyncType?: ResourceDataSyncType;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DeleteAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentARN),
    InstanceId: optionalKey(InstanceId),
    AssociationId: optionalKey(AssociationId),
  }),
);

export type DeleteAssociationRequest = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationId?: AssociationId;
};

export const ListAssociationVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssociationId: AssociationId,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListAssociationVersionsRequest = {
  readonly AssociationId: AssociationId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartAssociationsOnceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssociationIds: Schema_Array(AssociationId).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type StartAssociationsOnceRequest = {
  readonly AssociationIds: ReadonlyArray<AssociationId>;
};

export const InvalidItemContentException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TypeName: optionalKey(InventoryItemTypeName),
      Message: optionalKey(Schema_String),
    }),
);

export type InvalidItemContentException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema_String.Type;
};

export const ItemSizeLimitExceededException = InvalidItemContentException;

export type ItemSizeLimitExceededException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema_String.Type;
};

export const ItemContentMismatchException = InvalidItemContentException;

export type ItemContentMismatchException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema_String.Type;
};

export const UnsupportedInventoryItemContextException =
  InvalidItemContentException;

export type UnsupportedInventoryItemContextException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema_String.Type;
};

export const ResultAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: InventoryItemTypeName,
  }).annotate({ identifier: "ResultAttribute" }),
);

export type ResultAttribute = {
  readonly TypeName: InventoryItemTypeName;
};

export const DeleteInventoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: InventoryItemTypeName,
    SchemaDeleteOption: optionalKey(InventorySchemaDeleteOption),
    DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    ClientToken: optionalKey(UUID),
  }),
);

export type DeleteInventoryRequest = {
  readonly TypeName: InventoryItemTypeName;
  readonly SchemaDeleteOption?: InventorySchemaDeleteOption;
  readonly DryRun?: typeof Schema_Boolean.Type;
  readonly ClientToken?: UUID;
};

export const DescribeInventoryDeletionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeletionId: optionalKey(UUID),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
  );

export type DescribeInventoryDeletionsRequest = {
  readonly DeletionId?: UUID;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DeleteParameterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PSParameterName,
  }),
);

export type DeleteParameterRequest = {
  readonly Name: PSParameterName;
};

export const DeleteParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: Schema_Array(PSParameterName).check(isMinLength(1), isMaxLength(10)),
  }),
);

export type DeleteParametersRequest = {
  readonly Names: ReadonlyArray<PSParameterName>;
};

export const DeleteParametersResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeletedParameters: optionalKey(
      Schema_Array(PSParameterName).check(isMinLength(1), isMaxLength(10)),
    ),
    InvalidParameters: optionalKey(
      Schema_Array(PSParameterName).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type DeleteParametersResult = {
  readonly DeletedParameters?: ReadonlyArray<PSParameterName>;
  readonly InvalidParameters?: ReadonlyArray<PSParameterName>;
};

export const GetParameterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PSParameterName,
    WithDecryption: optionalKey(Schema_Boolean),
  }),
);

export type GetParameterRequest = {
  readonly Name: PSParameterName;
  readonly WithDecryption?: typeof Schema_Boolean.Type;
};

export const GetParameterHistoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PSParameterName,
    WithDecryption: optionalKey(Schema_Boolean),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetParameterHistoryRequest = {
  readonly Name: PSParameterName;
  readonly WithDecryption?: typeof Schema_Boolean.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: Schema_Array(PSParameterName).check(isMinLength(1), isMaxLength(10)),
    WithDecryption: optionalKey(Schema_Boolean),
  }),
);

export type GetParametersRequest = {
  readonly Names: ReadonlyArray<PSParameterName>;
  readonly WithDecryption?: typeof Schema_Boolean.Type;
};

export const GetResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
  }),
);

export type GetResourcePoliciesRequest = {
  readonly ResourceArn: ResourceArnString;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: ResourceArnString,
      PolicyId: Schema_String,
      PolicyHash: Schema_String,
      DeletionMode: optionalKey(DeletionMode),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly ResourceArn: ResourceArnString;
  readonly PolicyId: typeof Schema_String.Type;
  readonly PolicyHash: typeof Schema_String.Type;
  readonly DeletionMode?: DeletionMode;
};

export const DeregisterManagedInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: ManagedInstanceId,
    }),
  );

export type DeregisterManagedInstanceRequest = {
  readonly InstanceId: ManagedInstanceId;
};

export const UpdateManagedInstanceRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: ManagedInstanceId,
      IamRole: IamRole,
    }),
  );

export type UpdateManagedInstanceRoleRequest = {
  readonly InstanceId: ManagedInstanceId;
  readonly IamRole: IamRole;
};

export const DeregisterPatchBaselineForPatchGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BaselineId: BaselineId,
      PatchGroup: PatchGroup,
    }),
  );

export type DeregisterPatchBaselineForPatchGroupRequest = {
  readonly BaselineId: BaselineId;
  readonly PatchGroup: PatchGroup;
};

export const DeregisterPatchBaselineForPatchGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BaselineId: optionalKey(BaselineId),
      PatchGroup: optionalKey(PatchGroup),
    }),
  );

export type DeregisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: BaselineId;
  readonly PatchGroup?: PatchGroup;
};

export const DescribePatchGroupStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PatchGroup: PatchGroup,
    }),
);

export type DescribePatchGroupStateRequest = {
  readonly PatchGroup: PatchGroup;
};

export const GetPatchBaselineForPatchGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PatchGroup: PatchGroup,
      OperatingSystem: optionalKey(OperatingSystem),
    }),
  );

export type GetPatchBaselineForPatchGroupRequest = {
  readonly PatchGroup: PatchGroup;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineForPatchGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BaselineId: optionalKey(BaselineId),
      PatchGroup: optionalKey(PatchGroup),
      OperatingSystem: optionalKey(OperatingSystem),
    }),
  );

export type GetPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: BaselineId;
  readonly PatchGroup?: PatchGroup;
  readonly OperatingSystem?: OperatingSystem;
};

export const RegisterPatchBaselineForPatchGroupRequest =
  DeregisterPatchBaselineForPatchGroupRequest;

export type RegisterPatchBaselineForPatchGroupRequest = {
  readonly BaselineId: BaselineId;
  readonly PatchGroup: PatchGroup;
};

export const RegisterPatchBaselineForPatchGroupResult =
  DeregisterPatchBaselineForPatchGroupResult;

export type RegisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: BaselineId;
  readonly PatchGroup?: PatchGroup;
};

export const DeregisterTargetFromMaintenanceWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      WindowTargetId: MaintenanceWindowTargetId,
      Safe: optionalKey(Schema_Boolean),
    }),
  );

export type DeregisterTargetFromMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTargetId: MaintenanceWindowTargetId;
  readonly Safe?: typeof Schema_Boolean.Type;
};

export const DeregisterTargetFromMaintenanceWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      WindowTargetId: optionalKey(MaintenanceWindowTargetId),
    }),
  );

export type DeregisterTargetFromMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTargetId?: MaintenanceWindowTargetId;
};

export const RegisterTargetWithMaintenanceWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowTargetId: optionalKey(MaintenanceWindowTargetId),
    }),
  );

export type RegisterTargetWithMaintenanceWindowResult = {
  readonly WindowTargetId?: MaintenanceWindowTargetId;
};

export const DeregisterTaskFromMaintenanceWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      WindowTaskId: MaintenanceWindowTaskId,
    }),
  );

export type DeregisterTaskFromMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTaskId: MaintenanceWindowTaskId;
};

export const DeregisterTaskFromMaintenanceWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      WindowTaskId: optionalKey(MaintenanceWindowTaskId),
    }),
  );

export type DeregisterTaskFromMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
};

export const GetMaintenanceWindowTaskRequest =
  DeregisterTaskFromMaintenanceWindowRequest;

export type GetMaintenanceWindowTaskRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTaskId: MaintenanceWindowTaskId;
};

export const RegisterTaskWithMaintenanceWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowTaskId: optionalKey(MaintenanceWindowTaskId),
    }),
  );

export type RegisterTaskWithMaintenanceWindowResult = {
  readonly WindowTaskId?: MaintenanceWindowTaskId;
};

export const DescribeAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentARN),
    InstanceId: optionalKey(InstanceId),
    AssociationId: optionalKey(AssociationId),
    AssociationVersion: optionalKey(AssociationVersion),
  }),
);

export type DescribeAssociationRequest = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
};

export const InstanceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(AssociationId),
    InstanceId: optionalKey(InstanceId),
    Content: optionalKey(DocumentContent),
    AssociationVersion: optionalKey(AssociationVersion),
  }).annotate({ identifier: "InstanceAssociation" }),
);

export type InstanceAssociation = {
  readonly AssociationId?: AssociationId;
  readonly InstanceId?: InstanceId;
  readonly Content?: DocumentContent;
  readonly AssociationVersion?: AssociationVersion;
};

export const GetAutomationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomationExecutionId: AutomationExecutionId,
    }),
);

export type GetAutomationExecutionRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
};

export const StartAutomationExecutionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomationExecutionId: optionalKey(AutomationExecutionId),
    }),
);

export type StartAutomationExecutionResult = {
  readonly AutomationExecutionId?: AutomationExecutionId;
};

export const StartChangeRequestExecutionResult = StartAutomationExecutionResult;

export type StartChangeRequestExecutionResult = {
  readonly AutomationExecutionId?: AutomationExecutionId;
};

export const DescribeDocumentPermissionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: DocumentName,
      PermissionType: DocumentPermissionType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDocumentPermissionRequest = {
  readonly Name: DocumentName;
  readonly PermissionType: DocumentPermissionType;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetMaintenanceWindowExecutionTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
      TaskId: MaintenanceWindowExecutionTaskId,
    }),
  );

export type GetMaintenanceWindowExecutionTaskRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
  readonly TaskId: MaintenanceWindowExecutionTaskId;
};

export const DescribePatchPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OperatingSystem: OperatingSystem,
      Property: PatchProperty,
      PatchSet: optionalKey(PatchSet),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribePatchPropertiesRequest = {
  readonly OperatingSystem: OperatingSystem;
  readonly Property: PatchProperty;
  readonly PatchSet?: PatchSet;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetAccessTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessRequestId: AccessRequestId,
  }),
);

export type GetAccessTokenRequest = {
  readonly AccessRequestId: AccessRequestId;
};

export const StartAccessRequestResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessRequestId: optionalKey(AccessRequestId),
  }),
);

export type StartAccessRequestResponse = {
  readonly AccessRequestId?: AccessRequestId;
};

export const GetCalendarStateResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(CalendarState),
    AtTime: optionalKey(Schema_String),
    NextTransitionTime: optionalKey(Schema_String),
  }),
);

export type GetCalendarStateResponse = {
  readonly State?: CalendarState;
  readonly AtTime?: typeof Schema_String.Type;
  readonly NextTransitionTime?: typeof Schema_String.Type;
};

export const GetCommandInvocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CommandId: CommandId,
      InstanceId: InstanceId,
      PluginName: optionalKey(CommandPluginName),
    }),
);

export type GetCommandInvocationRequest = {
  readonly CommandId: CommandId;
  readonly InstanceId: InstanceId;
  readonly PluginName?: CommandPluginName;
};

export const GetConnectionStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Target: SessionTarget,
  }),
);

export type GetConnectionStatusRequest = {
  readonly Target: SessionTarget;
};

export const GetConnectionStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Target: optionalKey(SessionTarget),
      Status: optionalKey(ConnectionStatus),
    }),
);

export type GetConnectionStatusResponse = {
  readonly Target?: SessionTarget;
  readonly Status?: ConnectionStatus;
};

export const GetDeployablePatchSnapshotForInstanceResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: optionalKey(InstanceId),
      SnapshotId: optionalKey(SnapshotId),
      SnapshotDownloadUrl: optionalKey(Schema_String),
      Product: optionalKey(Schema_String),
    }),
  );

export type GetDeployablePatchSnapshotForInstanceResult = {
  readonly InstanceId?: InstanceId;
  readonly SnapshotId?: SnapshotId;
  readonly SnapshotDownloadUrl?: typeof Schema_String.Type;
  readonly Product?: typeof Schema_String.Type;
};

export const DocumentVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentName),
    DisplayName: optionalKey(DocumentDisplayName),
    DocumentVersion: optionalKey(DocumentVersion),
    VersionName: optionalKey(DocumentVersionName),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IsDefaultVersion: optionalKey(Schema_Boolean.annotate({ default: false })),
    DocumentFormat: optionalKey(DocumentFormat),
    Status: optionalKey(DocumentStatus),
    StatusInformation: optionalKey(Schema_String),
    ReviewStatus: optionalKey(ReviewStatus),
    CloudProviders: optionalKey(
      Schema_Array(CloudProvider).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "DocumentVersionInfo" }),
);

export type DocumentVersionInfo = {
  readonly Name?: DocumentName;
  readonly DisplayName?: DocumentDisplayName;
  readonly DocumentVersion?: DocumentVersion;
  readonly VersionName?: DocumentVersionName;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly IsDefaultVersion?: typeof Schema_Boolean.Type;
  readonly DocumentFormat?: DocumentFormat;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: typeof Schema_String.Type;
  readonly ReviewStatus?: ReviewStatus;
  readonly CloudProviders?: ReadonlyArray<CloudProvider>;
};

export const GetExecutionPreviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutionPreviewId: ExecutionPreviewId,
  }),
);

export type GetExecutionPreviewRequest = {
  readonly ExecutionPreviewId: ExecutionPreviewId;
};

export const StartExecutionPreviewResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExecutionPreviewId: optionalKey(ExecutionPreviewId),
    }),
);

export type StartExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: ExecutionPreviewId;
};

export const GetInventorySchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: optionalKey(InventoryItemTypeNameFilter),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    Aggregator: optionalKey(Schema_Boolean.annotate({ default: false })),
    SubType: optionalKey(Schema_Boolean),
  }),
);

export type GetInventorySchemaRequest = {
  readonly TypeName?: InventoryItemTypeNameFilter;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly Aggregator?: typeof Schema_Boolean.Type;
  readonly SubType?: typeof Schema_Boolean.Type;
};

export const GetMaintenanceWindowExecutionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
      TaskIds: optionalKey(Schema_Array(MaintenanceWindowExecutionTaskId)),
      Status: optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: optionalKey(MaintenanceWindowExecutionStatusDetails),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskIds?: ReadonlyArray<MaintenanceWindowExecutionTaskId>;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const MaintenanceWindowExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowId: optionalKey(MaintenanceWindowId),
    WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
    Status: optionalKey(MaintenanceWindowExecutionStatus),
    StatusDetails: optionalKey(MaintenanceWindowExecutionStatusDetails),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MaintenanceWindowExecution" }),
);

export type MaintenanceWindowExecution = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const GetMaintenanceWindowExecutionTaskInvocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
      TaskId: MaintenanceWindowExecutionTaskId,
      InvocationId: MaintenanceWindowExecutionTaskInvocationId,
    }),
  );

export type GetMaintenanceWindowExecutionTaskInvocationRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
  readonly TaskId: MaintenanceWindowExecutionTaskId;
  readonly InvocationId: MaintenanceWindowExecutionTaskInvocationId;
};

export const GetMaintenanceWindowExecutionTaskInvocationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: optionalKey(MaintenanceWindowExecutionTaskId),
      InvocationId: optionalKey(MaintenanceWindowExecutionTaskInvocationId),
      ExecutionId: optionalKey(Schema_String),
      TaskType: optionalKey(MaintenanceWindowTaskType),
      Parameters: optionalKey(Schema_String.annotate({ format: "password" })),
      Status: optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: optionalKey(MaintenanceWindowExecutionStatusDetails),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OwnerInformation: optionalKey(OwnerInformation),
      WindowTargetId: optionalKey(MaintenanceWindowTaskTargetId),
    }),
  );

export type GetMaintenanceWindowExecutionTaskInvocationResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly InvocationId?: MaintenanceWindowExecutionTaskInvocationId;
  readonly ExecutionId?: typeof Schema_String.Type;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: typeof Schema_String.Type;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly OwnerInformation?: OwnerInformation;
  readonly WindowTargetId?: MaintenanceWindowTaskTargetId;
};

export const MaintenanceWindowExecutionTaskInvocationIdentity =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: optionalKey(MaintenanceWindowExecutionTaskId),
      InvocationId: optionalKey(MaintenanceWindowExecutionTaskInvocationId),
      ExecutionId: optionalKey(Schema_String),
      TaskType: optionalKey(MaintenanceWindowTaskType),
      Parameters: optionalKey(Schema_String.annotate({ format: "password" })),
      Status: optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: optionalKey(MaintenanceWindowExecutionStatusDetails),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OwnerInformation: optionalKey(OwnerInformation),
      WindowTargetId: optionalKey(MaintenanceWindowTaskTargetId),
    }).annotate({
      identifier: "MaintenanceWindowExecutionTaskInvocationIdentity",
    }),
  );

export type MaintenanceWindowExecutionTaskInvocationIdentity = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly InvocationId?: MaintenanceWindowExecutionTaskInvocationId;
  readonly ExecutionId?: typeof Schema_String.Type;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: typeof Schema_String.Type;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly OwnerInformation?: OwnerInformation;
  readonly WindowTargetId?: MaintenanceWindowTaskTargetId;
};

export const GetServiceSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SettingId: ServiceSettingId,
  }),
);

export type GetServiceSettingRequest = {
  readonly SettingId: ServiceSettingId;
};

export const ResetServiceSettingRequest = GetServiceSettingRequest;

export type ResetServiceSettingRequest = {
  readonly SettingId: ServiceSettingId;
};

export const LabelParameterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: PSParameterName,
      ParameterVersion: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      Labels: Schema_Array(ParameterLabel).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type LabelParameterVersionRequest = {
  readonly Name: PSParameterName;
  readonly ParameterVersion?: typeof Schema_Number.Type;
  readonly Labels: ReadonlyArray<ParameterLabel>;
};

export const LabelParameterVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InvalidLabels: optionalKey(
        Schema_Array(ParameterLabel).check(isMinLength(1), isMaxLength(10)),
      ),
      ParameterVersion: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
    }),
);

export type LabelParameterVersionResult = {
  readonly InvalidLabels?: ReadonlyArray<ParameterLabel>;
  readonly ParameterVersion?: typeof Schema_Number.Type;
};

export const UnlabelParameterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: PSParameterName,
      ParameterVersion: Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
      ),
      Labels: Schema_Array(ParameterLabel).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type UnlabelParameterVersionRequest = {
  readonly Name: PSParameterName;
  readonly ParameterVersion: typeof Schema_Number.Type;
  readonly Labels: ReadonlyArray<ParameterLabel>;
};

export const UnlabelParameterVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RemovedLabels: optionalKey(
        Schema_Array(ParameterLabel).check(isMinLength(1), isMaxLength(10)),
      ),
      InvalidLabels: optionalKey(
        Schema_Array(ParameterLabel).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
);

export type UnlabelParameterVersionResult = {
  readonly RemovedLabels?: ReadonlyArray<ParameterLabel>;
  readonly InvalidLabels?: ReadonlyArray<ParameterLabel>;
};

export const ListDocumentMetadataHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: DocumentName,
      DocumentVersion: optionalKey(DocumentVersion),
      Metadata: DocumentMetadataEnum,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
  );

export type ListDocumentMetadataHistoryRequest = {
  readonly Name: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Metadata: DocumentMetadataEnum;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const InventoryDeletionSummaryItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Version: optionalKey(InventoryItemSchemaVersion),
      Count: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      RemainingCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "InventoryDeletionSummaryItem" }),
);

export type InventoryDeletionSummaryItem = {
  readonly Version?: InventoryItemSchemaVersion;
  readonly Count?: typeof Schema_Number.Type;
  readonly RemainingCount?: typeof Schema_Number.Type;
};

export const ModifyDocumentPermissionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: DocumentName,
      PermissionType: DocumentPermissionType,
      AccountIdsToAdd: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
      ),
      AccountIdsToRemove: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
      ),
      SharedDocumentVersion: optionalKey(SharedDocumentVersion),
    }),
);

export type ModifyDocumentPermissionRequest = {
  readonly Name: DocumentName;
  readonly PermissionType: DocumentPermissionType;
  readonly AccountIdsToAdd?: ReadonlyArray<AccountId>;
  readonly AccountIdsToRemove?: ReadonlyArray<AccountId>;
  readonly SharedDocumentVersion?: SharedDocumentVersion;
};

export const AccountSharingInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(AccountId),
    SharedDocumentVersion: optionalKey(SharedDocumentVersion),
  }).annotate({ identifier: "AccountSharingInfo" }),
);

export type AccountSharingInfo = {
  readonly AccountId?: AccountId;
  readonly SharedDocumentVersion?: SharedDocumentVersion;
};

export const PutParameterResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Version: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Tier: optionalKey(ParameterTier),
  }),
);

export type PutParameterResult = {
  readonly Version?: typeof Schema_Number.Type;
  readonly Tier?: ParameterTier;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    Policy: Policy,
    PolicyId: optionalKey(Schema_String),
    PolicyHash: optionalKey(Schema_String),
  }),
);

export type PutResourcePolicyRequest = {
  readonly ResourceArn: ResourceArnString;
  readonly Policy: Policy;
  readonly PolicyId?: typeof Schema_String.Type;
  readonly PolicyHash?: typeof Schema_String.Type;
};

export const GetResourcePoliciesResponseEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyId: optionalKey(Schema_String),
      PolicyHash: optionalKey(Schema_String),
      Policy: optionalKey(Policy),
    }).annotate({ identifier: "GetResourcePoliciesResponseEntry" }),
  );

export type GetResourcePoliciesResponseEntry = {
  readonly PolicyId?: typeof Schema_String.Type;
  readonly PolicyHash?: typeof Schema_String.Type;
  readonly Policy?: Policy;
};

export const RegisterDefaultHostManagementConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PermissionModel: DHMCPermissionModel,
      RoleArn: optionalKey(DHMCRoleArn),
      Overwrite: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
  );

export type RegisterDefaultHostManagementConfigurationRequest = {
  readonly PermissionModel: DHMCPermissionModel;
  readonly RoleArn?: DHMCRoleArn;
  readonly Overwrite?: typeof Schema_Boolean.Type;
};

export const RegisterDefaultHostManagementConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleArn: optionalKey(DHMCRoleArn),
    }),
  );

export type RegisterDefaultHostManagementConfigurationResult = {
  readonly RoleArn?: DHMCRoleArn;
};

export const RemoveTagsFromResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: ResourceTypeForTagging,
      ResourceId: Schema_String,
      TagKeys: Schema_Array(TagKey),
    }),
);

export type RemoveTagsFromResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const ResumeSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: SessionId,
  }),
);

export type ResumeSessionRequest = {
  readonly SessionId: SessionId;
};

export const TerminateSessionRequest = ResumeSessionRequest;

export type TerminateSessionRequest = {
  readonly SessionId: SessionId;
};

export const TerminateSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(SessionId),
  }),
);

export type TerminateSessionResponse = {
  readonly SessionId?: SessionId;
};

export const ResumeSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(SessionId),
    TokenValue: optionalKey(TokenValue),
    StreamUrl: optionalKey(Schema_String),
  }),
);

export type ResumeSessionResponse = {
  readonly SessionId?: SessionId;
  readonly TokenValue?: TokenValue;
  readonly StreamUrl?: typeof Schema_String.Type;
};

export const StartSessionResponse = ResumeSessionResponse;

export type StartSessionResponse = {
  readonly SessionId?: SessionId;
  readonly TokenValue?: TokenValue;
  readonly StreamUrl?: typeof Schema_String.Type;
};

export const LoggingInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketName: S3BucketName,
    S3KeyPrefix: optionalKey(S3KeyPrefix),
    S3Region: S3Region,
  }).annotate({ identifier: "LoggingInfo" }),
);

export type LoggingInfo = {
  readonly S3BucketName: S3BucketName;
  readonly S3KeyPrefix?: S3KeyPrefix;
  readonly S3Region: S3Region;
};

export const S3OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputS3Region: optionalKey(S3Region),
    OutputS3BucketName: optionalKey(S3BucketName),
    OutputS3KeyPrefix: optionalKey(S3KeyPrefix),
  }).annotate({ identifier: "S3OutputLocation" }),
);

export type S3OutputLocation = {
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
};

export const StopAutomationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomationExecutionId: AutomationExecutionId,
      Type: optionalKey(StopType),
    }),
);

export type StopAutomationExecutionRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
  readonly Type?: StopType;
};

export const UpdateDocumentDefaultVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: DocumentName,
      DocumentVersion: DocumentVersionNumber,
    }),
  );

export type UpdateDocumentDefaultVersionRequest = {
  readonly Name: DocumentName;
  readonly DocumentVersion: DocumentVersionNumber;
};

export const UpdateServiceSettingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SettingId: ServiceSettingId,
      SettingValue: ServiceSettingValue,
    }),
);

export type UpdateServiceSettingRequest = {
  readonly SettingId: ServiceSettingId;
  readonly SettingValue: ServiceSettingValue;
};

export const ServiceSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SettingId: optionalKey(ServiceSettingId),
    SettingValue: optionalKey(ServiceSettingValue),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedUser: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceSetting" }),
);

export type ServiceSetting = {
  readonly SettingId?: ServiceSettingId;
  readonly SettingValue?: ServiceSettingValue;
  readonly LastModifiedDate?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: typeof Schema_String.Type;
  readonly ARN?: typeof Schema_String.Type;
  readonly Status?: typeof Schema_String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const RegistrationMetadataItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: RegistrationMetadataKey,
    Value: RegistrationMetadataValue,
  }).annotate({ identifier: "RegistrationMetadataItem" }),
);

export type RegistrationMetadataItem = {
  readonly Key: RegistrationMetadataKey;
  readonly Value: RegistrationMetadataValue;
};

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TargetKey),
    Values: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
    ),
  }).annotate({ identifier: "Target" }),
);

export type Target = {
  readonly Key?: TargetKey;
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TargetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(TargetMapValue).check(isMinLength(0), isMaxLength(25)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    ).annotate({
      identifier: "TargetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TargetMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<TargetMapValue>>
>;

export const DocumentRequires = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DocumentARN,
    Version: optionalKey(DocumentVersion),
    RequireType: optionalKey(RequireType),
    VersionName: optionalKey(DocumentVersionName),
  }).annotate({ identifier: "DocumentRequires" }),
);

export type DocumentRequires = {
  readonly Name: DocumentARN;
  readonly Version?: DocumentVersion;
  readonly RequireType?: RequireType;
  readonly VersionName?: DocumentVersionName;
};

export const AttachmentsSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(AttachmentsSourceKey),
    Values: optionalKey(
      Schema_Array(AttachmentsSourceValue).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
    Name: optionalKey(AttachmentIdentifier),
  }).annotate({ identifier: "AttachmentsSource" }),
);

export type AttachmentsSource = {
  readonly Key?: AttachmentsSourceKey;
  readonly Values?: ReadonlyArray<AttachmentsSourceValue>;
  readonly Name?: AttachmentIdentifier;
};

export const PatchSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PatchSourceName,
    Products: Schema_Array(PatchSourceProduct).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    Configuration: PatchSourceConfiguration,
  }).annotate({ identifier: "PatchSource" }),
);

export type PatchSource = {
  readonly Name: PatchSourceName;
  readonly Products: ReadonlyArray<PatchSourceProduct>;
  readonly Configuration: PatchSourceConfiguration;
};

export const DescribeActivationsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterKey: optionalKey(DescribeActivationsFilterKeys),
    FilterValues: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "DescribeActivationsFilter" }),
);

export type DescribeActivationsFilter = {
  readonly FilterKey?: DescribeActivationsFilterKeys;
  readonly FilterValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AssociationExecutionTargetsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: AssociationExecutionTargetsFilterKey,
      Value: AssociationExecutionTargetsFilterValue,
    }).annotate({ identifier: "AssociationExecutionTargetsFilter" }),
  );

export type AssociationExecutionTargetsFilter = {
  readonly Key: AssociationExecutionTargetsFilterKey;
  readonly Value: AssociationExecutionTargetsFilterValue;
};

export const AssociationExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: AssociationExecutionFilterKey,
    Value: AssociationExecutionFilterValue,
    Type: AssociationFilterOperatorType,
  }).annotate({ identifier: "AssociationExecutionFilter" }),
);

export type AssociationExecutionFilter = {
  readonly Key: AssociationExecutionFilterKey;
  readonly Value: AssociationExecutionFilterValue;
  readonly Type: AssociationFilterOperatorType;
};

export const AutomationExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: AutomationExecutionFilterKey,
    Values: Schema_Array(AutomationExecutionFilterValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "AutomationExecutionFilter" }),
);

export type AutomationExecutionFilter = {
  readonly Key: AutomationExecutionFilterKey;
  readonly Values: ReadonlyArray<AutomationExecutionFilterValue>;
};

export const StepExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: StepExecutionFilterKey,
    Values: Schema_Array(StepExecutionFilterValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "StepExecutionFilter" }),
);

export type StepExecutionFilter = {
  readonly Key: StepExecutionFilterKey;
  readonly Values: ReadonlyArray<StepExecutionFilterValue>;
};

export const ParentStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StepExecutionId: optionalKey(Schema_String),
    StepName: optionalKey(Schema_String),
    Action: optionalKey(AutomationActionName),
    Iteration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    IteratorValue: optionalKey(Schema_String),
  }).annotate({ identifier: "ParentStepDetails" }),
);

export type ParentStepDetails = {
  readonly StepExecutionId?: typeof Schema_String.Type;
  readonly StepName?: typeof Schema_String.Type;
  readonly Action?: AutomationActionName;
  readonly Iteration?: typeof Schema_Number.Type;
  readonly IteratorValue?: typeof Schema_String.Type;
};

export const PatchOrchestratorFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(PatchOrchestratorFilterKey),
    Values: optionalKey(Schema_Array(PatchOrchestratorFilterValue)),
  }).annotate({ identifier: "PatchOrchestratorFilter" }),
);

export type PatchOrchestratorFilter = {
  readonly Key?: PatchOrchestratorFilterKey;
  readonly Values?: ReadonlyArray<PatchOrchestratorFilterValue>;
};

export const InstanceInformationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: InstanceInformationFilterKey,
    valueSet: Schema_Array(InstanceInformationFilterValue).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "InstanceInformationFilter" }),
);

export type InstanceInformationFilter = {
  readonly key: InstanceInformationFilterKey;
  readonly valueSet: ReadonlyArray<InstanceInformationFilterValue>;
};

export const InstanceInformationStringFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: InstanceInformationStringFilterKey,
      Values: Schema_Array(InstanceInformationFilterValue).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }).annotate({ identifier: "InstanceInformationStringFilter" }),
);

export type InstanceInformationStringFilter = {
  readonly Key: InstanceInformationStringFilterKey;
  readonly Values: ReadonlyArray<InstanceInformationFilterValue>;
};

export const InstancePatchState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: InstanceId,
    PatchGroup: PatchGroup,
    BaselineId: BaselineId,
    SnapshotId: optionalKey(SnapshotId),
    InstallOverrideList: optionalKey(InstallOverrideList),
    OwnerInformation: optionalKey(OwnerInformation),
    InstalledCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    InstalledOtherCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    InstalledPendingRebootCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    InstalledRejectedCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    MissingCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    FailedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    UnreportedNotApplicableCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NotApplicableCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    AvailableSecurityUpdateCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    OperationStartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    OperationEndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Operation: PatchOperationType,
    LastNoRebootInstallOperationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RebootOption: optionalKey(RebootOption),
    CriticalNonCompliantCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    SecurityNonCompliantCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    OtherNonCompliantCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "InstancePatchState" }),
);

export type InstancePatchState = {
  readonly InstanceId: InstanceId;
  readonly PatchGroup: PatchGroup;
  readonly BaselineId: BaselineId;
  readonly SnapshotId?: SnapshotId;
  readonly InstallOverrideList?: InstallOverrideList;
  readonly OwnerInformation?: OwnerInformation;
  readonly InstalledCount?: typeof Schema_Number.Type;
  readonly InstalledOtherCount?: typeof Schema_Number.Type;
  readonly InstalledPendingRebootCount?: typeof Schema_Number.Type;
  readonly InstalledRejectedCount?: typeof Schema_Number.Type;
  readonly MissingCount?: typeof Schema_Number.Type;
  readonly FailedCount?: typeof Schema_Number.Type;
  readonly UnreportedNotApplicableCount?: typeof Schema_Number.Type;
  readonly NotApplicableCount?: typeof Schema_Number.Type;
  readonly AvailableSecurityUpdateCount?: typeof Schema_Number.Type;
  readonly OperationStartTime: typeof Schema_Number.Type;
  readonly OperationEndTime: typeof Schema_Number.Type;
  readonly Operation: PatchOperationType;
  readonly LastNoRebootInstallOperationTime?: typeof Schema_Number.Type;
  readonly RebootOption?: RebootOption;
  readonly CriticalNonCompliantCount?: typeof Schema_Number.Type;
  readonly SecurityNonCompliantCount?: typeof Schema_Number.Type;
  readonly OtherNonCompliantCount?: typeof Schema_Number.Type;
};

export const InstancePatchStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: InstancePatchStateFilterKey,
    Values: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(1)),
    Type: InstancePatchStateOperatorType,
  }).annotate({ identifier: "InstancePatchStateFilter" }),
);

export type InstancePatchStateFilter = {
  readonly Key: InstancePatchStateFilterKey;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly Type: InstancePatchStateOperatorType;
};

export const PatchComplianceData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: Schema_String,
    KBId: Schema_String,
    Classification: Schema_String,
    Severity: Schema_String,
    State: PatchComplianceDataState,
    InstalledTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    CVEIds: optionalKey(Schema_String),
  }).annotate({ identifier: "PatchComplianceData" }),
);

export type PatchComplianceData = {
  readonly Title: typeof Schema_String.Type;
  readonly KBId: typeof Schema_String.Type;
  readonly Classification: typeof Schema_String.Type;
  readonly Severity: typeof Schema_String.Type;
  readonly State: PatchComplianceDataState;
  readonly InstalledTime: typeof Schema_Number.Type;
  readonly CVEIds?: typeof Schema_String.Type;
};

export const InstancePropertyFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: InstancePropertyFilterKey,
    valueSet: Schema_Array(InstancePropertyFilterValue).check(
      isMinLength(1),
      isMaxLength(40),
    ),
  }).annotate({ identifier: "InstancePropertyFilter" }),
);

export type InstancePropertyFilter = {
  readonly key: InstancePropertyFilterKey;
  readonly valueSet: ReadonlyArray<InstancePropertyFilterValue>;
};

export const InstancePropertyStringFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: InstancePropertyStringFilterKey,
      Values: Schema_Array(InstancePropertyFilterValue).check(
        isMinLength(1),
        isMaxLength(40),
      ),
      Operator: optionalKey(InstancePropertyFilterOperator),
    }).annotate({ identifier: "InstancePropertyStringFilter" }),
);

export type InstancePropertyStringFilter = {
  readonly Key: InstancePropertyStringFilterKey;
  readonly Values: ReadonlyArray<InstancePropertyFilterValue>;
  readonly Operator?: InstancePropertyFilterOperator;
};

export const MaintenanceWindowFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(MaintenanceWindowFilterKey),
    Values: optionalKey(Schema_Array(MaintenanceWindowFilterValue)),
  }).annotate({ identifier: "MaintenanceWindowFilter" }),
);

export type MaintenanceWindowFilter = {
  readonly Key?: MaintenanceWindowFilterKey;
  readonly Values?: ReadonlyArray<MaintenanceWindowFilterValue>;
};

export const OpsItemFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: OpsItemFilterKey,
    Values: Schema_Array(Schema_String),
    Operator: OpsItemFilterOperator,
  }).annotate({ identifier: "OpsItemFilter" }),
);

export type OpsItemFilter = {
  readonly Key: OpsItemFilterKey;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly Operator: OpsItemFilterOperator;
};

export const ParametersFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ParametersFilterKey,
    Values: Schema_Array(ParametersFilterValue).check(
      isMinLength(1),
      isMaxLength(50),
    ),
  }).annotate({ identifier: "ParametersFilter" }),
);

export type ParametersFilter = {
  readonly Key: ParametersFilterKey;
  readonly Values: ReadonlyArray<ParametersFilterValue>;
};

export const ParameterStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ParameterStringFilterKey,
    Option: optionalKey(ParameterStringQueryOption),
    Values: optionalKey(
      Schema_Array(ParameterStringFilterValue).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "ParameterStringFilter" }),
);

export type ParameterStringFilter = {
  readonly Key: ParameterStringFilterKey;
  readonly Option?: ParameterStringQueryOption;
  readonly Values?: ReadonlyArray<ParameterStringFilterValue>;
};

export const ParameterMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(PSParameterName),
    ARN: optionalKey(Schema_String),
    Type: optionalKey(ParameterType),
    KeyId: optionalKey(ParameterKeyId),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedUser: optionalKey(Schema_String),
    Description: optionalKey(ParameterDescription),
    AllowedPattern: optionalKey(AllowedPattern),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Tier: optionalKey(ParameterTier),
    Policies: optionalKey(Schema_Array(ParameterInlinePolicy)),
    DataType: optionalKey(ParameterDataType),
  }).annotate({ identifier: "ParameterMetadata" }),
);

export type ParameterMetadata = {
  readonly Name?: PSParameterName;
  readonly ARN?: typeof Schema_String.Type;
  readonly Type?: ParameterType;
  readonly KeyId?: ParameterKeyId;
  readonly LastModifiedDate?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: typeof Schema_String.Type;
  readonly Description?: ParameterDescription;
  readonly AllowedPattern?: AllowedPattern;
  readonly Version?: typeof Schema_Number.Type;
  readonly Tier?: ParameterTier;
  readonly Policies?: ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: ParameterDataType;
};

export const ParameterHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(PSParameterName),
    Type: optionalKey(ParameterType),
    KeyId: optionalKey(ParameterKeyId),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedUser: optionalKey(Schema_String),
    Description: optionalKey(ParameterDescription),
    Value: optionalKey(Schema_String.annotate({ format: "password" })),
    AllowedPattern: optionalKey(AllowedPattern),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Labels: optionalKey(
      Schema_Array(ParameterLabel).check(isMinLength(1), isMaxLength(10)),
    ),
    Tier: optionalKey(ParameterTier),
    Policies: optionalKey(Schema_Array(ParameterInlinePolicy)),
    DataType: optionalKey(ParameterDataType),
  }).annotate({ identifier: "ParameterHistory" }),
);

export type ParameterHistory = {
  readonly Name?: PSParameterName;
  readonly Type?: ParameterType;
  readonly KeyId?: ParameterKeyId;
  readonly LastModifiedDate?: typeof Schema_Number.Type;
  readonly LastModifiedUser?: typeof Schema_String.Type;
  readonly Description?: ParameterDescription;
  readonly Value?: typeof Schema_String.Type;
  readonly AllowedPattern?: AllowedPattern;
  readonly Version?: typeof Schema_Number.Type;
  readonly Labels?: ReadonlyArray<ParameterLabel>;
  readonly Tier?: ParameterTier;
  readonly Policies?: ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: ParameterDataType;
};

export const PatchPropertyEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "PatchPropertyEntry",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PatchPropertyEntry = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const InventoryItemEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "InventoryItemEntry",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InventoryItemEntry = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const NodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(3).annotate({ expected: "a value with at most 3 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "NodeSummary",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NodeSummary = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const ComplianceItemDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "ComplianceItemDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComplianceItemDetails = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const InventoryItemContentContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, AttributeValue).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).annotate({
        identifier: "InventoryItemContentContext",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type InventoryItemContentContext = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const OpsEntityItemEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "OpsEntityItemEntry",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsEntityItemEntry = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const SessionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: SessionFilterKey,
    value: SessionFilterValue,
  }).annotate({ identifier: "SessionFilter" }),
);

export type SessionFilter = {
  readonly key: SessionFilterKey;
  readonly value: SessionFilterValue;
};

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKeyId: AccessKeyIdType,
    SecretAccessKey: Schema_String.annotate({ format: "password" }),
    SessionToken: Schema_String.annotate({ format: "password" }),
    ExpirationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Credentials" }),
);

export type Credentials = {
  readonly AccessKeyId: AccessKeyIdType;
  readonly SecretAccessKey: typeof Schema_String.Type;
  readonly SessionToken: typeof Schema_String.Type;
  readonly ExpirationTime: typeof Schema_Number.Type;
};

export const CloudWatchOutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogGroupName: optionalKey(CloudWatchLogGroupName),
    CloudWatchOutputEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "CloudWatchOutputConfig" }),
);

export type CloudWatchOutputConfig = {
  readonly CloudWatchLogGroupName?: CloudWatchLogGroupName;
  readonly CloudWatchOutputEnabled?: typeof Schema_Boolean.Type;
};

export const AttachmentInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(AttachmentName),
  }).annotate({ identifier: "AttachmentInformation" }),
);

export type AttachmentInformation = {
  readonly Name?: AttachmentName;
};

export const AttachmentContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(AttachmentName),
    Size: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Hash: optionalKey(AttachmentHash),
    HashType: optionalKey(AttachmentHashType),
    Url: optionalKey(Schema_String),
  }).annotate({ identifier: "AttachmentContent" }),
);

export type AttachmentContent = {
  readonly Name?: AttachmentName;
  readonly Size?: typeof Schema_Number.Type;
  readonly Hash?: AttachmentHash;
  readonly HashType?: AttachmentHashType;
  readonly Url?: typeof Schema_String.Type;
};

export const InventoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: InventoryFilterKey,
    Values: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(40)),
    Type: optionalKey(InventoryQueryOperatorType),
  }).annotate({ identifier: "InventoryFilter" }),
);

export type InventoryFilter = {
  readonly Key: InventoryFilterKey;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly Type?: InventoryQueryOperatorType;
};

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AlarmName,
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = {
  readonly Name: AlarmName;
};

export const AlarmStateInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: AlarmName,
    State: ExternalAlarmState,
  }).annotate({ identifier: "AlarmStateInformation" }),
);

export type AlarmStateInformation = {
  readonly Name: AlarmName;
  readonly State: ExternalAlarmState;
};

export const OpsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: OpsFilterKey,
    Values: Schema_Array(OpsFilterValue).check(isMinLength(1), isMaxLength(40)),
    Type: optionalKey(OpsFilterOperatorType),
  }).annotate({ identifier: "OpsFilter" }),
);

export type OpsFilter = {
  readonly Key: OpsFilterKey;
  readonly Values: ReadonlyArray<OpsFilterValue>;
  readonly Type?: OpsFilterOperatorType;
};

export const OpsResultAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: OpsDataTypeName,
  }).annotate({ identifier: "OpsResultAttribute" }),
);

export type OpsResultAttribute = {
  readonly TypeName: OpsDataTypeName;
};

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(PSParameterName),
    Type: optionalKey(ParameterType),
    Value: optionalKey(Schema_String.annotate({ format: "password" })),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    Selector: optionalKey(PSParameterSelector),
    SourceResult: optionalKey(Schema_String),
    LastModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ARN: optionalKey(Schema_String),
    DataType: optionalKey(ParameterDataType),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = {
  readonly Name?: PSParameterName;
  readonly Type?: ParameterType;
  readonly Value?: typeof Schema_String.Type;
  readonly Version?: typeof Schema_Number.Type;
  readonly Selector?: PSParameterSelector;
  readonly SourceResult?: typeof Schema_String.Type;
  readonly LastModifiedDate?: typeof Schema_Number.Type;
  readonly ARN?: typeof Schema_String.Type;
  readonly DataType?: ParameterDataType;
};

export const AssociationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: AssociationFilterKey,
    value: AssociationFilterValue,
  }).annotate({ identifier: "AssociationFilter" }),
);

export type AssociationFilter = {
  readonly key: AssociationFilterKey;
  readonly value: AssociationFilterValue;
};

export const CloudConnectorFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterKey: optionalKey(CloudConnectorFilterKey),
    FilterValues: optionalKey(
      Schema_Array(CloudConnectorFilterValue).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "CloudConnectorFilter" }),
);

export type CloudConnectorFilter = {
  readonly FilterKey?: CloudConnectorFilterKey;
  readonly FilterValues?: ReadonlyArray<CloudConnectorFilterValue>;
};

export const CloudConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudConnectorId: optionalKey(CloudConnectorId),
    DisplayName: optionalKey(DisplayName),
    Description: optionalKey(CloudConnectorDescription),
    RoleArn: optionalKey(CloudConnectorIamRoleArn),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Provider: optionalKey(Provider),
    ConfigConnectorArn: optionalKey(ConfigConnectorArn),
  }).annotate({ identifier: "CloudConnectorSummary" }),
);

export type CloudConnectorSummary = {
  readonly CloudConnectorId?: CloudConnectorId;
  readonly DisplayName?: DisplayName;
  readonly Description?: CloudConnectorDescription;
  readonly RoleArn?: CloudConnectorIamRoleArn;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Provider?: Provider;
  readonly ConfigConnectorArn?: ConfigConnectorArn;
};

export const CommandFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: CommandFilterKey,
    value: CommandFilterValue,
  }).annotate({ identifier: "CommandFilter" }),
);

export type CommandFilter = {
  readonly key: CommandFilterKey;
  readonly value: CommandFilterValue;
};

export const ComplianceStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(ComplianceStringFilterKey),
    Values: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
    ),
    Type: optionalKey(ComplianceQueryOperatorType),
  }).annotate({ identifier: "ComplianceStringFilter" }),
);

export type ComplianceStringFilter = {
  readonly Key?: ComplianceStringFilterKey;
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Type?: ComplianceQueryOperatorType;
};

export const DocumentFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: DocumentFilterKey,
    value: DocumentFilterValue,
  }).annotate({ identifier: "DocumentFilter" }),
);

export type DocumentFilter = {
  readonly key: DocumentFilterKey;
  readonly value: DocumentFilterValue;
};

export const DocumentKeyValuesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(DocumentKeyValuesFilterKey),
    Values: optionalKey(Schema_Array(DocumentKeyValuesFilterValue)),
  }).annotate({ identifier: "DocumentKeyValuesFilter" }),
);

export type DocumentKeyValuesFilter = {
  readonly Key?: DocumentKeyValuesFilterKey;
  readonly Values?: ReadonlyArray<DocumentKeyValuesFilterValue>;
};

export const NodeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: NodeFilterKey,
    Values: Schema_Array(NodeFilterValue).check(isMinLength(1), isMaxLength(5)),
    Type: optionalKey(NodeFilterOperatorType),
  }).annotate({ identifier: "NodeFilter" }),
);

export type NodeFilter = {
  readonly Key: NodeFilterKey;
  readonly Values: ReadonlyArray<NodeFilterValue>;
  readonly Type?: NodeFilterOperatorType;
};

export const NodeAggregator: Codec<NodeAggregator> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregatorType: NodeAggregatorType,
      TypeName: NodeTypeName,
      AttributeName: NodeAttributeName,
      Aggregators: optionalKey(
        Schema_Array(
          suspend((): Codec<NodeAggregator> => NodeAggregator),
        ).check(isMinLength(1), isMaxLength(2)),
      ),
    }).annotate({ identifier: "NodeAggregator" }),
  );

export type NodeAggregator = {
  readonly AggregatorType: NodeAggregatorType;
  readonly TypeName: NodeTypeName;
  readonly AttributeName: NodeAttributeName;
  readonly Aggregators?: ReadonlyArray<NodeAggregator>;
};

export const OpsItemEventFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: OpsItemEventFilterKey,
    Values: Schema_Array(OpsItemEventFilterValue),
    Operator: OpsItemEventFilterOperator,
  }).annotate({ identifier: "OpsItemEventFilter" }),
);

export type OpsItemEventFilter = {
  readonly Key: OpsItemEventFilterKey;
  readonly Values: ReadonlyArray<OpsItemEventFilterValue>;
  readonly Operator: OpsItemEventFilterOperator;
};

export const OpsItemEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemId: optionalKey(Schema_String),
    EventId: optionalKey(Schema_String),
    Source: optionalKey(Schema_String),
    DetailType: optionalKey(Schema_String),
    Detail: optionalKey(Schema_String),
    CreatedBy: optionalKey(OpsItemIdentity),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OpsItemEventSummary" }),
);

export type OpsItemEventSummary = {
  readonly OpsItemId?: typeof Schema_String.Type;
  readonly EventId?: typeof Schema_String.Type;
  readonly Source?: typeof Schema_String.Type;
  readonly DetailType?: typeof Schema_String.Type;
  readonly Detail?: typeof Schema_String.Type;
  readonly CreatedBy?: OpsItemIdentity;
  readonly CreatedTime?: typeof Schema_Number.Type;
};

export const OpsItemRelatedItemSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemId: optionalKey(OpsItemId),
    AssociationId: optionalKey(Schema_String),
    ResourceType: optionalKey(Schema_String),
    AssociationType: optionalKey(Schema_String),
    ResourceUri: optionalKey(Schema_String),
    CreatedBy: optionalKey(OpsItemIdentity),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(OpsItemIdentity),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OpsItemRelatedItemSummary" }),
);

export type OpsItemRelatedItemSummary = {
  readonly OpsItemId?: OpsItemId;
  readonly AssociationId?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly AssociationType?: typeof Schema_String.Type;
  readonly ResourceUri?: typeof Schema_String.Type;
  readonly CreatedBy?: OpsItemIdentity;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastModifiedBy?: OpsItemIdentity;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const OpsItemRelatedItemsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: OpsItemRelatedItemsFilterKey,
    Values: Schema_Array(Schema_String),
    Operator: OpsItemRelatedItemsFilterOperator,
  }).annotate({ identifier: "OpsItemRelatedItemsFilter" }),
);

export type OpsItemRelatedItemsFilter = {
  readonly Key: OpsItemRelatedItemsFilterKey;
  readonly Values: ReadonlyArray<typeof Schema_String.Type>;
  readonly Operator: OpsItemRelatedItemsFilterOperator;
};

export const OpsMetadataFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: OpsMetadataFilterKey,
    Values: Schema_Array(OpsMetadataFilterValue).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "OpsMetadataFilter" }),
);

export type OpsMetadataFilter = {
  readonly Key: OpsMetadataFilterKey;
  readonly Values: ReadonlyArray<OpsMetadataFilterValue>;
};

export const ComplianceExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutionTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ExecutionId: optionalKey(ComplianceExecutionId),
    ExecutionType: optionalKey(ComplianceExecutionType),
  }).annotate({ identifier: "ComplianceExecutionSummary" }),
);

export type ComplianceExecutionSummary = {
  readonly ExecutionTime: typeof Schema_Number.Type;
  readonly ExecutionId?: ComplianceExecutionId;
  readonly ExecutionType?: ComplianceExecutionType;
};

export const AutomationParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(AutomationParameterValue).check(
      isMinLength(0),
      isMaxLength(50),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
    ).annotate({
      identifier: "AutomationParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AutomationParameterMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<AutomationParameterValue>>
>;

export const NotificationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotificationArn: optionalKey(Schema_String),
    NotificationEvents: optionalKey(Schema_Array(NotificationEvent)),
    NotificationType: optionalKey(NotificationType),
  }).annotate({ identifier: "NotificationConfig" }),
);

export type NotificationConfig = {
  readonly NotificationArn?: typeof Schema_String.Type;
  readonly NotificationEvents?: ReadonlyArray<NotificationEvent>;
  readonly NotificationType?: NotificationType;
};

export const SessionManagerParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(SessionManagerParameterValue),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).annotate({
      identifier: "SessionManagerParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SessionManagerParameters = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<SessionManagerParameterValue>>
>;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Date: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    Name: AssociationStatusName,
    Message: StatusMessage,
    AdditionalInfo: optionalKey(StatusAdditionalInfo),
  }).annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = {
  readonly Date: typeof Schema_Number.Type;
  readonly Name: AssociationStatusName;
  readonly Message: StatusMessage;
  readonly AdditionalInfo?: StatusAdditionalInfo;
};

export const AssociationOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(Schema_String),
    DetailedStatus: optionalKey(Schema_String),
    AssociationStatusAggregatedCount: optionalKey(
      AssociationStatusAggregatedCount,
    ),
  }).annotate({ identifier: "AssociationOverview" }),
);

export type AssociationOverview = {
  readonly Status?: typeof Schema_String.Type;
  readonly DetailedStatus?: typeof Schema_String.Type;
  readonly AssociationStatusAggregatedCount?: AssociationStatusAggregatedCount;
};

export const DocumentParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Type: optionalKey(DocumentParameterType),
    Description: optionalKey(Schema_String),
    DefaultValue: optionalKey(Schema_String),
  }).annotate({ identifier: "DocumentParameter" }),
);

export type DocumentParameter = {
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: DocumentParameterType;
  readonly Description?: typeof Schema_String.Type;
  readonly DefaultValue?: typeof Schema_String.Type;
};

export const ReviewInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReviewedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(ReviewStatus),
    Reviewer: optionalKey(Reviewer),
  }).annotate({ identifier: "ReviewInformation" }),
);

export type ReviewInformation = {
  readonly ReviewedTime?: typeof Schema_Number.Type;
  readonly Status?: ReviewStatus;
  readonly Reviewer?: Reviewer;
};

export const OpsItemDataValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(OpsItemDataValueString),
    Type: optionalKey(OpsItemDataType),
  }).annotate({ identifier: "OpsItemDataValue" }),
);

export type OpsItemDataValue = {
  readonly Value?: OpsItemDataValueString;
  readonly Type?: OpsItemDataType;
};

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(MetadataValueString),
  }).annotate({ identifier: "MetadataValue" }),
);

export type MetadataValue = {
  readonly Value?: MetadataValueString;
};

export const PatchFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: PatchFilterKey,
    Values: Schema_Array(PatchFilterValue).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }).annotate({ identifier: "PatchFilter" }),
);

export type PatchFilter = {
  readonly Key: PatchFilterKey;
  readonly Values: ReadonlyArray<PatchFilterValue>;
};

export const ResourceDataSyncDestinationDataSharing =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DestinationDataSharingType: optionalKey(
        ResourceDataSyncDestinationDataSharingType,
      ),
    }).annotate({ identifier: "ResourceDataSyncDestinationDataSharing" }),
  );

export type ResourceDataSyncDestinationDataSharing = {
  readonly DestinationDataSharingType?: ResourceDataSyncDestinationDataSharingType;
};

export const OutputSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputSourceId: optionalKey(OutputSourceId),
    OutputSourceType: optionalKey(Schema_String),
  }).annotate({ identifier: "OutputSource" }),
);

export type OutputSource = {
  readonly OutputSourceId?: OutputSourceId;
  readonly OutputSourceType?: typeof Schema_String.Type;
};

export const PatchStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentStatus: optionalKey(PatchDeploymentStatus),
    ComplianceLevel: optionalKey(PatchComplianceLevel),
    ApprovalDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PatchStatus" }),
);

export type PatchStatus = {
  readonly DeploymentStatus?: PatchDeploymentStatus;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApprovalDate?: typeof Schema_Number.Type;
};

export const InstanceAssociationOutputUrl = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3OutputUrl: optionalKey(S3OutputUrl),
    }).annotate({ identifier: "InstanceAssociationOutputUrl" }),
);

export type InstanceAssociationOutputUrl = {
  readonly S3OutputUrl?: S3OutputUrl;
};

export const InstanceAggregatedAssociationOverview =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetailedStatus: optionalKey(Schema_String),
      InstanceAssociationStatusAggregatedCount: optionalKey(
        InstanceAssociationStatusAggregatedCount,
      ),
    }).annotate({ identifier: "InstanceAggregatedAssociationOverview" }),
  );

export type InstanceAggregatedAssociationOverview = {
  readonly DetailedStatus?: typeof Schema_String.Type;
  readonly InstanceAssociationStatusAggregatedCount?: InstanceAssociationStatusAggregatedCount;
};

export const SessionManagerOutputUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3OutputUrl: optionalKey(SessionManagerS3OutputUrl),
    CloudWatchOutputUrl: optionalKey(SessionManagerCloudWatchOutputUrl),
  }).annotate({ identifier: "SessionManagerOutputUrl" }),
);

export type SessionManagerOutputUrl = {
  readonly S3OutputUrl?: SessionManagerS3OutputUrl;
  readonly CloudWatchOutputUrl?: SessionManagerCloudWatchOutputUrl;
};

export const AutomationExecutionPreview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StepPreviews: optionalKey(StepPreviewMap),
    Regions: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
    ),
    TargetPreviews: optionalKey(
      Schema_Array(TargetPreview).check(isMinLength(0), isMaxLength(50)),
    ),
    TotalAccounts: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "AutomationExecutionPreview" }),
);

export type AutomationExecutionPreview = {
  readonly StepPreviews?: StepPreviewMap;
  readonly Regions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetPreviews?: ReadonlyArray<TargetPreview>;
  readonly TotalAccounts?: typeof Schema_Number.Type;
};

export const InventoryItemAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    DataType: InventoryAttributeDataType,
  }).annotate({ identifier: "InventoryItemAttribute" }),
);

export type InventoryItemAttribute = {
  readonly Name: typeof Schema_String.Type;
  readonly DataType: InventoryAttributeDataType;
};

export const MaintenanceWindowTaskParameterValueExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Values: optionalKey(
        Schema_Array(MaintenanceWindowTaskParameterValue).annotate({
          format: "password",
        }),
      ),
    }).annotate({
      identifier: "MaintenanceWindowTaskParameterValueExpression",
      format: "password",
    }),
  );

export type MaintenanceWindowTaskParameterValueExpression = {
  readonly Values?: ReadonlyArray<MaintenanceWindowTaskParameterValue>;
};

export const MaintenanceWindowStepFunctionsParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Input: optionalKey(MaintenanceWindowStepFunctionsInput),
      Name: optionalKey(MaintenanceWindowStepFunctionsName),
    }).annotate({ identifier: "MaintenanceWindowStepFunctionsParameters" }),
  );

export type MaintenanceWindowStepFunctionsParameters = {
  readonly Input?: MaintenanceWindowStepFunctionsInput;
  readonly Name?: MaintenanceWindowStepFunctionsName;
};

export const MaintenanceWindowLambdaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientContext: optionalKey(MaintenanceWindowLambdaClientContext),
      Qualifier: optionalKey(MaintenanceWindowLambdaQualifier),
      Payload: optionalKey(MaintenanceWindowLambdaPayload),
    }).annotate({ identifier: "MaintenanceWindowLambdaParameters" }),
  );

export type MaintenanceWindowLambdaParameters = {
  readonly ClientContext?: MaintenanceWindowLambdaClientContext;
  readonly Qualifier?: MaintenanceWindowLambdaQualifier;
  readonly Payload?: MaintenanceWindowLambdaPayload;
};

export const OpsAggregatorValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OpsAggregatorValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    ).annotate({
      identifier: "OpsAggregatorValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsAggregatorValueMap = Readonly<
  Record<typeof Schema_String.Type, OpsAggregatorValue>
>;

export const CommandPlugin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(CommandPluginName),
    Status: optionalKey(CommandPluginStatus),
    StatusDetails: optionalKey(StatusDetails),
    ResponseCode: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ResponseStartDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResponseFinishDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Output: optionalKey(CommandPluginOutput),
    StandardOutputUrl: optionalKey(Schema_String),
    StandardErrorUrl: optionalKey(Schema_String),
    OutputS3Region: optionalKey(S3Region),
    OutputS3BucketName: optionalKey(S3BucketName),
    OutputS3KeyPrefix: optionalKey(S3KeyPrefix),
  }).annotate({ identifier: "CommandPlugin" }),
);

export type CommandPlugin = {
  readonly Name?: CommandPluginName;
  readonly Status?: CommandPluginStatus;
  readonly StatusDetails?: StatusDetails;
  readonly ResponseCode?: typeof Schema_Number.Type;
  readonly ResponseStartDateTime?: typeof Schema_Number.Type;
  readonly ResponseFinishDateTime?: typeof Schema_Number.Type;
  readonly Output?: CommandPluginOutput;
  readonly StandardOutputUrl?: typeof Schema_String.Type;
  readonly StandardErrorUrl?: typeof Schema_String.Type;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
};

export const CompliantSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompliantCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    SeveritySummary: optionalKey(SeveritySummary),
  }).annotate({ identifier: "CompliantSummary" }),
);

export type CompliantSummary = {
  readonly CompliantCount?: typeof Schema_Number.Type;
  readonly SeveritySummary?: SeveritySummary;
};

export const NonCompliantSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NonCompliantCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    SeveritySummary: optionalKey(SeveritySummary),
  }).annotate({ identifier: "NonCompliantSummary" }),
);

export type NonCompliantSummary = {
  readonly NonCompliantCount?: typeof Schema_Number.Type;
  readonly SeveritySummary?: SeveritySummary;
};

export const NodeOwnerInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(NodeAccountId),
    OrganizationalUnitId: optionalKey(NodeOrganizationalUnitId),
    OrganizationalUnitPath: optionalKey(NodeOrganizationalUnitPath),
  }).annotate({ identifier: "NodeOwnerInfo" }),
);

export type NodeOwnerInfo = {
  readonly AccountId?: NodeAccountId;
  readonly OrganizationalUnitId?: NodeOrganizationalUnitId;
  readonly OrganizationalUnitPath?: NodeOrganizationalUnitPath;
};

export const DocumentReviewCommentSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(DocumentReviewCommentType),
      Content: optionalKey(DocumentReviewComment),
    }).annotate({ identifier: "DocumentReviewCommentSource" }),
);

export type DocumentReviewCommentSource = {
  readonly Type?: DocumentReviewCommentType;
  readonly Content?: DocumentReviewComment;
};

export const ValidationFindingScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(ValidationFindingScopeType),
    Id: optionalKey(Schema_String),
  }).annotate({ identifier: "ValidationFindingScope" }),
);

export type ValidationFindingScope = {
  readonly Type?: ValidationFindingScopeType;
  readonly Id?: typeof Schema_String.Type;
};

export const ResourceDataSyncOrganizationalUnit =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationalUnitId: optionalKey(ResourceDataSyncOrganizationalUnitId),
    }).annotate({ identifier: "ResourceDataSyncOrganizationalUnit" }),
  );

export type ResourceDataSyncOrganizationalUnit = {
  readonly OrganizationalUnitId?: ResourceDataSyncOrganizationalUnitId;
};

export const InstanceInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentType: optionalKey(AgentType),
    AgentVersion: optionalKey(AgentVersion),
    ComputerName: optionalKey(ComputerName),
    InstanceStatus: optionalKey(InstanceStatus),
    IpAddress: optionalKey(IPAddress),
    ManagedStatus: optionalKey(ManagedStatus),
    Name: optionalKey(NodeName),
    PlatformType: optionalKey(PlatformType),
    PlatformName: optionalKey(PlatformName),
    PlatformVersion: optionalKey(PlatformVersion),
    ResourceType: optionalKey(ResourceType),
    SourceType: optionalKey(SourceType),
    SourceId: optionalKey(SourceId),
    SourceLocation: optionalKey(SourceLocation),
    AvailabilityZone: optionalKey(AvailabilityZone),
    AvailabilityZoneId: optionalKey(AvailabilityZoneId),
  }).annotate({ identifier: "InstanceInfo" }),
);

export type InstanceInfo = {
  readonly AgentType?: AgentType;
  readonly AgentVersion?: AgentVersion;
  readonly ComputerName?: ComputerName;
  readonly InstanceStatus?: InstanceStatus;
  readonly IpAddress?: IPAddress;
  readonly ManagedStatus?: ManagedStatus;
  readonly Name?: NodeName;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: PlatformName;
  readonly PlatformVersion?: PlatformVersion;
  readonly ResourceType?: ResourceType;
  readonly SourceType?: SourceType;
  readonly SourceId?: SourceId;
  readonly SourceLocation?: SourceLocation;
  readonly AvailabilityZone?: AvailabilityZone;
  readonly AvailabilityZoneId?: AvailabilityZoneId;
};

export const AzureSubscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: AzureSubscriptionId,
    DisplayName: optionalKey(AzureSubscriptionDisplayName),
  }).annotate({ identifier: "AzureSubscription" }),
);

export type AzureSubscription = {
  readonly Id: AzureSubscriptionId;
  readonly DisplayName?: AzureSubscriptionDisplayName;
};

export const GcpProject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectId: GcpProjectId,
    ProjectDisplayName: optionalKey(GcpProjectDisplayName),
  }).annotate({ identifier: "GcpProject" }),
);

export type GcpProject = {
  readonly ProjectId: GcpProjectId;
  readonly ProjectDisplayName?: GcpProjectDisplayName;
};

export const UpdateDocumentDefaultVersionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Description: optionalKey(DocumentDefaultVersionDescription),
    }),
  );

export type UpdateDocumentDefaultVersionResult = {
  readonly Description?: DocumentDefaultVersionDescription;
};

export const DescribeMaintenanceWindowScheduleResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduledWindowExecutions: optionalKey(
        Schema_Array(ScheduledWindowExecution),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowScheduleResult = {
  readonly ScheduledWindowExecutions?: ReadonlyArray<ScheduledWindowExecution>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowIdentities: optionalKey(Schema_Array(MaintenanceWindowIdentity)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowsResult = {
  readonly WindowIdentities?: ReadonlyArray<MaintenanceWindowIdentity>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowsForTargetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowIdentities: optionalKey(
        Schema_Array(MaintenanceWindowIdentityForTarget),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowsForTargetResult = {
  readonly WindowIdentities?: ReadonlyArray<MaintenanceWindowIdentityForTarget>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListOpsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsMetadataList: optionalKey(
      Schema_Array(OpsMetadata).check(isMinLength(1), isMaxLength(50)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListOpsMetadataResult = {
  readonly OpsMetadataList?: ReadonlyArray<OpsMetadata>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeAvailablePatchesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Patches: optionalKey(Schema_Array(Patch)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeAvailablePatchesResult = {
  readonly Patches?: ReadonlyArray<Patch>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribePatchBaselinesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BaselineIdentities: optionalKey(Schema_Array(PatchBaselineIdentity)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribePatchBaselinesResult = {
  readonly BaselineIdentities?: ReadonlyArray<PatchBaselineIdentity>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const PatchGroupPatchBaselineMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PatchGroup: optionalKey(PatchGroup),
      BaselineIdentity: optionalKey(PatchBaselineIdentity),
    }).annotate({ identifier: "PatchGroupPatchBaselineMapping" }),
);

export type PatchGroupPatchBaselineMapping = {
  readonly PatchGroup?: PatchGroup;
  readonly BaselineIdentity?: PatchBaselineIdentity;
};

export const DescribeEffectiveInstanceAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Associations: optionalKey(Schema_Array(InstanceAssociation)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeEffectiveInstanceAssociationsResult = {
  readonly Associations?: ReadonlyArray<InstanceAssociation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDocumentVersionsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentVersions: optionalKey(
      Schema_Array(DocumentVersionInfo).check(isMinLength(1)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDocumentVersionsResult = {
  readonly DocumentVersions?: ReadonlyArray<DocumentVersionInfo>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutions: optionalKey(Schema_Array(MaintenanceWindowExecution)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowExecutionsResult = {
  readonly WindowExecutions?: ReadonlyArray<MaintenanceWindowExecution>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionTaskInvocationIdentities: optionalKey(
        Schema_Array(MaintenanceWindowExecutionTaskInvocationIdentity),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = {
  readonly WindowExecutionTaskInvocationIdentities?: ReadonlyArray<MaintenanceWindowExecutionTaskInvocationIdentity>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const InventoryDeletionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    RemainingCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    SummaryItems: optionalKey(Schema_Array(InventoryDeletionSummaryItem)),
  }).annotate({ identifier: "InventoryDeletionSummary" }),
);

export type InventoryDeletionSummary = {
  readonly TotalCount?: typeof Schema_Number.Type;
  readonly RemainingCount?: typeof Schema_Number.Type;
  readonly SummaryItems?: ReadonlyArray<InventoryDeletionSummaryItem>;
};

export const DescribeDocumentPermissionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountIds: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(20)),
      ),
      AccountSharingInfoList: optionalKey(Schema_Array(AccountSharingInfo)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeDocumentPermissionResponse = {
  readonly AccountIds?: ReadonlyArray<AccountId>;
  readonly AccountSharingInfoList?: ReadonlyArray<AccountSharingInfo>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      Policies: optionalKey(Schema_Array(GetResourcePoliciesResponseEntry)),
    }),
);

export type GetResourcePoliciesResponse = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Policies?: ReadonlyArray<GetResourcePoliciesResponseEntry>;
};

export const InstanceAssociationOutputLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Location: optionalKey(S3OutputLocation),
    }).annotate({ identifier: "InstanceAssociationOutputLocation" }),
  );

export type InstanceAssociationOutputLocation = {
  readonly S3Location?: S3OutputLocation;
};

export const GetServiceSettingResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceSetting: optionalKey(ServiceSetting),
  }),
);

export type GetServiceSettingResult = {
  readonly ServiceSetting?: ServiceSetting;
};

export const ResetServiceSettingResult = GetServiceSettingResult;

export type ResetServiceSettingResult = {
  readonly ServiceSetting?: ServiceSetting;
};

export const AddTagsToResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ResourceTypeForTagging,
    ResourceId: Schema_String,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
  }),
);

export type AddTagsToResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: typeof Schema_String.Type;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateMaintenanceWindowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: MaintenanceWindowName,
      Description: optionalKey(MaintenanceWindowDescription),
      StartDate: optionalKey(Schema_String),
      EndDate: optionalKey(Schema_String),
      Schedule: MaintenanceWindowSchedule,
      ScheduleTimezone: optionalKey(Schema_String),
      ScheduleOffset: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
      Cutoff: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
      AllowUnassociatedTargets: Schema_Boolean.annotate({ default: false }),
      ClientToken: optionalKey(ClientToken),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
      ),
    }),
);

export type CreateMaintenanceWindowRequest = {
  readonly Name: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema_String.Type;
  readonly EndDate?: typeof Schema_String.Type;
  readonly Schedule: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema_String.Type;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration: typeof Schema_Number.Type;
  readonly Cutoff: typeof Schema_Number.Type;
  readonly AllowUnassociatedTargets: typeof Schema_Boolean.Type;
  readonly ClientToken?: ClientToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagList: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
  }),
);

export type ListTagsForResourceResult = {
  readonly TagList?: ReadonlyArray<Tag>;
};

export const PutParameterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: PSParameterName,
    Description: optionalKey(ParameterDescription),
    Value: Schema_String.annotate({ format: "password" }),
    Type: optionalKey(ParameterType),
    KeyId: optionalKey(ParameterKeyId),
    Overwrite: optionalKey(Schema_Boolean),
    AllowedPattern: optionalKey(AllowedPattern),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    Tier: optionalKey(ParameterTier),
    Policies: optionalKey(ParameterPolicies),
    DataType: optionalKey(ParameterDataType),
  }),
);

export type PutParameterRequest = {
  readonly Name: PSParameterName;
  readonly Description?: ParameterDescription;
  readonly Value: typeof Schema_String.Type;
  readonly Type?: ParameterType;
  readonly KeyId?: ParameterKeyId;
  readonly Overwrite?: typeof Schema_Boolean.Type;
  readonly AllowedPattern?: AllowedPattern;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Tier?: ParameterTier;
  readonly Policies?: ParameterPolicies;
  readonly DataType?: ParameterDataType;
};

export const Activation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationId: optionalKey(ActivationId),
    Description: optionalKey(ActivationDescription),
    DefaultInstanceName: optionalKey(DefaultInstanceName),
    IamRole: optionalKey(IamRole),
    RegistrationLimit: optionalKey(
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
    RegistrationsCount: optionalKey(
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
    ExpirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Expired: optionalKey(Schema_Boolean.annotate({ default: false })),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
  }).annotate({ identifier: "Activation" }),
);

export type Activation = {
  readonly ActivationId?: ActivationId;
  readonly Description?: ActivationDescription;
  readonly DefaultInstanceName?: DefaultInstanceName;
  readonly IamRole?: IamRole;
  readonly RegistrationLimit?: typeof Schema_Number.Type;
  readonly RegistrationsCount?: typeof Schema_Number.Type;
  readonly ExpirationDate?: typeof Schema_Number.Type;
  readonly Expired?: typeof Schema_Boolean.Type;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateActivationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(ActivationDescription),
    DefaultInstanceName: optionalKey(DefaultInstanceName),
    IamRole: IamRole,
    RegistrationLimit: optionalKey(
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
    ExpirationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    RegistrationMetadata: optionalKey(Schema_Array(RegistrationMetadataItem)),
  }),
);

export type CreateActivationRequest = {
  readonly Description?: ActivationDescription;
  readonly DefaultInstanceName?: DefaultInstanceName;
  readonly IamRole: IamRole;
  readonly RegistrationLimit?: typeof Schema_Number.Type;
  readonly ExpirationDate?: typeof Schema_Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly RegistrationMetadata?: ReadonlyArray<RegistrationMetadataItem>;
};

export const DescribeMaintenanceWindowsForTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Targets: Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ResourceType: MaintenanceWindowResourceType,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowsForTargetRequest = {
  readonly Targets: ReadonlyArray<Target>;
  readonly ResourceType: MaintenanceWindowResourceType;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const RegisterTargetWithMaintenanceWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      ResourceType: MaintenanceWindowResourceType,
      Targets: Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      OwnerInformation: optionalKey(OwnerInformation),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      ClientToken: optionalKey(ClientToken),
    }),
  );

export type RegisterTargetWithMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly ResourceType: MaintenanceWindowResourceType;
  readonly Targets: ReadonlyArray<Target>;
  readonly OwnerInformation?: OwnerInformation;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly ClientToken?: ClientToken;
};

export const StartAccessRequestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Reason: String1to256,
    Targets: Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
  }),
);

export type StartAccessRequestRequest = {
  readonly Reason: String1to256;
  readonly Targets: ReadonlyArray<Target>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateMaintenanceWindowTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      WindowTargetId: MaintenanceWindowTargetId,
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      OwnerInformation: optionalKey(OwnerInformation),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      Replace: optionalKey(Schema_Boolean),
    }),
  );

export type UpdateMaintenanceWindowTargetRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTargetId: MaintenanceWindowTargetId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly OwnerInformation?: OwnerInformation;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly Replace?: typeof Schema_Boolean.Type;
};

export const UpdateMaintenanceWindowTargetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      WindowTargetId: optionalKey(MaintenanceWindowTargetId),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      OwnerInformation: optionalKey(OwnerInformation),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
    }),
  );

export type UpdateMaintenanceWindowTargetResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTargetId?: MaintenanceWindowTargetId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly OwnerInformation?: OwnerInformation;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
};

export const MaintenanceWindowTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowId: optionalKey(MaintenanceWindowId),
    WindowTargetId: optionalKey(MaintenanceWindowTargetId),
    ResourceType: optionalKey(MaintenanceWindowResourceType),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    OwnerInformation: optionalKey(OwnerInformation),
    Name: optionalKey(MaintenanceWindowName),
    Description: optionalKey(MaintenanceWindowDescription),
  }).annotate({ identifier: "MaintenanceWindowTarget" }),
);

export type MaintenanceWindowTarget = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTargetId?: MaintenanceWindowTargetId;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Targets?: ReadonlyArray<Target>;
  readonly OwnerInformation?: OwnerInformation;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
};

export const DocumentIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentARN),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisplayName: optionalKey(DocumentDisplayName),
    Owner: optionalKey(Schema_String),
    VersionName: optionalKey(DocumentVersionName),
    PlatformTypes: optionalKey(Schema_Array(PlatformType)),
    DocumentVersion: optionalKey(DocumentVersion),
    DocumentType: optionalKey(DocumentType),
    SchemaVersion: optionalKey(DocumentSchemaVersion),
    DocumentFormat: optionalKey(DocumentFormat),
    TargetType: optionalKey(TargetType),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    Requires: optionalKey(Schema_Array(DocumentRequires).check(isMinLength(1))),
    ReviewStatus: optionalKey(ReviewStatus),
    Author: optionalKey(Schema_String),
    CloudProviders: optionalKey(
      Schema_Array(CloudProvider).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "DocumentIdentifier" }),
);

export type DocumentIdentifier = {
  readonly Name?: DocumentARN;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly DisplayName?: DocumentDisplayName;
  readonly Owner?: typeof Schema_String.Type;
  readonly VersionName?: DocumentVersionName;
  readonly PlatformTypes?: ReadonlyArray<PlatformType>;
  readonly DocumentVersion?: DocumentVersion;
  readonly DocumentType?: DocumentType;
  readonly SchemaVersion?: DocumentSchemaVersion;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: TargetType;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly ReviewStatus?: ReviewStatus;
  readonly Author?: typeof Schema_String.Type;
  readonly CloudProviders?: ReadonlyArray<CloudProvider>;
};

export const CreateDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: DocumentContent,
    Requires: optionalKey(Schema_Array(DocumentRequires).check(isMinLength(1))),
    Attachments: optionalKey(
      Schema_Array(AttachmentsSource).check(isMinLength(0), isMaxLength(20)),
    ),
    Name: DocumentName,
    DisplayName: optionalKey(DocumentDisplayName),
    VersionName: optionalKey(DocumentVersionName),
    DocumentType: optionalKey(DocumentType),
    DocumentFormat: optionalKey(DocumentFormat),
    TargetType: optionalKey(TargetType),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    CloudProviders: optionalKey(
      Schema_Array(CloudProvider).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type CreateDocumentRequest = {
  readonly Content: DocumentContent;
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly Attachments?: ReadonlyArray<AttachmentsSource>;
  readonly Name: DocumentName;
  readonly DisplayName?: DocumentDisplayName;
  readonly VersionName?: DocumentVersionName;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: TargetType;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CloudProviders?: ReadonlyArray<CloudProvider>;
};

export const UpdateDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: DocumentContent,
    Attachments: optionalKey(
      Schema_Array(AttachmentsSource).check(isMinLength(0), isMaxLength(20)),
    ),
    Name: DocumentName,
    DisplayName: optionalKey(DocumentDisplayName),
    VersionName: optionalKey(DocumentVersionName),
    DocumentVersion: optionalKey(DocumentVersion),
    DocumentFormat: optionalKey(DocumentFormat),
    TargetType: optionalKey(TargetType),
    CloudProviders: optionalKey(
      Schema_Array(CloudProvider).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type UpdateDocumentRequest = {
  readonly Content: DocumentContent;
  readonly Attachments?: ReadonlyArray<AttachmentsSource>;
  readonly Name: DocumentName;
  readonly DisplayName?: DocumentDisplayName;
  readonly VersionName?: DocumentVersionName;
  readonly DocumentVersion?: DocumentVersion;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: TargetType;
  readonly CloudProviders?: ReadonlyArray<CloudProvider>;
};

export const DescribeActivationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(DescribeActivationsFilter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeActivationsRequest = {
  readonly Filters?: ReadonlyArray<DescribeActivationsFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeAssociationExecutionTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: AssociationId,
      ExecutionId: AssociationExecutionId,
      Filters: optionalKey(
        Schema_Array(AssociationExecutionTargetsFilter).check(isMinLength(1)),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAssociationExecutionTargetsRequest = {
  readonly AssociationId: AssociationId;
  readonly ExecutionId: AssociationExecutionId;
  readonly Filters?: ReadonlyArray<AssociationExecutionTargetsFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeAssociationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationId: AssociationId,
      Filters: optionalKey(
        Schema_Array(AssociationExecutionFilter).check(isMinLength(1)),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAssociationExecutionsRequest = {
  readonly AssociationId: AssociationId;
  readonly Filters?: ReadonlyArray<AssociationExecutionFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeAutomationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(
        Schema_Array(AutomationExecutionFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAutomationExecutionsRequest = {
  readonly Filters?: ReadonlyArray<AutomationExecutionFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeAutomationStepExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomationExecutionId: AutomationExecutionId,
      Filters: optionalKey(
        Schema_Array(StepExecutionFilter).check(isMinLength(1), isMaxLength(6)),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
      ReverseOrder: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeAutomationStepExecutionsRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
  readonly Filters?: ReadonlyArray<StepExecutionFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly ReverseOrder?: typeof Schema_Boolean.Type;
};

export const DescribeAvailablePatchesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(
        Schema_Array(PatchOrchestratorFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeAvailablePatchesRequest = {
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePatchesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: InstanceId,
      Filters: optionalKey(
        Schema_Array(PatchOrchestratorFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeInstancePatchesRequest = {
  readonly InstanceId: InstanceId;
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeMaintenanceWindowScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      ResourceType: optionalKey(MaintenanceWindowResourceType),
      Filters: optionalKey(
        Schema_Array(PatchOrchestratorFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowScheduleRequest = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribePatchBaselinesRequest = DescribeAvailablePatchesRequest;

export type DescribePatchBaselinesRequest = {
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribePatchGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    Filters: optionalKey(
      Schema_Array(PatchOrchestratorFilter).check(
        isMinLength(0),
        isMaxLength(5),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribePatchGroupsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstanceInformationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceInformationFilterList: optionalKey(
        Schema_Array(InstanceInformationFilter).check(isMinLength(0)),
      ),
      Filters: optionalKey(
        Schema_Array(InstanceInformationStringFilter).check(isMinLength(0)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstanceInformationRequest = {
  readonly InstanceInformationFilterList?: ReadonlyArray<InstanceInformationFilter>;
  readonly Filters?: ReadonlyArray<InstanceInformationStringFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePatchStatesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstancePatchStates: optionalKey(Schema_Array(InstancePatchState)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstancePatchStatesResult = {
  readonly InstancePatchStates?: ReadonlyArray<InstancePatchState>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePatchStatesForPatchGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstancePatchStates: optionalKey(
        Schema_Array(InstancePatchState).check(isMinLength(1), isMaxLength(5)),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstancePatchStatesForPatchGroupResult = {
  readonly InstancePatchStates?: ReadonlyArray<InstancePatchState>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePatchStatesForPatchGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PatchGroup: PatchGroup,
      Filters: optionalKey(
        Schema_Array(InstancePatchStateFilter).check(
          isMinLength(0),
          isMaxLength(4),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeInstancePatchStatesForPatchGroupRequest = {
  readonly PatchGroup: PatchGroup;
  readonly Filters?: ReadonlyArray<InstancePatchStateFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const DescribeInstancePatchesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Patches: optionalKey(Schema_Array(PatchComplianceData)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeInstancePatchesResult = {
  readonly Patches?: ReadonlyArray<PatchComplianceData>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstancePropertyFilterList: optionalKey(
        Schema_Array(InstancePropertyFilter).check(
          isMinLength(1),
          isMaxLength(40),
        ),
      ),
      FiltersWithOperator: optionalKey(
        Schema_Array(InstancePropertyStringFilter).check(
          isMinLength(1),
          isMaxLength(40),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstancePropertiesRequest = {
  readonly InstancePropertyFilterList?: ReadonlyArray<InstancePropertyFilter>;
  readonly FiltersWithOperator?: ReadonlyArray<InstancePropertyStringFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
      TaskId: MaintenanceWindowExecutionTaskId,
      Filters: optionalKey(
        Schema_Array(MaintenanceWindowFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
  readonly TaskId: MaintenanceWindowExecutionTaskId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowExecutionTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
      Filters: optionalKey(
        Schema_Array(MaintenanceWindowFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTasksRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      Filters: optionalKey(
        Schema_Array(MaintenanceWindowFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowExecutionsRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowTargetsRequest =
  DescribeMaintenanceWindowExecutionsRequest;

export type DescribeMaintenanceWindowTargetsRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowTasksRequest =
  DescribeMaintenanceWindowExecutionsRequest;

export type DescribeMaintenanceWindowTasksRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(
        Schema_Array(MaintenanceWindowFilter).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowsRequest = {
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeOpsItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItemFilters: optionalKey(Schema_Array(OpsItemFilter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeOpsItemsRequest = {
  readonly OpsItemFilters?: ReadonlyArray<OpsItemFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(ParametersFilter)),
    ParameterFilters: optionalKey(Schema_Array(ParameterStringFilter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    Shared: optionalKey(Schema_Boolean),
  }),
);

export type DescribeParametersRequest = {
  readonly Filters?: ReadonlyArray<ParametersFilter>;
  readonly ParameterFilters?: ReadonlyArray<ParameterStringFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Shared?: typeof Schema_Boolean.Type;
};

export const GetParametersByPathRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PSParameterName,
    Recursive: optionalKey(Schema_Boolean),
    ParameterFilters: optionalKey(Schema_Array(ParameterStringFilter)),
    WithDecryption: optionalKey(Schema_Boolean),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetParametersByPathRequest = {
  readonly Path: PSParameterName;
  readonly Recursive?: typeof Schema_Boolean.Type;
  readonly ParameterFilters?: ReadonlyArray<ParameterStringFilter>;
  readonly WithDecryption?: typeof Schema_Boolean.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeParametersResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameters: optionalKey(Schema_Array(ParameterMetadata)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeParametersResult = {
  readonly Parameters?: ReadonlyArray<ParameterMetadata>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetParameterHistoryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameters: optionalKey(Schema_Array(ParameterHistory)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetParameterHistoryResult = {
  readonly Parameters?: ReadonlyArray<ParameterHistory>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribePatchPropertiesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Properties: optionalKey(Schema_Array(PatchPropertyEntry)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribePatchPropertiesResult = {
  readonly Properties?: ReadonlyArray<PatchPropertyEntry>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListInventoryEntriesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: optionalKey(InventoryItemTypeName),
    InstanceId: optionalKey(InstanceId),
    SchemaVersion: optionalKey(InventoryItemSchemaVersion),
    CaptureTime: optionalKey(InventoryItemCaptureTime),
    Entries: optionalKey(
      Schema_Array(InventoryItemEntry).check(
        isMinLength(0),
        isMaxLength(10000),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListInventoryEntriesResult = {
  readonly TypeName?: InventoryItemTypeName;
  readonly InstanceId?: InstanceId;
  readonly SchemaVersion?: InventoryItemSchemaVersion;
  readonly CaptureTime?: InventoryItemCaptureTime;
  readonly Entries?: ReadonlyArray<InventoryItemEntry>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const InventoryResultItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: InventoryItemTypeName,
    SchemaVersion: InventoryItemSchemaVersion,
    CaptureTime: optionalKey(InventoryItemCaptureTime),
    ContentHash: optionalKey(InventoryItemContentHash),
    Content: Schema_Array(InventoryItemEntry).check(
      isMinLength(0),
      isMaxLength(10000),
    ),
  }).annotate({ identifier: "InventoryResultItem" }),
);

export type InventoryResultItem = {
  readonly TypeName: InventoryItemTypeName;
  readonly SchemaVersion: InventoryItemSchemaVersion;
  readonly CaptureTime?: InventoryItemCaptureTime;
  readonly ContentHash?: InventoryItemContentHash;
  readonly Content: ReadonlyArray<InventoryItemEntry>;
};

export const ListNodesSummaryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summary: optionalKey(
      Schema_Array(NodeSummary).check(isMinLength(0), isMaxLength(50)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListNodesSummaryResult = {
  readonly Summary?: ReadonlyArray<NodeSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ComplianceItemEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Schema_String),
    Title: optionalKey(ComplianceItemTitle),
    Severity: ComplianceSeverity,
    Status: ComplianceStatus,
    Details: optionalKey(ComplianceItemDetails),
  }).annotate({ identifier: "ComplianceItemEntry" }),
);

export type ComplianceItemEntry = {
  readonly Id?: typeof Schema_String.Type;
  readonly Title?: ComplianceItemTitle;
  readonly Severity: ComplianceSeverity;
  readonly Status: ComplianceStatus;
  readonly Details?: ComplianceItemDetails;
};

export const InventoryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: InventoryItemTypeName,
    SchemaVersion: InventoryItemSchemaVersion,
    CaptureTime: InventoryItemCaptureTime,
    ContentHash: optionalKey(InventoryItemContentHash),
    Content: optionalKey(
      Schema_Array(InventoryItemEntry).check(
        isMinLength(0),
        isMaxLength(10000),
      ),
    ),
    Context: optionalKey(InventoryItemContentContext),
  }).annotate({ identifier: "InventoryItem" }),
);

export type InventoryItem = {
  readonly TypeName: InventoryItemTypeName;
  readonly SchemaVersion: InventoryItemSchemaVersion;
  readonly CaptureTime: InventoryItemCaptureTime;
  readonly ContentHash?: InventoryItemContentHash;
  readonly Content?: ReadonlyArray<InventoryItemEntry>;
  readonly Context?: InventoryItemContentContext;
};

export const OpsEntityItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CaptureTime: optionalKey(OpsEntityItemCaptureTime),
    Content: optionalKey(
      Schema_Array(OpsEntityItemEntry).check(
        isMinLength(0),
        isMaxLength(10000),
      ),
    ),
  }).annotate({ identifier: "OpsEntityItem" }),
);

export type OpsEntityItem = {
  readonly CaptureTime?: OpsEntityItemCaptureTime;
  readonly Content?: ReadonlyArray<OpsEntityItemEntry>;
};

export const DescribeSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: SessionState,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    Filters: optionalKey(
      Schema_Array(SessionFilter).check(isMinLength(1), isMaxLength(6)),
    ),
  }),
);

export type DescribeSessionsRequest = {
  readonly State: SessionState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<SessionFilter>;
};

export const GetAccessTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Credentials: optionalKey(Credentials),
    AccessRequestStatus: optionalKey(AccessRequestStatus),
  }),
);

export type GetAccessTokenResponse = {
  readonly Credentials?: Credentials;
  readonly AccessRequestStatus?: AccessRequestStatus;
};

export const GetCommandInvocationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommandId: optionalKey(CommandId),
    InstanceId: optionalKey(InstanceId),
    Comment: optionalKey(Comment),
    DocumentName: optionalKey(DocumentName),
    DocumentVersion: optionalKey(DocumentVersion),
    PluginName: optionalKey(CommandPluginName),
    ResponseCode: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ExecutionStartDateTime: optionalKey(StringDateTime),
    ExecutionElapsedTime: optionalKey(StringDateTime),
    ExecutionEndDateTime: optionalKey(StringDateTime),
    Status: optionalKey(CommandInvocationStatus),
    StatusDetails: optionalKey(StatusDetails),
    StandardOutputContent: optionalKey(StandardOutputContent),
    StandardOutputUrl: optionalKey(Schema_String),
    StandardErrorContent: optionalKey(StandardErrorContent),
    StandardErrorUrl: optionalKey(Schema_String),
    CloudWatchOutputConfig: optionalKey(CloudWatchOutputConfig),
  }),
);

export type GetCommandInvocationResult = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly Comment?: Comment;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly PluginName?: CommandPluginName;
  readonly ResponseCode?: typeof Schema_Number.Type;
  readonly ExecutionStartDateTime?: StringDateTime;
  readonly ExecutionElapsedTime?: StringDateTime;
  readonly ExecutionEndDateTime?: StringDateTime;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: StatusDetails;
  readonly StandardOutputContent?: StandardOutputContent;
  readonly StandardOutputUrl?: typeof Schema_String.Type;
  readonly StandardErrorContent?: StandardErrorContent;
  readonly StandardErrorUrl?: typeof Schema_String.Type;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const GetDocumentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentARN),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DisplayName: optionalKey(DocumentDisplayName),
    VersionName: optionalKey(DocumentVersionName),
    DocumentVersion: optionalKey(DocumentVersion),
    Status: optionalKey(DocumentStatus),
    StatusInformation: optionalKey(Schema_String),
    Content: optionalKey(DocumentContent),
    DocumentType: optionalKey(DocumentType),
    DocumentFormat: optionalKey(DocumentFormat),
    Requires: optionalKey(Schema_Array(DocumentRequires).check(isMinLength(1))),
    AttachmentsContent: optionalKey(Schema_Array(AttachmentContent)),
    ReviewStatus: optionalKey(ReviewStatus),
  }),
);

export type GetDocumentResult = {
  readonly Name?: DocumentARN;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly DisplayName?: DocumentDisplayName;
  readonly VersionName?: DocumentVersionName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: typeof Schema_String.Type;
  readonly Content?: DocumentContent;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly AttachmentsContent?: ReadonlyArray<AttachmentContent>;
  readonly ReviewStatus?: ReviewStatus;
};

export const ListInventoryEntriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceId: InstanceId,
      TypeName: InventoryItemTypeName,
      Filters: optionalKey(
        Schema_Array(InventoryFilter).check(isMinLength(1), isMaxLength(5)),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
);

export type ListInventoryEntriesRequest = {
  readonly InstanceId: InstanceId;
  readonly TypeName: InventoryItemTypeName;
  readonly Filters?: ReadonlyArray<InventoryFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const InventoryGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: InventoryGroupName,
    Filters: Schema_Array(InventoryFilter).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "InventoryGroup" }),
);

export type InventoryGroup = {
  readonly Name: InventoryGroupName;
  readonly Filters: ReadonlyArray<InventoryFilter>;
};

export const AlarmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IgnorePollAlarmFailure: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Alarms: Schema_Array(Alarm).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "AlarmConfiguration" }),
);

export type AlarmConfiguration = {
  readonly IgnorePollAlarmFailure?: typeof Schema_Boolean.Type;
  readonly Alarms: ReadonlyArray<Alarm>;
};

export const GetParameterResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameter: optionalKey(Parameter),
  }),
);

export type GetParameterResult = {
  readonly Parameter?: Parameter;
};

export const GetParametersResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameters: optionalKey(Schema_Array(Parameter)),
    InvalidParameters: optionalKey(
      Schema_Array(PSParameterName).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type GetParametersResult = {
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly InvalidParameters?: ReadonlyArray<PSParameterName>;
};

export const GetParametersByPathResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameters: optionalKey(Schema_Array(Parameter)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetParametersByPathResult = {
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListAssociationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationFilterList: optionalKey(
      Schema_Array(AssociationFilter).check(isMinLength(1)),
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAssociationsRequest = {
  readonly AssociationFilterList?: ReadonlyArray<AssociationFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCloudConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    Filters: optionalKey(
      Schema_Array(CloudConnectorFilter).check(isMinLength(1), isMaxLength(2)),
    ),
  }),
);

export type ListCloudConnectorsRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<CloudConnectorFilter>;
};

export const ListCloudConnectorsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudConnectors: optionalKey(Schema_Array(CloudConnectorSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListCloudConnectorsResult = {
  readonly CloudConnectors?: ReadonlyArray<CloudConnectorSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCommandInvocationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CommandId: optionalKey(CommandId),
      InstanceId: optionalKey(InstanceId),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(
        Schema_Array(CommandFilter).check(isMinLength(1), isMaxLength(5)),
      ),
      Details: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type ListCommandInvocationsRequest = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<CommandFilter>;
  readonly Details?: typeof Schema_Boolean.Type;
};

export const ListCommandsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommandId: optionalKey(CommandId),
    InstanceId: optionalKey(InstanceId),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    Filters: optionalKey(
      Schema_Array(CommandFilter).check(isMinLength(1), isMaxLength(5)),
    ),
  }),
);

export type ListCommandsRequest = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<CommandFilter>;
};

export const ListComplianceItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(ComplianceStringFilter)),
    ResourceIds: optionalKey(
      Schema_Array(ComplianceResourceId).check(isMinLength(1)),
    ),
    ResourceTypes: optionalKey(
      Schema_Array(ComplianceResourceType).check(isMinLength(1)),
    ),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
  }),
);

export type ListComplianceItemsRequest = {
  readonly Filters?: ReadonlyArray<ComplianceStringFilter>;
  readonly ResourceIds?: ReadonlyArray<ComplianceResourceId>;
  readonly ResourceTypes?: ReadonlyArray<ComplianceResourceType>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListComplianceSummariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(Schema_Array(ComplianceStringFilter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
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
    }),
);

export type ListComplianceSummariesRequest = {
  readonly Filters?: ReadonlyArray<ComplianceStringFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListResourceComplianceSummariesRequest =
  ListComplianceSummariesRequest;

export type ListResourceComplianceSummariesRequest = {
  readonly Filters?: ReadonlyArray<ComplianceStringFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDocumentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentFilterList: optionalKey(
      Schema_Array(DocumentFilter).check(isMinLength(1)),
    ),
    Filters: optionalKey(
      Schema_Array(DocumentKeyValuesFilter).check(
        isMinLength(0),
        isMaxLength(6),
      ),
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDocumentsRequest = {
  readonly DocumentFilterList?: ReadonlyArray<DocumentFilter>;
  readonly Filters?: ReadonlyArray<DocumentKeyValuesFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListNodesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyncName: optionalKey(ResourceDataSyncName),
    Filters: optionalKey(
      Schema_Array(NodeFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
  }),
);

export type ListNodesRequest = {
  readonly SyncName?: ResourceDataSyncName;
  readonly Filters?: ReadonlyArray<NodeFilter>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListNodesSummaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyncName: optionalKey(ResourceDataSyncName),
    Filters: optionalKey(
      Schema_Array(NodeFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    Aggregators: Schema_Array(NodeAggregator).check(
      isMinLength(1),
      isMaxLength(2),
    ),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
  }),
);

export type ListNodesSummaryRequest = {
  readonly SyncName?: ResourceDataSyncName;
  readonly Filters?: ReadonlyArray<NodeFilter>;
  readonly Aggregators: ReadonlyArray<NodeAggregator>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListOpsItemEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(Schema_Array(OpsItemEventFilter)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListOpsItemEventsRequest = {
  readonly Filters?: ReadonlyArray<OpsItemEventFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListOpsItemEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    Summaries: optionalKey(Schema_Array(OpsItemEventSummary)),
  }),
);

export type ListOpsItemEventsResponse = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Summaries?: ReadonlyArray<OpsItemEventSummary>;
};

export const ListOpsItemRelatedItemsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      Summaries: optionalKey(Schema_Array(OpsItemRelatedItemSummary)),
    }),
);

export type ListOpsItemRelatedItemsResponse = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Summaries?: ReadonlyArray<OpsItemRelatedItemSummary>;
};

export const ListOpsItemRelatedItemsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OpsItemId: optionalKey(OpsItemId),
      Filters: optionalKey(Schema_Array(OpsItemRelatedItemsFilter)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListOpsItemRelatedItemsRequest = {
  readonly OpsItemId?: OpsItemId;
  readonly Filters?: ReadonlyArray<OpsItemRelatedItemsFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(
      Schema_Array(OpsMetadataFilter).check(isMinLength(0), isMaxLength(10)),
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListOpsMetadataRequest = {
  readonly Filters?: ReadonlyArray<OpsMetadataFilter>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ComplianceItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceType: optionalKey(ComplianceTypeName),
    ResourceType: optionalKey(ComplianceResourceType),
    ResourceId: optionalKey(ComplianceResourceId),
    Id: optionalKey(Schema_String),
    Title: optionalKey(ComplianceItemTitle),
    Status: optionalKey(ComplianceStatus),
    Severity: optionalKey(ComplianceSeverity),
    ExecutionSummary: optionalKey(ComplianceExecutionSummary),
    Details: optionalKey(ComplianceItemDetails),
  }).annotate({ identifier: "ComplianceItem" }),
);

export type ComplianceItem = {
  readonly ComplianceType?: ComplianceTypeName;
  readonly ResourceType?: ComplianceResourceType;
  readonly ResourceId?: ComplianceResourceId;
  readonly Id?: typeof Schema_String.Type;
  readonly Title?: ComplianceItemTitle;
  readonly Status?: ComplianceStatus;
  readonly Severity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly Details?: ComplianceItemDetails;
};

export const SendAutomationSignalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomationExecutionId: AutomationExecutionId,
      SignalType: SignalType,
      Payload: optionalKey(AutomationParameterMap),
    }),
);

export type SendAutomationSignalRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
  readonly SignalType: SignalType;
  readonly Payload?: AutomationParameterMap;
};

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailureStage: optionalKey(Schema_String),
    FailureType: optionalKey(Schema_String),
    Details: optionalKey(AutomationParameterMap),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = {
  readonly FailureStage?: typeof Schema_String.Type;
  readonly FailureType?: typeof Schema_String.Type;
  readonly Details?: AutomationParameterMap;
};

export const MaintenanceWindowAutomationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentVersion: optionalKey(DocumentVersion),
      Parameters: optionalKey(AutomationParameterMap),
    }).annotate({ identifier: "MaintenanceWindowAutomationParameters" }),
  );

export type MaintenanceWindowAutomationParameters = {
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: AutomationParameterMap;
};

export const MaintenanceWindowRunCommandParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Comment: optionalKey(Comment),
      CloudWatchOutputConfig: optionalKey(CloudWatchOutputConfig),
      DocumentHash: optionalKey(DocumentHash),
      DocumentHashType: optionalKey(DocumentHashType),
      DocumentVersion: optionalKey(DocumentVersion),
      NotificationConfig: optionalKey(NotificationConfig),
      OutputS3BucketName: optionalKey(S3BucketName),
      OutputS3KeyPrefix: optionalKey(S3KeyPrefix),
      Parameters: optionalKey(Parameters),
      ServiceRoleArn: optionalKey(Schema_String),
      TimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
          isLessThanOrEqualTo(2592000).annotate({
            expected: "a value less than or equal to 2592000",
          }),
        ),
      ),
    }).annotate({ identifier: "MaintenanceWindowRunCommandParameters" }),
  );

export type MaintenanceWindowRunCommandParameters = {
  readonly Comment?: Comment;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly DocumentHash?: DocumentHash;
  readonly DocumentHashType?: DocumentHashType;
  readonly DocumentVersion?: DocumentVersion;
  readonly NotificationConfig?: NotificationConfig;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly Parameters?: Parameters;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly TimeoutSeconds?: typeof Schema_Number.Type;
};

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Target: SessionTarget,
    DocumentName: optionalKey(DocumentARN),
    Reason: optionalKey(SessionReason),
    Parameters: optionalKey(SessionManagerParameters),
  }),
);

export type StartSessionRequest = {
  readonly Target: SessionTarget;
  readonly DocumentName?: DocumentARN;
  readonly Reason?: SessionReason;
  readonly Parameters?: SessionManagerParameters;
};

export const UpdateAssociationStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: DocumentARN,
      InstanceId: InstanceId,
      AssociationStatus: AssociationStatus,
    }),
);

export type UpdateAssociationStatusRequest = {
  readonly Name: DocumentARN;
  readonly InstanceId: InstanceId;
  readonly AssociationStatus: AssociationStatus;
};

export const Association = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentARN),
    InstanceId: optionalKey(InstanceId),
    AssociationId: optionalKey(AssociationId),
    AssociationVersion: optionalKey(AssociationVersion),
    DocumentVersion: optionalKey(DocumentVersion),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    LastExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Overview: optionalKey(AssociationOverview),
    ScheduleExpression: optionalKey(ScheduleExpression),
    AssociationName: optionalKey(AssociationName),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
  }).annotate({ identifier: "Association" }),
);

export type Association = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly DocumentVersion?: DocumentVersion;
  readonly Targets?: ReadonlyArray<Target>;
  readonly LastExecutionDate?: typeof Schema_Number.Type;
  readonly Overview?: AssociationOverview;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly AssociationName?: AssociationName;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
};

export const DocumentDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sha1: optionalKey(Schema_String),
    Hash: optionalKey(DocumentHash),
    HashType: optionalKey(DocumentHashType),
    Name: optionalKey(DocumentARN),
    DisplayName: optionalKey(DocumentDisplayName),
    VersionName: optionalKey(DocumentVersionName),
    Owner: optionalKey(Schema_String),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(DocumentStatus),
    StatusInformation: optionalKey(Schema_String),
    DocumentVersion: optionalKey(DocumentVersion),
    Description: optionalKey(Schema_String),
    Parameters: optionalKey(Schema_Array(DocumentParameter)),
    PlatformTypes: optionalKey(Schema_Array(PlatformType)),
    DocumentType: optionalKey(DocumentType),
    SchemaVersion: optionalKey(DocumentSchemaVersion),
    LatestVersion: optionalKey(DocumentVersion),
    DefaultVersion: optionalKey(DocumentVersion),
    DocumentFormat: optionalKey(DocumentFormat),
    TargetType: optionalKey(TargetType),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    AttachmentsInformation: optionalKey(Schema_Array(AttachmentInformation)),
    Requires: optionalKey(Schema_Array(DocumentRequires).check(isMinLength(1))),
    Author: optionalKey(Schema_String),
    ReviewInformation: optionalKey(
      Schema_Array(ReviewInformation).check(isMinLength(1)),
    ),
    ApprovedVersion: optionalKey(DocumentVersion),
    PendingReviewVersion: optionalKey(DocumentVersion),
    ReviewStatus: optionalKey(ReviewStatus),
    Category: optionalKey(
      Schema_Array(Category).check(isMinLength(0), isMaxLength(3)),
    ),
    CategoryEnum: optionalKey(
      Schema_Array(Category).check(isMinLength(0), isMaxLength(3)),
    ),
    CloudProviders: optionalKey(
      Schema_Array(CloudProvider).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "DocumentDescription" }),
);

export type DocumentDescription = {
  readonly Sha1?: typeof Schema_String.Type;
  readonly Hash?: DocumentHash;
  readonly HashType?: DocumentHashType;
  readonly Name?: DocumentARN;
  readonly DisplayName?: DocumentDisplayName;
  readonly VersionName?: DocumentVersionName;
  readonly Owner?: typeof Schema_String.Type;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: typeof Schema_String.Type;
  readonly DocumentVersion?: DocumentVersion;
  readonly Description?: typeof Schema_String.Type;
  readonly Parameters?: ReadonlyArray<DocumentParameter>;
  readonly PlatformTypes?: ReadonlyArray<PlatformType>;
  readonly DocumentType?: DocumentType;
  readonly SchemaVersion?: DocumentSchemaVersion;
  readonly LatestVersion?: DocumentVersion;
  readonly DefaultVersion?: DocumentVersion;
  readonly DocumentFormat?: DocumentFormat;
  readonly TargetType?: TargetType;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AttachmentsInformation?: ReadonlyArray<AttachmentInformation>;
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly Author?: typeof Schema_String.Type;
  readonly ReviewInformation?: ReadonlyArray<ReviewInformation>;
  readonly ApprovedVersion?: DocumentVersion;
  readonly PendingReviewVersion?: DocumentVersion;
  readonly ReviewStatus?: ReviewStatus;
  readonly Category?: ReadonlyArray<Category>;
  readonly CategoryEnum?: ReadonlyArray<Category>;
  readonly CloudProviders?: ReadonlyArray<CloudProvider>;
};

export const OpsItemOperationalData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OpsItemDataValue).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "OpsItemOperationalData",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsItemOperationalData = Readonly<
  Record<typeof Schema_String.Type, OpsItemDataValue>
>;

export const MetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetadataValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataMap = Readonly<
  Record<typeof Schema_String.Type, MetadataValue>
>;

export const PatchFilterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PatchFilters: Schema_Array(PatchFilter).check(
      isMinLength(0),
      isMaxLength(4),
    ),
  }).annotate({ identifier: "PatchFilterGroup" }),
);

export type PatchFilterGroup = {
  readonly PatchFilters: ReadonlyArray<PatchFilter>;
};

export const ResourceDataSyncS3Destination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BucketName: ResourceDataSyncS3BucketName,
      Prefix: optionalKey(ResourceDataSyncS3Prefix),
      SyncFormat: ResourceDataSyncS3Format,
      Region: ResourceDataSyncS3Region,
      AWSKMSKeyARN: optionalKey(ResourceDataSyncAWSKMSKeyARN),
      DestinationDataSharing: optionalKey(
        ResourceDataSyncDestinationDataSharing,
      ),
    }).annotate({ identifier: "ResourceDataSyncS3Destination" }),
);

export type ResourceDataSyncS3Destination = {
  readonly BucketName: ResourceDataSyncS3BucketName;
  readonly Prefix?: ResourceDataSyncS3Prefix;
  readonly SyncFormat: ResourceDataSyncS3Format;
  readonly Region: ResourceDataSyncS3Region;
  readonly AWSKMSKeyARN?: ResourceDataSyncAWSKMSKeyARN;
  readonly DestinationDataSharing?: ResourceDataSyncDestinationDataSharing;
};

export const AssociationExecutionTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(AssociationId),
    AssociationVersion: optionalKey(AssociationVersion),
    ExecutionId: optionalKey(AssociationExecutionId),
    ResourceId: optionalKey(AssociationResourceId),
    ResourceType: optionalKey(AssociationResourceType),
    Status: optionalKey(Schema_String),
    DetailedStatus: optionalKey(Schema_String),
    LastExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OutputSource: optionalKey(OutputSource),
  }).annotate({ identifier: "AssociationExecutionTarget" }),
);

export type AssociationExecutionTarget = {
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly ExecutionId?: AssociationExecutionId;
  readonly ResourceId?: AssociationResourceId;
  readonly ResourceType?: AssociationResourceType;
  readonly Status?: typeof Schema_String.Type;
  readonly DetailedStatus?: typeof Schema_String.Type;
  readonly LastExecutionDate?: typeof Schema_Number.Type;
  readonly OutputSource?: OutputSource;
};

export const EffectivePatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Patch: optionalKey(Patch),
    PatchStatus: optionalKey(PatchStatus),
  }).annotate({ identifier: "EffectivePatch" }),
);

export type EffectivePatch = {
  readonly Patch?: Patch;
  readonly PatchStatus?: PatchStatus;
};

export const InstanceAssociationStatusInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssociationId: optionalKey(AssociationId),
      Name: optionalKey(DocumentARN),
      DocumentVersion: optionalKey(DocumentVersion),
      AssociationVersion: optionalKey(AssociationVersion),
      InstanceId: optionalKey(InstanceId),
      ExecutionDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: optionalKey(Schema_String),
      DetailedStatus: optionalKey(Schema_String),
      ExecutionSummary: optionalKey(InstanceAssociationExecutionSummary),
      ErrorCode: optionalKey(AgentErrorCode),
      OutputUrl: optionalKey(InstanceAssociationOutputUrl),
      AssociationName: optionalKey(AssociationName),
    }).annotate({ identifier: "InstanceAssociationStatusInfo" }),
);

export type InstanceAssociationStatusInfo = {
  readonly AssociationId?: AssociationId;
  readonly Name?: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly AssociationVersion?: AssociationVersion;
  readonly InstanceId?: InstanceId;
  readonly ExecutionDate?: typeof Schema_Number.Type;
  readonly Status?: typeof Schema_String.Type;
  readonly DetailedStatus?: typeof Schema_String.Type;
  readonly ExecutionSummary?: InstanceAssociationExecutionSummary;
  readonly ErrorCode?: AgentErrorCode;
  readonly OutputUrl?: InstanceAssociationOutputUrl;
  readonly AssociationName?: AssociationName;
};

export const InstanceInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: optionalKey(InstanceId),
    PingStatus: optionalKey(PingStatus),
    LastPingDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AgentVersion: optionalKey(Version),
    IsLatestVersion: optionalKey(Schema_Boolean),
    PlatformType: optionalKey(PlatformType),
    PlatformName: optionalKey(Schema_String),
    PlatformVersion: optionalKey(Schema_String),
    ActivationId: optionalKey(ActivationId),
    IamRole: optionalKey(IamRole),
    RegistrationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceType: optionalKey(ResourceType),
    Name: optionalKey(Schema_String),
    IPAddress: optionalKey(IPAddress),
    ComputerName: optionalKey(ComputerName),
    AssociationStatus: optionalKey(Schema_String),
    LastAssociationExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulAssociationExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssociationOverview: optionalKey(InstanceAggregatedAssociationOverview),
    SourceId: optionalKey(SourceId),
    SourceType: optionalKey(SourceType),
    SourceLocation: optionalKey(SourceLocation),
  }).annotate({ identifier: "InstanceInformation" }),
);

export type InstanceInformation = {
  readonly InstanceId?: InstanceId;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: typeof Schema_Number.Type;
  readonly AgentVersion?: Version;
  readonly IsLatestVersion?: typeof Schema_Boolean.Type;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: typeof Schema_String.Type;
  readonly PlatformVersion?: typeof Schema_String.Type;
  readonly ActivationId?: ActivationId;
  readonly IamRole?: IamRole;
  readonly RegistrationDate?: typeof Schema_Number.Type;
  readonly ResourceType?: ResourceType;
  readonly Name?: typeof Schema_String.Type;
  readonly IPAddress?: IPAddress;
  readonly ComputerName?: ComputerName;
  readonly AssociationStatus?: typeof Schema_String.Type;
  readonly LastAssociationExecutionDate?: typeof Schema_Number.Type;
  readonly LastSuccessfulAssociationExecutionDate?: typeof Schema_Number.Type;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: SourceId;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: SourceLocation;
};

export const InstanceProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(InstanceName),
    InstanceId: optionalKey(InstanceId),
    InstanceType: optionalKey(InstanceType),
    InstanceRole: optionalKey(InstanceRole),
    KeyName: optionalKey(KeyName),
    InstanceState: optionalKey(InstanceState),
    Architecture: optionalKey(Architecture),
    IPAddress: optionalKey(IPAddress),
    LaunchTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PingStatus: optionalKey(PingStatus),
    LastPingDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AgentVersion: optionalKey(Version),
    PlatformType: optionalKey(PlatformType),
    PlatformName: optionalKey(PlatformName),
    PlatformVersion: optionalKey(PlatformVersion),
    ActivationId: optionalKey(ActivationId),
    IamRole: optionalKey(IamRole),
    RegistrationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceType: optionalKey(Schema_String),
    ComputerName: optionalKey(ComputerName),
    AssociationStatus: optionalKey(Schema_String),
    LastAssociationExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulAssociationExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssociationOverview: optionalKey(InstanceAggregatedAssociationOverview),
    SourceId: optionalKey(SourceId),
    SourceType: optionalKey(SourceType),
    SourceLocation: optionalKey(SourceLocation),
    AvailabilityZone: optionalKey(AvailabilityZone),
  }).annotate({ identifier: "InstanceProperty" }),
);

export type InstanceProperty = {
  readonly Name?: InstanceName;
  readonly InstanceId?: InstanceId;
  readonly InstanceType?: InstanceType;
  readonly InstanceRole?: InstanceRole;
  readonly KeyName?: KeyName;
  readonly InstanceState?: InstanceState;
  readonly Architecture?: Architecture;
  readonly IPAddress?: IPAddress;
  readonly LaunchTime?: typeof Schema_Number.Type;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: typeof Schema_Number.Type;
  readonly AgentVersion?: Version;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: PlatformName;
  readonly PlatformVersion?: PlatformVersion;
  readonly ActivationId?: ActivationId;
  readonly IamRole?: IamRole;
  readonly RegistrationDate?: typeof Schema_Number.Type;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly ComputerName?: ComputerName;
  readonly AssociationStatus?: typeof Schema_String.Type;
  readonly LastAssociationExecutionDate?: typeof Schema_Number.Type;
  readonly LastSuccessfulAssociationExecutionDate?: typeof Schema_Number.Type;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: SourceId;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: SourceLocation;
  readonly AvailabilityZone?: AvailabilityZone;
};

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(SessionId),
    Target: optionalKey(SessionTarget),
    Status: optionalKey(SessionStatus),
    StartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DocumentName: optionalKey(DocumentName),
    Owner: optionalKey(SessionOwner),
    Reason: optionalKey(SessionReason),
    Details: optionalKey(SessionDetails),
    OutputUrl: optionalKey(SessionManagerOutputUrl),
    MaxSessionDuration: optionalKey(MaxSessionDuration),
    AccessType: optionalKey(AccessType),
  }).annotate({ identifier: "Session" }),
);

export type Session = {
  readonly SessionId?: SessionId;
  readonly Target?: SessionTarget;
  readonly Status?: SessionStatus;
  readonly StartDate?: typeof Schema_Number.Type;
  readonly EndDate?: typeof Schema_Number.Type;
  readonly DocumentName?: DocumentName;
  readonly Owner?: SessionOwner;
  readonly Reason?: SessionReason;
  readonly Details?: SessionDetails;
  readonly OutputUrl?: SessionManagerOutputUrl;
  readonly MaxSessionDuration?: MaxSessionDuration;
  readonly AccessType?: AccessType;
};

export const ExecutionPreview = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Automation: AutomationExecutionPreview,
      }).annotate({ title: "Automation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExecutionPreview" }),
);

export type ExecutionPreview = {
  readonly Automation: AutomationExecutionPreview;
};

export const InventoryItemSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeName: InventoryItemTypeName,
    Version: optionalKey(InventoryItemSchemaVersion),
    Attributes: Schema_Array(InventoryItemAttribute).check(
      isMinLength(1),
      isMaxLength(50),
    ),
    DisplayName: optionalKey(Schema_String),
  }).annotate({ identifier: "InventoryItemSchema" }),
);

export type InventoryItemSchema = {
  readonly TypeName: InventoryItemTypeName;
  readonly Version?: InventoryItemSchemaVersion;
  readonly Attributes: ReadonlyArray<InventoryItemAttribute>;
  readonly DisplayName?: typeof Schema_String.Type;
};

export const MaintenanceWindowTaskParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, MaintenanceWindowTaskParameterValueExpression)
      .annotate({ format: "password" })
      .check(
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).annotate({
          identifier: "MaintenanceWindowTaskParameters",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type MaintenanceWindowTaskParameters = Readonly<
  Record<
    typeof Schema_String.Type,
    MaintenanceWindowTaskParameterValueExpression
  >
>;

export const OpsAggregator: Codec<OpsAggregator> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregatorType: optionalKey(OpsAggregatorType),
      TypeName: optionalKey(OpsDataTypeName),
      AttributeName: optionalKey(OpsDataAttributeName),
      Values: optionalKey(OpsAggregatorValueMap),
      Filters: optionalKey(
        Schema_Array(OpsFilter).check(isMinLength(1), isMaxLength(5)),
      ),
      Aggregators: optionalKey(
        Schema_Array(suspend((): Codec<OpsAggregator> => OpsAggregator)).check(
          isMinLength(1),
          isMaxLength(12),
        ),
      ),
    }).annotate({ identifier: "OpsAggregator" }),
  );

export type OpsAggregator = {
  readonly AggregatorType?: OpsAggregatorType;
  readonly TypeName?: OpsDataTypeName;
  readonly AttributeName?: OpsDataAttributeName;
  readonly Values?: OpsAggregatorValueMap;
  readonly Filters?: ReadonlyArray<OpsFilter>;
  readonly Aggregators?: ReadonlyArray<OpsAggregator>;
};

export const CommandInvocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommandId: optionalKey(CommandId),
    InstanceId: optionalKey(InstanceId),
    InstanceName: optionalKey(InstanceTagName),
    Comment: optionalKey(Comment),
    DocumentName: optionalKey(DocumentName),
    DocumentVersion: optionalKey(DocumentVersion),
    RequestedDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(CommandInvocationStatus),
    StatusDetails: optionalKey(StatusDetails),
    TraceOutput: optionalKey(InvocationTraceOutput),
    StandardOutputUrl: optionalKey(Schema_String),
    StandardErrorUrl: optionalKey(Schema_String),
    CommandPlugins: optionalKey(Schema_Array(CommandPlugin)),
    ServiceRole: optionalKey(Schema_String),
    NotificationConfig: optionalKey(NotificationConfig),
    CloudWatchOutputConfig: optionalKey(CloudWatchOutputConfig),
  }).annotate({ identifier: "CommandInvocation" }),
);

export type CommandInvocation = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly InstanceName?: InstanceTagName;
  readonly Comment?: Comment;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly RequestedDateTime?: typeof Schema_Number.Type;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: StatusDetails;
  readonly TraceOutput?: InvocationTraceOutput;
  readonly StandardOutputUrl?: typeof Schema_String.Type;
  readonly StandardErrorUrl?: typeof Schema_String.Type;
  readonly CommandPlugins?: ReadonlyArray<CommandPlugin>;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const ComplianceSummaryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceType: optionalKey(ComplianceTypeName),
    CompliantSummary: optionalKey(CompliantSummary),
    NonCompliantSummary: optionalKey(NonCompliantSummary),
  }).annotate({ identifier: "ComplianceSummaryItem" }),
);

export type ComplianceSummaryItem = {
  readonly ComplianceType?: ComplianceTypeName;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const ResourceComplianceSummaryItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ComplianceType: optionalKey(ComplianceTypeName),
      ResourceType: optionalKey(ComplianceResourceType),
      ResourceId: optionalKey(ComplianceResourceId),
      Status: optionalKey(ComplianceStatus),
      OverallSeverity: optionalKey(ComplianceSeverity),
      ExecutionSummary: optionalKey(ComplianceExecutionSummary),
      CompliantSummary: optionalKey(CompliantSummary),
      NonCompliantSummary: optionalKey(NonCompliantSummary),
    }).annotate({ identifier: "ResourceComplianceSummaryItem" }),
);

export type ResourceComplianceSummaryItem = {
  readonly ComplianceType?: ComplianceTypeName;
  readonly ResourceType?: ComplianceResourceType;
  readonly ResourceId?: ComplianceResourceId;
  readonly Status?: ComplianceStatus;
  readonly OverallSeverity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const DocumentReviews = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: DocumentReviewAction,
    Comment: optionalKey(
      Schema_Array(DocumentReviewCommentSource).check(
        isMinLength(0),
        isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "DocumentReviews" }),
);

export type DocumentReviews = {
  readonly Action: DocumentReviewAction;
  readonly Comment?: ReadonlyArray<DocumentReviewCommentSource>;
};

export const DocumentReviewerResponseSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CreateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ReviewStatus: optionalKey(ReviewStatus),
      Comment: optionalKey(
        Schema_Array(DocumentReviewCommentSource).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      Reviewer: optionalKey(Reviewer),
    }).annotate({ identifier: "DocumentReviewerResponseSource" }),
);

export type DocumentReviewerResponseSource = {
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly UpdatedTime?: typeof Schema_Number.Type;
  readonly ReviewStatus?: ReviewStatus;
  readonly Comment?: ReadonlyArray<DocumentReviewCommentSource>;
  readonly Reviewer?: Reviewer;
};

export const ValidationFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(ValidationFindingType),
    Code: optionalKey(ValidationFindingCode),
    Message: optionalKey(Schema_String),
    ProviderMessage: optionalKey(Schema_String),
    Scope: optionalKey(ValidationFindingScope),
  }).annotate({ identifier: "ValidationFinding" }),
);

export type ValidationFinding = {
  readonly Type?: ValidationFindingType;
  readonly Code?: ValidationFindingCode;
  readonly Message?: typeof Schema_String.Type;
  readonly ProviderMessage?: typeof Schema_String.Type;
  readonly Scope?: ValidationFindingScope;
};

export const ResourceDataSyncAwsOrganizationsSource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationSourceType: ResourceDataSyncOrganizationSourceType,
      OrganizationalUnits: optionalKey(
        Schema_Array(ResourceDataSyncOrganizationalUnit).check(
          isMinLength(1),
          isMaxLength(1000),
        ),
      ),
    }).annotate({ identifier: "ResourceDataSyncAwsOrganizationsSource" }),
  );

export type ResourceDataSyncAwsOrganizationsSource = {
  readonly OrganizationSourceType: ResourceDataSyncOrganizationSourceType;
  readonly OrganizationalUnits?: ReadonlyArray<ResourceDataSyncOrganizationalUnit>;
};

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Instance: InstanceInfo,
      }).annotate({ title: "Instance" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NodeType" }),
);

export type NodeType = {
  readonly Instance: InstanceInfo;
};

export const ConfigurationTargets = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Subscriptions: Schema_Array(AzureSubscription).check(
          isMinLength(1),
          isMaxLength(75),
        ),
      }).annotate({ title: "Subscriptions" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigurationTargets" }),
);

export type ConfigurationTargets = {
  readonly Subscriptions: ReadonlyArray<AzureSubscription>;
};

export const GcpConfigurationTargets = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Projects: Schema_Array(GcpProject).check(
          isMinLength(1),
          isMaxLength(75),
        ),
      }).annotate({ title: "Projects" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GcpConfigurationTargets" }),
);

export type GcpConfigurationTargets = {
  readonly Projects: ReadonlyArray<GcpProject>;
};

export const DescribePatchGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mappings: optionalKey(Schema_Array(PatchGroupPatchBaselineMapping)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribePatchGroupsResult = {
  readonly Mappings?: ReadonlyArray<PatchGroupPatchBaselineMapping>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DeleteInventoryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeletionId: optionalKey(UUID),
    TypeName: optionalKey(InventoryItemTypeName),
    DeletionSummary: optionalKey(InventoryDeletionSummary),
  }),
);

export type DeleteInventoryResult = {
  readonly DeletionId?: UUID;
  readonly TypeName?: InventoryItemTypeName;
  readonly DeletionSummary?: InventoryDeletionSummary;
};

export const InventoryDeletionStatusItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeletionId: optionalKey(UUID),
      TypeName: optionalKey(InventoryItemTypeName),
      DeletionStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastStatus: optionalKey(InventoryDeletionStatus),
      LastStatusMessage: optionalKey(Schema_String),
      DeletionSummary: optionalKey(InventoryDeletionSummary),
      LastStatusUpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "InventoryDeletionStatusItem" }),
);

export type InventoryDeletionStatusItem = {
  readonly DeletionId?: UUID;
  readonly TypeName?: InventoryItemTypeName;
  readonly DeletionStartTime?: typeof Schema_Number.Type;
  readonly LastStatus?: InventoryDeletionStatus;
  readonly LastStatusMessage?: typeof Schema_String.Type;
  readonly DeletionSummary?: InventoryDeletionSummary;
  readonly LastStatusUpdateTime?: typeof Schema_Number.Type;
};

export const DescribeActivationsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationList: optionalKey(Schema_Array(Activation)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeActivationsResult = {
  readonly ActivationList?: ReadonlyArray<Activation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Targets: optionalKey(Schema_Array(MaintenanceWindowTarget)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowTargetsResult = {
  readonly Targets?: ReadonlyArray<MaintenanceWindowTarget>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDocumentsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentIdentifiers: optionalKey(Schema_Array(DocumentIdentifier)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDocumentsResult = {
  readonly DocumentIdentifiers?: ReadonlyArray<DocumentIdentifier>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const InventoryResultItemMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, InventoryResultItem).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "InventoryResultItemMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InventoryResultItemMap = Readonly<
  Record<typeof Schema_String.Type, InventoryResultItem>
>;

export const PutComplianceItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: ComplianceResourceId,
    ResourceType: ComplianceResourceType,
    ComplianceType: ComplianceTypeName,
    ExecutionSummary: ComplianceExecutionSummary,
    Items: Schema_Array(ComplianceItemEntry).check(
      isMinLength(0),
      isMaxLength(10000),
    ),
    ItemContentHash: optionalKey(ComplianceItemContentHash),
    UploadType: optionalKey(ComplianceUploadType),
  }),
);

export type PutComplianceItemsRequest = {
  readonly ResourceId: ComplianceResourceId;
  readonly ResourceType: ComplianceResourceType;
  readonly ComplianceType: ComplianceTypeName;
  readonly ExecutionSummary: ComplianceExecutionSummary;
  readonly Items: ReadonlyArray<ComplianceItemEntry>;
  readonly ItemContentHash?: ComplianceItemContentHash;
  readonly UploadType?: ComplianceUploadType;
};

export const PutInventoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: InstanceId,
    Items: Schema_Array(InventoryItem).check(isMinLength(1), isMaxLength(30)),
  }),
);

export type PutInventoryRequest = {
  readonly InstanceId: InstanceId;
  readonly Items: ReadonlyArray<InventoryItem>;
};

export const OpsEntityItemMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OpsEntityItem).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "OpsEntityItemMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsEntityItemMap = Readonly<
  Record<typeof Schema_String.Type, OpsEntityItem>
>;

export const InventoryAggregator: Codec<InventoryAggregator> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Expression: optionalKey(InventoryAggregatorExpression),
      Aggregators: optionalKey(
        Schema_Array(
          suspend((): Codec<InventoryAggregator> => InventoryAggregator),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
      Groups: optionalKey(
        Schema_Array(InventoryGroup).check(isMinLength(1), isMaxLength(15)),
      ),
    }).annotate({ identifier: "InventoryAggregator" }),
  );

export type InventoryAggregator = {
  readonly Expression?: InventoryAggregatorExpression;
  readonly Aggregators?: ReadonlyArray<InventoryAggregator>;
  readonly Groups?: ReadonlyArray<InventoryGroup>;
};

export const SendCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceIds: optionalKey(
      Schema_Array(InstanceId).check(isMinLength(0), isMaxLength(50)),
    ),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    DocumentName: DocumentARN,
    DocumentVersion: optionalKey(DocumentVersion),
    DocumentHash: optionalKey(DocumentHash),
    DocumentHashType: optionalKey(DocumentHashType),
    TimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
    ),
    Comment: optionalKey(Comment),
    Parameters: optionalKey(Parameters),
    OutputS3Region: optionalKey(S3Region),
    OutputS3BucketName: optionalKey(S3BucketName),
    OutputS3KeyPrefix: optionalKey(S3KeyPrefix),
    MaxConcurrency: optionalKey(MaxConcurrency),
    MaxErrors: optionalKey(MaxErrors),
    ServiceRoleArn: optionalKey(Schema_String),
    NotificationConfig: optionalKey(NotificationConfig),
    CloudWatchOutputConfig: optionalKey(CloudWatchOutputConfig),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
  }),
);

export type SendCommandRequest = {
  readonly InstanceIds?: ReadonlyArray<InstanceId>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly DocumentName: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly DocumentHash?: DocumentHash;
  readonly DocumentHashType?: DocumentHashType;
  readonly TimeoutSeconds?: typeof Schema_Number.Type;
  readonly Comment?: Comment;
  readonly Parameters?: Parameters;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const TargetLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Accounts: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
    ),
    Regions: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
    ),
    TargetLocationMaxConcurrency: optionalKey(MaxConcurrency),
    TargetLocationMaxErrors: optionalKey(MaxErrors),
    ExecutionRoleName: optionalKey(ExecutionRoleName),
    TargetLocationAlarmConfiguration: optionalKey(AlarmConfiguration),
    IncludeChildOrganizationUnits: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ExcludeAccounts: optionalKey(
      Schema_Array(ExcludeAccount).check(isMinLength(1), isMaxLength(5000)),
    ),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(1)),
    ),
    TargetsMaxConcurrency: optionalKey(MaxConcurrency),
    TargetsMaxErrors: optionalKey(MaxErrors),
  }).annotate({ identifier: "TargetLocation" }),
);

export type TargetLocation = {
  readonly Accounts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Regions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetLocationMaxConcurrency?: MaxConcurrency;
  readonly TargetLocationMaxErrors?: MaxErrors;
  readonly ExecutionRoleName?: ExecutionRoleName;
  readonly TargetLocationAlarmConfiguration?: AlarmConfiguration;
  readonly IncludeChildOrganizationUnits?: typeof Schema_Boolean.Type;
  readonly ExcludeAccounts?: ReadonlyArray<ExcludeAccount>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetsMaxConcurrency?: MaxConcurrency;
  readonly TargetsMaxErrors?: MaxErrors;
};

export const AssociationExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(AssociationId),
    AssociationVersion: optionalKey(AssociationVersion),
    ExecutionId: optionalKey(AssociationExecutionId),
    Status: optionalKey(Schema_String),
    DetailedStatus: optionalKey(Schema_String),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceCountByStatus: optionalKey(Schema_String),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
    TriggeredAlarms: optionalKey(
      Schema_Array(AlarmStateInformation).check(isMinLength(1), isMaxLength(1)),
    ),
  }).annotate({ identifier: "AssociationExecution" }),
);

export type AssociationExecution = {
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly ExecutionId?: AssociationExecutionId;
  readonly Status?: typeof Schema_String.Type;
  readonly DetailedStatus?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastExecutionDate?: typeof Schema_Number.Type;
  readonly ResourceCountByStatus?: typeof Schema_String.Type;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const MaintenanceWindowExecutionTaskIdentity =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: optionalKey(MaintenanceWindowExecutionTaskId),
      Status: optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: optionalKey(MaintenanceWindowExecutionStatusDetails),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TaskArn: optionalKey(MaintenanceWindowTaskArn),
      TaskType: optionalKey(MaintenanceWindowTaskType),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
      TriggeredAlarms: optionalKey(
        Schema_Array(AlarmStateInformation).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }).annotate({ identifier: "MaintenanceWindowExecutionTaskIdentity" }),
  );

export type MaintenanceWindowExecutionTaskIdentity = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const Command = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CommandId: optionalKey(CommandId),
    DocumentName: optionalKey(DocumentName),
    DocumentVersion: optionalKey(DocumentVersion),
    Comment: optionalKey(Comment),
    ExpiresAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Parameters: optionalKey(Parameters),
    InstanceIds: optionalKey(
      Schema_Array(InstanceId).check(isMinLength(0), isMaxLength(50)),
    ),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    RequestedDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(CommandStatus),
    StatusDetails: optionalKey(StatusDetails),
    OutputS3Region: optionalKey(S3Region),
    OutputS3BucketName: optionalKey(S3BucketName),
    OutputS3KeyPrefix: optionalKey(S3KeyPrefix),
    MaxConcurrency: optionalKey(MaxConcurrency),
    MaxErrors: optionalKey(MaxErrors),
    TargetCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    CompletedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ErrorCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    DeliveryTimedOutCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ServiceRole: optionalKey(Schema_String),
    NotificationConfig: optionalKey(NotificationConfig),
    CloudWatchOutputConfig: optionalKey(CloudWatchOutputConfig),
    TimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
    ),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
    TriggeredAlarms: optionalKey(
      Schema_Array(AlarmStateInformation).check(isMinLength(1), isMaxLength(1)),
    ),
  }).annotate({ identifier: "Command" }),
);

export type Command = {
  readonly CommandId?: CommandId;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Comment?: Comment;
  readonly ExpiresAfter?: typeof Schema_Number.Type;
  readonly Parameters?: Parameters;
  readonly InstanceIds?: ReadonlyArray<InstanceId>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly RequestedDateTime?: typeof Schema_Number.Type;
  readonly Status?: CommandStatus;
  readonly StatusDetails?: StatusDetails;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly TargetCount?: typeof Schema_Number.Type;
  readonly CompletedCount?: typeof Schema_Number.Type;
  readonly ErrorCount?: typeof Schema_Number.Type;
  readonly DeliveryTimedOutCount?: typeof Schema_Number.Type;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly TimeoutSeconds?: typeof Schema_Number.Type;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const ListComplianceItemsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceItems: optionalKey(Schema_Array(ComplianceItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListComplianceItemsResult = {
  readonly ComplianceItems?: ReadonlyArray<ComplianceItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const MaintenanceWindowTaskInvocationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RunCommand: optionalKey(MaintenanceWindowRunCommandParameters),
      Automation: optionalKey(MaintenanceWindowAutomationParameters),
      StepFunctions: optionalKey(MaintenanceWindowStepFunctionsParameters),
      Lambda: optionalKey(MaintenanceWindowLambdaParameters),
    }).annotate({ identifier: "MaintenanceWindowTaskInvocationParameters" }),
  );

export type MaintenanceWindowTaskInvocationParameters = {
  readonly RunCommand?: MaintenanceWindowRunCommandParameters;
  readonly Automation?: MaintenanceWindowAutomationParameters;
  readonly StepFunctions?: MaintenanceWindowStepFunctionsParameters;
  readonly Lambda?: MaintenanceWindowLambdaParameters;
};

export const ListAssociationsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Associations: optionalKey(Schema_Array(Association)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAssociationsResult = {
  readonly Associations?: ReadonlyArray<Association>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateDocumentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentDescription: optionalKey(DocumentDescription),
  }),
);

export type CreateDocumentResult = {
  readonly DocumentDescription?: DocumentDescription;
};

export const DescribeDocumentResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Document: optionalKey(DocumentDescription),
  }),
);

export type DescribeDocumentResult = {
  readonly Document?: DocumentDescription;
};

export const UpdateDocumentResult = CreateDocumentResult;

export type UpdateDocumentResult = {
  readonly DocumentDescription?: DocumentDescription;
};

export const CreateOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: OpsItemDescription,
    OpsItemType: optionalKey(Schema_String),
    OperationalData: optionalKey(OpsItemOperationalData),
    Notifications: optionalKey(Schema_Array(OpsItemNotification)),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    RelatedOpsItems: optionalKey(Schema_Array(RelatedOpsItem)),
    Source: OpsItemSource,
    Title: OpsItemTitle,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    Category: optionalKey(OpsItemCategory),
    Severity: optionalKey(OpsItemSeverity),
    ActualStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActualEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AccountId: optionalKey(OpsItemAccountId),
  }),
);

export type CreateOpsItemRequest = {
  readonly Description: OpsItemDescription;
  readonly OpsItemType?: typeof Schema_String.Type;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Notifications?: ReadonlyArray<OpsItemNotification>;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RelatedOpsItems?: ReadonlyArray<RelatedOpsItem>;
  readonly Source: OpsItemSource;
  readonly Title: OpsItemTitle;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly ActualStartTime?: typeof Schema_Number.Type;
  readonly ActualEndTime?: typeof Schema_Number.Type;
  readonly PlannedStartTime?: typeof Schema_Number.Type;
  readonly PlannedEndTime?: typeof Schema_Number.Type;
  readonly AccountId?: OpsItemAccountId;
};

export const UpdateOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(OpsItemDescription),
    OperationalData: optionalKey(OpsItemOperationalData),
    OperationalDataToDelete: optionalKey(Schema_Array(Schema_String)),
    Notifications: optionalKey(Schema_Array(OpsItemNotification)),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    RelatedOpsItems: optionalKey(Schema_Array(RelatedOpsItem)),
    Status: optionalKey(OpsItemStatus),
    OpsItemId: OpsItemId,
    Title: optionalKey(OpsItemTitle),
    Category: optionalKey(OpsItemCategory),
    Severity: optionalKey(OpsItemSeverity),
    ActualStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActualEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OpsItemArn: optionalKey(OpsItemArn),
  }),
);

export type UpdateOpsItemRequest = {
  readonly Description?: OpsItemDescription;
  readonly OperationalData?: OpsItemOperationalData;
  readonly OperationalDataToDelete?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Notifications?: ReadonlyArray<OpsItemNotification>;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RelatedOpsItems?: ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId: OpsItemId;
  readonly Title?: OpsItemTitle;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly ActualStartTime?: typeof Schema_Number.Type;
  readonly ActualEndTime?: typeof Schema_Number.Type;
  readonly PlannedStartTime?: typeof Schema_Number.Type;
  readonly PlannedEndTime?: typeof Schema_Number.Type;
  readonly OpsItemArn?: OpsItemArn;
};

export const OpsItemSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedBy: optionalKey(Schema_String),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedBy: optionalKey(Schema_String),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    Source: optionalKey(OpsItemSource),
    Status: optionalKey(OpsItemStatus),
    OpsItemId: optionalKey(OpsItemId),
    Title: optionalKey(OpsItemTitle),
    OperationalData: optionalKey(OpsItemOperationalData),
    Category: optionalKey(OpsItemCategory),
    Severity: optionalKey(OpsItemSeverity),
    OpsItemType: optionalKey(Schema_String),
    ActualStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActualEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OpsItemSummary" }),
);

export type OpsItemSummary = {
  readonly CreatedBy?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastModifiedBy?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Priority?: typeof Schema_Number.Type;
  readonly Source?: OpsItemSource;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: OpsItemId;
  readonly Title?: OpsItemTitle;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly OpsItemType?: typeof Schema_String.Type;
  readonly ActualStartTime?: typeof Schema_Number.Type;
  readonly ActualEndTime?: typeof Schema_Number.Type;
  readonly PlannedStartTime?: typeof Schema_Number.Type;
  readonly PlannedEndTime?: typeof Schema_Number.Type;
};

export const OpsItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreatedBy: optionalKey(Schema_String),
    OpsItemType: optionalKey(Schema_String),
    CreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(OpsItemDescription),
    LastModifiedBy: optionalKey(Schema_String),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Notifications: optionalKey(Schema_Array(OpsItemNotification)),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    RelatedOpsItems: optionalKey(Schema_Array(RelatedOpsItem)),
    Status: optionalKey(OpsItemStatus),
    OpsItemId: optionalKey(OpsItemId),
    Version: optionalKey(Schema_String),
    Title: optionalKey(OpsItemTitle),
    Source: optionalKey(OpsItemSource),
    OperationalData: optionalKey(OpsItemOperationalData),
    Category: optionalKey(OpsItemCategory),
    Severity: optionalKey(OpsItemSeverity),
    ActualStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActualEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PlannedEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OpsItemArn: optionalKey(OpsItemArn),
  }).annotate({ identifier: "OpsItem" }),
);

export type OpsItem = {
  readonly CreatedBy?: typeof Schema_String.Type;
  readonly OpsItemType?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Description?: OpsItemDescription;
  readonly LastModifiedBy?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
  readonly Notifications?: ReadonlyArray<OpsItemNotification>;
  readonly Priority?: typeof Schema_Number.Type;
  readonly RelatedOpsItems?: ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: OpsItemId;
  readonly Version?: typeof Schema_String.Type;
  readonly Title?: OpsItemTitle;
  readonly Source?: OpsItemSource;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly ActualStartTime?: typeof Schema_Number.Type;
  readonly ActualEndTime?: typeof Schema_Number.Type;
  readonly PlannedStartTime?: typeof Schema_Number.Type;
  readonly PlannedEndTime?: typeof Schema_Number.Type;
  readonly OpsItemArn?: OpsItemArn;
};

export const CreateOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: OpsMetadataResourceId,
    Metadata: optionalKey(MetadataMap),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
  }),
);

export type CreateOpsMetadataRequest = {
  readonly ResourceId: OpsMetadataResourceId;
  readonly Metadata?: MetadataMap;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetOpsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(OpsMetadataResourceId),
    Metadata: optionalKey(MetadataMap),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetOpsMetadataResult = {
  readonly ResourceId?: OpsMetadataResourceId;
  readonly Metadata?: MetadataMap;
  readonly NextToken?: typeof Schema_String.Type;
};

export const UpdateOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsMetadataArn: OpsMetadataArn,
    MetadataToUpdate: optionalKey(MetadataMap),
    KeysToDelete: optionalKey(
      Schema_Array(MetadataKey).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type UpdateOpsMetadataRequest = {
  readonly OpsMetadataArn: OpsMetadataArn;
  readonly MetadataToUpdate?: MetadataMap;
  readonly KeysToDelete?: ReadonlyArray<MetadataKey>;
};

export const PatchRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PatchFilterGroup: PatchFilterGroup,
    ComplianceLevel: optionalKey(PatchComplianceLevel),
    ApproveAfterDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(360).annotate({
          expected: "a value less than or equal to 360",
        }),
      ),
    ),
    ApproveUntilDate: optionalKey(PatchStringDateTime),
    EnableNonSecurity: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "PatchRule" }),
);

export type PatchRule = {
  readonly PatchFilterGroup: PatchFilterGroup;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApproveAfterDays?: typeof Schema_Number.Type;
  readonly ApproveUntilDate?: PatchStringDateTime;
  readonly EnableNonSecurity?: typeof Schema_Boolean.Type;
};

export const DescribeAssociationExecutionTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationExecutionTargets: optionalKey(
        Schema_Array(AssociationExecutionTarget),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAssociationExecutionTargetsResult = {
  readonly AssociationExecutionTargets?: ReadonlyArray<AssociationExecutionTarget>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeEffectivePatchesForPatchBaselineResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EffectivePatches: optionalKey(Schema_Array(EffectivePatch)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeEffectivePatchesForPatchBaselineResult = {
  readonly EffectivePatches?: ReadonlyArray<EffectivePatch>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstanceAssociationsStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceAssociationStatusInfos: optionalKey(
        Schema_Array(InstanceAssociationStatusInfo),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstanceAssociationsStatusResult = {
  readonly InstanceAssociationStatusInfos?: ReadonlyArray<InstanceAssociationStatusInfo>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstanceInformationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceInformationList: optionalKey(Schema_Array(InstanceInformation)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstanceInformationResult = {
  readonly InstanceInformationList?: ReadonlyArray<InstanceInformation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeInstancePropertiesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceProperties: optionalKey(Schema_Array(InstanceProperty)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInstancePropertiesResult = {
  readonly InstanceProperties?: ReadonlyArray<InstanceProperty>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sessions: optionalKey(Schema_Array(Session)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeSessionsResponse = {
  readonly Sessions?: ReadonlyArray<Session>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetExecutionPreviewResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExecutionPreviewId: optionalKey(ExecutionPreviewId),
      EndedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: optionalKey(ExecutionPreviewStatus),
      StatusMessage: optionalKey(Schema_String),
      ExecutionPreview: optionalKey(ExecutionPreview),
    }),
);

export type GetExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: ExecutionPreviewId;
  readonly EndedAt?: typeof Schema_Number.Type;
  readonly Status?: ExecutionPreviewStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly ExecutionPreview?: ExecutionPreview;
};

export const GetInventorySchemaResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Schemas: optionalKey(Schema_Array(InventoryItemSchema)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetInventorySchemaResult = {
  readonly Schemas?: ReadonlyArray<InventoryItemSchema>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetMaintenanceWindowExecutionTaskResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionId: optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: optionalKey(MaintenanceWindowExecutionTaskId),
      TaskArn: optionalKey(MaintenanceWindowTaskArn),
      ServiceRole: optionalKey(Schema_String),
      Type: optionalKey(MaintenanceWindowTaskType),
      TaskParameters: optionalKey(
        Schema_Array(MaintenanceWindowTaskParameters).annotate({
          format: "password",
        }),
      ),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      Status: optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: optionalKey(MaintenanceWindowExecutionStatusDetails),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
      TriggeredAlarms: optionalKey(
        Schema_Array(AlarmStateInformation).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }),
  );

export type GetMaintenanceWindowExecutionTaskResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRole?: typeof Schema_String.Type;
  readonly Type?: MaintenanceWindowTaskType;
  readonly TaskParameters?: ReadonlyArray<MaintenanceWindowTaskParameters>;
  readonly Priority?: typeof Schema_Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const MaintenanceWindowTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WindowId: optionalKey(MaintenanceWindowId),
    WindowTaskId: optionalKey(MaintenanceWindowTaskId),
    TaskArn: optionalKey(MaintenanceWindowTaskArn),
    Type: optionalKey(MaintenanceWindowTaskType),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    TaskParameters: optionalKey(MaintenanceWindowTaskParameters),
    Priority: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LoggingInfo: optionalKey(LoggingInfo),
    ServiceRoleArn: optionalKey(Schema_String),
    MaxConcurrency: optionalKey(MaxConcurrency),
    MaxErrors: optionalKey(MaxErrors),
    Name: optionalKey(MaintenanceWindowName),
    Description: optionalKey(MaintenanceWindowDescription),
    CutoffBehavior: optionalKey(MaintenanceWindowTaskCutoffBehavior),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
  }).annotate({ identifier: "MaintenanceWindowTask" }),
);

export type MaintenanceWindowTask = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly Type?: MaintenanceWindowTaskType;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly Priority?: typeof Schema_Number.Type;
  readonly LoggingInfo?: LoggingInfo;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const GetOpsSummaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyncName: optionalKey(ResourceDataSyncName),
    Filters: optionalKey(
      Schema_Array(OpsFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    Aggregators: optionalKey(
      Schema_Array(OpsAggregator).check(isMinLength(1), isMaxLength(12)),
    ),
    ResultAttributes: optionalKey(
      Schema_Array(OpsResultAttribute).check(isMinLength(1)),
    ),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
  }),
);

export type GetOpsSummaryRequest = {
  readonly SyncName?: ResourceDataSyncName;
  readonly Filters?: ReadonlyArray<OpsFilter>;
  readonly Aggregators?: ReadonlyArray<OpsAggregator>;
  readonly ResultAttributes?: ReadonlyArray<OpsResultAttribute>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListCommandInvocationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CommandInvocations: optionalKey(Schema_Array(CommandInvocation)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListCommandInvocationsResult = {
  readonly CommandInvocations?: ReadonlyArray<CommandInvocation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListComplianceSummariesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ComplianceSummaryItems: optionalKey(Schema_Array(ComplianceSummaryItem)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListComplianceSummariesResult = {
  readonly ComplianceSummaryItems?: ReadonlyArray<ComplianceSummaryItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListResourceComplianceSummariesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceComplianceSummaryItems: optionalKey(
        Schema_Array(ResourceComplianceSummaryItem),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListResourceComplianceSummariesResult = {
  readonly ResourceComplianceSummaryItems?: ReadonlyArray<ResourceComplianceSummaryItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const UpdateDocumentMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: DocumentName,
      DocumentVersion: optionalKey(DocumentVersion),
      DocumentReviews: DocumentReviews,
    }),
);

export type UpdateDocumentMetadataRequest = {
  readonly Name: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly DocumentReviews: DocumentReviews;
};

export const DocumentMetadataResponseInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReviewerResponse: optionalKey(
        Schema_Array(DocumentReviewerResponseSource),
      ),
    }).annotate({ identifier: "DocumentMetadataResponseInfo" }),
);

export type DocumentMetadataResponseInfo = {
  readonly ReviewerResponse?: ReadonlyArray<DocumentReviewerResponseSource>;
};

export const ValidateCloudConnectorResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValidationFindings: optionalKey(Schema_Array(ValidationFinding)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ValidateCloudConnectorResult = {
  readonly ValidationFindings?: ReadonlyArray<ValidationFinding>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ResourceDataSyncSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceType: ResourceDataSyncSourceType,
    AwsOrganizationsSource: optionalKey(ResourceDataSyncAwsOrganizationsSource),
    SourceRegions: Schema_Array(ResourceDataSyncSourceRegion),
    IncludeFutureRegions: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    EnableAllOpsDataSources: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ResourceDataSyncSource" }),
);

export type ResourceDataSyncSource = {
  readonly SourceType: ResourceDataSyncSourceType;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions: ReadonlyArray<ResourceDataSyncSourceRegion>;
  readonly IncludeFutureRegions?: typeof Schema_Boolean.Type;
  readonly EnableAllOpsDataSources?: typeof Schema_Boolean.Type;
};

export const ResourceDataSyncSourceWithState = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceType: optionalKey(ResourceDataSyncSourceType),
      AwsOrganizationsSource: optionalKey(
        ResourceDataSyncAwsOrganizationsSource,
      ),
      SourceRegions: optionalKey(Schema_Array(ResourceDataSyncSourceRegion)),
      IncludeFutureRegions: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      State: optionalKey(ResourceDataSyncState),
      EnableAllOpsDataSources: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ResourceDataSyncSourceWithState" }),
);

export type ResourceDataSyncSourceWithState = {
  readonly SourceType?: ResourceDataSyncSourceType;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions?: ReadonlyArray<ResourceDataSyncSourceRegion>;
  readonly IncludeFutureRegions?: typeof Schema_Boolean.Type;
  readonly State?: ResourceDataSyncState;
  readonly EnableAllOpsDataSources?: typeof Schema_Boolean.Type;
};

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CaptureTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Id: optionalKey(NodeId),
    Owner: optionalKey(NodeOwnerInfo),
    Region: optionalKey(NodeRegion),
    NodeType: optionalKey(NodeType),
  }).annotate({ identifier: "Node" }),
);

export type Node = {
  readonly CaptureTime?: typeof Schema_Number.Type;
  readonly Id?: NodeId;
  readonly Owner?: NodeOwnerInfo;
  readonly Region?: NodeRegion;
  readonly NodeType?: NodeType;
};

export const AzureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TenantId: AzureTenantId,
    TenantDisplayName: optionalKey(AzureTenantDisplayName),
    ApplicationId: AzureApplicationId,
    ApplicationDisplayName: optionalKey(AzureApplicationDisplayName),
    Targets: optionalKey(ConfigurationTargets),
  }).annotate({ identifier: "AzureConfiguration" }),
);

export type AzureConfiguration = {
  readonly TenantId: AzureTenantId;
  readonly TenantDisplayName?: AzureTenantDisplayName;
  readonly ApplicationId: AzureApplicationId;
  readonly ApplicationDisplayName?: AzureApplicationDisplayName;
  readonly Targets?: ConfigurationTargets;
};

export const GcpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OrganizationId: optionalKey(GcpOrganizationId),
    WorkloadIdentityPoolProvider: GcpWorkloadIdentityPoolProvider,
    ServiceAccountEmail: GcpServiceAccountEmail,
    Targets: optionalKey(GcpConfigurationTargets),
  }).annotate({ identifier: "GcpConfiguration" }),
);

export type GcpConfiguration = {
  readonly OrganizationId?: GcpOrganizationId;
  readonly WorkloadIdentityPoolProvider: GcpWorkloadIdentityPoolProvider;
  readonly ServiceAccountEmail: GcpServiceAccountEmail;
  readonly Targets?: GcpConfigurationTargets;
};

export const DescribeInventoryDeletionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InventoryDeletions: optionalKey(
        Schema_Array(InventoryDeletionStatusItem),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeInventoryDeletionsResult = {
  readonly InventoryDeletions?: ReadonlyArray<InventoryDeletionStatusItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const InventoryResultEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Schema_String),
    Data: optionalKey(InventoryResultItemMap),
  }).annotate({ identifier: "InventoryResultEntity" }),
);

export type InventoryResultEntity = {
  readonly Id?: typeof Schema_String.Type;
  readonly Data?: InventoryResultItemMap;
};

export const OpsEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Schema_String),
    Data: optionalKey(OpsEntityItemMap),
  }).annotate({ identifier: "OpsEntity" }),
);

export type OpsEntity = {
  readonly Id?: typeof Schema_String.Type;
  readonly Data?: OpsEntityItemMap;
};

export const GetInventoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(
      Schema_Array(InventoryFilter).check(isMinLength(1), isMaxLength(5)),
    ),
    Aggregators: optionalKey(
      Schema_Array(InventoryAggregator).check(isMinLength(1), isMaxLength(10)),
    ),
    ResultAttributes: optionalKey(
      Schema_Array(ResultAttribute).check(isMinLength(1), isMaxLength(1)),
    ),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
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
  }),
);

export type GetInventoryRequest = {
  readonly Filters?: ReadonlyArray<InventoryFilter>;
  readonly Aggregators?: ReadonlyArray<InventoryAggregator>;
  readonly ResultAttributes?: ReadonlyArray<ResultAttribute>;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const CreateAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DocumentARN,
    DocumentVersion: optionalKey(DocumentVersion),
    InstanceId: optionalKey(InstanceId),
    Parameters: optionalKey(Parameters),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    ScheduleExpression: optionalKey(ScheduleExpression),
    OutputLocation: optionalKey(InstanceAssociationOutputLocation),
    AssociationName: optionalKey(AssociationName),
    AutomationTargetParameterName: optionalKey(AutomationTargetParameterName),
    MaxErrors: optionalKey(MaxErrors),
    MaxConcurrency: optionalKey(MaxConcurrency),
    ComplianceSeverity: optionalKey(AssociationComplianceSeverity),
    SyncCompliance: optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CalendarNames: optionalKey(Schema_Array(Schema_String)),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
    AssociationDispatchAssumeRole: optionalKey(
      AssociationDispatchAssumeRoleArn,
    ),
  }),
);

export type CreateAssociationRequest = {
  readonly Name: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly InstanceId?: InstanceId;
  readonly Parameters?: Parameters;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: AssociationName;
  readonly AutomationTargetParameterName?: AutomationTargetParameterName;
  readonly MaxErrors?: MaxErrors;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: typeof Schema_Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const StartAutomationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentName: DocumentARN,
      DocumentVersion: optionalKey(DocumentVersion),
      Parameters: optionalKey(AutomationParameterMap),
      ClientToken: optionalKey(IdempotencyToken),
      Mode: optionalKey(ExecutionMode),
      TargetParameterName: optionalKey(AutomationParameterKey),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(1)),
      ),
      TargetMaps: optionalKey(
        Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
      ),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      TargetLocations: optionalKey(
        Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
      ),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
      TargetLocationsURL: optionalKey(TargetLocationsURL),
    }),
);

export type StartAutomationExecutionRequest = {
  readonly DocumentName: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: AutomationParameterMap;
  readonly ClientToken?: IdempotencyToken;
  readonly Mode?: ExecutionMode;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TargetLocationsURL?: TargetLocationsURL;
};

export const UpdateAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: AssociationId,
    Parameters: optionalKey(Parameters),
    DocumentVersion: optionalKey(DocumentVersion),
    ScheduleExpression: optionalKey(ScheduleExpression),
    OutputLocation: optionalKey(InstanceAssociationOutputLocation),
    Name: optionalKey(DocumentARN),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    AssociationName: optionalKey(AssociationName),
    AssociationVersion: optionalKey(AssociationVersion),
    AutomationTargetParameterName: optionalKey(AutomationTargetParameterName),
    MaxErrors: optionalKey(MaxErrors),
    MaxConcurrency: optionalKey(MaxConcurrency),
    ComplianceSeverity: optionalKey(AssociationComplianceSeverity),
    SyncCompliance: optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CalendarNames: optionalKey(Schema_Array(Schema_String)),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
    AssociationDispatchAssumeRole: optionalKey(
      AssociationDispatchAssumeRoleArn,
    ),
  }),
);

export type UpdateAssociationRequest = {
  readonly AssociationId: AssociationId;
  readonly Parameters?: Parameters;
  readonly DocumentVersion?: DocumentVersion;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly Name?: DocumentARN;
  readonly Targets?: ReadonlyArray<Target>;
  readonly AssociationName?: AssociationName;
  readonly AssociationVersion?: AssociationVersion;
  readonly AutomationTargetParameterName?: AutomationTargetParameterName;
  readonly MaxErrors?: MaxErrors;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: typeof Schema_Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const AssociationDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(DocumentARN),
    InstanceId: optionalKey(InstanceId),
    AssociationVersion: optionalKey(AssociationVersion),
    Date: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateAssociationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(AssociationStatus),
    Overview: optionalKey(AssociationOverview),
    DocumentVersion: optionalKey(DocumentVersion),
    AutomationTargetParameterName: optionalKey(AutomationTargetParameterName),
    Parameters: optionalKey(Parameters),
    AssociationId: optionalKey(AssociationId),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    ScheduleExpression: optionalKey(ScheduleExpression),
    OutputLocation: optionalKey(InstanceAssociationOutputLocation),
    LastExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulExecutionDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssociationName: optionalKey(AssociationName),
    MaxErrors: optionalKey(MaxErrors),
    MaxConcurrency: optionalKey(MaxConcurrency),
    ComplianceSeverity: optionalKey(AssociationComplianceSeverity),
    SyncCompliance: optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CalendarNames: optionalKey(Schema_Array(Schema_String)),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
    TriggeredAlarms: optionalKey(
      Schema_Array(AlarmStateInformation).check(isMinLength(1), isMaxLength(1)),
    ),
    AssociationDispatchAssumeRole: optionalKey(
      AssociationDispatchAssumeRoleArn,
    ),
  }).annotate({ identifier: "AssociationDescription" }),
);

export type AssociationDescription = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationVersion?: AssociationVersion;
  readonly Date?: typeof Schema_Number.Type;
  readonly LastUpdateAssociationDate?: typeof Schema_Number.Type;
  readonly Status?: AssociationStatus;
  readonly Overview?: AssociationOverview;
  readonly DocumentVersion?: DocumentVersion;
  readonly AutomationTargetParameterName?: AutomationTargetParameterName;
  readonly Parameters?: Parameters;
  readonly AssociationId?: AssociationId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly LastExecutionDate?: typeof Schema_Number.Type;
  readonly LastSuccessfulExecutionDate?: typeof Schema_Number.Type;
  readonly AssociationName?: AssociationName;
  readonly MaxErrors?: MaxErrors;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: typeof Schema_Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const CreateAssociationBatchRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: DocumentARN,
      InstanceId: optionalKey(InstanceId),
      Parameters: optionalKey(Parameters),
      AutomationTargetParameterName: optionalKey(AutomationTargetParameterName),
      DocumentVersion: optionalKey(DocumentVersion),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      ScheduleExpression: optionalKey(ScheduleExpression),
      OutputLocation: optionalKey(InstanceAssociationOutputLocation),
      AssociationName: optionalKey(AssociationName),
      MaxErrors: optionalKey(MaxErrors),
      MaxConcurrency: optionalKey(MaxConcurrency),
      ComplianceSeverity: optionalKey(AssociationComplianceSeverity),
      SyncCompliance: optionalKey(AssociationSyncCompliance),
      ApplyOnlyAtCronInterval: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CalendarNames: optionalKey(Schema_Array(Schema_String)),
      TargetLocations: optionalKey(
        Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
      ),
      ScheduleOffset: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      TargetMaps: optionalKey(
        Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
      ),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
    }).annotate({ identifier: "CreateAssociationBatchRequestEntry" }),
  );

export type CreateAssociationBatchRequestEntry = {
  readonly Name: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly Parameters?: Parameters;
  readonly AutomationTargetParameterName?: AutomationTargetParameterName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: AssociationName;
  readonly MaxErrors?: MaxErrors;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: typeof Schema_Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const StepExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StepName: optionalKey(Schema_String),
    Action: optionalKey(AutomationActionName),
    TimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    OnFailure: optionalKey(Schema_String),
    MaxAttempts: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ExecutionStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExecutionEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StepStatus: optionalKey(AutomationExecutionStatus),
    ResponseCode: optionalKey(Schema_String),
    Inputs: optionalKey(NormalStringMap),
    Outputs: optionalKey(AutomationParameterMap),
    Response: optionalKey(Schema_String),
    FailureMessage: optionalKey(Schema_String),
    WarningMessage: optionalKey(Schema_String),
    FailureDetails: optionalKey(FailureDetails),
    StepExecutionId: optionalKey(Schema_String),
    OverriddenParameters: optionalKey(AutomationParameterMap),
    IsEnd: optionalKey(Schema_Boolean),
    NextStep: optionalKey(Schema_String),
    IsCritical: optionalKey(Schema_Boolean),
    ValidNextSteps: optionalKey(Schema_Array(ValidNextStep)),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    TargetLocation: optionalKey(TargetLocation),
    TriggeredAlarms: optionalKey(
      Schema_Array(AlarmStateInformation).check(isMinLength(1), isMaxLength(1)),
    ),
    ParentStepDetails: optionalKey(ParentStepDetails),
  }).annotate({ identifier: "StepExecution" }),
);

export type StepExecution = {
  readonly StepName?: typeof Schema_String.Type;
  readonly Action?: AutomationActionName;
  readonly TimeoutSeconds?: typeof Schema_Number.Type;
  readonly OnFailure?: typeof Schema_String.Type;
  readonly MaxAttempts?: typeof Schema_Number.Type;
  readonly ExecutionStartTime?: typeof Schema_Number.Type;
  readonly ExecutionEndTime?: typeof Schema_Number.Type;
  readonly StepStatus?: AutomationExecutionStatus;
  readonly ResponseCode?: typeof Schema_String.Type;
  readonly Inputs?: NormalStringMap;
  readonly Outputs?: AutomationParameterMap;
  readonly Response?: typeof Schema_String.Type;
  readonly FailureMessage?: typeof Schema_String.Type;
  readonly WarningMessage?: typeof Schema_String.Type;
  readonly FailureDetails?: FailureDetails;
  readonly StepExecutionId?: typeof Schema_String.Type;
  readonly OverriddenParameters?: AutomationParameterMap;
  readonly IsEnd?: typeof Schema_Boolean.Type;
  readonly NextStep?: typeof Schema_String.Type;
  readonly IsCritical?: typeof Schema_Boolean.Type;
  readonly ValidNextSteps?: ReadonlyArray<ValidNextStep>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetLocation?: TargetLocation;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly ParentStepDetails?: ParentStepDetails;
};

export const AssociationVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationId: optionalKey(AssociationId),
    AssociationVersion: optionalKey(AssociationVersion),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: optionalKey(DocumentARN),
    DocumentVersion: optionalKey(DocumentVersion),
    Parameters: optionalKey(Parameters),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    ScheduleExpression: optionalKey(ScheduleExpression),
    OutputLocation: optionalKey(InstanceAssociationOutputLocation),
    AssociationName: optionalKey(AssociationName),
    MaxErrors: optionalKey(MaxErrors),
    MaxConcurrency: optionalKey(MaxConcurrency),
    ComplianceSeverity: optionalKey(AssociationComplianceSeverity),
    SyncCompliance: optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CalendarNames: optionalKey(Schema_Array(Schema_String)),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
    ScheduleOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    AssociationDispatchAssumeRole: optionalKey(
      AssociationDispatchAssumeRoleArn,
    ),
  }).annotate({ identifier: "AssociationVersionInfo" }),
);

export type AssociationVersionInfo = {
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly Name?: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: Parameters;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly AssociationName?: AssociationName;
  readonly MaxErrors?: MaxErrors;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: typeof Schema_Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema_Number.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const Runbook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentName: DocumentARN,
    DocumentVersion: optionalKey(DocumentVersion),
    Parameters: optionalKey(AutomationParameterMap),
    TargetParameterName: optionalKey(AutomationParameterKey),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    MaxConcurrency: optionalKey(MaxConcurrency),
    MaxErrors: optionalKey(MaxErrors),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
  }).annotate({ identifier: "Runbook" }),
);

export type Runbook = {
  readonly DocumentName: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: AutomationParameterMap;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
};

export const AutomationExecutionInputs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Parameters: optionalKey(AutomationParameterMap),
    TargetParameterName: optionalKey(AutomationParameterKey),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(1)),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
    TargetLocationsURL: optionalKey(TargetLocationsURL),
  }).annotate({ identifier: "AutomationExecutionInputs" }),
);

export type AutomationExecutionInputs = {
  readonly Parameters?: AutomationParameterMap;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly TargetLocationsURL?: TargetLocationsURL;
};

export const DescribeAssociationExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssociationExecutions: optionalKey(Schema_Array(AssociationExecution)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAssociationExecutionsResult = {
  readonly AssociationExecutions?: ReadonlyArray<AssociationExecution>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeMaintenanceWindowExecutionTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowExecutionTaskIdentities: optionalKey(
        Schema_Array(MaintenanceWindowExecutionTaskIdentity),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTasksResult = {
  readonly WindowExecutionTaskIdentities?: ReadonlyArray<MaintenanceWindowExecutionTaskIdentity>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCommandsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Commands: optionalKey(Schema_Array(Command)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListCommandsResult = {
  readonly Commands?: ReadonlyArray<Command>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const SendCommandResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Command: optionalKey(Command),
  }),
);

export type SendCommandResult = {
  readonly Command?: Command;
};

export const GetMaintenanceWindowTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      WindowTaskId: optionalKey(MaintenanceWindowTaskId),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      TaskArn: optionalKey(MaintenanceWindowTaskArn),
      ServiceRoleArn: optionalKey(Schema_String),
      TaskType: optionalKey(MaintenanceWindowTaskType),
      TaskParameters: optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      LoggingInfo: optionalKey(LoggingInfo),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      CutoffBehavior: optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
    }),
);

export type GetMaintenanceWindowTaskResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema_Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const RegisterTaskWithMaintenanceWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      TaskArn: MaintenanceWindowTaskArn,
      ServiceRoleArn: optionalKey(Schema_String),
      TaskType: MaintenanceWindowTaskType,
      TaskParameters: optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      LoggingInfo: optionalKey(LoggingInfo),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      ClientToken: optionalKey(ClientToken),
      CutoffBehavior: optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
    }),
  );

export type RegisterTaskWithMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly TaskType: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema_Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly ClientToken?: ClientToken;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: MaintenanceWindowId,
      WindowTaskId: MaintenanceWindowTaskId,
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      TaskArn: optionalKey(MaintenanceWindowTaskArn),
      ServiceRoleArn: optionalKey(Schema_String),
      TaskParameters: optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      LoggingInfo: optionalKey(LoggingInfo),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      Replace: optionalKey(Schema_Boolean),
      CutoffBehavior: optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
    }),
  );

export type UpdateMaintenanceWindowTaskRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTaskId: MaintenanceWindowTaskId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema_Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly Replace?: typeof Schema_Boolean.Type;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WindowId: optionalKey(MaintenanceWindowId),
      WindowTaskId: optionalKey(MaintenanceWindowTaskId),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      TaskArn: optionalKey(MaintenanceWindowTaskArn),
      ServiceRoleArn: optionalKey(Schema_String),
      TaskParameters: optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      LoggingInfo: optionalKey(LoggingInfo),
      Name: optionalKey(MaintenanceWindowName),
      Description: optionalKey(MaintenanceWindowDescription),
      CutoffBehavior: optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
    }),
  );

export type UpdateMaintenanceWindowTaskResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema_String.Type;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema_Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const DescribeOpsItemsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    OpsItemSummaries: optionalKey(Schema_Array(OpsItemSummary)),
  }),
);

export type DescribeOpsItemsResponse = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly OpsItemSummaries?: ReadonlyArray<OpsItemSummary>;
};

export const GetOpsItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OpsItem: optionalKey(OpsItem),
  }),
);

export type GetOpsItemResponse = {
  readonly OpsItem?: OpsItem;
};

export const PatchRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PatchRules: Schema_Array(PatchRule).check(isMinLength(0), isMaxLength(10)),
  }).annotate({ identifier: "PatchRuleGroup" }),
);

export type PatchRuleGroup = {
  readonly PatchRules: ReadonlyArray<PatchRule>;
};

export const DescribeMaintenanceWindowTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tasks: optionalKey(Schema_Array(MaintenanceWindowTask)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMaintenanceWindowTasksResult = {
  readonly Tasks?: ReadonlyArray<MaintenanceWindowTask>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDocumentMetadataHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(DocumentName),
      DocumentVersion: optionalKey(DocumentVersion),
      Author: optionalKey(Schema_String),
      Metadata: optionalKey(DocumentMetadataResponseInfo),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListDocumentMetadataHistoryResponse = {
  readonly Name?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Author?: typeof Schema_String.Type;
  readonly Metadata?: DocumentMetadataResponseInfo;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SyncName: ResourceDataSyncName,
      S3Destination: optionalKey(ResourceDataSyncS3Destination),
      SyncType: optionalKey(ResourceDataSyncType),
      SyncSource: optionalKey(ResourceDataSyncSource),
    }),
);

export type CreateResourceDataSyncRequest = {
  readonly SyncName: ResourceDataSyncName;
  readonly S3Destination?: ResourceDataSyncS3Destination;
  readonly SyncType?: ResourceDataSyncType;
  readonly SyncSource?: ResourceDataSyncSource;
};

export const UpdateResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SyncName: ResourceDataSyncName,
      SyncType: ResourceDataSyncType,
      SyncSource: ResourceDataSyncSource,
    }),
);

export type UpdateResourceDataSyncRequest = {
  readonly SyncName: ResourceDataSyncName;
  readonly SyncType: ResourceDataSyncType;
  readonly SyncSource: ResourceDataSyncSource;
};

export const ResourceDataSyncItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyncName: optionalKey(ResourceDataSyncName),
    SyncType: optionalKey(ResourceDataSyncType),
    SyncSource: optionalKey(ResourceDataSyncSourceWithState),
    S3Destination: optionalKey(ResourceDataSyncS3Destination),
    LastSyncTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulSyncTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SyncLastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastStatus: optionalKey(LastResourceDataSyncStatus),
    SyncCreatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSyncStatusMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceDataSyncItem" }),
);

export type ResourceDataSyncItem = {
  readonly SyncName?: ResourceDataSyncName;
  readonly SyncType?: ResourceDataSyncType;
  readonly SyncSource?: ResourceDataSyncSourceWithState;
  readonly S3Destination?: ResourceDataSyncS3Destination;
  readonly LastSyncTime?: typeof Schema_Number.Type;
  readonly LastSuccessfulSyncTime?: typeof Schema_Number.Type;
  readonly SyncLastModifiedTime?: typeof Schema_Number.Type;
  readonly LastStatus?: LastResourceDataSyncStatus;
  readonly SyncCreatedTime?: typeof Schema_Number.Type;
  readonly LastSyncStatusMessage?: typeof Schema_String.Type;
};

export const ListNodesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Nodes: optionalKey(
      Schema_Array(Node).check(isMinLength(0), isMaxLength(50)),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListNodesResult = {
  readonly Nodes?: ReadonlyArray<Node>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CloudConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          AzureConfiguration: AzureConfiguration,
        }).annotate({ title: "AzureConfiguration" }),
        Struct({
          GcpConfiguration: GcpConfiguration,
        }).annotate({ title: "GcpConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CloudConnectorConfiguration" }),
);

export type CloudConnectorConfiguration =
  | {
      readonly AzureConfiguration: AzureConfiguration;
    }
  | {
      readonly GcpConfiguration: GcpConfiguration;
    };

export const GetInventoryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entities: optionalKey(Schema_Array(InventoryResultEntity)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetInventoryResult = {
  readonly Entities?: ReadonlyArray<InventoryResultEntity>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetOpsSummaryResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entities: optionalKey(Schema_Array(OpsEntity)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type GetOpsSummaryResult = {
  readonly Entities?: ReadonlyArray<OpsEntity>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateAssociationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociationDescription: optionalKey(AssociationDescription),
  }),
);

export type CreateAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const DescribeAssociationResult = CreateAssociationResult;

export type DescribeAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const UpdateAssociationResult = CreateAssociationResult;

export type UpdateAssociationResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const UpdateAssociationStatusResult = CreateAssociationResult;

export type UpdateAssociationStatusResult = {
  readonly AssociationDescription?: AssociationDescription;
};

export const CreateAssociationBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Entries: Schema_Array(CreateAssociationBatchRequestEntry).check(
        isMinLength(1),
      ),
      AssociationDispatchAssumeRole: optionalKey(
        AssociationDispatchAssumeRoleArn,
      ),
    }),
);

export type CreateAssociationBatchRequest = {
  readonly Entries: ReadonlyArray<CreateAssociationBatchRequestEntry>;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const FailedCreateAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entry: optionalKey(CreateAssociationBatchRequestEntry),
    Message: optionalKey(Schema_String),
    Fault: optionalKey(Fault),
  }).annotate({ identifier: "FailedCreateAssociation" }),
);

export type FailedCreateAssociation = {
  readonly Entry?: CreateAssociationBatchRequestEntry;
  readonly Message?: typeof Schema_String.Type;
  readonly Fault?: Fault;
};

export const DescribeAutomationStepExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StepExecutions: optionalKey(Schema_Array(StepExecution)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAutomationStepExecutionsResult = {
  readonly StepExecutions?: ReadonlyArray<StepExecution>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListAssociationVersionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssociationVersions: optionalKey(
        Schema_Array(AssociationVersionInfo).check(isMinLength(1)),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListAssociationVersionsResult = {
  readonly AssociationVersions?: ReadonlyArray<AssociationVersionInfo>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartChangeRequestExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduledTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DocumentName: DocumentARN,
      DocumentVersion: optionalKey(DocumentVersion),
      Parameters: optionalKey(AutomationParameterMap),
      ChangeRequestName: optionalKey(ChangeRequestName),
      ClientToken: optionalKey(IdempotencyToken),
      AutoApprove: optionalKey(Schema_Boolean.annotate({ default: false })),
      Runbooks: Schema_Array(Runbook).check(isMinLength(1), isMaxLength(1)),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
      ),
      ScheduledEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ChangeDetails: optionalKey(ChangeDetailsValue),
    }),
  );

export type StartChangeRequestExecutionRequest = {
  readonly ScheduledTime?: typeof Schema_Number.Type;
  readonly DocumentName: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: AutomationParameterMap;
  readonly ChangeRequestName?: ChangeRequestName;
  readonly ClientToken?: IdempotencyToken;
  readonly AutoApprove?: typeof Schema_Boolean.Type;
  readonly Runbooks: ReadonlyArray<Runbook>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ScheduledEndTime?: typeof Schema_Number.Type;
  readonly ChangeDetails?: ChangeDetailsValue;
};

export const AutomationExecutionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomationExecutionId: optionalKey(AutomationExecutionId),
      DocumentName: optionalKey(DocumentName),
      DocumentVersion: optionalKey(DocumentVersion),
      AutomationExecutionStatus: optionalKey(AutomationExecutionStatus),
      ExecutionStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutionEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExecutedBy: optionalKey(Schema_String),
      LogFile: optionalKey(Schema_String),
      Outputs: optionalKey(AutomationParameterMap),
      Mode: optionalKey(ExecutionMode),
      ParentAutomationExecutionId: optionalKey(AutomationExecutionId),
      CurrentStepName: optionalKey(Schema_String),
      CurrentAction: optionalKey(Schema_String),
      FailureMessage: optionalKey(Schema_String),
      WarningMessage: optionalKey(Schema_String),
      TargetParameterName: optionalKey(AutomationParameterKey),
      Targets: optionalKey(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
      ),
      TargetMaps: optionalKey(
        Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
      ),
      ResolvedTargets: optionalKey(ResolvedTargets),
      MaxConcurrency: optionalKey(MaxConcurrency),
      MaxErrors: optionalKey(MaxErrors),
      Target: optionalKey(Schema_String),
      AutomationType: optionalKey(AutomationType),
      AlarmConfiguration: optionalKey(AlarmConfiguration),
      TriggeredAlarms: optionalKey(
        Schema_Array(AlarmStateInformation).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
      TargetLocationsURL: optionalKey(TargetLocationsURL),
      AutomationSubtype: optionalKey(AutomationSubtype),
      ScheduledTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Runbooks: optionalKey(
        Schema_Array(Runbook).check(isMinLength(1), isMaxLength(1)),
      ),
      OpsItemId: optionalKey(Schema_String),
      AssociationId: optionalKey(Schema_String),
      ChangeRequestName: optionalKey(ChangeRequestName),
    }).annotate({ identifier: "AutomationExecutionMetadata" }),
);

export type AutomationExecutionMetadata = {
  readonly AutomationExecutionId?: AutomationExecutionId;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly ExecutionStartTime?: typeof Schema_Number.Type;
  readonly ExecutionEndTime?: typeof Schema_Number.Type;
  readonly ExecutedBy?: typeof Schema_String.Type;
  readonly LogFile?: typeof Schema_String.Type;
  readonly Outputs?: AutomationParameterMap;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: AutomationExecutionId;
  readonly CurrentStepName?: typeof Schema_String.Type;
  readonly CurrentAction?: typeof Schema_String.Type;
  readonly FailureMessage?: typeof Schema_String.Type;
  readonly WarningMessage?: typeof Schema_String.Type;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Target?: typeof Schema_String.Type;
  readonly AutomationType?: AutomationType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: TargetLocationsURL;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: typeof Schema_Number.Type;
  readonly Runbooks?: ReadonlyArray<Runbook>;
  readonly OpsItemId?: typeof Schema_String.Type;
  readonly AssociationId?: typeof Schema_String.Type;
  readonly ChangeRequestName?: ChangeRequestName;
};

export const AutomationExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AutomationExecutionId: optionalKey(AutomationExecutionId),
    DocumentName: optionalKey(DocumentName),
    DocumentVersion: optionalKey(DocumentVersion),
    ExecutionStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExecutionEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AutomationExecutionStatus: optionalKey(AutomationExecutionStatus),
    StepExecutions: optionalKey(Schema_Array(StepExecution)),
    StepExecutionsTruncated: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Parameters: optionalKey(AutomationParameterMap),
    Outputs: optionalKey(AutomationParameterMap),
    FailureMessage: optionalKey(Schema_String),
    WarningMessage: optionalKey(Schema_String),
    Mode: optionalKey(ExecutionMode),
    ParentAutomationExecutionId: optionalKey(AutomationExecutionId),
    ExecutedBy: optionalKey(Schema_String),
    CurrentStepName: optionalKey(Schema_String),
    CurrentAction: optionalKey(Schema_String),
    TargetParameterName: optionalKey(AutomationParameterKey),
    Targets: optionalKey(
      Schema_Array(Target).check(isMinLength(0), isMaxLength(5)),
    ),
    TargetMaps: optionalKey(
      Schema_Array(TargetMap).check(isMinLength(0), isMaxLength(300)),
    ),
    ResolvedTargets: optionalKey(ResolvedTargets),
    MaxConcurrency: optionalKey(MaxConcurrency),
    MaxErrors: optionalKey(MaxErrors),
    Target: optionalKey(Schema_String),
    TargetLocations: optionalKey(
      Schema_Array(TargetLocation).check(isMinLength(1), isMaxLength(100)),
    ),
    ProgressCounters: optionalKey(ProgressCounters),
    AlarmConfiguration: optionalKey(AlarmConfiguration),
    TriggeredAlarms: optionalKey(
      Schema_Array(AlarmStateInformation).check(isMinLength(1), isMaxLength(1)),
    ),
    TargetLocationsURL: optionalKey(TargetLocationsURL),
    AutomationSubtype: optionalKey(AutomationSubtype),
    ScheduledTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Runbooks: optionalKey(
      Schema_Array(Runbook).check(isMinLength(1), isMaxLength(1)),
    ),
    OpsItemId: optionalKey(Schema_String),
    AssociationId: optionalKey(Schema_String),
    ChangeRequestName: optionalKey(ChangeRequestName),
    Variables: optionalKey(AutomationParameterMap),
    TargetsSummary: optionalKey(TargetsSummary),
  }).annotate({ identifier: "AutomationExecution" }),
);

export type AutomationExecution = {
  readonly AutomationExecutionId?: AutomationExecutionId;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly ExecutionStartTime?: typeof Schema_Number.Type;
  readonly ExecutionEndTime?: typeof Schema_Number.Type;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly StepExecutions?: ReadonlyArray<StepExecution>;
  readonly StepExecutionsTruncated?: typeof Schema_Boolean.Type;
  readonly Parameters?: AutomationParameterMap;
  readonly Outputs?: AutomationParameterMap;
  readonly FailureMessage?: typeof Schema_String.Type;
  readonly WarningMessage?: typeof Schema_String.Type;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: AutomationExecutionId;
  readonly ExecutedBy?: typeof Schema_String.Type;
  readonly CurrentStepName?: typeof Schema_String.Type;
  readonly CurrentAction?: typeof Schema_String.Type;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Target?: typeof Schema_String.Type;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ProgressCounters?: ProgressCounters;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: TargetLocationsURL;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: typeof Schema_Number.Type;
  readonly Runbooks?: ReadonlyArray<Runbook>;
  readonly OpsItemId?: typeof Schema_String.Type;
  readonly AssociationId?: typeof Schema_String.Type;
  readonly ChangeRequestName?: ChangeRequestName;
  readonly Variables?: AutomationParameterMap;
  readonly TargetsSummary?: TargetsSummary;
};

export const ExecutionInputs = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Automation: AutomationExecutionInputs,
      }).annotate({ title: "Automation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExecutionInputs" }),
);

export type ExecutionInputs = {
  readonly Automation: AutomationExecutionInputs;
};

export const CreatePatchBaselineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OperatingSystem: optionalKey(OperatingSystem),
    Name: BaselineName,
    GlobalFilters: optionalKey(PatchFilterGroup),
    ApprovalRules: optionalKey(PatchRuleGroup),
    ApprovedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    ApprovedPatchesComplianceLevel: optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: optionalKey(Schema_Boolean),
    RejectedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    RejectedPatchesAction: optionalKey(PatchAction),
    Description: optionalKey(BaselineDescription),
    Sources: optionalKey(
      Schema_Array(PatchSource).check(isMinLength(0), isMaxLength(20)),
    ),
    AvailableSecurityUpdatesComplianceStatus: optionalKey(
      PatchComplianceStatus,
    ),
    ClientToken: optionalKey(ClientToken),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
    ),
  }),
);

export type CreatePatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
  readonly Name: BaselineName;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: ReadonlyArray<PatchId>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema_Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly ClientToken?: ClientToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetPatchBaselineResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineId: optionalKey(BaselineId),
    Name: optionalKey(BaselineName),
    OperatingSystem: optionalKey(OperatingSystem),
    GlobalFilters: optionalKey(PatchFilterGroup),
    ApprovalRules: optionalKey(PatchRuleGroup),
    ApprovedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    ApprovedPatchesComplianceLevel: optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: optionalKey(Schema_Boolean),
    RejectedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    RejectedPatchesAction: optionalKey(PatchAction),
    PatchGroups: optionalKey(Schema_Array(PatchGroup)),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(BaselineDescription),
    Sources: optionalKey(
      Schema_Array(PatchSource).check(isMinLength(0), isMaxLength(20)),
    ),
    AvailableSecurityUpdatesComplianceStatus: optionalKey(
      PatchComplianceStatus,
    ),
  }),
);

export type GetPatchBaselineResult = {
  readonly BaselineId?: BaselineId;
  readonly Name?: BaselineName;
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: ReadonlyArray<PatchId>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema_Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly PatchGroups?: ReadonlyArray<PatchGroup>;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly ModifiedDate?: typeof Schema_Number.Type;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const UpdatePatchBaselineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineId: BaselineId,
    Name: optionalKey(BaselineName),
    GlobalFilters: optionalKey(PatchFilterGroup),
    ApprovalRules: optionalKey(PatchRuleGroup),
    ApprovedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    ApprovedPatchesComplianceLevel: optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: optionalKey(Schema_Boolean),
    RejectedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    RejectedPatchesAction: optionalKey(PatchAction),
    Description: optionalKey(BaselineDescription),
    Sources: optionalKey(
      Schema_Array(PatchSource).check(isMinLength(0), isMaxLength(20)),
    ),
    AvailableSecurityUpdatesComplianceStatus: optionalKey(
      PatchComplianceStatus,
    ),
    Replace: optionalKey(Schema_Boolean),
  }),
);

export type UpdatePatchBaselineRequest = {
  readonly BaselineId: BaselineId;
  readonly Name?: BaselineName;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: ReadonlyArray<PatchId>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema_Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly Replace?: typeof Schema_Boolean.Type;
};

export const UpdatePatchBaselineResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineId: optionalKey(BaselineId),
    Name: optionalKey(BaselineName),
    OperatingSystem: optionalKey(OperatingSystem),
    GlobalFilters: optionalKey(PatchFilterGroup),
    ApprovalRules: optionalKey(PatchRuleGroup),
    ApprovedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    ApprovedPatchesComplianceLevel: optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: optionalKey(Schema_Boolean),
    RejectedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    RejectedPatchesAction: optionalKey(PatchAction),
    CreatedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ModifiedDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(BaselineDescription),
    Sources: optionalKey(
      Schema_Array(PatchSource).check(isMinLength(0), isMaxLength(20)),
    ),
    AvailableSecurityUpdatesComplianceStatus: optionalKey(
      PatchComplianceStatus,
    ),
  }),
);

export type UpdatePatchBaselineResult = {
  readonly BaselineId?: BaselineId;
  readonly Name?: BaselineName;
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: ReadonlyArray<PatchId>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema_Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly CreatedDate?: typeof Schema_Number.Type;
  readonly ModifiedDate?: typeof Schema_Number.Type;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const BaselineOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OperatingSystem: optionalKey(OperatingSystem),
    GlobalFilters: optionalKey(PatchFilterGroup),
    ApprovalRules: optionalKey(PatchRuleGroup),
    ApprovedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    ApprovedPatchesComplianceLevel: optionalKey(PatchComplianceLevel),
    RejectedPatches: optionalKey(
      Schema_Array(PatchId).check(isMinLength(0), isMaxLength(50)),
    ),
    RejectedPatchesAction: optionalKey(PatchAction),
    ApprovedPatchesEnableNonSecurity: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Sources: optionalKey(
      Schema_Array(PatchSource).check(isMinLength(0), isMaxLength(20)),
    ),
    AvailableSecurityUpdatesComplianceStatus: optionalKey(
      PatchComplianceStatus,
    ),
  }).annotate({ identifier: "BaselineOverride" }),
);

export type BaselineOverride = {
  readonly OperatingSystem?: OperatingSystem;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: ReadonlyArray<PatchId>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema_Boolean.Type;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const ListResourceDataSyncResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceDataSyncItems: optionalKey(Schema_Array(ResourceDataSyncItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListResourceDataSyncResult = {
  readonly ResourceDataSyncItems?: ReadonlyArray<ResourceDataSyncItem>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DisplayName: DisplayName,
      RoleArn: CloudConnectorIamRoleArn,
      Description: optionalKey(CloudConnectorDescription),
      Configuration: CloudConnectorConfiguration,
      ConfigConnectorArn: optionalKey(ConfigConnectorArn),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(1000)),
      ),
    }),
);

export type CreateCloudConnectorRequest = {
  readonly DisplayName: DisplayName;
  readonly RoleArn: CloudConnectorIamRoleArn;
  readonly Description?: CloudConnectorDescription;
  readonly Configuration: CloudConnectorConfiguration;
  readonly ConfigConnectorArn?: ConfigConnectorArn;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetCloudConnectorResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudConnectorArn: optionalKey(CloudConnectorArn),
    DisplayName: optionalKey(DisplayName),
    Description: optionalKey(CloudConnectorDescription),
    RoleArn: optionalKey(CloudConnectorIamRoleArn),
    Configuration: optionalKey(CloudConnectorConfiguration),
    ConfigConnectorArn: optionalKey(ConfigConnectorArn),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetCloudConnectorResult = {
  readonly CloudConnectorArn?: CloudConnectorArn;
  readonly DisplayName?: DisplayName;
  readonly Description?: CloudConnectorDescription;
  readonly RoleArn?: CloudConnectorIamRoleArn;
  readonly Configuration?: CloudConnectorConfiguration;
  readonly ConfigConnectorArn?: ConfigConnectorArn;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const UpdateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CloudConnectorId: CloudConnectorId,
      DisplayName: optionalKey(DisplayName),
      Configuration: optionalKey(CloudConnectorConfiguration),
      Description: optionalKey(CloudConnectorDescription),
    }),
);

export type UpdateCloudConnectorRequest = {
  readonly CloudConnectorId: CloudConnectorId;
  readonly DisplayName?: DisplayName;
  readonly Configuration?: CloudConnectorConfiguration;
  readonly Description?: CloudConnectorDescription;
};

export const CreateAssociationBatchResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Successful: optionalKey(Schema_Array(AssociationDescription)),
      Failed: optionalKey(Schema_Array(FailedCreateAssociation)),
    }),
);

export type CreateAssociationBatchResult = {
  readonly Successful?: ReadonlyArray<AssociationDescription>;
  readonly Failed?: ReadonlyArray<FailedCreateAssociation>;
};

export const DescribeAutomationExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AutomationExecutionMetadataList: optionalKey(
        Schema_Array(AutomationExecutionMetadata),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAutomationExecutionsResult = {
  readonly AutomationExecutionMetadataList?: ReadonlyArray<AutomationExecutionMetadata>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetAutomationExecutionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AutomationExecution: optionalKey(AutomationExecution),
    }),
);

export type GetAutomationExecutionResult = {
  readonly AutomationExecution?: AutomationExecution;
};

export const StartExecutionPreviewRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentName: DocumentName,
      DocumentVersion: optionalKey(DocumentVersion),
      ExecutionInputs: optionalKey(ExecutionInputs),
    }),
);

export type StartExecutionPreviewRequest = {
  readonly DocumentName: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly ExecutionInputs?: ExecutionInputs;
};

export const GetDeployablePatchSnapshotForInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InstanceId: InstanceId,
      SnapshotId: SnapshotId,
      BaselineOverride: optionalKey(BaselineOverride),
      UseS3DualStackEndpoint: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type GetDeployablePatchSnapshotForInstanceRequest = {
  readonly InstanceId: InstanceId;
  readonly SnapshotId: SnapshotId;
  readonly BaselineOverride?: BaselineOverride;
  readonly UseS3DualStackEndpoint?: typeof Schema_Boolean.Type;
};
