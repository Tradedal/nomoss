// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(oi)-[0-9a-f]{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,128}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([1-9][0-9]*|[0]|[1-9][0-9]%|[0-9]%|100%)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([1-9][0-9]*|[1-9][0-9]%|[1-9]%|100%)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}\\p{P}\\p{M}]*)$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:iam::\\d{12}:role\\/[\\w\\/.@+=,-]{1,1017}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:config:([^:]+):\\d{12}:connector\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\.\\-:\\/ ]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^mw-[0-9a-f]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[0-9]{12}:opsitem",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:ssm:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:opsmetadata\\/([a-zA-Z0-9-_\\.\\/]*)$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-:/]{20,128}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(AWS|Custom):.*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^mi-[0-9a-f]{17}$)|(^eks_c:[0-9A-Za-z][A-Za-z0-9\\-_]{0,99}_\\w{17}$)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(([$]LATEST)|([1-9][0-9]*))$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[Aa][Ll][Ll]|[0-9]{12}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:ssm:([^:]+):\\d{12}:cloud-connector\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([\\-]?\\d{4}(?!\\d{2}\\b))((-?)((0[1-9]|1[0-2])(\\3([12]\\d|0[1-9]|3[01]))?|W([0-4]\\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\\d|[12]\\d{2}|3([0-5]\\d|6[1-6])))([T\\s]((([01]\\d|2[0-3])((:?)[0-5]\\d)?|24:?00)([\\.,]\\d(?!:))?)?(\\17[0-5]\\d([\\.,]\\d)?)?([zZ]|([\\-])([01]\\d|2[0-3]):?([0-5]\\d)?)?)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([0-9]{1,6})(\\.[0-9]{1,6})$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(20)[0-9][0-9]-(0[1-9]|1[012])-([12][0-9]|3[01]|0[1-9])(T)(2[0-3]|[0-1][0-9])(:[0-5][0-9])(:[0-5][0-9])(Z)$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|[$]ALL)$", "u"),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_\\-]\\w+|Custom:[a-zA-Z0-9_\\-]\\w+)$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([a-zA-Z0-9:/_-]+)$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[-a-zA-Z0-9@:%._\\+~#=]{1,253}\\.s3(\\.[a-z\\d-]{9,16})?\\.amazonaws\\.com\\/.{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.{1,256}$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(^[1-9][0-9]*$)$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{Z}\\p{N}_.:/=\\-@]*$|resource-groups:ResourceTypeFilters|resource-groups:Name$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@/-]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((ou-[a-z0-9]{4,32}-[a-z0-9]{8,32})|(\\d{12}))$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([0-9]+)\\.([0-9]+)$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,50}$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^aws:[a-zA-Z]{3,25}$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9]{1,6}(\\.[0-9]{1,6}){2,3}$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.{1,128}$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/.+$|^s3:\\/\\/([^/]+)\\/(.*?([^/]+))$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.{1,100000}$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(tag:.+|Name|Type|KeyId|Path|Label|Tier|DataType)$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([1-9]|[1-9][0-9]|[1-9][0-9][0-9]|1[0-4][0-3][0-9]|1440)$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\w{16,128}$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(range|count|sum)$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

export const InvalidResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
);

export type InvalidResourceId = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidResourceType = InvalidResourceId;

export type InvalidResourceType = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const TooManyTagsError = InvalidResourceId;

export type TooManyTagsError = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const TooManyUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type TooManyUpdates = {
  readonly Message?: typeof Schema.String.Type;
};

export const InternalServerError = TooManyUpdates;

export type InternalServerError = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociateOpsItemRelatedItemResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: Schema.optionalKey(Schema.String),
    }),
  );

export type AssociateOpsItemRelatedItemResponse = {
  readonly AssociationId?: typeof Schema.String.Type;
};

export const OpsItemConflictException = TooManyUpdates;

export type OpsItemConflictException = {
  readonly Message?: typeof Schema.String.Type;
};

export const OpsItemInvalidParameterException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ParameterNames: Schema.optionalKey(Schema.Array(Schema.String)),
      Message: Schema.optionalKey(Schema.String),
    }),
  );

export type OpsItemInvalidParameterException = {
  readonly ParameterNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Message?: typeof Schema.String.Type;
};

export const OpsItemLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceTypes: Schema.optionalKey(Schema.Array(Schema.String)),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      LimitType: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }),
);

export type OpsItemLimitExceededException = {
  readonly ResourceTypes?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Limit?: typeof Schema.Number.Type;
  readonly LimitType?: typeof Schema.String.Type;
  readonly Message?: typeof Schema.String.Type;
};

export const OpsItemNotFoundException = TooManyUpdates;

export type OpsItemNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicateInstanceId = InvalidResourceId;

export type DuplicateInstanceId = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidCommandId = InvalidResourceId;

export type InvalidCommandId = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidInstanceId = TooManyUpdates;

export type InvalidInstanceId = {
  readonly Message?: typeof Schema.String.Type;
};

export const DoesNotExistException = TooManyUpdates;

export type DoesNotExistException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidParameters = TooManyUpdates;

export type InvalidParameters = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociationAlreadyExists = InvalidResourceId;

export type AssociationAlreadyExists = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const AssociationLimitExceeded = InvalidResourceId;

export type AssociationLimitExceeded = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidDocument = TooManyUpdates;

export type InvalidDocument = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidDocumentVersion = TooManyUpdates;

export type InvalidDocumentVersion = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOutputLocation = InvalidResourceId;

export type InvalidOutputLocation = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidSchedule = TooManyUpdates;

export type InvalidSchedule = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidTag = TooManyUpdates;

export type InvalidTag = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidTarget = TooManyUpdates;

export type InvalidTarget = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidTargetMaps = TooManyUpdates;

export type InvalidTargetMaps = {
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedPlatformType = TooManyUpdates;

export type UnsupportedPlatformType = {
  readonly Message?: typeof Schema.String.Type;
};

export const ConflictException = TooManyUpdates;

export type ConflictException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.String,
      ResourceId: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(Schema.String),
      QuotaCode: Schema.String,
      ServiceCode: Schema.String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly Message: typeof Schema.String.Type;
  readonly ResourceId?: typeof Schema.String.Type;
  readonly ResourceType?: typeof Schema.String.Type;
  readonly QuotaCode: typeof Schema.String.Type;
  readonly ServiceCode: typeof Schema.String.Type;
};

export const DocumentAlreadyExists = TooManyUpdates;

export type DocumentAlreadyExists = {
  readonly Message?: typeof Schema.String.Type;
};

export const DocumentLimitExceeded = TooManyUpdates;

export type DocumentLimitExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidDocumentContent = TooManyUpdates;

export type InvalidDocumentContent = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidDocumentSchemaVersion = TooManyUpdates;

export type InvalidDocumentSchemaVersion = {
  readonly Message?: typeof Schema.String.Type;
};

export const MaxDocumentSizeExceeded = TooManyUpdates;

export type MaxDocumentSizeExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const NoLongerSupportedException = TooManyUpdates;

export type NoLongerSupportedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const IdempotentParameterMismatch = TooManyUpdates;

export type IdempotentParameterMismatch = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourceLimitExceededException = TooManyUpdates;

export type ResourceLimitExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const OpsItemAccessDeniedException = TooManyUpdates;

export type OpsItemAccessDeniedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const OpsItemAlreadyExistsException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      OpsItemId: Schema.optionalKey(Schema.String),
    }),
);

export type OpsItemAlreadyExistsException = {
  readonly Message?: typeof Schema.String.Type;
  readonly OpsItemId?: typeof Schema.String.Type;
};

export const OpsMetadataAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
  );

export type OpsMetadataAlreadyExistsException = {
  readonly message?: typeof Schema.String.Type;
};

export const OpsMetadataInvalidArgumentException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataInvalidArgumentException = {
  readonly message?: typeof Schema.String.Type;
};

export const OpsMetadataLimitExceededException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const OpsMetadataTooManyUpdatesException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataTooManyUpdatesException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceDataSyncCountExceededException = TooManyUpdates;

export type ResourceDataSyncCountExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourceDataSyncInvalidConfigurationException = TooManyUpdates;

export type ResourceDataSyncInvalidConfigurationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidActivation = TooManyUpdates;

export type InvalidActivation = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidActivationId = TooManyUpdates;

export type InvalidActivationId = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociationDoesNotExist = TooManyUpdates;

export type AssociationDoesNotExist = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourceNotFoundException = TooManyUpdates;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociatedInstances = InvalidResourceId;

export type AssociatedInstances = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidDocumentOperation = TooManyUpdates;

export type InvalidDocumentOperation = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidDeleteInventoryParametersException = TooManyUpdates;

export type InvalidDeleteInventoryParametersException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidInventoryRequestException = TooManyUpdates;

export type InvalidInventoryRequestException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOptionException = TooManyUpdates;

export type InvalidOptionException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidTypeNameException = TooManyUpdates;

export type InvalidTypeNameException = {
  readonly Message?: typeof Schema.String.Type;
};

export const OpsMetadataNotFoundException = OpsMetadataAlreadyExistsException;

export type OpsMetadataNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const ParameterNotFound = OpsMetadataAlreadyExistsException;

export type ParameterNotFound = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceInUseException = TooManyUpdates;

export type ResourceInUseException = {
  readonly Message?: typeof Schema.String.Type;
};

export const MalformedResourcePolicyDocumentException = TooManyUpdates;

export type MalformedResourcePolicyDocumentException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourcePolicyConflictException = TooManyUpdates;

export type ResourcePolicyConflictException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourcePolicyInvalidParameterException =
  OpsItemInvalidParameterException;

export type ResourcePolicyInvalidParameterException = {
  readonly ParameterNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Message?: typeof Schema.String.Type;
};

export const ResourcePolicyNotFoundException = TooManyUpdates;

export type ResourcePolicyNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const TargetInUseException = TooManyUpdates;

export type TargetInUseException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidFilter = TooManyUpdates;

export type InvalidFilter = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidNextToken = TooManyUpdates;

export type InvalidNextToken = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAssociationVersion = TooManyUpdates;

export type InvalidAssociationVersion = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociationExecutionDoesNotExist = TooManyUpdates;

export type AssociationExecutionDoesNotExist = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidFilterKey = InvalidResourceId;

export type InvalidFilterKey = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidFilterValue = TooManyUpdates;

export type InvalidFilterValue = {
  readonly Message?: typeof Schema.String.Type;
};

export const AutomationExecutionNotFoundException = TooManyUpdates;

export type AutomationExecutionNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidPermissionType = TooManyUpdates;

export type InvalidPermissionType = {
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedOperatingSystem = TooManyUpdates;

export type UnsupportedOperatingSystem = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidInstanceInformationFilterValue =
  OpsMetadataAlreadyExistsException;

export type InvalidInstanceInformationFilterValue = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidInstancePropertyFilterValue =
  OpsMetadataAlreadyExistsException;

export type InvalidInstancePropertyFilterValue = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidDeletionIdException = TooManyUpdates;

export type InvalidDeletionIdException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidFilterOption = OpsMetadataAlreadyExistsException;

export type InvalidFilterOption = {
  readonly message?: typeof Schema.String.Type;
};

export const DescribePatchGroupStateResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Instances: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithInstalledPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithInstalledOtherPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithInstalledPendingRebootPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithInstalledRejectedPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithMissingPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithFailedPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithNotApplicablePatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithUnreportedNotApplicablePatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithCriticalNonCompliantPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithSecurityNonCompliantPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithOtherNonCompliantPatches: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      InstancesWithAvailableSecurityUpdates: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type DescribePatchGroupStateResult = {
  readonly Instances?: typeof Schema.Number.Type;
  readonly InstancesWithInstalledPatches?: typeof Schema.Number.Type;
  readonly InstancesWithInstalledOtherPatches?: typeof Schema.Number.Type;
  readonly InstancesWithInstalledPendingRebootPatches?: typeof Schema.Number.Type;
  readonly InstancesWithInstalledRejectedPatches?: typeof Schema.Number.Type;
  readonly InstancesWithMissingPatches?: typeof Schema.Number.Type;
  readonly InstancesWithFailedPatches?: typeof Schema.Number.Type;
  readonly InstancesWithNotApplicablePatches?: typeof Schema.Number.Type;
  readonly InstancesWithUnreportedNotApplicablePatches?: typeof Schema.Number.Type;
  readonly InstancesWithCriticalNonCompliantPatches?: typeof Schema.Number.Type;
  readonly InstancesWithSecurityNonCompliantPatches?: typeof Schema.Number.Type;
  readonly InstancesWithOtherNonCompliantPatches?: typeof Schema.Number.Type;
  readonly InstancesWithAvailableSecurityUpdates?: typeof Schema.Number.Type;
};

export const OpsItemRelatedItemAssociationNotFoundException = TooManyUpdates;

export type OpsItemRelatedItemAssociationNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
  }),
);

export type AccessDeniedException = {
  readonly Message: typeof Schema.String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
    QuotaCode: Schema.optionalKey(Schema.String),
    ServiceCode: Schema.optionalKey(Schema.String),
  }),
);

export type ThrottlingException = {
  readonly Message: typeof Schema.String.Type;
  readonly QuotaCode?: typeof Schema.String.Type;
  readonly ServiceCode?: typeof Schema.String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    ReasonCode: Schema.optionalKey(Schema.String),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema.String.Type;
  readonly ReasonCode?: typeof Schema.String.Type;
};

export const GetCalendarStateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CalendarNames: Schema.Array(Schema.String),
    AtTime: Schema.optionalKey(Schema.String),
  }),
);

export type GetCalendarStateRequest = {
  readonly CalendarNames: ReadonlyArray<typeof Schema.String.Type>;
  readonly AtTime?: typeof Schema.String.Type;
};

export const InvalidDocumentType = TooManyUpdates;

export type InvalidDocumentType = {
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedCalendarException = TooManyUpdates;

export type UnsupportedCalendarException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidPluginName = InvalidResourceId;

export type InvalidPluginName = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvocationDoesNotExist = InvalidResourceId;

export type InvocationDoesNotExist = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const UnsupportedFeatureRequiredException = TooManyUpdates;

export type UnsupportedFeatureRequiredException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAggregatorException = TooManyUpdates;

export type InvalidAggregatorException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidInventoryGroupException = TooManyUpdates;

export type InvalidInventoryGroupException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidResultAttributeException = TooManyUpdates;

export type InvalidResultAttributeException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidKeyId = OpsMetadataAlreadyExistsException;

export type InvalidKeyId = {
  readonly message?: typeof Schema.String.Type;
};

export const ParameterVersionNotFound = OpsMetadataAlreadyExistsException;

export type ParameterVersionNotFound = {
  readonly message?: typeof Schema.String.Type;
};

export const ServiceSettingNotFound = TooManyUpdates;

export type ServiceSettingNotFound = {
  readonly Message?: typeof Schema.String.Type;
};

export const ParameterVersionLabelLimitExceeded =
  OpsMetadataAlreadyExistsException;

export type ParameterVersionLabelLimitExceeded = {
  readonly message?: typeof Schema.String.Type;
};

export const UnsupportedOperationException = TooManyUpdates;

export type UnsupportedOperationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const DocumentPermissionLimit = TooManyUpdates;

export type DocumentPermissionLimit = {
  readonly Message?: typeof Schema.String.Type;
};

export const ComplianceTypeCountLimitExceededException = TooManyUpdates;

export type ComplianceTypeCountLimitExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const TotalSizeLimitExceededException = TooManyUpdates;

export type TotalSizeLimitExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const PutInventoryResult = TooManyUpdates;

export type PutInventoryResult = {
  readonly Message?: typeof Schema.String.Type;
};

export const CustomSchemaCountLimitExceededException = TooManyUpdates;

export type CustomSchemaCountLimitExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidInventoryItemContextException = TooManyUpdates;

export type InvalidInventoryItemContextException = {
  readonly Message?: typeof Schema.String.Type;
};

export const SubTypeCountLimitExceededException = TooManyUpdates;

export type SubTypeCountLimitExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedInventorySchemaVersionException = TooManyUpdates;

export type UnsupportedInventorySchemaVersionException = {
  readonly Message?: typeof Schema.String.Type;
};

export const HierarchyLevelLimitExceededException =
  OpsMetadataAlreadyExistsException;

export type HierarchyLevelLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const HierarchyTypeMismatchException = OpsMetadataAlreadyExistsException;

export type HierarchyTypeMismatchException = {
  readonly message?: typeof Schema.String.Type;
};

export const IncompatiblePolicyException = OpsMetadataAlreadyExistsException;

export type IncompatiblePolicyException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidAllowedPatternException = OpsMetadataAlreadyExistsException;

export type InvalidAllowedPatternException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidPolicyAttributeException =
  OpsMetadataAlreadyExistsException;

export type InvalidPolicyAttributeException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidPolicyTypeException = OpsMetadataAlreadyExistsException;

export type InvalidPolicyTypeException = {
  readonly message?: typeof Schema.String.Type;
};

export const ParameterAlreadyExists = OpsMetadataAlreadyExistsException;

export type ParameterAlreadyExists = {
  readonly message?: typeof Schema.String.Type;
};

export const ParameterLimitExceeded = OpsMetadataAlreadyExistsException;

export type ParameterLimitExceeded = {
  readonly message?: typeof Schema.String.Type;
};

export const ParameterMaxVersionLimitExceeded =
  OpsMetadataAlreadyExistsException;

export type ParameterMaxVersionLimitExceeded = {
  readonly message?: typeof Schema.String.Type;
};

export const ParameterPatternMismatchException =
  OpsMetadataAlreadyExistsException;

export type ParameterPatternMismatchException = {
  readonly message?: typeof Schema.String.Type;
};

export const PoliciesLimitExceededException = OpsMetadataAlreadyExistsException;

export type PoliciesLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const UnsupportedParameterType = OpsMetadataAlreadyExistsException;

export type UnsupportedParameterType = {
  readonly message?: typeof Schema.String.Type;
};

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyId: Schema.optionalKey(Schema.String),
    PolicyHash: Schema.optionalKey(Schema.String),
  }),
);

export type PutResourcePolicyResponse = {
  readonly PolicyId?: typeof Schema.String.Type;
  readonly PolicyHash?: typeof Schema.String.Type;
};

export const ResourcePolicyLimitExceededException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      LimitType: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }),
  );

export type ResourcePolicyLimitExceededException = {
  readonly Limit?: typeof Schema.Number.Type;
  readonly LimitType?: typeof Schema.String.Type;
  readonly Message?: typeof Schema.String.Type;
};

export const AlreadyExistsException = TooManyUpdates;

export type AlreadyExistsException = {
  readonly Message?: typeof Schema.String.Type;
};

export const FeatureNotAvailableException = TooManyUpdates;

export type FeatureNotAvailableException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AutomationStepNotFoundException = TooManyUpdates;

export type AutomationStepNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAutomationSignalException = TooManyUpdates;

export type InvalidAutomationSignalException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidNotificationConfig = TooManyUpdates;

export type InvalidNotificationConfig = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidOutputFolder = InvalidResourceId;

export type InvalidOutputFolder = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const InvalidRole = TooManyUpdates;

export type InvalidRole = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAssociation = TooManyUpdates;

export type InvalidAssociation = {
  readonly Message?: typeof Schema.String.Type;
};

export const AutomationDefinitionNotFoundException = TooManyUpdates;

export type AutomationDefinitionNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AutomationDefinitionVersionNotFoundException = TooManyUpdates;

export type AutomationDefinitionVersionNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AutomationExecutionLimitExceededException = TooManyUpdates;

export type AutomationExecutionLimitExceededException = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAutomationExecutionParametersException = TooManyUpdates;

export type InvalidAutomationExecutionParametersException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AutomationDefinitionNotApprovedException = TooManyUpdates;

export type AutomationDefinitionNotApprovedException = {
  readonly Message?: typeof Schema.String.Type;
};

export const TargetNotConnected = TooManyUpdates;

export type TargetNotConnected = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidAutomationStatusUpdateException = TooManyUpdates;

export type InvalidAutomationStatusUpdateException = {
  readonly Message?: typeof Schema.String.Type;
};

export const AssociationVersionLimitExceeded = TooManyUpdates;

export type AssociationVersionLimitExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const InvalidUpdate = TooManyUpdates;

export type InvalidUpdate = {
  readonly Message?: typeof Schema.String.Type;
};

export const StatusUnchanged = InvalidResourceId;

export type StatusUnchanged = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const DocumentVersionLimitExceeded = TooManyUpdates;

export type DocumentVersionLimitExceeded = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicateDocumentContent = TooManyUpdates;

export type DuplicateDocumentContent = {
  readonly Message?: typeof Schema.String.Type;
};

export const DuplicateDocumentVersionName = TooManyUpdates;

export type DuplicateDocumentVersionName = {
  readonly Message?: typeof Schema.String.Type;
};

export const OpsMetadataKeyLimitExceededException =
  OpsMetadataAlreadyExistsException;

export type OpsMetadataKeyLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceDataSyncConflictException = TooManyUpdates;

export type ResourceDataSyncConflictException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourceTypeForTagging = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Document"),
    Schema.Literal("ManagedInstance"),
    Schema.Literal("MaintenanceWindow"),
    Schema.Literal("Parameter"),
    Schema.Literal("PatchBaseline"),
    Schema.Literal("OpsItem"),
    Schema.Literal("OpsMetadata"),
    Schema.Literal("Automation"),
    Schema.Literal("Association"),
    Schema.Literal("CloudConnector"),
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
  Schema.String.check(schemaPattern.annotate({ identifier: "OpsItemId" })),
);

export type OpsItemId = typeof Schema.String.Type;

export const CommandId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "CommandId",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type CommandId = typeof Schema.String.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_2.annotate({ identifier: "InstanceId" })),
);

export type InstanceId = typeof Schema.String.Type;

export const MaintenanceWindowExecutionId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_3.annotate({ identifier: "MaintenanceWindowExecutionId" }),
    ),
);

export type MaintenanceWindowExecutionId = typeof Schema.String.Type;

export const ActivationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ActivationDescription",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ActivationDescription = typeof Schema.String.Type;

export const DefaultInstanceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "DefaultInstanceName" }),
  ),
);

export type DefaultInstanceName = typeof Schema.String.Type;

export const IamRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "IamRole",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type IamRole = typeof Schema.String.Type;

export const ActivationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_5.annotate({ identifier: "ActivationId" })),
);

export type ActivationId = typeof Schema.String.Type;

export const ActivationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(250).annotate({
      identifier: "ActivationCode",
      expected: "a string with at most 250 code points",
    }),
  ),
);

export type ActivationCode = typeof Schema.String.Type;

export const DocumentARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_6.annotate({ identifier: "DocumentARN" })),
);

export type DocumentARN = typeof Schema.String.Type;

export const DocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_7.annotate({ identifier: "DocumentVersion" }),
  ),
);

export type DocumentVersion = typeof Schema.String.Type;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Array(Schema.String))
    .annotate({ format: "password" })
    .check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "Parameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Parameters = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<typeof Schema.String.Type>>
>;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ScheduleExpression",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ScheduleExpression = typeof Schema.String.Type;

export const AssociationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_8.annotate({ identifier: "AssociationName" }),
  ),
);

export type AssociationName = typeof Schema.String.Type;

export const AutomationTargetParameterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        identifier: "AutomationTargetParameterName",
        expected: "a string with at most 50 code points",
      }),
    ),
);

export type AutomationTargetParameterName = typeof Schema.String.Type;

export const MaxErrors = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(7).annotate({
      expected: "a string with at most 7 code points",
    }),
    schemaPattern_9.annotate({ identifier: "MaxErrors" }),
  ),
);

export type MaxErrors = typeof Schema.String.Type;

export const MaxConcurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(7).annotate({
      expected: "a string with at most 7 code points",
    }),
    schemaPattern_10.annotate({ identifier: "MaxConcurrency" }),
  ),
);

export type MaxConcurrency = typeof Schema.String.Type;

export const AssociationComplianceSeverity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("CRITICAL"),
      Schema.Literal("HIGH"),
      Schema.Literal("MEDIUM"),
      Schema.Literal("LOW"),
      Schema.Literal("UNSPECIFIED"),
    ]).annotate({ identifier: "AssociationComplianceSeverity" }),
);

export type AssociationComplianceSeverity =
  | "CRITICAL"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "UNSPECIFIED";

export const AssociationSyncCompliance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AUTO"), Schema.Literal("MANUAL")]).annotate({
    identifier: "AssociationSyncCompliance",
  }),
);

export type AssociationSyncCompliance = "AUTO" | "MANUAL";

export const AssociationDispatchAssumeRoleArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_11.annotate({
        identifier: "AssociationDispatchAssumeRoleArn",
      }),
    ),
  );

export type AssociationDispatchAssumeRoleArn = typeof Schema.String.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_12.annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof Schema.String.Type;

export const CloudConnectorIamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_13.annotate({ identifier: "CloudConnectorIamRoleArn" }),
  ),
);

export type CloudConnectorIamRoleArn = typeof Schema.String.Type;

export const CloudConnectorDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_12.annotate({ identifier: "CloudConnectorDescription" }),
  ),
);

export type CloudConnectorDescription = typeof Schema.String.Type;

export const ConfigConnectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_14.annotate({ identifier: "ConfigConnectorArn" }),
  ),
);

export type ConfigConnectorArn = typeof Schema.String.Type;

export const CloudConnectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_5.annotate({ identifier: "CloudConnectorId" }),
  ),
);

export type CloudConnectorId = typeof Schema.String.Type;

export const DocumentContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "DocumentContent",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type DocumentContent = typeof Schema.String.Type;

export const DocumentName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_8.annotate({ identifier: "DocumentName" })),
);

export type DocumentName = typeof Schema.String.Type;

export const DocumentDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_15.annotate({ identifier: "DocumentDisplayName" }),
  ),
);

export type DocumentDisplayName = typeof Schema.String.Type;

export const DocumentVersionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_16.annotate({ identifier: "DocumentVersionName" }),
  ),
);

export type DocumentVersionName = typeof Schema.String.Type;

export const DocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Command"),
    Schema.Literal("Policy"),
    Schema.Literal("Automation"),
    Schema.Literal("Session"),
    Schema.Literal("Package"),
    Schema.Literal("ApplicationConfiguration"),
    Schema.Literal("ApplicationConfigurationSchema"),
    Schema.Literal("DeploymentStrategy"),
    Schema.Literal("ChangeCalendar"),
    Schema.Literal("Automation.ChangeTemplate"),
    Schema.Literal("ProblemAnalysis"),
    Schema.Literal("ProblemAnalysisTemplate"),
    Schema.Literal("CloudFormation"),
    Schema.Literal("ConformancePackTemplate"),
    Schema.Literal("QuickSetup"),
    Schema.Literal("ManualApprovalPolicy"),
    Schema.Literal("AutoApprovalPolicy"),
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
  Schema.Union([
    Schema.Literal("YAML"),
    Schema.Literal("JSON"),
    Schema.Literal("TEXT"),
  ]).annotate({ identifier: "DocumentFormat" }),
);

export type DocumentFormat = "YAML" | "JSON" | "TEXT";

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_17.annotate({ identifier: "TargetType" }),
  ),
);

export type TargetType = typeof Schema.String.Type;

export const MaintenanceWindowName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "MaintenanceWindowName" }),
  ),
);

export type MaintenanceWindowName = typeof Schema.String.Type;

export const MaintenanceWindowDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "MaintenanceWindowDescription",
        expected: "a string with at most 128 code points",
      }),
    ),
);

export type MaintenanceWindowDescription = typeof Schema.String.Type;

export const MaintenanceWindowSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "MaintenanceWindowSchedule",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type MaintenanceWindowSchedule = typeof Schema.String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ClientToken",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ClientToken = typeof Schema.String.Type;

export const MaintenanceWindowId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_18.annotate({ identifier: "MaintenanceWindowId" }),
  ),
);

export type MaintenanceWindowId = typeof Schema.String.Type;

export const OpsItemDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_19.annotate({ identifier: "OpsItemDescription" }),
  ),
);

export type OpsItemDescription = typeof Schema.String.Type;

export const OpsItemNotification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OpsItemNotification" }),
);

export type OpsItemNotification = {
  readonly Arn?: typeof Schema.String.Type;
};

export const RelatedOpsItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemId: Schema.String,
  }).annotate({ identifier: "RelatedOpsItem" }),
);

export type RelatedOpsItem = {
  readonly OpsItemId: typeof Schema.String.Type;
};

export const OpsItemSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_20.annotate({ identifier: "OpsItemSource" }),
  ),
);

export type OpsItemSource = typeof Schema.String.Type;

export const OpsItemTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_20.annotate({ identifier: "OpsItemTitle" }),
  ),
);

export type OpsItemTitle = typeof Schema.String.Type;

export const OpsItemCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_20.annotate({ identifier: "OpsItemCategory" }),
  ),
);

export type OpsItemCategory = typeof Schema.String.Type;

export const OpsItemSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_20.annotate({ identifier: "OpsItemSeverity" }),
  ),
);

export type OpsItemSeverity = typeof Schema.String.Type;

export const OpsItemAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_21.annotate({ identifier: "OpsItemAccountId" }),
  ),
);

export type OpsItemAccountId = typeof Schema.String.Type;

export const OpsItemArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_22.annotate({ identifier: "OpsItemArn" }),
  ),
);

export type OpsItemArn = typeof Schema.String.Type;

export const OpsMetadataResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_20.annotate({ identifier: "OpsMetadataResourceId" }),
  ),
);

export type OpsMetadataResourceId = typeof Schema.String.Type;

export const OpsMetadataArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1011).annotate({
      expected: "a string with at most 1011 code points",
    }),
    schemaPattern_23.annotate({ identifier: "OpsMetadataArn" }),
  ),
);

export type OpsMetadataArn = typeof Schema.String.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WINDOWS"),
    Schema.Literal("AMAZON_LINUX"),
    Schema.Literal("AMAZON_LINUX_2"),
    Schema.Literal("AMAZON_LINUX_2022"),
    Schema.Literal("UBUNTU"),
    Schema.Literal("REDHAT_ENTERPRISE_LINUX"),
    Schema.Literal("SUSE"),
    Schema.Literal("CENTOS"),
    Schema.Literal("ORACLE_LINUX"),
    Schema.Literal("DEBIAN"),
    Schema.Literal("MACOS"),
    Schema.Literal("RASPBIAN"),
    Schema.Literal("ROCKY_LINUX"),
    Schema.Literal("ALMA_LINUX"),
    Schema.Literal("AMAZON_LINUX_2023"),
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
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "BaselineName" }),
  ),
);

export type BaselineName = typeof Schema.String.Type;

export const PatchId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "PatchId",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type PatchId = typeof Schema.String.Type;

export const PatchComplianceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CRITICAL"),
    Schema.Literal("HIGH"),
    Schema.Literal("MEDIUM"),
    Schema.Literal("LOW"),
    Schema.Literal("INFORMATIONAL"),
    Schema.Literal("UNSPECIFIED"),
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
  Schema.Union([
    Schema.Literal("ALLOW_AS_DEPENDENCY"),
    Schema.Literal("BLOCK"),
  ]).annotate({ identifier: "PatchAction" }),
);

export type PatchAction = "ALLOW_AS_DEPENDENCY" | "BLOCK";

export const BaselineDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "BaselineDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type BaselineDescription = typeof Schema.String.Type;

export const PatchComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANT"),
    Schema.Literal("NON_COMPLIANT"),
  ]).annotate({ identifier: "PatchComplianceStatus" }),
);

export type PatchComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const BaselineId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_24.annotate({ identifier: "BaselineId" }),
  ),
);

export type BaselineId = typeof Schema.String.Type;

export const ResourceDataSyncName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceDataSyncName",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceDataSyncName = typeof Schema.String.Type;

export const ResourceDataSyncType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceDataSyncType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceDataSyncType = typeof Schema.String.Type;

export const AssociationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_3.annotate({ identifier: "AssociationId" }),
  ),
);

export type AssociationId = typeof Schema.String.Type;

export const InventoryItemTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_25.annotate({ identifier: "InventoryItemTypeName" }),
  ),
);

export type InventoryItemTypeName = typeof Schema.String.Type;

export const InventorySchemaDeleteOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("DisableSchema"),
      Schema.Literal("DeleteSchema"),
    ]).annotate({ identifier: "InventorySchemaDeleteOption" }),
);

export type InventorySchemaDeleteOption = "DisableSchema" | "DeleteSchema";

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_26.annotate({ identifier: "UUID" })),
);

export type UUID = typeof Schema.String.Type;

export const PSParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "PSParameterName",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type PSParameterName = typeof Schema.String.Type;

export const ResourceArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ResourceArnString",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ResourceArnString = typeof Schema.String.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RemoveSharing"),
    Schema.Literal("RollbackMigration"),
  ]).annotate({ identifier: "DeletionMode" }),
);

export type DeletionMode = "RemoveSharing" | "RollbackMigration";

export const ManagedInstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(124).annotate({
      expected: "a string with at most 124 code points",
    }),
    schemaPattern_27.annotate({ identifier: "ManagedInstanceId" }),
  ),
);

export type ManagedInstanceId = typeof Schema.String.Type;

export const PatchGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "PatchGroup" }),
  ),
);

export type PatchGroup = typeof Schema.String.Type;

export const MaintenanceWindowTargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_3.annotate({ identifier: "MaintenanceWindowTargetId" }),
  ),
);

export type MaintenanceWindowTargetId = typeof Schema.String.Type;

export const MaintenanceWindowTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_3.annotate({ identifier: "MaintenanceWindowTaskId" }),
  ),
);

export type MaintenanceWindowTaskId = typeof Schema.String.Type;

export const AssociationVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_28.annotate({ identifier: "AssociationVersion" }),
  ),
);

export type AssociationVersion = typeof Schema.String.Type;

export const AssociationExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_3.annotate({ identifier: "AssociationExecutionId" }),
  ),
);

export type AssociationExecutionId = typeof Schema.String.Type;

export const AutomationExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "AutomationExecutionId",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type AutomationExecutionId = typeof Schema.String.Type;

export const DocumentPermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Share").annotate({ identifier: "DocumentPermissionType" }),
);

export type DocumentPermissionType = "Share";

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_29.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof Schema.String.Type;

export const MaintenanceWindowExecutionTaskId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_3.annotate({
        identifier: "MaintenanceWindowExecutionTaskId",
      }),
    ),
  );

export type MaintenanceWindowExecutionTaskId = typeof Schema.String.Type;

export const MaintenanceWindowResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("INSTANCE"),
      Schema.Literal("RESOURCE_GROUP"),
    ]).annotate({ identifier: "MaintenanceWindowResourceType" }),
);

export type MaintenanceWindowResourceType = "INSTANCE" | "RESOURCE_GROUP";

export const PatchProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PRODUCT"),
    Schema.Literal("PRODUCT_FAMILY"),
    Schema.Literal("CLASSIFICATION"),
    Schema.Literal("MSRC_SEVERITY"),
    Schema.Literal("PRIORITY"),
    Schema.Literal("SEVERITY"),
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
  Schema.Union([Schema.Literal("OS"), Schema.Literal("APPLICATION")]).annotate({
    identifier: "PatchSet",
  }),
);

export type PatchSet = "OS" | "APPLICATION";

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Active"), Schema.Literal("History")]).annotate({
    identifier: "SessionState",
  }),
);

export type SessionState = "Active" | "History";

export const AccessRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern.annotate({ identifier: "AccessRequestId" }),
  ),
);

export type AccessRequestId = typeof Schema.String.Type;

export const AccessRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Approved"),
    Schema.Literal("Rejected"),
    Schema.Literal("Revoked"),
    Schema.Literal("Expired"),
    Schema.Literal("Pending"),
  ]).annotate({ identifier: "AccessRequestStatus" }),
);

export type AccessRequestStatus =
  | "Approved"
  | "Rejected"
  | "Revoked"
  | "Expired"
  | "Pending";

export const CalendarState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("OPEN"), Schema.Literal("CLOSED")]).annotate({
    identifier: "CalendarState",
  }),
);

export type CalendarState = "OPEN" | "CLOSED";

export const CloudConnectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_30.annotate({ identifier: "CloudConnectorArn" }),
  ),
);

export type CloudConnectorArn = typeof Schema.String.Type;

export const CommandPluginName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      identifier: "CommandPluginName",
      expected: "a string with at least 4 code points",
    }),
  ),
);

export type CommandPluginName = typeof Schema.String.Type;

export const Comment = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "Comment",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type Comment = typeof Schema.String.Type;

export const StringDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_31.annotate({ identifier: "StringDateTime" }),
  ),
);

export type StringDateTime = typeof Schema.String.Type;

export const CommandInvocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Delayed"),
    Schema.Literal("Success"),
    Schema.Literal("Cancelled"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Failed"),
    Schema.Literal("Cancelling"),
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
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "StatusDetails",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type StatusDetails = typeof Schema.String.Type;

export const StandardOutputContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(24000).annotate({
      identifier: "StandardOutputContent",
      expected: "a string with at most 24000 code points",
    }),
  ),
);

export type StandardOutputContent = typeof Schema.String.Type;

export const StandardErrorContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(8000).annotate({
      identifier: "StandardErrorContent",
      expected: "a string with at most 8000 code points",
    }),
  ),
);

export type StandardErrorContent = typeof Schema.String.Type;

export const SessionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(400).annotate({
      identifier: "SessionTarget",
      expected: "a string with at most 400 code points",
    }),
  ),
);

export type SessionTarget = typeof Schema.String.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("connected"),
    Schema.Literal("notconnected"),
  ]).annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = "connected" | "notconnected";

export const SnapshotId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_3.annotate({ identifier: "SnapshotId" }),
  ),
);

export type SnapshotId = typeof Schema.String.Type;

export const DocumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Creating"),
    Schema.Literal("Active"),
    Schema.Literal("Updating"),
    Schema.Literal("Deleting"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "DocumentStatus" }),
);

export type DocumentStatus =
  | "Creating"
  | "Active"
  | "Updating"
  | "Deleting"
  | "Failed";

export const ReviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("APPROVED"),
    Schema.Literal("NOT_REVIEWED"),
    Schema.Literal("PENDING"),
    Schema.Literal("REJECTED"),
  ]).annotate({ identifier: "ReviewStatus" }),
);

export type ReviewStatus = "APPROVED" | "NOT_REVIEWED" | "PENDING" | "REJECTED";

export const ExecutionPreviewId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_32.annotate({ identifier: "ExecutionPreviewId" }),
  ),
);

export type ExecutionPreviewId = typeof Schema.String.Type;

export const ExecutionPreviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Success"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "ExecutionPreviewStatus" }),
);

export type ExecutionPreviewStatus =
  | "Pending"
  | "InProgress"
  | "Success"
  | "Failed";

export const InventoryItemTypeNameFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(100).annotate({
        identifier: "InventoryItemTypeNameFilter",
        expected: "a string with at most 100 code points",
      }),
    ),
);

export type InventoryItemTypeNameFilter = typeof Schema.String.Type;

export const MaintenanceWindowExecutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("PENDING"),
      Schema.Literal("IN_PROGRESS"),
      Schema.Literal("SUCCESS"),
      Schema.Literal("FAILED"),
      Schema.Literal("TIMED_OUT"),
      Schema.Literal("CANCELLING"),
      Schema.Literal("CANCELLED"),
      Schema.Literal("SKIPPED_OVERLAPPING"),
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
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(250).annotate({
        identifier: "MaintenanceWindowExecutionStatusDetails",
        expected: "a string with at most 250 code points",
      }),
    ),
  );

export type MaintenanceWindowExecutionStatusDetails = typeof Schema.String.Type;

export const MaintenanceWindowTaskArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "MaintenanceWindowTaskArn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type MaintenanceWindowTaskArn = typeof Schema.String.Type;

export const MaintenanceWindowTaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RUN_COMMAND"),
    Schema.Literal("AUTOMATION"),
    Schema.Literal("STEP_FUNCTIONS"),
    Schema.Literal("LAMBDA"),
  ]).annotate({ identifier: "MaintenanceWindowTaskType" }),
);

export type MaintenanceWindowTaskType =
  | "RUN_COMMAND"
  | "AUTOMATION"
  | "STEP_FUNCTIONS"
  | "LAMBDA";

export const MaintenanceWindowExecutionTaskInvocationId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_3.annotate({
        identifier: "MaintenanceWindowExecutionTaskInvocationId",
      }),
    ),
  );

export type MaintenanceWindowExecutionTaskInvocationId =
  typeof Schema.String.Type;

export const OwnerInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "OwnerInformation",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type OwnerInformation = typeof Schema.String.Type;

export const MaintenanceWindowTaskTargetId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        identifier: "MaintenanceWindowTaskTargetId",
        expected: "a string with at most 36 code points",
      }),
    ),
);

export type MaintenanceWindowTaskTargetId = typeof Schema.String.Type;

export const MaintenanceWindowTaskCutoffBehavior =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("CONTINUE_TASK"),
      Schema.Literal("CANCEL_TASK"),
    ]).annotate({ identifier: "MaintenanceWindowTaskCutoffBehavior" }),
  );

export type MaintenanceWindowTaskCutoffBehavior =
  | "CONTINUE_TASK"
  | "CANCEL_TASK";

export const ServiceSettingId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "ServiceSettingId",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type ServiceSettingId = typeof Schema.String.Type;

export const ParameterLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "ParameterLabel",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type ParameterLabel = typeof Schema.String.Type;

export const ComplianceResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "ComplianceResourceId",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type ComplianceResourceId = typeof Schema.String.Type;

export const ComplianceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "ComplianceResourceType",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type ComplianceResourceType = typeof Schema.String.Type;

export const DocumentMetadataEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("DocumentReviews").annotate({
    identifier: "DocumentMetadataEnum",
  }),
);

export type DocumentMetadataEnum = "DocumentReviews";

export const InventoryItemSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_33.annotate({ identifier: "InventoryItemSchemaVersion" }),
  ),
);

export type InventoryItemSchemaVersion = typeof Schema.String.Type;

export const InventoryItemCaptureTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_34.annotate({ identifier: "InventoryItemCaptureTime" }),
  ),
);

export type InventoryItemCaptureTime = typeof Schema.String.Type;

export const SharedDocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(8).annotate({
      expected: "a string with at most 8 code points",
    }),
    schemaPattern_35.annotate({ identifier: "SharedDocumentVersion" }),
  ),
);

export type SharedDocumentVersion = typeof Schema.String.Type;

export const ComplianceTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_36.annotate({ identifier: "ComplianceTypeName" }),
  ),
);

export type ComplianceTypeName = typeof Schema.String.Type;

export const ComplianceItemContentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ComplianceItemContentHash",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ComplianceItemContentHash = typeof Schema.String.Type;

export const ComplianceUploadType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("PARTIAL"),
  ]).annotate({ identifier: "ComplianceUploadType" }),
);

export type ComplianceUploadType = "COMPLETE" | "PARTIAL";

export const ParameterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ParameterDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ParameterDescription = typeof Schema.String.Type;

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("String"),
    Schema.Literal("StringList"),
    Schema.Literal("SecureString"),
  ]).annotate({ identifier: "ParameterType" }),
);

export type ParameterType = "String" | "StringList" | "SecureString";

export const ParameterKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_37.annotate({ identifier: "ParameterKeyId" }),
  ),
);

export type ParameterKeyId = typeof Schema.String.Type;

export const AllowedPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AllowedPattern",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AllowedPattern = typeof Schema.String.Type;

export const ParameterTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Standard"),
    Schema.Literal("Advanced"),
    Schema.Literal("Intelligent-Tiering"),
  ]).annotate({ identifier: "ParameterTier" }),
);

export type ParameterTier = "Standard" | "Advanced" | "Intelligent-Tiering";

export const ParameterPolicies = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "ParameterPolicies",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type ParameterPolicies = typeof Schema.String.Type;

export const ParameterDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ParameterDataType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ParameterDataType = typeof Schema.String.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_20.annotate({ identifier: "Policy" })),
);

export type Policy = typeof Schema.String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_4.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(96).annotate({
      identifier: "SessionId",
      expected: "a string with at most 96 code points",
    }),
  ),
);

export type SessionId = typeof Schema.String.Type;

export const TokenValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(300).annotate({
      identifier: "TokenValue",
      expected: "a string with at most 300 code points",
    }),
  ),
);

export type TokenValue = typeof Schema.String.Type;

export const SignalType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Approve"),
    Schema.Literal("Reject"),
    Schema.Literal("StartStep"),
    Schema.Literal("StopStep"),
    Schema.Literal("Resume"),
    Schema.Literal("Revoke"),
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
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "DocumentHash",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type DocumentHash = typeof Schema.String.Type;

export const DocumentHashType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Sha256"), Schema.Literal("Sha1")]).annotate({
    identifier: "DocumentHashType",
  }),
);

export type DocumentHashType = "Sha256" | "Sha1";

export const S3Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      identifier: "S3Region",
      expected: "a string with at most 20 code points",
    }),
  ),
);

export type S3Region = typeof Schema.String.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      identifier: "S3BucketName",
      expected: "a string with at most 63 code points",
    }),
  ),
);

export type S3BucketName = typeof Schema.String.Type;

export const S3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "S3KeyPrefix",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type S3KeyPrefix = typeof Schema.String.Type;

export const String1to256 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "String1to256",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type String1to256 = typeof Schema.String.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_32.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema.String.Type;

export const ExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Auto"),
    Schema.Literal("Interactive"),
  ]).annotate({ identifier: "ExecutionMode" }),
);

export type ExecutionMode = "Auto" | "Interactive";

export const AutomationParameterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "AutomationParameterKey",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type AutomationParameterKey = typeof Schema.String.Type;

export const TargetLocationsURL = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_38.annotate({ identifier: "TargetLocationsURL" }),
  ),
);

export type TargetLocationsURL = typeof Schema.String.Type;

export const ChangeRequestName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ChangeRequestName",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ChangeRequestName = typeof Schema.String.Type;

export const ChangeDetailsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      identifier: "ChangeDetailsValue",
      expected: "a string with at most 32768 code points",
    }),
  ),
);

export type ChangeDetailsValue = typeof Schema.String.Type;

export const SessionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_39.annotate({ identifier: "SessionReason" }),
  ),
);

export type SessionReason = typeof Schema.String.Type;

export const StopType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Complete"), Schema.Literal("Cancel")]).annotate(
    { identifier: "StopType" },
  ),
);

export type StopType = "Complete" | "Cancel";

export const DocumentVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_40.annotate({ identifier: "DocumentVersionNumber" }),
  ),
);

export type DocumentVersionNumber = typeof Schema.String.Type;

export const OpsItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Open"),
    Schema.Literal("InProgress"),
    Schema.Literal("Resolved"),
    Schema.Literal("Pending"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Cancelling"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Failed"),
    Schema.Literal("CompletedWithSuccess"),
    Schema.Literal("CompletedWithFailure"),
    Schema.Literal("Scheduled"),
    Schema.Literal("RunbookInProgress"),
    Schema.Literal("PendingChangeCalendarOverride"),
    Schema.Literal("ChangeCalendarOverrideApproved"),
    Schema.Literal("ChangeCalendarOverrideRejected"),
    Schema.Literal("PendingApproval"),
    Schema.Literal("Approved"),
    Schema.Literal("Revoked"),
    Schema.Literal("Rejected"),
    Schema.Literal("Closed"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_20.annotate({ identifier: "MetadataKey" }),
  ),
);

export type MetadataKey = typeof Schema.String.Type;

export const ServiceSettingValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "ServiceSettingValue",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type ServiceSettingValue = typeof Schema.String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const RegistrationMetadataKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_20.annotate({ identifier: "RegistrationMetadataKey" }),
  ),
);

export type RegistrationMetadataKey = typeof Schema.String.Type;

export const RegistrationMetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_20.annotate({ identifier: "RegistrationMetadataValue" }),
  ),
);

export type RegistrationMetadataValue = typeof Schema.String.Type;

export const TargetKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(163).annotate({
      expected: "a string with at most 163 code points",
    }),
    schemaPattern_41.annotate({ identifier: "TargetKey" }),
  ),
);

export type TargetKey = typeof Schema.String.Type;

export const ExecutionRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_42.annotate({ identifier: "ExecutionRoleName" }),
  ),
);

export type ExecutionRoleName = typeof Schema.String.Type;

export const ExcludeAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(68).annotate({
      expected: "a string with at most 68 code points",
    }),
    schemaPattern_43.annotate({ identifier: "ExcludeAccount" }),
  ),
);

export type ExcludeAccount = typeof Schema.String.Type;

export const TargetMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "TargetMapValue",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type TargetMapValue = typeof Schema.String.Type;

export const Fault = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Client"),
    Schema.Literal("Server"),
    Schema.Literal("Unknown"),
  ]).annotate({ identifier: "Fault" }),
);

export type Fault = "Client" | "Server" | "Unknown";

export const RequireType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_16.annotate({ identifier: "RequireType" }),
  ),
);

export type RequireType = typeof Schema.String.Type;

export const AttachmentsSourceKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SourceUrl"),
    Schema.Literal("S3FileUrl"),
    Schema.Literal("AttachmentReference"),
  ]).annotate({ identifier: "AttachmentsSourceKey" }),
);

export type AttachmentsSourceKey =
  | "SourceUrl"
  | "S3FileUrl"
  | "AttachmentReference";

export const AttachmentsSourceValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AttachmentsSourceValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AttachmentsSourceValue = typeof Schema.String.Type;

export const AttachmentIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_8.annotate({ identifier: "AttachmentIdentifier" }),
  ),
);

export type AttachmentIdentifier = typeof Schema.String.Type;

export const PlatformType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Windows"),
    Schema.Literal("Linux"),
    Schema.Literal("MacOS"),
  ]).annotate({ identifier: "PlatformType" }),
);

export type PlatformType = "Windows" | "Linux" | "MacOS";

export const DocumentSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_44.annotate({ identifier: "DocumentSchemaVersion" }),
  ),
);

export type DocumentSchemaVersion = typeof Schema.String.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "Category",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type Category = typeof Schema.String.Type;

export const PatchSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_45.annotate({ identifier: "PatchSourceName" }),
  ),
);

export type PatchSourceName = typeof Schema.String.Type;

export const PatchSourceProduct = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "PatchSourceProduct",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type PatchSourceProduct = typeof Schema.String.Type;

export const PatchSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "PatchSourceConfiguration",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type PatchSourceConfiguration = typeof Schema.String.Type;

export const ResourceDataSyncS3BucketName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "ResourceDataSyncS3BucketName",
        expected: "a string with at most 2048 code points",
      }),
    ),
);

export type ResourceDataSyncS3BucketName = typeof Schema.String.Type;

export const ResourceDataSyncS3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ResourceDataSyncS3Prefix",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ResourceDataSyncS3Prefix = typeof Schema.String.Type;

export const ResourceDataSyncS3Format = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("JsonSerDe").annotate({
    identifier: "ResourceDataSyncS3Format",
  }),
);

export type ResourceDataSyncS3Format = "JsonSerDe";

export const ResourceDataSyncS3Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceDataSyncS3Region",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceDataSyncS3Region = typeof Schema.String.Type;

export const ResourceDataSyncAWSKMSKeyARN = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_46.annotate({ identifier: "ResourceDataSyncAWSKMSKeyARN" }),
    ),
);

export type ResourceDataSyncAWSKMSKeyARN = typeof Schema.String.Type;

export const ResourceDataSyncSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceDataSyncSourceType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceDataSyncSourceType = typeof Schema.String.Type;

export const ResourceDataSyncSourceRegion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        identifier: "ResourceDataSyncSourceRegion",
        expected: "a string with at most 64 code points",
      }),
    ),
);

export type ResourceDataSyncSourceRegion = typeof Schema.String.Type;

export const DescribeActivationsFilterKeys = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ActivationIds"),
      Schema.Literal("DefaultInstanceName"),
      Schema.Literal("IamRole"),
    ]).annotate({ identifier: "DescribeActivationsFilterKeys" }),
);

export type DescribeActivationsFilterKeys =
  | "ActivationIds"
  | "DefaultInstanceName"
  | "IamRole";

export const AssociationExecutionTargetsFilterKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("Status"),
      Schema.Literal("ResourceId"),
      Schema.Literal("ResourceType"),
    ]).annotate({ identifier: "AssociationExecutionTargetsFilterKey" }),
  );

export type AssociationExecutionTargetsFilterKey =
  | "Status"
  | "ResourceId"
  | "ResourceType";

export const AssociationExecutionTargetsFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        identifier: "AssociationExecutionTargetsFilterValue",
        expected: "a value with a length of at least 1",
      }),
    ),
  );

export type AssociationExecutionTargetsFilterValue = typeof Schema.String.Type;

export const AssociationResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "AssociationResourceId",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type AssociationResourceId = typeof Schema.String.Type;

export const AssociationResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "AssociationResourceType",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type AssociationResourceType = typeof Schema.String.Type;

export const AssociationExecutionFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ExecutionId"),
      Schema.Literal("Status"),
      Schema.Literal("CreatedTime"),
    ]).annotate({ identifier: "AssociationExecutionFilterKey" }),
);

export type AssociationExecutionFilterKey =
  | "ExecutionId"
  | "Status"
  | "CreatedTime";

export const AssociationExecutionFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        identifier: "AssociationExecutionFilterValue",
        expected: "a value with a length of at least 1",
      }),
    ),
);

export type AssociationExecutionFilterValue = typeof Schema.String.Type;

export const AssociationFilterOperatorType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("EQUAL"),
      Schema.Literal("LESS_THAN"),
      Schema.Literal("GREATER_THAN"),
    ]).annotate({ identifier: "AssociationFilterOperatorType" }),
);

export type AssociationFilterOperatorType =
  | "EQUAL"
  | "LESS_THAN"
  | "GREATER_THAN";

export const AutomationExecutionFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("DocumentNamePrefix"),
      Schema.Literal("ExecutionStatus"),
      Schema.Literal("ExecutionId"),
      Schema.Literal("ParentExecutionId"),
      Schema.Literal("CurrentAction"),
      Schema.Literal("StartTimeBefore"),
      Schema.Literal("StartTimeAfter"),
      Schema.Literal("AutomationType"),
      Schema.Literal("TagKey"),
      Schema.Literal("TargetResourceGroup"),
      Schema.Literal("AutomationSubtype"),
      Schema.Literal("OpsItemId"),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(150).annotate({
        identifier: "AutomationExecutionFilterValue",
        expected: "a string with at most 150 code points",
      }),
    ),
);

export type AutomationExecutionFilterValue = typeof Schema.String.Type;

export const AutomationExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Waiting"),
    Schema.Literal("Success"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Cancelling"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Failed"),
    Schema.Literal("PendingApproval"),
    Schema.Literal("Approved"),
    Schema.Literal("Rejected"),
    Schema.Literal("Scheduled"),
    Schema.Literal("RunbookInProgress"),
    Schema.Literal("PendingChangeCalendarOverride"),
    Schema.Literal("ChangeCalendarOverrideApproved"),
    Schema.Literal("ChangeCalendarOverrideRejected"),
    Schema.Literal("CompletedWithSuccess"),
    Schema.Literal("CompletedWithFailure"),
    Schema.Literal("Exited"),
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
  Schema.Struct({
    ParameterValues: Schema.optionalKey(Schema.Array(Schema.String)),
    Truncated: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ResolvedTargets" }),
);

export type ResolvedTargets = {
  readonly ParameterValues?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Truncated?: typeof Schema.Boolean.Type;
};

export const AutomationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CrossAccount"),
    Schema.Literal("Local"),
  ]).annotate({ identifier: "AutomationType" }),
);

export type AutomationType = "CrossAccount" | "Local";

export const AutomationSubtype = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ChangeRequest"),
    Schema.Literal("AccessRequest"),
  ]).annotate({ identifier: "AutomationSubtype" }),
);

export type AutomationSubtype = "ChangeRequest" | "AccessRequest";

export const StepExecutionFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("StartTimeBefore"),
    Schema.Literal("StartTimeAfter"),
    Schema.Literal("StepExecutionStatus"),
    Schema.Literal("StepExecutionId"),
    Schema.Literal("StepName"),
    Schema.Literal("Action"),
    Schema.Literal("ParentStepExecutionId"),
    Schema.Literal("ParentStepIteration"),
    Schema.Literal("ParentStepIteratorValue"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(150).annotate({
      identifier: "StepExecutionFilterValue",
      expected: "a string with at most 150 code points",
    }),
  ),
);

export type StepExecutionFilterValue = typeof Schema.String.Type;

export const AutomationActionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_47.annotate({ identifier: "AutomationActionName" }),
  ),
);

export type AutomationActionName = typeof Schema.String.Type;

export const NormalStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "NormalStringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NormalStringMap = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.String.Type>
>;

export const ValidNextStep = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(65535).annotate({
      identifier: "ValidNextStep",
      expected: "a string with at most 65535 code points",
    }),
  ),
);

export type ValidNextStep = typeof Schema.String.Type;

export const PatchOrchestratorFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "PatchOrchestratorFilterKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type PatchOrchestratorFilterKey = typeof Schema.String.Type;

export const PatchOrchestratorFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "PatchOrchestratorFilterValue",
        expected: "a string with at most 256 code points",
      }),
    ),
);

export type PatchOrchestratorFilterValue = typeof Schema.String.Type;

export const InstanceAssociationExecutionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(512).annotate({
        identifier: "InstanceAssociationExecutionSummary",
        expected: "a string with at most 512 code points",
      }),
    ),
  );

export type InstanceAssociationExecutionSummary = typeof Schema.String.Type;

export const AgentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10).annotate({
      identifier: "AgentErrorCode",
      expected: "a string with at most 10 code points",
    }),
  ),
);

export type AgentErrorCode = typeof Schema.String.Type;

export const InstanceInformationFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("InstanceIds"),
      Schema.Literal("AgentVersion"),
      Schema.Literal("PingStatus"),
      Schema.Literal("PlatformTypes"),
      Schema.Literal("ActivationIds"),
      Schema.Literal("IamRole"),
      Schema.Literal("ResourceType"),
      Schema.Literal("AssociationStatus"),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        identifier: "InstanceInformationFilterValue",
        expected: "a value with a length of at least 1",
      }),
    ),
);

export type InstanceInformationFilterValue = typeof Schema.String.Type;

export const InstanceInformationStringFilterKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        identifier: "InstanceInformationStringFilterKey",
        expected: "a value with a length of at least 1",
      }),
    ),
  );

export type InstanceInformationStringFilterKey = typeof Schema.String.Type;

export const PingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Online"),
    Schema.Literal("ConnectionLost"),
    Schema.Literal("Inactive"),
  ]).annotate({ identifier: "PingStatus" }),
);

export type PingStatus = "Online" | "ConnectionLost" | "Inactive";

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_48.annotate({ identifier: "Version" })),
);

export type Version = typeof Schema.String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ManagedInstance"),
    Schema.Literal("EC2Instance"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = "ManagedInstance" | "EC2Instance";

export const IPAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(46).annotate({
      identifier: "IPAddress",
      expected: "a string with at most 46 code points",
    }),
  ),
);

export type IPAddress = typeof Schema.String.Type;

export const ComputerName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ComputerName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ComputerName = typeof Schema.String.Type;

export const SourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_49.annotate({ identifier: "SourceId" }),
  ),
);

export type SourceId = typeof Schema.String.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS::EC2::Instance"),
    Schema.Literal("AWS::IoT::Thing"),
    Schema.Literal("AWS::SSM::ManagedInstance"),
    Schema.Literal("Microsoft.Compute/virtualMachines"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType =
  | "AWS::EC2::Instance"
  | "AWS::IoT::Thing"
  | "AWS::SSM::ManagedInstance"
  | "Microsoft.Compute/virtualMachines";

export const SourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_50.annotate({ identifier: "SourceLocation" }),
  ),
);

export type SourceLocation = typeof Schema.String.Type;

export const InstallOverrideList = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_51.annotate({ identifier: "InstallOverrideList" }),
  ),
);

export type InstallOverrideList = typeof Schema.String.Type;

export const PatchOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Scan"), Schema.Literal("Install")]).annotate({
    identifier: "PatchOperationType",
  }),
);

export type PatchOperationType = "Scan" | "Install";

export const RebootOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RebootIfNeeded"),
    Schema.Literal("NoReboot"),
  ]).annotate({ identifier: "RebootOption" }),
);

export type RebootOption = "RebootIfNeeded" | "NoReboot";

export const InstancePatchStateFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(200).annotate({
        identifier: "InstancePatchStateFilterKey",
        expected: "a string with at most 200 code points",
      }),
    ),
);

export type InstancePatchStateFilterKey = typeof Schema.String.Type;

export const InstancePatchStateOperatorType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Equal"),
      Schema.Literal("NotEqual"),
      Schema.Literal("LessThan"),
      Schema.Literal("GreaterThan"),
    ]).annotate({ identifier: "InstancePatchStateOperatorType" }),
);

export type InstancePatchStateOperatorType =
  | "Equal"
  | "NotEqual"
  | "LessThan"
  | "GreaterThan";

export const PatchComplianceDataState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INSTALLED"),
    Schema.Literal("INSTALLED_OTHER"),
    Schema.Literal("INSTALLED_PENDING_REBOOT"),
    Schema.Literal("INSTALLED_REJECTED"),
    Schema.Literal("MISSING"),
    Schema.Literal("NOT_APPLICABLE"),
    Schema.Literal("FAILED"),
    Schema.Literal("AVAILABLE_SECURITY_UPDATE"),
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
  Schema.Union([
    Schema.Literal("InstanceIds"),
    Schema.Literal("AgentVersion"),
    Schema.Literal("PingStatus"),
    Schema.Literal("PlatformTypes"),
    Schema.Literal("DocumentName"),
    Schema.Literal("ActivationIds"),
    Schema.Literal("IamRole"),
    Schema.Literal("ResourceType"),
    Schema.Literal("AssociationStatus"),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100000).annotate({
        expected: "a string with at most 100000 code points",
      }),
      schemaPattern_52.annotate({ identifier: "InstancePropertyFilterValue" }),
    ),
);

export type InstancePropertyFilterValue = typeof Schema.String.Type;

export const InstancePropertyStringFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(100000).annotate({
        expected: "a string with at most 100000 code points",
      }),
      schemaPattern_52.annotate({
        identifier: "InstancePropertyStringFilterKey",
      }),
    ),
);

export type InstancePropertyStringFilterKey = typeof Schema.String.Type;

export const InstancePropertyFilterOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Equal"),
      Schema.Literal("NotEqual"),
      Schema.Literal("BeginWith"),
      Schema.Literal("LessThan"),
      Schema.Literal("GreaterThan"),
    ]).annotate({ identifier: "InstancePropertyFilterOperator" }),
);

export type InstancePropertyFilterOperator =
  | "Equal"
  | "NotEqual"
  | "BeginWith"
  | "LessThan"
  | "GreaterThan";

export const InstanceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "InstanceName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type InstanceName = typeof Schema.String.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "InstanceType",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type InstanceType = typeof Schema.String.Type;

export const InstanceRole = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "InstanceRole",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type InstanceRole = typeof Schema.String.Type;

export const KeyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "KeyName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type KeyName = typeof Schema.String.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "InstanceState",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type InstanceState = typeof Schema.String.Type;

export const Architecture = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "Architecture",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type Architecture = typeof Schema.String.Type;

export const PlatformName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "PlatformName",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type PlatformName = typeof Schema.String.Type;

export const PlatformVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "PlatformVersion",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type PlatformVersion = typeof Schema.String.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(120).annotate({
      identifier: "AvailabilityZone",
      expected: "a string with at most 120 code points",
    }),
  ),
);

export type AvailabilityZone = typeof Schema.String.Type;

export const InventoryDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InProgress"),
    Schema.Literal("Complete"),
  ]).annotate({ identifier: "InventoryDeletionStatus" }),
);

export type InventoryDeletionStatus = "InProgress" | "Complete";

export const MaintenanceWindowFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "MaintenanceWindowFilterKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type MaintenanceWindowFilterKey = typeof Schema.String.Type;

export const MaintenanceWindowFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "MaintenanceWindowFilterValue",
        expected: "a string with at most 256 code points",
      }),
    ),
);

export type MaintenanceWindowFilterValue = typeof Schema.String.Type;

export const OpsItemFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Status"),
    Schema.Literal("CreatedBy"),
    Schema.Literal("Source"),
    Schema.Literal("Priority"),
    Schema.Literal("Title"),
    Schema.Literal("OpsItemId"),
    Schema.Literal("CreatedTime"),
    Schema.Literal("LastModifiedTime"),
    Schema.Literal("ActualStartTime"),
    Schema.Literal("ActualEndTime"),
    Schema.Literal("PlannedStartTime"),
    Schema.Literal("PlannedEndTime"),
    Schema.Literal("OperationalData"),
    Schema.Literal("OperationalDataKey"),
    Schema.Literal("OperationalDataValue"),
    Schema.Literal("ResourceId"),
    Schema.Literal("AutomationId"),
    Schema.Literal("Category"),
    Schema.Literal("Severity"),
    Schema.Literal("OpsItemType"),
    Schema.Literal("AccessRequestByRequesterArn"),
    Schema.Literal("AccessRequestByRequesterId"),
    Schema.Literal("AccessRequestByApproverArn"),
    Schema.Literal("AccessRequestByApproverId"),
    Schema.Literal("AccessRequestBySourceAccountId"),
    Schema.Literal("AccessRequestBySourceOpsItemId"),
    Schema.Literal("AccessRequestBySourceRegion"),
    Schema.Literal("AccessRequestByIsReplica"),
    Schema.Literal("AccessRequestByTargetResourceId"),
    Schema.Literal("ChangeRequestByRequesterArn"),
    Schema.Literal("ChangeRequestByRequesterName"),
    Schema.Literal("ChangeRequestByApproverArn"),
    Schema.Literal("ChangeRequestByApproverName"),
    Schema.Literal("ChangeRequestByTemplate"),
    Schema.Literal("ChangeRequestByTargetsResourceGroup"),
    Schema.Literal("InsightByType"),
    Schema.Literal("AccountId"),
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
  Schema.Union([
    Schema.Literal("Equal"),
    Schema.Literal("Contains"),
    Schema.Literal("GreaterThan"),
    Schema.Literal("LessThan"),
  ]).annotate({ identifier: "OpsItemFilterOperator" }),
);

export type OpsItemFilterOperator =
  | "Equal"
  | "Contains"
  | "GreaterThan"
  | "LessThan";

export const ParametersFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Name"),
    Schema.Literal("Type"),
    Schema.Literal("KeyId"),
  ]).annotate({ identifier: "ParametersFilterKey" }),
);

export type ParametersFilterKey = "Name" | "Type" | "KeyId";

export const ParametersFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ParametersFilterValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ParametersFilterValue = typeof Schema.String.Type;

export const ParameterStringFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(132).annotate({
      expected: "a string with at most 132 code points",
    }),
    schemaPattern_53.annotate({ identifier: "ParameterStringFilterKey" }),
  ),
);

export type ParameterStringFilterKey = typeof Schema.String.Type;

export const ParameterStringQueryOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10).annotate({
      identifier: "ParameterStringQueryOption",
      expected: "a string with at most 10 code points",
    }),
  ),
);

export type ParameterStringQueryOption = typeof Schema.String.Type;

export const ParameterStringFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ParameterStringFilterValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ParameterStringFilterValue = typeof Schema.String.Type;

export const ParameterInlinePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyText: Schema.optionalKey(Schema.String),
    PolicyType: Schema.optionalKey(Schema.String),
    PolicyStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ParameterInlinePolicy" }),
);

export type ParameterInlinePolicy = {
  readonly PolicyText?: typeof Schema.String.Type;
  readonly PolicyType?: typeof Schema.String.Type;
  readonly PolicyStatus?: typeof Schema.String.Type;
};

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "AttributeValue",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type AttributeValue = typeof Schema.String.Type;

export const SessionFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InvokedAfter"),
    Schema.Literal("InvokedBefore"),
    Schema.Literal("Target"),
    Schema.Literal("Owner"),
    Schema.Literal("Status"),
    Schema.Literal("SessionId"),
    Schema.Literal("AccessType"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(400).annotate({
      identifier: "SessionFilterValue",
      expected: "a string with at most 400 code points",
    }),
  ),
);

export type SessionFilterValue = typeof Schema.String.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Connected"),
    Schema.Literal("Connecting"),
    Schema.Literal("Disconnected"),
    Schema.Literal("Terminated"),
    Schema.Literal("Terminating"),
    Schema.Literal("Failed"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "SessionOwner",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type SessionOwner = typeof Schema.String.Type;

export const SessionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "SessionDetails",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type SessionDetails = typeof Schema.String.Type;

export const MaxSessionDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4).annotate({
      expected: "a string with at most 4 code points",
    }),
    schemaPattern_54.annotate({ identifier: "MaxSessionDuration" }),
  ),
);

export type MaxSessionDuration = typeof Schema.String.Type;

export const AccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Standard"),
    Schema.Literal("JustInTime"),
  ]).annotate({ identifier: "AccessType" }),
);

export type AccessType = "Standard" | "JustInTime";

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_55.annotate({ identifier: "AccessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof Schema.String.Type;

export const ProgressCounters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TotalSteps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SuccessSteps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedSteps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CancelledSteps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TimedOutSteps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ProgressCounters" }),
);

export type ProgressCounters = {
  readonly TotalSteps?: typeof Schema.Number.Type;
  readonly SuccessSteps?: typeof Schema.Number.Type;
  readonly FailedSteps?: typeof Schema.Number.Type;
  readonly CancelledSteps?: typeof Schema.Number.Type;
  readonly TimedOutSteps?: typeof Schema.Number.Type;
};

export const CloudWatchLogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "CloudWatchLogGroupName",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type CloudWatchLogGroupName = typeof Schema.String.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_8.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof Schema.String.Type;

export const AttachmentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "AttachmentHash",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type AttachmentHash = typeof Schema.String.Type;

export const AttachmentHashType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Sha256").annotate({ identifier: "AttachmentHashType" }),
);

export type AttachmentHashType = "Sha256";

export const InventoryFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      identifier: "InventoryFilterKey",
      expected: "a string with at most 200 code points",
    }),
  ),
);

export type InventoryFilterKey = typeof Schema.String.Type;

export const InventoryQueryOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Equal"),
    Schema.Literal("NotEqual"),
    Schema.Literal("BeginWith"),
    Schema.Literal("LessThan"),
    Schema.Literal("GreaterThan"),
    Schema.Literal("Exists"),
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
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1000).annotate({
        identifier: "InventoryAggregatorExpression",
        expected: "a string with at most 1000 code points",
      }),
    ),
);

export type InventoryAggregatorExpression = typeof Schema.String.Type;

export const AlarmName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_20.annotate({ identifier: "AlarmName" }),
  ),
);

export type AlarmName = typeof Schema.String.Type;

export const ExternalAlarmState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("UNKNOWN"), Schema.Literal("ALARM")]).annotate({
    identifier: "ExternalAlarmState",
  }),
);

export type ExternalAlarmState = "UNKNOWN" | "ALARM";

export const OpsFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      identifier: "OpsFilterKey",
      expected: "a string with at most 200 code points",
    }),
  ),
);

export type OpsFilterKey = typeof Schema.String.Type;

export const OpsFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "OpsFilterValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type OpsFilterValue = typeof Schema.String.Type;

export const OpsFilterOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Equal"),
    Schema.Literal("NotEqual"),
    Schema.Literal("BeginWith"),
    Schema.Literal("LessThan"),
    Schema.Literal("GreaterThan"),
    Schema.Literal("Exists"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_56.annotate({ identifier: "OpsAggregatorType" }),
  ),
);

export type OpsAggregatorType = typeof Schema.String.Type;

export const OpsDataTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_25.annotate({ identifier: "OpsDataTypeName" }),
  ),
);

export type OpsDataTypeName = typeof Schema.String.Type;

export const OpsDataAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "OpsDataAttributeName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type OpsDataAttributeName = typeof Schema.String.Type;

export const PSParameterSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "PSParameterSelector",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type PSParameterSelector = typeof Schema.String.Type;

export const AssociationFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InstanceId"),
    Schema.Literal("Name"),
    Schema.Literal("AssociationId"),
    Schema.Literal("AssociationStatusName"),
    Schema.Literal("LastExecutedBefore"),
    Schema.Literal("LastExecutedAfter"),
    Schema.Literal("AssociationName"),
    Schema.Literal("ResourceGroupName"),
    Schema.Literal("CloudConnectorId"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "AssociationFilterValue",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type AssociationFilterValue = typeof Schema.String.Type;

export const CloudConnectorFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SubscriptionId"),
    Schema.Literal("TenantId"),
  ]).annotate({ identifier: "CloudConnectorFilterKey" }),
);

export type CloudConnectorFilterKey = "SubscriptionId" | "TenantId";

export const CloudConnectorFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "CloudConnectorFilterValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type CloudConnectorFilterValue = typeof Schema.String.Type;

export const CommandFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InvokedAfter"),
    Schema.Literal("InvokedBefore"),
    Schema.Literal("Status"),
    Schema.Literal("ExecutionStage"),
    Schema.Literal("DocumentName"),
  ]).annotate({ identifier: "CommandFilterKey" }),
);

export type CommandFilterKey =
  | "InvokedAfter"
  | "InvokedBefore"
  | "Status"
  | "ExecutionStage"
  | "DocumentName";

export const CommandFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "CommandFilterValue",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type CommandFilterValue = typeof Schema.String.Type;

export const InstanceTagName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "InstanceTagName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type InstanceTagName = typeof Schema.String.Type;

export const InvocationTraceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2500).annotate({
      identifier: "InvocationTraceOutput",
      expected: "a string with at most 2500 code points",
    }),
  ),
);

export type InvocationTraceOutput = typeof Schema.String.Type;

export const CommandStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Success"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Failed"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Cancelling"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      identifier: "ComplianceStringFilterKey",
      expected: "a string with at most 200 code points",
    }),
  ),
);

export type ComplianceStringFilterKey = typeof Schema.String.Type;

export const ComplianceQueryOperatorType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("EQUAL"),
      Schema.Literal("NOT_EQUAL"),
      Schema.Literal("BEGIN_WITH"),
      Schema.Literal("LESS_THAN"),
      Schema.Literal("GREATER_THAN"),
    ]).annotate({ identifier: "ComplianceQueryOperatorType" }),
);

export type ComplianceQueryOperatorType =
  | "EQUAL"
  | "NOT_EQUAL"
  | "BEGIN_WITH"
  | "LESS_THAN"
  | "GREATER_THAN";

export const ComplianceItemTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "ComplianceItemTitle",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type ComplianceItemTitle = typeof Schema.String.Type;

export const ComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANT"),
    Schema.Literal("NON_COMPLIANT"),
  ]).annotate({ identifier: "ComplianceStatus" }),
);

export type ComplianceStatus = "COMPLIANT" | "NON_COMPLIANT";

export const ComplianceSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CRITICAL"),
    Schema.Literal("HIGH"),
    Schema.Literal("MEDIUM"),
    Schema.Literal("LOW"),
    Schema.Literal("INFORMATIONAL"),
    Schema.Literal("UNSPECIFIED"),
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
  Schema.Union([
    Schema.Literal("Name"),
    Schema.Literal("Owner"),
    Schema.Literal("PlatformTypes"),
    Schema.Literal("DocumentType"),
  ]).annotate({ identifier: "DocumentFilterKey" }),
);

export type DocumentFilterKey =
  | "Name"
  | "Owner"
  | "PlatformTypes"
  | "DocumentType";

export const DocumentFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "DocumentFilterValue",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type DocumentFilterValue = typeof Schema.String.Type;

export const DocumentKeyValuesFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "DocumentKeyValuesFilterKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type DocumentKeyValuesFilterKey = typeof Schema.String.Type;

export const DocumentKeyValuesFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "DocumentKeyValuesFilterValue",
        expected: "a string with at most 256 code points",
      }),
    ),
);

export type DocumentKeyValuesFilterValue = typeof Schema.String.Type;

export const NodeFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AgentType"),
    Schema.Literal("AgentVersion"),
    Schema.Literal("ComputerName"),
    Schema.Literal("InstanceId"),
    Schema.Literal("InstanceStatus"),
    Schema.Literal("IpAddress"),
    Schema.Literal("ManagedStatus"),
    Schema.Literal("PlatformName"),
    Schema.Literal("PlatformType"),
    Schema.Literal("PlatformVersion"),
    Schema.Literal("ResourceType"),
    Schema.Literal("OrganizationalUnitId"),
    Schema.Literal("OrganizationalUnitPath"),
    Schema.Literal("Region"),
    Schema.Literal("AccountId"),
    Schema.Literal("SourceType"),
    Schema.Literal("SourceId"),
    Schema.Literal("SourceLocation"),
    Schema.Literal("AvailabilityZone"),
    Schema.Literal("AvailabilityZoneId"),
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
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "NodeFilterValue" }),
  ),
);

export type NodeFilterValue = typeof Schema.String.Type;

export const NodeFilterOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Equal"),
    Schema.Literal("NotEqual"),
    Schema.Literal("BeginWith"),
  ]).annotate({ identifier: "NodeFilterOperatorType" }),
);

export type NodeFilterOperatorType = "Equal" | "NotEqual" | "BeginWith";

export const NodeId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_2.annotate({ identifier: "NodeId" })),
);

export type NodeId = typeof Schema.String.Type;

export const NodeRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "NodeRegion",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type NodeRegion = typeof Schema.String.Type;

export const NodeAggregatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Count").annotate({ identifier: "NodeAggregatorType" }),
);

export type NodeAggregatorType = "Count";

export const NodeTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Instance").annotate({ identifier: "NodeTypeName" }),
);

export type NodeTypeName = "Instance";

export const NodeAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AgentVersion"),
    Schema.Literal("PlatformName"),
    Schema.Literal("PlatformType"),
    Schema.Literal("PlatformVersion"),
    Schema.Literal("Region"),
    Schema.Literal("ResourceType"),
    Schema.Literal("SourceType"),
    Schema.Literal("AvailabilityZone"),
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
  Schema.Literal("OpsItemId").annotate({ identifier: "OpsItemEventFilterKey" }),
);

export type OpsItemEventFilterKey = "OpsItemId";

export const OpsItemEventFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(15).annotate({
      expected: "a string with at most 15 code points",
    }),
    schemaPattern.annotate({ identifier: "OpsItemEventFilterValue" }),
  ),
);

export type OpsItemEventFilterValue = typeof Schema.String.Type;

export const OpsItemEventFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Equal").annotate({
    identifier: "OpsItemEventFilterOperator",
  }),
);

export type OpsItemEventFilterOperator = "Equal";

export const OpsItemIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OpsItemIdentity" }),
);

export type OpsItemIdentity = {
  readonly Arn?: typeof Schema.String.Type;
};

export const OpsItemRelatedItemsFilterKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ResourceType"),
      Schema.Literal("AssociationId"),
      Schema.Literal("ResourceUri"),
    ]).annotate({ identifier: "OpsItemRelatedItemsFilterKey" }),
);

export type OpsItemRelatedItemsFilterKey =
  | "ResourceType"
  | "AssociationId"
  | "ResourceUri";

export const OpsItemRelatedItemsFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("Equal").annotate({
      identifier: "OpsItemRelatedItemsFilterOperator",
    }),
  );

export type OpsItemRelatedItemsFilterOperator = "Equal";

export const OpsMetadataFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_20.annotate({ identifier: "OpsMetadataFilterKey" }),
  ),
);

export type OpsMetadataFilterKey = typeof Schema.String.Type;

export const OpsMetadataFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "OpsMetadataFilterValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type OpsMetadataFilterValue = typeof Schema.String.Type;

export const LastResourceDataSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Successful"),
    Schema.Literal("Failed"),
    Schema.Literal("InProgress"),
  ]).annotate({ identifier: "LastResourceDataSyncStatus" }),
);

export type LastResourceDataSyncStatus = "Successful" | "Failed" | "InProgress";

export const ComplianceExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "ComplianceExecutionId",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type ComplianceExecutionId = typeof Schema.String.Type;

export const ComplianceExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "ComplianceExecutionType",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type ComplianceExecutionType = typeof Schema.String.Type;

export const InventoryItemContentHash = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "InventoryItemContentHash",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type InventoryItemContentHash = typeof Schema.String.Type;

export const AutomationParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "AutomationParameterValue",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type AutomationParameterValue = typeof Schema.String.Type;

export const NotificationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("All"),
    Schema.Literal("InProgress"),
    Schema.Literal("Success"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Failed"),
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
  Schema.Union([
    Schema.Literal("Command"),
    Schema.Literal("Invocation"),
  ]).annotate({ identifier: "NotificationType" }),
);

export type NotificationType = "Command" | "Invocation";

export const SessionManagerParameterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(65535).annotate({
        identifier: "SessionManagerParameterValue",
        expected: "a string with at most 65535 code points",
      }),
    ),
);

export type SessionManagerParameterValue = typeof Schema.String.Type;

export const AssociationStatusName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("Success"),
    Schema.Literal("Failed"),
  ]).annotate({ identifier: "AssociationStatusName" }),
);

export type AssociationStatusName = "Pending" | "Success" | "Failed";

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "StatusMessage",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type StatusMessage = typeof Schema.String.Type;

export const StatusAdditionalInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "StatusAdditionalInfo",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type StatusAdditionalInfo = typeof Schema.String.Type;

export const DocumentReviewAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SendForReview"),
    Schema.Literal("UpdateReview"),
    Schema.Literal("Approve"),
    Schema.Literal("Reject"),
  ]).annotate({ identifier: "DocumentReviewAction" }),
);

export type DocumentReviewAction =
  | "SendForReview"
  | "UpdateReview"
  | "Approve"
  | "Reject";

export const ValidationFindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INFO"),
    Schema.Literal("WARN"),
    Schema.Literal("ERROR"),
  ]).annotate({ identifier: "ValidationFindingType" }),
);

export type ValidationFindingType = "INFO" | "WARN" | "ERROR";

export const ValidationFindingCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TargetInaccessible"),
    Schema.Literal("TargetUnusable"),
    Schema.Literal("TargetStateWarning"),
    Schema.Literal("AwsRoleAssumptionFailed"),
    Schema.Literal("WebIdentityTokenFailed"),
    Schema.Literal("OutboundWebIdentityFederationDisabled"),
    Schema.Literal("ProviderCredentialCreationFailed"),
    Schema.Literal("TenantSummary"),
    Schema.Literal("SubscriptionAccessible"),
  ]).annotate({ identifier: "ValidationFindingCode" }),
);

export type ValidationFindingCode =
  | "TargetInaccessible"
  | "TargetUnusable"
  | "TargetStateWarning"
  | "AwsRoleAssumptionFailed"
  | "WebIdentityTokenFailed"
  | "OutboundWebIdentityFederationDisabled"
  | "ProviderCredentialCreationFailed"
  | "TenantSummary"
  | "SubscriptionAccessible";

export const AssociationStatusAggregatedCount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "AssociationStatusAggregatedCount",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AssociationStatusAggregatedCount = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Number.Type>
>;

export const AzureTenantId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AzureTenantId" }),
  ),
);

export type AzureTenantId = typeof Schema.String.Type;

export const AzureTenantDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_12.annotate({ identifier: "AzureTenantDisplayName" }),
  ),
);

export type AzureTenantDisplayName = typeof Schema.String.Type;

export const AzureApplicationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AzureApplicationId" }),
  ),
);

export type AzureApplicationId = typeof Schema.String.Type;

export const AzureApplicationDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_12.annotate({ identifier: "AzureApplicationDisplayName" }),
    ),
);

export type AzureApplicationDisplayName = typeof Schema.String.Type;

export const DocumentParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("String"),
    Schema.Literal("StringList"),
  ]).annotate({ identifier: "DocumentParameterType" }),
);

export type DocumentParameterType = "String" | "StringList";

export const Reviewer = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_16.annotate({ identifier: "Reviewer" }),
  ),
);

export type Reviewer = typeof Schema.String.Type;

export const OpsItemDataValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_19.annotate({ identifier: "OpsItemDataValueString" }),
  ),
);

export type OpsItemDataValueString = typeof Schema.String.Type;

export const OpsItemDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SearchableString"),
    Schema.Literal("String"),
  ]).annotate({ identifier: "OpsItemDataType" }),
);

export type OpsItemDataType = "SearchableString" | "String";

export const MetadataValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "MetadataValueString",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type MetadataValueString = typeof Schema.String.Type;

export const PatchFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ARCH"),
    Schema.Literal("ADVISORY_ID"),
    Schema.Literal("BUGZILLA_ID"),
    Schema.Literal("PATCH_SET"),
    Schema.Literal("PRODUCT"),
    Schema.Literal("PRODUCT_FAMILY"),
    Schema.Literal("CLASSIFICATION"),
    Schema.Literal("CVE_ID"),
    Schema.Literal("EPOCH"),
    Schema.Literal("MSRC_SEVERITY"),
    Schema.Literal("NAME"),
    Schema.Literal("PATCH_ID"),
    Schema.Literal("SECTION"),
    Schema.Literal("PRIORITY"),
    Schema.Literal("REPOSITORY"),
    Schema.Literal("RELEASE"),
    Schema.Literal("SEVERITY"),
    Schema.Literal("SECURITY"),
    Schema.Literal("VERSION"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "PatchFilterValue",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type PatchFilterValue = typeof Schema.String.Type;

export const PatchStringDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10).annotate({
      identifier: "PatchStringDateTime",
      expected: "a string with at most 10 code points",
    }),
  ),
);

export type PatchStringDateTime = typeof Schema.String.Type;

export const ResourceDataSyncDestinationDataSharingType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        identifier: "ResourceDataSyncDestinationDataSharingType",
        expected: "a string with at most 64 code points",
      }),
    ),
  );

export type ResourceDataSyncDestinationDataSharingType =
  typeof Schema.String.Type;

export const ResourceDataSyncOrganizationSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        identifier: "ResourceDataSyncOrganizationSourceType",
        expected: "a string with at most 64 code points",
      }),
    ),
  );

export type ResourceDataSyncOrganizationSourceType = typeof Schema.String.Type;

export const OutputSourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "OutputSourceId",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type OutputSourceId = typeof Schema.String.Type;

export const PatchDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("APPROVED"),
    Schema.Literal("PENDING_APPROVAL"),
    Schema.Literal("EXPLICIT_APPROVED"),
    Schema.Literal("EXPLICIT_REJECTED"),
  ]).annotate({ identifier: "PatchDeploymentStatus" }),
);

export type PatchDeploymentStatus =
  | "APPROVED"
  | "PENDING_APPROVAL"
  | "EXPLICIT_APPROVED"
  | "EXPLICIT_REJECTED";

export const S3OutputUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OutputUrl: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "S3OutputUrl" }),
);

export type S3OutputUrl = {
  readonly OutputUrl?: typeof Schema.String.Type;
};

export const InstanceAssociationStatusAggregatedCount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "InstanceAssociationStatusAggregatedCount",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type InstanceAssociationStatusAggregatedCount = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Number.Type>
>;

export const SessionManagerS3OutputUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2083).annotate({
      identifier: "SessionManagerS3OutputUrl",
      expected: "a string with at most 2083 code points",
    }),
  ),
);

export type SessionManagerS3OutputUrl = typeof Schema.String.Type;

export const SessionManagerCloudWatchOutputUrl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2083).annotate({
        identifier: "SessionManagerCloudWatchOutputUrl",
        expected: "a string with at most 2083 code points",
      }),
    ),
  );

export type SessionManagerCloudWatchOutputUrl = typeof Schema.String.Type;

export const StepPreviewMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("Mutating"),
        Schema.Literal("NonMutating"),
        Schema.Literal("Undetermined"),
      ]),
    ).annotate({
      identifier: "StepPreviewMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StepPreviewMap = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Number.Type>
>;

export const TargetPreview = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Count: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TargetType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TargetPreview" }),
);

export type TargetPreview = {
  readonly Count?: typeof Schema.Number.Type;
  readonly TargetType?: typeof Schema.String.Type;
};

export const InventoryGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(200).annotate({
      identifier: "InventoryGroupName",
      expected: "a string with at most 200 code points",
    }),
  ),
);

export type InventoryGroupName = typeof Schema.String.Type;

export const InventoryAttributeDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("string"), Schema.Literal("number")]).annotate({
    identifier: "InventoryAttributeDataType",
  }),
);

export type InventoryAttributeDataType = "string" | "number";

export const MaintenanceWindowTaskParameterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        identifier: "MaintenanceWindowTaskParameterValue",
        expected: "a string with at most 255 code points",
      }),
    ),
  );

export type MaintenanceWindowTaskParameterValue = typeof Schema.String.Type;

export const MaintenanceWindowStepFunctionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(4096).annotate({
        identifier: "MaintenanceWindowStepFunctionsInput",
        expected: "a string with at most 4096 code points",
      }),
    ),
  );

export type MaintenanceWindowStepFunctionsInput = typeof Schema.String.Type;

export const MaintenanceWindowStepFunctionsName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(80).annotate({
        identifier: "MaintenanceWindowStepFunctionsName",
        expected: "a string with at most 80 code points",
      }),
    ),
  );

export type MaintenanceWindowStepFunctionsName = typeof Schema.String.Type;

export const MaintenanceWindowLambdaClientContext =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(8000).annotate({
        identifier: "MaintenanceWindowLambdaClientContext",
        expected: "a string with at most 8000 code points",
      }),
    ),
  );

export type MaintenanceWindowLambdaClientContext = typeof Schema.String.Type;

export const MaintenanceWindowLambdaQualifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "MaintenanceWindowLambdaQualifier",
        expected: "a string with at most 128 code points",
      }),
    ),
  );

export type MaintenanceWindowLambdaQualifier = typeof Schema.String.Type;

export const MaintenanceWindowLambdaPayload = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(4096).annotate({
        identifier: "MaintenanceWindowLambdaPayload",
        expected: "a string with at most 4096 code points",
      }),
    ),
);

export type MaintenanceWindowLambdaPayload = typeof Schema.String.Type;

export const OpsAggregatorValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "OpsAggregatorValue",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type OpsAggregatorValue = typeof Schema.String.Type;

export const CommandPluginStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Success"),
    Schema.Literal("TimedOut"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Failed"),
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
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2500).annotate({
      identifier: "CommandPluginOutput",
      expected: "a string with at most 2500 code points",
    }),
  ),
);

export type CommandPluginOutput = typeof Schema.String.Type;

export const SeveritySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CriticalCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    HighCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    MediumCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    LowCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    InformationalCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    UnspecifiedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "SeveritySummary" }),
);

export type SeveritySummary = {
  readonly CriticalCount?: typeof Schema.Number.Type;
  readonly HighCount?: typeof Schema.Number.Type;
  readonly MediumCount?: typeof Schema.Number.Type;
  readonly LowCount?: typeof Schema.Number.Type;
  readonly InformationalCount?: typeof Schema.Number.Type;
  readonly UnspecifiedCount?: typeof Schema.Number.Type;
};

export const NodeAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_21.annotate({ identifier: "NodeAccountId" }),
  ),
);

export type NodeAccountId = typeof Schema.String.Type;

export const NodeOrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(68).annotate({
      expected: "a string with at most 68 code points",
    }),
    schemaPattern_57.annotate({ identifier: "NodeOrganizationalUnitId" }),
  ),
);

export type NodeOrganizationalUnitId = typeof Schema.String.Type;

export const NodeOrganizationalUnitPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "NodeOrganizationalUnitPath",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type NodeOrganizationalUnitPath = typeof Schema.String.Type;

export const ResourceDataSyncState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceDataSyncState",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceDataSyncState = typeof Schema.String.Type;

export const DocumentReviewCommentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Comment").annotate({
    identifier: "DocumentReviewCommentType",
  }),
);

export type DocumentReviewCommentType = "Comment";

export const DocumentReviewComment = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_20.annotate({ identifier: "DocumentReviewComment" }),
  ),
);

export type DocumentReviewComment = typeof Schema.String.Type;

export const ValidationFindingScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("azure:tenant"),
    Schema.Literal("azure:subscription"),
  ]).annotate({ identifier: "ValidationFindingScopeType" }),
);

export type ValidationFindingScopeType = "azure:tenant" | "azure:subscription";

export const ResourceDataSyncOrganizationalUnitId =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_57.annotate({
        identifier: "ResourceDataSyncOrganizationalUnitId",
      }),
    ),
  );

export type ResourceDataSyncOrganizationalUnitId = typeof Schema.String.Type;

export const OpsEntityItemCaptureTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_34.annotate({ identifier: "OpsEntityItemCaptureTime" }),
  ),
);

export type OpsEntityItemCaptureTime = typeof Schema.String.Type;

export const AgentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "AgentType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type AgentType = typeof Schema.String.Type;

export const AgentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_48.annotate({ identifier: "AgentVersion" }),
  ),
);

export type AgentVersion = typeof Schema.String.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "InstanceStatus",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type InstanceStatus = typeof Schema.String.Type;

export const ManagedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("All"),
    Schema.Literal("Managed"),
    Schema.Literal("Unmanaged"),
  ]).annotate({ identifier: "ManagedStatus" }),
);

export type ManagedStatus = "All" | "Managed" | "Unmanaged";

export const NodeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "NodeName" }),
  ),
);

export type NodeName = typeof Schema.String.Type;

export const AvailabilityZoneId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "AvailabilityZoneId",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type AvailabilityZoneId = typeof Schema.String.Type;

export const AzureSubscriptionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AzureSubscriptionId" }),
  ),
);

export type AzureSubscriptionId = typeof Schema.String.Type;

export const AzureSubscriptionDisplayName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_12.annotate({ identifier: "AzureSubscriptionDisplayName" }),
    ),
);

export type AzureSubscriptionDisplayName = typeof Schema.String.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: ResourceTypeForTagging,
    ResourceId: Schema.String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: typeof Schema.String.Type;
};

export const AssociateOpsItemRelatedItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OpsItemId: OpsItemId,
      AssociationType: Schema.String,
      ResourceType: Schema.String,
      ResourceUri: Schema.String,
    }),
  );

export type AssociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: OpsItemId;
  readonly AssociationType: typeof Schema.String.Type;
  readonly ResourceType: typeof Schema.String.Type;
  readonly ResourceUri: typeof Schema.String.Type;
};

export const OpsItemRelatedItemAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      ResourceUri: Schema.optionalKey(Schema.String),
      OpsItemId: Schema.optionalKey(OpsItemId),
    }),
  );

export type OpsItemRelatedItemAlreadyExistsException = {
  readonly Message?: typeof Schema.String.Type;
  readonly ResourceUri?: typeof Schema.String.Type;
  readonly OpsItemId?: OpsItemId;
};

export const DeleteOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemId: OpsItemId,
  }),
);

export type DeleteOpsItemRequest = {
  readonly OpsItemId: OpsItemId;
};

export const DisassociateOpsItemRelatedItemRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OpsItemId: OpsItemId,
      AssociationId: Schema.String,
    }),
  );

export type DisassociateOpsItemRelatedItemRequest = {
  readonly OpsItemId: OpsItemId;
  readonly AssociationId: typeof Schema.String.Type;
};

export const CancelCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CommandId: CommandId,
    InstanceIds: Schema.optionalKey(
      Schema.Array(InstanceId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type CancelCommandRequest = {
  readonly CommandId: CommandId;
  readonly InstanceIds?: ReadonlyArray<InstanceId>;
};

export const DescribeEffectiveInstanceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: InstanceId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeEffectiveInstanceAssociationsRequest = {
  readonly InstanceId: InstanceId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstanceAssociationsStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: InstanceId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstanceAssociationsStatusRequest = {
  readonly InstanceId: InstanceId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePatchStatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceIds: Schema.Array(InstanceId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeInstancePatchStatesRequest = {
  readonly InstanceIds: ReadonlyArray<InstanceId>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const CancelMaintenanceWindowExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
    }),
  );

export type CancelMaintenanceWindowExecutionRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
};

export const CancelMaintenanceWindowExecutionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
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
  Schema.Struct({
    ActivationId: ActivationId,
  }),
);

export type DeleteActivationRequest = {
  readonly ActivationId: ActivationId;
};

export const CreateActivationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivationId: Schema.optionalKey(ActivationId),
    ActivationCode: Schema.optionalKey(ActivationCode),
  }),
);

export type CreateActivationResult = {
  readonly ActivationId?: ActivationId;
  readonly ActivationCode?: ActivationCode;
};

export const ListDocumentVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: DocumentARN,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDocumentVersionsRequest = {
  readonly Name: DocumentARN;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateCloudConnectorResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CloudConnectorId: Schema.optionalKey(CloudConnectorId),
  }),
);

export type CreateCloudConnectorResult = {
  readonly CloudConnectorId?: CloudConnectorId;
};

export const DeleteCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    Schema.Struct({
      CloudConnectorId: CloudConnectorId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(75).annotate({
            expected: "a value less than or equal to 75",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ValidateCloudConnectorRequest = {
  readonly CloudConnectorId: CloudConnectorId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CloudConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CloudConnectorId: Schema.optionalKey(CloudConnectorId),
    DisplayName: Schema.optionalKey(DisplayName),
    Description: Schema.optionalKey(CloudConnectorDescription),
    RoleArn: Schema.optionalKey(CloudConnectorIamRoleArn),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "CloudConnectorSummary" }),
);

export type CloudConnectorSummary = {
  readonly CloudConnectorId?: CloudConnectorId;
  readonly DisplayName?: DisplayName;
  readonly Description?: CloudConnectorDescription;
  readonly RoleArn?: CloudConnectorIamRoleArn;
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const DeleteDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DocumentName,
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    VersionName: Schema.optionalKey(DocumentVersionName),
    Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type DeleteDocumentRequest = {
  readonly Name: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly VersionName?: DocumentVersionName;
  readonly Force?: typeof Schema.Boolean.Type;
};

export const DescribeDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DocumentARN,
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    VersionName: Schema.optionalKey(DocumentVersionName),
  }),
);

export type DescribeDocumentRequest = {
  readonly Name: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly VersionName?: DocumentVersionName;
};

export const DocumentDefaultVersionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: Schema.optionalKey(DocumentName),
      DefaultVersion: Schema.optionalKey(DocumentVersion),
      DefaultVersionName: Schema.optionalKey(DocumentVersionName),
    }).annotate({ identifier: "DocumentDefaultVersionDescription" }),
  );

export type DocumentDefaultVersionDescription = {
  readonly Name?: DocumentName;
  readonly DefaultVersion?: DocumentVersion;
  readonly DefaultVersionName?: DocumentVersionName;
};

export const GetDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DocumentARN,
    VersionName: Schema.optionalKey(DocumentVersionName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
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
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
    }),
);

export type CreateMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
};

export const DeleteMaintenanceWindowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    WindowId: Schema.optionalKey(MaintenanceWindowId),
    Name: Schema.optionalKey(MaintenanceWindowName),
    Description: Schema.optionalKey(MaintenanceWindowDescription),
    StartDate: Schema.optionalKey(Schema.String),
    EndDate: Schema.optionalKey(Schema.String),
    Schedule: Schema.optionalKey(MaintenanceWindowSchedule),
    ScheduleTimezone: Schema.optionalKey(Schema.String),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    NextExecutionTime: Schema.optionalKey(Schema.String),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    Cutoff: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
    ),
    AllowUnassociatedTargets: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type GetMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema.String.Type;
  readonly EndDate?: typeof Schema.String.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema.String.Type;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly NextExecutionTime?: typeof Schema.String.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly Cutoff?: typeof Schema.Number.Type;
  readonly AllowUnassociatedTargets?: typeof Schema.Boolean.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly ModifiedDate?: typeof Schema.Number.Type;
};

export const UpdateMaintenanceWindowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      StartDate: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(Schema.String),
      Schedule: Schema.optionalKey(MaintenanceWindowSchedule),
      ScheduleTimezone: Schema.optionalKey(Schema.String),
      ScheduleOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      Cutoff: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      AllowUnassociatedTargets: Schema.optionalKey(Schema.Boolean),
      Enabled: Schema.optionalKey(Schema.Boolean),
      Replace: Schema.optionalKey(Schema.Boolean),
    }),
);

export type UpdateMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema.String.Type;
  readonly EndDate?: typeof Schema.String.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema.String.Type;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly Cutoff?: typeof Schema.Number.Type;
  readonly AllowUnassociatedTargets?: typeof Schema.Boolean.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly Replace?: typeof Schema.Boolean.Type;
};

export const UpdateMaintenanceWindowResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      StartDate: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(Schema.String),
      Schedule: Schema.optionalKey(MaintenanceWindowSchedule),
      ScheduleTimezone: Schema.optionalKey(Schema.String),
      ScheduleOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      Cutoff: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
      AllowUnassociatedTargets: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    }),
);

export type UpdateMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema.String.Type;
  readonly EndDate?: typeof Schema.String.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema.String.Type;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly Cutoff?: typeof Schema.Number.Type;
  readonly AllowUnassociatedTargets?: typeof Schema.Boolean.Type;
  readonly Enabled?: typeof Schema.Boolean.Type;
};

export const ScheduledWindowExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WindowId: Schema.optionalKey(MaintenanceWindowId),
    Name: Schema.optionalKey(MaintenanceWindowName),
    ExecutionTime: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ScheduledWindowExecution" }),
);

export type ScheduledWindowExecution = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly ExecutionTime?: typeof Schema.String.Type;
};

export const MaintenanceWindowIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WindowId: Schema.optionalKey(MaintenanceWindowId),
    Name: Schema.optionalKey(MaintenanceWindowName),
    Description: Schema.optionalKey(MaintenanceWindowDescription),
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    Cutoff: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
    ),
    Schedule: Schema.optionalKey(MaintenanceWindowSchedule),
    ScheduleTimezone: Schema.optionalKey(Schema.String),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    EndDate: Schema.optionalKey(Schema.String),
    StartDate: Schema.optionalKey(Schema.String),
    NextExecutionTime: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MaintenanceWindowIdentity" }),
);

export type MaintenanceWindowIdentity = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly Cutoff?: typeof Schema.Number.Type;
  readonly Schedule?: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema.String.Type;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly EndDate?: typeof Schema.String.Type;
  readonly StartDate?: typeof Schema.String.Type;
  readonly NextExecutionTime?: typeof Schema.String.Type;
};

export const MaintenanceWindowIdentityForTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      Name: Schema.optionalKey(MaintenanceWindowName),
    }).annotate({ identifier: "MaintenanceWindowIdentityForTarget" }),
  );

export type MaintenanceWindowIdentityForTarget = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Name?: MaintenanceWindowName;
};

export const CreateOpsItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemId: Schema.optionalKey(Schema.String),
    OpsItemArn: Schema.optionalKey(OpsItemArn),
  }),
);

export type CreateOpsItemResponse = {
  readonly OpsItemId?: typeof Schema.String.Type;
  readonly OpsItemArn?: OpsItemArn;
};

export const GetOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemId: OpsItemId,
    OpsItemArn: Schema.optionalKey(OpsItemArn),
  }),
);

export type GetOpsItemRequest = {
  readonly OpsItemId: OpsItemId;
  readonly OpsItemArn?: OpsItemArn;
};

export const CreateOpsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsMetadataArn: Schema.optionalKey(OpsMetadataArn),
  }),
);

export type CreateOpsMetadataResult = {
  readonly OpsMetadataArn?: OpsMetadataArn;
};

export const DeleteOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsMetadataArn: OpsMetadataArn,
  }),
);

export type DeleteOpsMetadataRequest = {
  readonly OpsMetadataArn: OpsMetadataArn;
};

export const GetOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsMetadataArn: OpsMetadataArn,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetOpsMetadataRequest = {
  readonly OpsMetadataArn: OpsMetadataArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const UpdateOpsMetadataResult = CreateOpsMetadataResult;

export type UpdateOpsMetadataResult = {
  readonly OpsMetadataArn?: OpsMetadataArn;
};

export const OpsMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.optionalKey(OpsMetadataResourceId),
    OpsMetadataArn: Schema.optionalKey(OpsMetadataArn),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedUser: Schema.optionalKey(Schema.String),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "OpsMetadata" }),
);

export type OpsMetadata = {
  readonly ResourceId?: OpsMetadataResourceId;
  readonly OpsMetadataArn?: OpsMetadataArn;
  readonly LastModifiedDate?: typeof Schema.Number.Type;
  readonly LastModifiedUser?: typeof Schema.String.Type;
  readonly CreationDate?: typeof Schema.Number.Type;
};

export const GetDefaultPatchBaselineRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OperatingSystem: Schema.optionalKey(OperatingSystem),
    }),
);

export type GetDefaultPatchBaselineRequest = {
  readonly OperatingSystem?: OperatingSystem;
};

export const Patch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(PatchId),
    ReleaseDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Title: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Schema.String),
    ContentUrl: Schema.optionalKey(Schema.String),
    Vendor: Schema.optionalKey(Schema.String),
    ProductFamily: Schema.optionalKey(Schema.String),
    Product: Schema.optionalKey(Schema.String),
    Classification: Schema.optionalKey(Schema.String),
    MsrcSeverity: Schema.optionalKey(Schema.String),
    KbNumber: Schema.optionalKey(Schema.String),
    MsrcNumber: Schema.optionalKey(Schema.String),
    Language: Schema.optionalKey(Schema.String),
    AdvisoryIds: Schema.optionalKey(Schema.Array(Schema.String)),
    BugzillaIds: Schema.optionalKey(Schema.Array(Schema.String)),
    CVEIds: Schema.optionalKey(Schema.Array(Schema.String)),
    Name: Schema.optionalKey(Schema.String),
    Epoch: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Version: Schema.optionalKey(Schema.String),
    Release: Schema.optionalKey(Schema.String),
    Arch: Schema.optionalKey(Schema.String),
    Severity: Schema.optionalKey(Schema.String),
    Repository: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Patch" }),
);

export type Patch = {
  readonly Id?: PatchId;
  readonly ReleaseDate?: typeof Schema.Number.Type;
  readonly Title?: typeof Schema.String.Type;
  readonly Description?: typeof Schema.String.Type;
  readonly ContentUrl?: typeof Schema.String.Type;
  readonly Vendor?: typeof Schema.String.Type;
  readonly ProductFamily?: typeof Schema.String.Type;
  readonly Product?: typeof Schema.String.Type;
  readonly Classification?: typeof Schema.String.Type;
  readonly MsrcSeverity?: typeof Schema.String.Type;
  readonly KbNumber?: typeof Schema.String.Type;
  readonly MsrcNumber?: typeof Schema.String.Type;
  readonly Language?: typeof Schema.String.Type;
  readonly AdvisoryIds?: ReadonlyArray<typeof Schema.String.Type>;
  readonly BugzillaIds?: ReadonlyArray<typeof Schema.String.Type>;
  readonly CVEIds?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Name?: typeof Schema.String.Type;
  readonly Epoch?: typeof Schema.Number.Type;
  readonly Version?: typeof Schema.String.Type;
  readonly Release?: typeof Schema.String.Type;
  readonly Arch?: typeof Schema.String.Type;
  readonly Severity?: typeof Schema.String.Type;
  readonly Repository?: typeof Schema.String.Type;
};

export const CreatePatchBaselineResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BaselineId: Schema.optionalKey(BaselineId),
  }),
);

export type CreatePatchBaselineResult = {
  readonly BaselineId?: BaselineId;
};

export const DeletePatchBaselineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      BaselineId: BaselineId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeEffectivePatchesForPatchBaselineRequest = {
  readonly BaselineId: BaselineId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetDefaultPatchBaselineResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BaselineId: Schema.optionalKey(BaselineId),
      OperatingSystem: Schema.optionalKey(OperatingSystem),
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
  Schema.Struct({
    BaselineId: Schema.optionalKey(BaselineId),
    BaselineName: Schema.optionalKey(BaselineName),
    OperatingSystem: Schema.optionalKey(OperatingSystem),
    BaselineDescription: Schema.optionalKey(BaselineDescription),
    DefaultBaseline: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "PatchBaselineIdentity" }),
);

export type PatchBaselineIdentity = {
  readonly BaselineId?: BaselineId;
  readonly BaselineName?: BaselineName;
  readonly OperatingSystem?: OperatingSystem;
  readonly BaselineDescription?: BaselineDescription;
  readonly DefaultBaseline?: typeof Schema.Boolean.Type;
};

export const ResourceDataSyncAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SyncName: Schema.optionalKey(ResourceDataSyncName),
    }),
  );

export type ResourceDataSyncAlreadyExistsException = {
  readonly SyncName?: ResourceDataSyncName;
};

export const DeleteResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SyncName: ResourceDataSyncName,
      SyncType: Schema.optionalKey(ResourceDataSyncType),
    }),
);

export type DeleteResourceDataSyncRequest = {
  readonly SyncName: ResourceDataSyncName;
  readonly SyncType?: ResourceDataSyncType;
};

export const ResourceDataSyncNotFoundException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SyncName: Schema.optionalKey(ResourceDataSyncName),
      SyncType: Schema.optionalKey(ResourceDataSyncType),
      Message: Schema.optionalKey(Schema.String),
    }),
  );

export type ResourceDataSyncNotFoundException = {
  readonly SyncName?: ResourceDataSyncName;
  readonly SyncType?: ResourceDataSyncType;
  readonly Message?: typeof Schema.String.Type;
};

export const ListResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SyncType: Schema.optionalKey(ResourceDataSyncType),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type ListResourceDataSyncRequest = {
  readonly SyncType?: ResourceDataSyncType;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const DeleteAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DocumentARN),
    InstanceId: Schema.optionalKey(InstanceId),
    AssociationId: Schema.optionalKey(AssociationId),
  }),
);

export type DeleteAssociationRequest = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationId?: AssociationId;
};

export const ListAssociationVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AssociationId: AssociationId,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListAssociationVersionsRequest = {
  readonly AssociationId: AssociationId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const StartAssociationsOnceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AssociationIds: Schema.Array(AssociationId).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    }),
);

export type StartAssociationsOnceRequest = {
  readonly AssociationIds: ReadonlyArray<AssociationId>;
};

export const InvalidItemContentException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TypeName: Schema.optionalKey(InventoryItemTypeName),
      Message: Schema.optionalKey(Schema.String),
    }),
);

export type InvalidItemContentException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema.String.Type;
};

export const ItemSizeLimitExceededException = InvalidItemContentException;

export type ItemSizeLimitExceededException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema.String.Type;
};

export const ItemContentMismatchException = InvalidItemContentException;

export type ItemContentMismatchException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema.String.Type;
};

export const UnsupportedInventoryItemContextException =
  InvalidItemContentException;

export type UnsupportedInventoryItemContextException = {
  readonly TypeName?: InventoryItemTypeName;
  readonly Message?: typeof Schema.String.Type;
};

export const ResultAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: InventoryItemTypeName,
  }).annotate({ identifier: "ResultAttribute" }),
);

export type ResultAttribute = {
  readonly TypeName: InventoryItemTypeName;
};

export const DeleteInventoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: InventoryItemTypeName,
    SchemaDeleteOption: Schema.optionalKey(InventorySchemaDeleteOption),
    DryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    ClientToken: Schema.optionalKey(UUID),
  }),
);

export type DeleteInventoryRequest = {
  readonly TypeName: InventoryItemTypeName;
  readonly SchemaDeleteOption?: InventorySchemaDeleteOption;
  readonly DryRun?: typeof Schema.Boolean.Type;
  readonly ClientToken?: UUID;
};

export const DescribeInventoryDeletionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeletionId: Schema.optionalKey(UUID),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type DescribeInventoryDeletionsRequest = {
  readonly DeletionId?: UUID;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const DeleteParameterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PSParameterName,
  }),
);

export type DeleteParameterRequest = {
  readonly Name: PSParameterName;
};

export const DeleteParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Names: Schema.Array(PSParameterName).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }),
);

export type DeleteParametersRequest = {
  readonly Names: ReadonlyArray<PSParameterName>;
};

export const DeleteParametersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeletedParameters: Schema.optionalKey(
      Schema.Array(PSParameterName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    InvalidParameters: Schema.optionalKey(
      Schema.Array(PSParameterName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }),
);

export type DeleteParametersResult = {
  readonly DeletedParameters?: ReadonlyArray<PSParameterName>;
  readonly InvalidParameters?: ReadonlyArray<PSParameterName>;
};

export const GetParameterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PSParameterName,
    WithDecryption: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetParameterRequest = {
  readonly Name: PSParameterName;
  readonly WithDecryption?: typeof Schema.Boolean.Type;
};

export const GetParameterHistoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PSParameterName,
    WithDecryption: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetParameterHistoryRequest = {
  readonly Name: PSParameterName;
  readonly WithDecryption?: typeof Schema.Boolean.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Names: Schema.Array(PSParameterName).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
    WithDecryption: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetParametersRequest = {
  readonly Names: ReadonlyArray<PSParameterName>;
  readonly WithDecryption?: typeof Schema.Boolean.Type;
};

export const GetResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type GetResourcePoliciesRequest = {
  readonly ResourceArn: ResourceArnString;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceArn: ResourceArnString,
      PolicyId: Schema.String,
      PolicyHash: Schema.String,
      DeletionMode: Schema.optionalKey(DeletionMode),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly ResourceArn: ResourceArnString;
  readonly PolicyId: typeof Schema.String.Type;
  readonly PolicyHash: typeof Schema.String.Type;
  readonly DeletionMode?: DeletionMode;
};

export const DeregisterManagedInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: ManagedInstanceId,
    }),
  );

export type DeregisterManagedInstanceRequest = {
  readonly InstanceId: ManagedInstanceId;
};

export const UpdateManagedInstanceRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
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
    Schema.Struct({
      BaselineId: Schema.optionalKey(BaselineId),
      PatchGroup: Schema.optionalKey(PatchGroup),
    }),
  );

export type DeregisterPatchBaselineForPatchGroupResult = {
  readonly BaselineId?: BaselineId;
  readonly PatchGroup?: PatchGroup;
};

export const DescribePatchGroupStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PatchGroup: PatchGroup,
    }),
);

export type DescribePatchGroupStateRequest = {
  readonly PatchGroup: PatchGroup;
};

export const GetPatchBaselineForPatchGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PatchGroup: PatchGroup,
      OperatingSystem: Schema.optionalKey(OperatingSystem),
    }),
  );

export type GetPatchBaselineForPatchGroupRequest = {
  readonly PatchGroup: PatchGroup;
  readonly OperatingSystem?: OperatingSystem;
};

export const GetPatchBaselineForPatchGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BaselineId: Schema.optionalKey(BaselineId),
      PatchGroup: Schema.optionalKey(PatchGroup),
      OperatingSystem: Schema.optionalKey(OperatingSystem),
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
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      WindowTargetId: MaintenanceWindowTargetId,
      Safe: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DeregisterTargetFromMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTargetId: MaintenanceWindowTargetId;
  readonly Safe?: typeof Schema.Boolean.Type;
};

export const DeregisterTargetFromMaintenanceWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      WindowTargetId: Schema.optionalKey(MaintenanceWindowTargetId),
    }),
  );

export type DeregisterTargetFromMaintenanceWindowResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTargetId?: MaintenanceWindowTargetId;
};

export const RegisterTargetWithMaintenanceWindowResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowTargetId: Schema.optionalKey(MaintenanceWindowTargetId),
    }),
  );

export type RegisterTargetWithMaintenanceWindowResult = {
  readonly WindowTargetId?: MaintenanceWindowTargetId;
};

export const DeregisterTaskFromMaintenanceWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      WindowTaskId: Schema.optionalKey(MaintenanceWindowTaskId),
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
    Schema.Struct({
      WindowTaskId: Schema.optionalKey(MaintenanceWindowTaskId),
    }),
  );

export type RegisterTaskWithMaintenanceWindowResult = {
  readonly WindowTaskId?: MaintenanceWindowTaskId;
};

export const DescribeAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DocumentARN),
    InstanceId: Schema.optionalKey(InstanceId),
    AssociationId: Schema.optionalKey(AssociationId),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
  }),
);

export type DescribeAssociationRequest = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
};

export const InstanceAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationId: Schema.optionalKey(AssociationId),
    InstanceId: Schema.optionalKey(InstanceId),
    Content: Schema.optionalKey(DocumentContent),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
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
    Schema.Struct({
      AutomationExecutionId: AutomationExecutionId,
    }),
);

export type GetAutomationExecutionRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
};

export const StartAutomationExecutionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomationExecutionId: Schema.optionalKey(AutomationExecutionId),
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
    Schema.Struct({
      Name: DocumentName,
      PermissionType: DocumentPermissionType,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDocumentPermissionRequest = {
  readonly Name: DocumentName;
  readonly PermissionType: DocumentPermissionType;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetMaintenanceWindowExecutionTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      OperatingSystem: OperatingSystem,
      Property: PatchProperty,
      PatchSet: Schema.optionalKey(PatchSet),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribePatchPropertiesRequest = {
  readonly OperatingSystem: OperatingSystem;
  readonly Property: PatchProperty;
  readonly PatchSet?: PatchSet;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetAccessTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessRequestId: AccessRequestId,
  }),
);

export type GetAccessTokenRequest = {
  readonly AccessRequestId: AccessRequestId;
};

export const StartAccessRequestResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessRequestId: Schema.optionalKey(AccessRequestId),
  }),
);

export type StartAccessRequestResponse = {
  readonly AccessRequestId?: AccessRequestId;
};

export const GetCalendarStateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    State: Schema.optionalKey(CalendarState),
    AtTime: Schema.optionalKey(Schema.String),
    NextTransitionTime: Schema.optionalKey(Schema.String),
  }),
);

export type GetCalendarStateResponse = {
  readonly State?: CalendarState;
  readonly AtTime?: typeof Schema.String.Type;
  readonly NextTransitionTime?: typeof Schema.String.Type;
};

export const GetCommandInvocationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CommandId: CommandId,
      InstanceId: InstanceId,
      PluginName: Schema.optionalKey(CommandPluginName),
    }),
);

export type GetCommandInvocationRequest = {
  readonly CommandId: CommandId;
  readonly InstanceId: InstanceId;
  readonly PluginName?: CommandPluginName;
};

export const GetConnectionStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Target: SessionTarget,
  }),
);

export type GetConnectionStatusRequest = {
  readonly Target: SessionTarget;
};

export const GetConnectionStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Target: Schema.optionalKey(SessionTarget),
      Status: Schema.optionalKey(ConnectionStatus),
    }),
);

export type GetConnectionStatusResponse = {
  readonly Target?: SessionTarget;
  readonly Status?: ConnectionStatus;
};

export const GetDeployablePatchSnapshotForInstanceResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: Schema.optionalKey(InstanceId),
      SnapshotId: Schema.optionalKey(SnapshotId),
      SnapshotDownloadUrl: Schema.optionalKey(Schema.String),
      Product: Schema.optionalKey(Schema.String),
    }),
  );

export type GetDeployablePatchSnapshotForInstanceResult = {
  readonly InstanceId?: InstanceId;
  readonly SnapshotId?: SnapshotId;
  readonly SnapshotDownloadUrl?: typeof Schema.String.Type;
  readonly Product?: typeof Schema.String.Type;
};

export const DocumentVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DocumentName),
    DisplayName: Schema.optionalKey(DocumentDisplayName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    VersionName: Schema.optionalKey(DocumentVersionName),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    IsDefaultVersion: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
    Status: Schema.optionalKey(DocumentStatus),
    StatusInformation: Schema.optionalKey(Schema.String),
    ReviewStatus: Schema.optionalKey(ReviewStatus),
  }).annotate({ identifier: "DocumentVersionInfo" }),
);

export type DocumentVersionInfo = {
  readonly Name?: DocumentName;
  readonly DisplayName?: DocumentDisplayName;
  readonly DocumentVersion?: DocumentVersion;
  readonly VersionName?: DocumentVersionName;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly IsDefaultVersion?: typeof Schema.Boolean.Type;
  readonly DocumentFormat?: DocumentFormat;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: typeof Schema.String.Type;
  readonly ReviewStatus?: ReviewStatus;
};

export const GetExecutionPreviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExecutionPreviewId: ExecutionPreviewId,
  }),
);

export type GetExecutionPreviewRequest = {
  readonly ExecutionPreviewId: ExecutionPreviewId;
};

export const StartExecutionPreviewResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExecutionPreviewId: Schema.optionalKey(ExecutionPreviewId),
    }),
);

export type StartExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: ExecutionPreviewId;
};

export const GetInventorySchemaRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: Schema.optionalKey(InventoryItemTypeNameFilter),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    Aggregator: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    SubType: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetInventorySchemaRequest = {
  readonly TypeName?: InventoryItemTypeNameFilter;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly Aggregator?: typeof Schema.Boolean.Type;
  readonly SubType?: typeof Schema.Boolean.Type;
};

export const GetMaintenanceWindowExecutionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
      TaskIds: Schema.optionalKey(
        Schema.Array(MaintenanceWindowExecutionTaskId),
      ),
      Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: Schema.optionalKey(
        MaintenanceWindowExecutionStatusDetails,
      ),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type GetMaintenanceWindowExecutionResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskIds?: ReadonlyArray<MaintenanceWindowExecutionTaskId>;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
};

export const MaintenanceWindowExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WindowId: Schema.optionalKey(MaintenanceWindowId),
    WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
    Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
    StatusDetails: Schema.optionalKey(MaintenanceWindowExecutionStatusDetails),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "MaintenanceWindowExecution" }),
);

export type MaintenanceWindowExecution = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
};

export const GetMaintenanceWindowExecutionTaskInvocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: Schema.optionalKey(MaintenanceWindowExecutionTaskId),
      InvocationId: Schema.optionalKey(
        MaintenanceWindowExecutionTaskInvocationId,
      ),
      ExecutionId: Schema.optionalKey(Schema.String),
      TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
      Parameters: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: Schema.optionalKey(
        MaintenanceWindowExecutionStatusDetails,
      ),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OwnerInformation: Schema.optionalKey(OwnerInformation),
      WindowTargetId: Schema.optionalKey(MaintenanceWindowTaskTargetId),
    }),
  );

export type GetMaintenanceWindowExecutionTaskInvocationResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly InvocationId?: MaintenanceWindowExecutionTaskInvocationId;
  readonly ExecutionId?: typeof Schema.String.Type;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: typeof Schema.String.Type;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly OwnerInformation?: OwnerInformation;
  readonly WindowTargetId?: MaintenanceWindowTaskTargetId;
};

export const MaintenanceWindowExecutionTaskInvocationIdentity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: Schema.optionalKey(MaintenanceWindowExecutionTaskId),
      InvocationId: Schema.optionalKey(
        MaintenanceWindowExecutionTaskInvocationId,
      ),
      ExecutionId: Schema.optionalKey(Schema.String),
      TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
      Parameters: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: Schema.optionalKey(
        MaintenanceWindowExecutionStatusDetails,
      ),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      OwnerInformation: Schema.optionalKey(OwnerInformation),
      WindowTargetId: Schema.optionalKey(MaintenanceWindowTaskTargetId),
    }).annotate({
      identifier: "MaintenanceWindowExecutionTaskInvocationIdentity",
    }),
  );

export type MaintenanceWindowExecutionTaskInvocationIdentity = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly InvocationId?: MaintenanceWindowExecutionTaskInvocationId;
  readonly ExecutionId?: typeof Schema.String.Type;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly Parameters?: typeof Schema.String.Type;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly OwnerInformation?: OwnerInformation;
  readonly WindowTargetId?: MaintenanceWindowTaskTargetId;
};

export const GetServiceSettingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      Name: PSParameterName,
      ParameterVersion: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      Labels: Schema.Array(ParameterLabel).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    }),
);

export type LabelParameterVersionRequest = {
  readonly Name: PSParameterName;
  readonly ParameterVersion?: typeof Schema.Number.Type;
  readonly Labels: ReadonlyArray<ParameterLabel>;
};

export const LabelParameterVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InvalidLabels: Schema.optionalKey(
        Schema.Array(ParameterLabel).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      ParameterVersion: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }),
);

export type LabelParameterVersionResult = {
  readonly InvalidLabels?: ReadonlyArray<ParameterLabel>;
  readonly ParameterVersion?: typeof Schema.Number.Type;
};

export const UnlabelParameterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: PSParameterName,
      ParameterVersion: Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      Labels: Schema.Array(ParameterLabel).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    }),
);

export type UnlabelParameterVersionRequest = {
  readonly Name: PSParameterName;
  readonly ParameterVersion: typeof Schema.Number.Type;
  readonly Labels: ReadonlyArray<ParameterLabel>;
};

export const UnlabelParameterVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RemovedLabels: Schema.optionalKey(
        Schema.Array(ParameterLabel).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      InvalidLabels: Schema.optionalKey(
        Schema.Array(ParameterLabel).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    }),
);

export type UnlabelParameterVersionResult = {
  readonly RemovedLabels?: ReadonlyArray<ParameterLabel>;
  readonly InvalidLabels?: ReadonlyArray<ParameterLabel>;
};

export const ListDocumentMetadataHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: DocumentName,
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      Metadata: DocumentMetadataEnum,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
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
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const InventoryDeletionSummaryItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Version: Schema.optionalKey(InventoryItemSchemaVersion),
      Count: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      RemainingCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "InventoryDeletionSummaryItem" }),
);

export type InventoryDeletionSummaryItem = {
  readonly Version?: InventoryItemSchemaVersion;
  readonly Count?: typeof Schema.Number.Type;
  readonly RemainingCount?: typeof Schema.Number.Type;
};

export const ModifyDocumentPermissionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: DocumentName,
      PermissionType: DocumentPermissionType,
      AccountIdsToAdd: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      AccountIdsToRemove: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      SharedDocumentVersion: Schema.optionalKey(SharedDocumentVersion),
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
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountId),
    SharedDocumentVersion: Schema.optionalKey(SharedDocumentVersion),
  }).annotate({ identifier: "AccountSharingInfo" }),
);

export type AccountSharingInfo = {
  readonly AccountId?: AccountId;
  readonly SharedDocumentVersion?: SharedDocumentVersion;
};

export const PutParameterResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Tier: Schema.optionalKey(ParameterTier),
  }),
);

export type PutParameterResult = {
  readonly Version?: typeof Schema.Number.Type;
  readonly Tier?: ParameterTier;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    Policy: Policy,
    PolicyId: Schema.optionalKey(Schema.String),
    PolicyHash: Schema.optionalKey(Schema.String),
  }),
);

export type PutResourcePolicyRequest = {
  readonly ResourceArn: ResourceArnString;
  readonly Policy: Policy;
  readonly PolicyId?: typeof Schema.String.Type;
  readonly PolicyHash?: typeof Schema.String.Type;
};

export const GetResourcePoliciesResponseEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PolicyId: Schema.optionalKey(Schema.String),
      PolicyHash: Schema.optionalKey(Schema.String),
      Policy: Schema.optionalKey(Policy),
    }).annotate({ identifier: "GetResourcePoliciesResponseEntry" }),
  );

export type GetResourcePoliciesResponseEntry = {
  readonly PolicyId?: typeof Schema.String.Type;
  readonly PolicyHash?: typeof Schema.String.Type;
  readonly Policy?: Policy;
};

export const RemoveTagsFromResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceType: ResourceTypeForTagging,
      ResourceId: Schema.String,
      TagKeys: Schema.Array(TagKey),
    }),
);

export type RemoveTagsFromResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: typeof Schema.String.Type;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const ResumeSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    SessionId: Schema.optionalKey(SessionId),
  }),
);

export type TerminateSessionResponse = {
  readonly SessionId?: SessionId;
};

export const ResumeSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SessionId: Schema.optionalKey(SessionId),
    TokenValue: Schema.optionalKey(TokenValue),
    StreamUrl: Schema.optionalKey(Schema.String),
  }),
);

export type ResumeSessionResponse = {
  readonly SessionId?: SessionId;
  readonly TokenValue?: TokenValue;
  readonly StreamUrl?: typeof Schema.String.Type;
};

export const StartSessionResponse = ResumeSessionResponse;

export type StartSessionResponse = {
  readonly SessionId?: SessionId;
  readonly TokenValue?: TokenValue;
  readonly StreamUrl?: typeof Schema.String.Type;
};

export const LoggingInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3BucketName: S3BucketName,
    S3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
    S3Region: S3Region,
  }).annotate({ identifier: "LoggingInfo" }),
);

export type LoggingInfo = {
  readonly S3BucketName: S3BucketName;
  readonly S3KeyPrefix?: S3KeyPrefix;
  readonly S3Region: S3Region;
};

export const S3OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OutputS3Region: Schema.optionalKey(S3Region),
    OutputS3BucketName: Schema.optionalKey(S3BucketName),
    OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
  }).annotate({ identifier: "S3OutputLocation" }),
);

export type S3OutputLocation = {
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
};

export const StopAutomationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomationExecutionId: AutomationExecutionId,
      Type: Schema.optionalKey(StopType),
    }),
);

export type StopAutomationExecutionRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
  readonly Type?: StopType;
};

export const UpdateDocumentDefaultVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      SettingId: ServiceSettingId,
      SettingValue: ServiceSettingValue,
    }),
);

export type UpdateServiceSettingRequest = {
  readonly SettingId: ServiceSettingId;
  readonly SettingValue: ServiceSettingValue;
};

export const ServiceSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SettingId: Schema.optionalKey(ServiceSettingId),
    SettingValue: Schema.optionalKey(ServiceSettingValue),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedUser: Schema.optionalKey(Schema.String),
    ARN: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ServiceSetting" }),
);

export type ServiceSetting = {
  readonly SettingId?: ServiceSettingId;
  readonly SettingValue?: ServiceSettingValue;
  readonly LastModifiedDate?: typeof Schema.Number.Type;
  readonly LastModifiedUser?: typeof Schema.String.Type;
  readonly ARN?: typeof Schema.String.Type;
  readonly Status?: typeof Schema.String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const RegistrationMetadataItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: RegistrationMetadataKey,
    Value: RegistrationMetadataValue,
  }).annotate({ identifier: "RegistrationMetadataItem" }),
);

export type RegistrationMetadataItem = {
  readonly Key: RegistrationMetadataKey;
  readonly Value: RegistrationMetadataValue;
};

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(TargetKey),
    Values: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "Target" }),
);

export type Target = {
  readonly Key?: TargetKey;
  readonly Values?: ReadonlyArray<typeof Schema.String.Type>;
};

export const TargetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Array(TargetMapValue).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      identifier: "TargetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TargetMap = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<TargetMapValue>>
>;

export const DocumentRequires = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DocumentARN,
    Version: Schema.optionalKey(DocumentVersion),
    RequireType: Schema.optionalKey(RequireType),
    VersionName: Schema.optionalKey(DocumentVersionName),
  }).annotate({ identifier: "DocumentRequires" }),
);

export type DocumentRequires = {
  readonly Name: DocumentARN;
  readonly Version?: DocumentVersion;
  readonly RequireType?: RequireType;
  readonly VersionName?: DocumentVersionName;
};

export const AttachmentsSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(AttachmentsSourceKey),
    Values: Schema.optionalKey(
      Schema.Array(AttachmentsSourceValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    Name: Schema.optionalKey(AttachmentIdentifier),
  }).annotate({ identifier: "AttachmentsSource" }),
);

export type AttachmentsSource = {
  readonly Key?: AttachmentsSourceKey;
  readonly Values?: ReadonlyArray<AttachmentsSourceValue>;
  readonly Name?: AttachmentIdentifier;
};

export const PatchSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PatchSourceName,
    Products: Schema.Array(PatchSourceProduct).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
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
  Schema.Struct({
    FilterKey: Schema.optionalKey(DescribeActivationsFilterKeys),
    FilterValues: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "DescribeActivationsFilter" }),
);

export type DescribeActivationsFilter = {
  readonly FilterKey?: DescribeActivationsFilterKeys;
  readonly FilterValues?: ReadonlyArray<typeof Schema.String.Type>;
};

export const AssociationExecutionTargetsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Key: AssociationExecutionTargetsFilterKey,
      Value: AssociationExecutionTargetsFilterValue,
    }).annotate({ identifier: "AssociationExecutionTargetsFilter" }),
  );

export type AssociationExecutionTargetsFilter = {
  readonly Key: AssociationExecutionTargetsFilterKey;
  readonly Value: AssociationExecutionTargetsFilterValue;
};

export const AssociationExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    Key: AutomationExecutionFilterKey,
    Values: Schema.Array(AutomationExecutionFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "AutomationExecutionFilter" }),
);

export type AutomationExecutionFilter = {
  readonly Key: AutomationExecutionFilterKey;
  readonly Values: ReadonlyArray<AutomationExecutionFilterValue>;
};

export const StepExecutionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: StepExecutionFilterKey,
    Values: Schema.Array(StepExecutionFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "StepExecutionFilter" }),
);

export type StepExecutionFilter = {
  readonly Key: StepExecutionFilterKey;
  readonly Values: ReadonlyArray<StepExecutionFilterValue>;
};

export const ParentStepDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StepExecutionId: Schema.optionalKey(Schema.String),
    StepName: Schema.optionalKey(Schema.String),
    Action: Schema.optionalKey(AutomationActionName),
    Iteration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    IteratorValue: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ParentStepDetails" }),
);

export type ParentStepDetails = {
  readonly StepExecutionId?: typeof Schema.String.Type;
  readonly StepName?: typeof Schema.String.Type;
  readonly Action?: AutomationActionName;
  readonly Iteration?: typeof Schema.Number.Type;
  readonly IteratorValue?: typeof Schema.String.Type;
};

export const PatchOrchestratorFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(PatchOrchestratorFilterKey),
    Values: Schema.optionalKey(Schema.Array(PatchOrchestratorFilterValue)),
  }).annotate({ identifier: "PatchOrchestratorFilter" }),
);

export type PatchOrchestratorFilter = {
  readonly Key?: PatchOrchestratorFilterKey;
  readonly Values?: ReadonlyArray<PatchOrchestratorFilterValue>;
};

export const InstanceInformationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: InstanceInformationFilterKey,
    valueSet: Schema.Array(InstanceInformationFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }).annotate({ identifier: "InstanceInformationFilter" }),
);

export type InstanceInformationFilter = {
  readonly key: InstanceInformationFilterKey;
  readonly valueSet: ReadonlyArray<InstanceInformationFilterValue>;
};

export const InstanceInformationStringFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Key: InstanceInformationStringFilterKey,
      Values: Schema.Array(InstanceInformationFilterValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }).annotate({ identifier: "InstanceInformationStringFilter" }),
);

export type InstanceInformationStringFilter = {
  readonly Key: InstanceInformationStringFilterKey;
  readonly Values: ReadonlyArray<InstanceInformationFilterValue>;
};

export const InstancePatchState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: InstanceId,
    PatchGroup: PatchGroup,
    BaselineId: BaselineId,
    SnapshotId: Schema.optionalKey(SnapshotId),
    InstallOverrideList: Schema.optionalKey(InstallOverrideList),
    OwnerInformation: Schema.optionalKey(OwnerInformation),
    InstalledCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    InstalledOtherCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    InstalledPendingRebootCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    InstalledRejectedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    MissingCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    UnreportedNotApplicableCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    NotApplicableCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    AvailableSecurityUpdateCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    OperationStartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    OperationEndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Operation: PatchOperationType,
    LastNoRebootInstallOperationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    RebootOption: Schema.optionalKey(RebootOption),
    CriticalNonCompliantCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SecurityNonCompliantCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    OtherNonCompliantCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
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
  readonly InstalledCount?: typeof Schema.Number.Type;
  readonly InstalledOtherCount?: typeof Schema.Number.Type;
  readonly InstalledPendingRebootCount?: typeof Schema.Number.Type;
  readonly InstalledRejectedCount?: typeof Schema.Number.Type;
  readonly MissingCount?: typeof Schema.Number.Type;
  readonly FailedCount?: typeof Schema.Number.Type;
  readonly UnreportedNotApplicableCount?: typeof Schema.Number.Type;
  readonly NotApplicableCount?: typeof Schema.Number.Type;
  readonly AvailableSecurityUpdateCount?: typeof Schema.Number.Type;
  readonly OperationStartTime: typeof Schema.Number.Type;
  readonly OperationEndTime: typeof Schema.Number.Type;
  readonly Operation: PatchOperationType;
  readonly LastNoRebootInstallOperationTime?: typeof Schema.Number.Type;
  readonly RebootOption?: RebootOption;
  readonly CriticalNonCompliantCount?: typeof Schema.Number.Type;
  readonly SecurityNonCompliantCount?: typeof Schema.Number.Type;
  readonly OtherNonCompliantCount?: typeof Schema.Number.Type;
};

export const InstancePatchStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: InstancePatchStateFilterKey,
    Values: Schema.Array(Schema.String).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
    Type: InstancePatchStateOperatorType,
  }).annotate({ identifier: "InstancePatchStateFilter" }),
);

export type InstancePatchStateFilter = {
  readonly Key: InstancePatchStateFilterKey;
  readonly Values: ReadonlyArray<typeof Schema.String.Type>;
  readonly Type: InstancePatchStateOperatorType;
};

export const PatchComplianceData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Title: Schema.String,
    KBId: Schema.String,
    Classification: Schema.String,
    Severity: Schema.String,
    State: PatchComplianceDataState,
    InstalledTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    CVEIds: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PatchComplianceData" }),
);

export type PatchComplianceData = {
  readonly Title: typeof Schema.String.Type;
  readonly KBId: typeof Schema.String.Type;
  readonly Classification: typeof Schema.String.Type;
  readonly Severity: typeof Schema.String.Type;
  readonly State: PatchComplianceDataState;
  readonly InstalledTime: typeof Schema.Number.Type;
  readonly CVEIds?: typeof Schema.String.Type;
};

export const InstancePropertyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: InstancePropertyFilterKey,
    valueSet: Schema.Array(InstancePropertyFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
  }).annotate({ identifier: "InstancePropertyFilter" }),
);

export type InstancePropertyFilter = {
  readonly key: InstancePropertyFilterKey;
  readonly valueSet: ReadonlyArray<InstancePropertyFilterValue>;
};

export const InstancePropertyStringFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Key: InstancePropertyStringFilterKey,
      Values: Schema.Array(InstancePropertyFilterValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
      Operator: Schema.optionalKey(InstancePropertyFilterOperator),
    }).annotate({ identifier: "InstancePropertyStringFilter" }),
);

export type InstancePropertyStringFilter = {
  readonly Key: InstancePropertyStringFilterKey;
  readonly Values: ReadonlyArray<InstancePropertyFilterValue>;
  readonly Operator?: InstancePropertyFilterOperator;
};

export const MaintenanceWindowFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(MaintenanceWindowFilterKey),
    Values: Schema.optionalKey(Schema.Array(MaintenanceWindowFilterValue)),
  }).annotate({ identifier: "MaintenanceWindowFilter" }),
);

export type MaintenanceWindowFilter = {
  readonly Key?: MaintenanceWindowFilterKey;
  readonly Values?: ReadonlyArray<MaintenanceWindowFilterValue>;
};

export const OpsItemFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: OpsItemFilterKey,
    Values: Schema.Array(Schema.String),
    Operator: OpsItemFilterOperator,
  }).annotate({ identifier: "OpsItemFilter" }),
);

export type OpsItemFilter = {
  readonly Key: OpsItemFilterKey;
  readonly Values: ReadonlyArray<typeof Schema.String.Type>;
  readonly Operator: OpsItemFilterOperator;
};

export const ParametersFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: ParametersFilterKey,
    Values: Schema.Array(ParametersFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }).annotate({ identifier: "ParametersFilter" }),
);

export type ParametersFilter = {
  readonly Key: ParametersFilterKey;
  readonly Values: ReadonlyArray<ParametersFilterValue>;
};

export const ParameterStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: ParameterStringFilterKey,
    Option: Schema.optionalKey(ParameterStringQueryOption),
    Values: Schema.optionalKey(
      Schema.Array(ParameterStringFilterValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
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
  Schema.Struct({
    Name: Schema.optionalKey(PSParameterName),
    ARN: Schema.optionalKey(Schema.String),
    Type: Schema.optionalKey(ParameterType),
    KeyId: Schema.optionalKey(ParameterKeyId),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedUser: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(ParameterDescription),
    AllowedPattern: Schema.optionalKey(AllowedPattern),
    Version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Tier: Schema.optionalKey(ParameterTier),
    Policies: Schema.optionalKey(Schema.Array(ParameterInlinePolicy)),
    DataType: Schema.optionalKey(ParameterDataType),
  }).annotate({ identifier: "ParameterMetadata" }),
);

export type ParameterMetadata = {
  readonly Name?: PSParameterName;
  readonly ARN?: typeof Schema.String.Type;
  readonly Type?: ParameterType;
  readonly KeyId?: ParameterKeyId;
  readonly LastModifiedDate?: typeof Schema.Number.Type;
  readonly LastModifiedUser?: typeof Schema.String.Type;
  readonly Description?: ParameterDescription;
  readonly AllowedPattern?: AllowedPattern;
  readonly Version?: typeof Schema.Number.Type;
  readonly Tier?: ParameterTier;
  readonly Policies?: ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: ParameterDataType;
};

export const ParameterHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(PSParameterName),
    Type: Schema.optionalKey(ParameterType),
    KeyId: Schema.optionalKey(ParameterKeyId),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedUser: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(ParameterDescription),
    Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
    AllowedPattern: Schema.optionalKey(AllowedPattern),
    Version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Labels: Schema.optionalKey(
      Schema.Array(ParameterLabel).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Tier: Schema.optionalKey(ParameterTier),
    Policies: Schema.optionalKey(Schema.Array(ParameterInlinePolicy)),
    DataType: Schema.optionalKey(ParameterDataType),
  }).annotate({ identifier: "ParameterHistory" }),
);

export type ParameterHistory = {
  readonly Name?: PSParameterName;
  readonly Type?: ParameterType;
  readonly KeyId?: ParameterKeyId;
  readonly LastModifiedDate?: typeof Schema.Number.Type;
  readonly LastModifiedUser?: typeof Schema.String.Type;
  readonly Description?: ParameterDescription;
  readonly Value?: typeof Schema.String.Type;
  readonly AllowedPattern?: AllowedPattern;
  readonly Version?: typeof Schema.Number.Type;
  readonly Labels?: ReadonlyArray<ParameterLabel>;
  readonly Tier?: ParameterTier;
  readonly Policies?: ReadonlyArray<ParameterInlinePolicy>;
  readonly DataType?: ParameterDataType;
};

export const PatchPropertyEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "PatchPropertyEntry",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PatchPropertyEntry = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const InventoryItemEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "InventoryItemEntry",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InventoryItemEntry = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const NodeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "NodeSummary",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NodeSummary = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const ComplianceItemDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "ComplianceItemDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComplianceItemDetails = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const InventoryItemContentContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, AttributeValue).check(
      Schema.isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema.isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ).annotate({
        identifier: "InventoryItemContentContext",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type InventoryItemContentContext = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const OpsEntityItemEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "OpsEntityItemEntry",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsEntityItemEntry = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const SessionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: SessionFilterKey,
    value: SessionFilterValue,
  }).annotate({ identifier: "SessionFilter" }),
);

export type SessionFilter = {
  readonly key: SessionFilterKey;
  readonly value: SessionFilterValue;
};

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyId: AccessKeyIdType,
    SecretAccessKey: Schema.String.annotate({ format: "password" }),
    SessionToken: Schema.String.annotate({ format: "password" }),
    ExpirationTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "Credentials" }),
);

export type Credentials = {
  readonly AccessKeyId: AccessKeyIdType;
  readonly SecretAccessKey: typeof Schema.String.Type;
  readonly SessionToken: typeof Schema.String.Type;
  readonly ExpirationTime: typeof Schema.Number.Type;
};

export const CloudWatchOutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CloudWatchLogGroupName: Schema.optionalKey(CloudWatchLogGroupName),
    CloudWatchOutputEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "CloudWatchOutputConfig" }),
);

export type CloudWatchOutputConfig = {
  readonly CloudWatchLogGroupName?: CloudWatchLogGroupName;
  readonly CloudWatchOutputEnabled?: typeof Schema.Boolean.Type;
};

export const AttachmentInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(AttachmentName),
  }).annotate({ identifier: "AttachmentInformation" }),
);

export type AttachmentInformation = {
  readonly Name?: AttachmentName;
};

export const AttachmentContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(AttachmentName),
    Size: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Hash: Schema.optionalKey(AttachmentHash),
    HashType: Schema.optionalKey(AttachmentHashType),
    Url: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AttachmentContent" }),
);

export type AttachmentContent = {
  readonly Name?: AttachmentName;
  readonly Size?: typeof Schema.Number.Type;
  readonly Hash?: AttachmentHash;
  readonly HashType?: AttachmentHashType;
  readonly Url?: typeof Schema.String.Type;
};

export const InventoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: InventoryFilterKey,
    Values: Schema.Array(Schema.String).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
    Type: Schema.optionalKey(InventoryQueryOperatorType),
  }).annotate({ identifier: "InventoryFilter" }),
);

export type InventoryFilter = {
  readonly Key: InventoryFilterKey;
  readonly Values: ReadonlyArray<typeof Schema.String.Type>;
  readonly Type?: InventoryQueryOperatorType;
};

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: AlarmName,
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = {
  readonly Name: AlarmName;
};

export const AlarmStateInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: AlarmName,
    State: ExternalAlarmState,
  }).annotate({ identifier: "AlarmStateInformation" }),
);

export type AlarmStateInformation = {
  readonly Name: AlarmName;
  readonly State: ExternalAlarmState;
};

export const OpsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: OpsFilterKey,
    Values: Schema.Array(OpsFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
    Type: Schema.optionalKey(OpsFilterOperatorType),
  }).annotate({ identifier: "OpsFilter" }),
);

export type OpsFilter = {
  readonly Key: OpsFilterKey;
  readonly Values: ReadonlyArray<OpsFilterValue>;
  readonly Type?: OpsFilterOperatorType;
};

export const OpsResultAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: OpsDataTypeName,
  }).annotate({ identifier: "OpsResultAttribute" }),
);

export type OpsResultAttribute = {
  readonly TypeName: OpsDataTypeName;
};

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(PSParameterName),
    Type: Schema.optionalKey(ParameterType),
    Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
    Version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Selector: Schema.optionalKey(PSParameterSelector),
    SourceResult: Schema.optionalKey(Schema.String),
    LastModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ARN: Schema.optionalKey(Schema.String),
    DataType: Schema.optionalKey(ParameterDataType),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = {
  readonly Name?: PSParameterName;
  readonly Type?: ParameterType;
  readonly Value?: typeof Schema.String.Type;
  readonly Version?: typeof Schema.Number.Type;
  readonly Selector?: PSParameterSelector;
  readonly SourceResult?: typeof Schema.String.Type;
  readonly LastModifiedDate?: typeof Schema.Number.Type;
  readonly ARN?: typeof Schema.String.Type;
  readonly DataType?: ParameterDataType;
};

export const AssociationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: AssociationFilterKey,
    value: AssociationFilterValue,
  }).annotate({ identifier: "AssociationFilter" }),
);

export type AssociationFilter = {
  readonly key: AssociationFilterKey;
  readonly value: AssociationFilterValue;
};

export const CloudConnectorFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterKey: Schema.optionalKey(CloudConnectorFilterKey),
    FilterValues: Schema.optionalKey(
      Schema.Array(CloudConnectorFilterValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "CloudConnectorFilter" }),
);

export type CloudConnectorFilter = {
  readonly FilterKey?: CloudConnectorFilterKey;
  readonly FilterValues?: ReadonlyArray<CloudConnectorFilterValue>;
};

export const CommandFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: CommandFilterKey,
    value: CommandFilterValue,
  }).annotate({ identifier: "CommandFilter" }),
);

export type CommandFilter = {
  readonly key: CommandFilterKey;
  readonly value: CommandFilterValue;
};

export const ComplianceStringFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(ComplianceStringFilterKey),
    Values: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    Type: Schema.optionalKey(ComplianceQueryOperatorType),
  }).annotate({ identifier: "ComplianceStringFilter" }),
);

export type ComplianceStringFilter = {
  readonly Key?: ComplianceStringFilterKey;
  readonly Values?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Type?: ComplianceQueryOperatorType;
};

export const DocumentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    key: DocumentFilterKey,
    value: DocumentFilterValue,
  }).annotate({ identifier: "DocumentFilter" }),
);

export type DocumentFilter = {
  readonly key: DocumentFilterKey;
  readonly value: DocumentFilterValue;
};

export const DocumentKeyValuesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(DocumentKeyValuesFilterKey),
    Values: Schema.optionalKey(Schema.Array(DocumentKeyValuesFilterValue)),
  }).annotate({ identifier: "DocumentKeyValuesFilter" }),
);

export type DocumentKeyValuesFilter = {
  readonly Key?: DocumentKeyValuesFilterKey;
  readonly Values?: ReadonlyArray<DocumentKeyValuesFilterValue>;
};

export const NodeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: NodeFilterKey,
    Values: Schema.Array(NodeFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
    Type: Schema.optionalKey(NodeFilterOperatorType),
  }).annotate({ identifier: "NodeFilter" }),
);

export type NodeFilter = {
  readonly Key: NodeFilterKey;
  readonly Values: ReadonlyArray<NodeFilterValue>;
  readonly Type?: NodeFilterOperatorType;
};

export const NodeAggregator: Schema.Codec<NodeAggregator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregatorType: NodeAggregatorType,
      TypeName: NodeTypeName,
      AttributeName: NodeAttributeName,
      Aggregators: Schema.optionalKey(
        Schema.Array(
          Schema.suspend((): Schema.Codec<NodeAggregator> => NodeAggregator),
        ).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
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
  Schema.Struct({
    Key: OpsItemEventFilterKey,
    Values: Schema.Array(OpsItemEventFilterValue),
    Operator: OpsItemEventFilterOperator,
  }).annotate({ identifier: "OpsItemEventFilter" }),
);

export type OpsItemEventFilter = {
  readonly Key: OpsItemEventFilterKey;
  readonly Values: ReadonlyArray<OpsItemEventFilterValue>;
  readonly Operator: OpsItemEventFilterOperator;
};

export const OpsItemEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemId: Schema.optionalKey(Schema.String),
    EventId: Schema.optionalKey(Schema.String),
    Source: Schema.optionalKey(Schema.String),
    DetailType: Schema.optionalKey(Schema.String),
    Detail: Schema.optionalKey(Schema.String),
    CreatedBy: Schema.optionalKey(OpsItemIdentity),
    CreatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "OpsItemEventSummary" }),
);

export type OpsItemEventSummary = {
  readonly OpsItemId?: typeof Schema.String.Type;
  readonly EventId?: typeof Schema.String.Type;
  readonly Source?: typeof Schema.String.Type;
  readonly DetailType?: typeof Schema.String.Type;
  readonly Detail?: typeof Schema.String.Type;
  readonly CreatedBy?: OpsItemIdentity;
  readonly CreatedTime?: typeof Schema.Number.Type;
};

export const OpsItemRelatedItemSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemId: Schema.optionalKey(OpsItemId),
    AssociationId: Schema.optionalKey(Schema.String),
    ResourceType: Schema.optionalKey(Schema.String),
    AssociationType: Schema.optionalKey(Schema.String),
    ResourceUri: Schema.optionalKey(Schema.String),
    CreatedBy: Schema.optionalKey(OpsItemIdentity),
    CreatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedBy: Schema.optionalKey(OpsItemIdentity),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "OpsItemRelatedItemSummary" }),
);

export type OpsItemRelatedItemSummary = {
  readonly OpsItemId?: OpsItemId;
  readonly AssociationId?: typeof Schema.String.Type;
  readonly ResourceType?: typeof Schema.String.Type;
  readonly AssociationType?: typeof Schema.String.Type;
  readonly ResourceUri?: typeof Schema.String.Type;
  readonly CreatedBy?: OpsItemIdentity;
  readonly CreatedTime?: typeof Schema.Number.Type;
  readonly LastModifiedBy?: OpsItemIdentity;
  readonly LastModifiedTime?: typeof Schema.Number.Type;
};

export const OpsItemRelatedItemsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: OpsItemRelatedItemsFilterKey,
    Values: Schema.Array(Schema.String),
    Operator: OpsItemRelatedItemsFilterOperator,
  }).annotate({ identifier: "OpsItemRelatedItemsFilter" }),
);

export type OpsItemRelatedItemsFilter = {
  readonly Key: OpsItemRelatedItemsFilterKey;
  readonly Values: ReadonlyArray<typeof Schema.String.Type>;
  readonly Operator: OpsItemRelatedItemsFilterOperator;
};

export const OpsMetadataFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: OpsMetadataFilterKey,
    Values: Schema.Array(OpsMetadataFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "OpsMetadataFilter" }),
);

export type OpsMetadataFilter = {
  readonly Key: OpsMetadataFilterKey;
  readonly Values: ReadonlyArray<OpsMetadataFilterValue>;
};

export const ComplianceExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExecutionTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    ExecutionId: Schema.optionalKey(ComplianceExecutionId),
    ExecutionType: Schema.optionalKey(ComplianceExecutionType),
  }).annotate({ identifier: "ComplianceExecutionSummary" }),
);

export type ComplianceExecutionSummary = {
  readonly ExecutionTime: typeof Schema.Number.Type;
  readonly ExecutionId?: ComplianceExecutionId;
  readonly ExecutionType?: ComplianceExecutionType;
};

export const AutomationParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Array(AutomationParameterValue).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      ),
    ).annotate({
      identifier: "AutomationParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AutomationParameterMap = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<AutomationParameterValue>>
>;

export const NotificationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NotificationArn: Schema.optionalKey(Schema.String),
    NotificationEvents: Schema.optionalKey(Schema.Array(NotificationEvent)),
    NotificationType: Schema.optionalKey(NotificationType),
  }).annotate({ identifier: "NotificationConfig" }),
);

export type NotificationConfig = {
  readonly NotificationArn?: typeof Schema.String.Type;
  readonly NotificationEvents?: ReadonlyArray<NotificationEvent>;
  readonly NotificationType?: NotificationType;
};

export const SessionManagerParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Array(SessionManagerParameterValue),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ).annotate({
      identifier: "SessionManagerParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SessionManagerParameters = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<SessionManagerParameterValue>>
>;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Date: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Name: AssociationStatusName,
    Message: StatusMessage,
    AdditionalInfo: Schema.optionalKey(StatusAdditionalInfo),
  }).annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = {
  readonly Date: typeof Schema.Number.Type;
  readonly Name: AssociationStatusName;
  readonly Message: StatusMessage;
  readonly AdditionalInfo?: StatusAdditionalInfo;
};

export const AssociationOverview = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(Schema.String),
    DetailedStatus: Schema.optionalKey(Schema.String),
    AssociationStatusAggregatedCount: Schema.optionalKey(
      AssociationStatusAggregatedCount,
    ),
  }).annotate({ identifier: "AssociationOverview" }),
);

export type AssociationOverview = {
  readonly Status?: typeof Schema.String.Type;
  readonly DetailedStatus?: typeof Schema.String.Type;
  readonly AssociationStatusAggregatedCount?: AssociationStatusAggregatedCount;
};

export const DocumentParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Type: Schema.optionalKey(DocumentParameterType),
    Description: Schema.optionalKey(Schema.String),
    DefaultValue: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DocumentParameter" }),
);

export type DocumentParameter = {
  readonly Name?: typeof Schema.String.Type;
  readonly Type?: DocumentParameterType;
  readonly Description?: typeof Schema.String.Type;
  readonly DefaultValue?: typeof Schema.String.Type;
};

export const ReviewInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReviewedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(ReviewStatus),
    Reviewer: Schema.optionalKey(Reviewer),
  }).annotate({ identifier: "ReviewInformation" }),
);

export type ReviewInformation = {
  readonly ReviewedTime?: typeof Schema.Number.Type;
  readonly Status?: ReviewStatus;
  readonly Reviewer?: Reviewer;
};

export const OpsItemDataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(OpsItemDataValueString),
    Type: Schema.optionalKey(OpsItemDataType),
  }).annotate({ identifier: "OpsItemDataValue" }),
);

export type OpsItemDataValue = {
  readonly Value?: OpsItemDataValueString;
  readonly Type?: OpsItemDataType;
};

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(MetadataValueString),
  }).annotate({ identifier: "MetadataValue" }),
);

export type MetadataValue = {
  readonly Value?: MetadataValueString;
};

export const PatchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: PatchFilterKey,
    Values: Schema.Array(PatchFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  }).annotate({ identifier: "PatchFilter" }),
);

export type PatchFilter = {
  readonly Key: PatchFilterKey;
  readonly Values: ReadonlyArray<PatchFilterValue>;
};

export const ResourceDataSyncDestinationDataSharing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DestinationDataSharingType: Schema.optionalKey(
        ResourceDataSyncDestinationDataSharingType,
      ),
    }).annotate({ identifier: "ResourceDataSyncDestinationDataSharing" }),
  );

export type ResourceDataSyncDestinationDataSharing = {
  readonly DestinationDataSharingType?: ResourceDataSyncDestinationDataSharingType;
};

export const OutputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OutputSourceId: Schema.optionalKey(OutputSourceId),
    OutputSourceType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "OutputSource" }),
);

export type OutputSource = {
  readonly OutputSourceId?: OutputSourceId;
  readonly OutputSourceType?: typeof Schema.String.Type;
};

export const PatchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeploymentStatus: Schema.optionalKey(PatchDeploymentStatus),
    ComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    ApprovalDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "PatchStatus" }),
);

export type PatchStatus = {
  readonly DeploymentStatus?: PatchDeploymentStatus;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApprovalDate?: typeof Schema.Number.Type;
};

export const InstanceAssociationOutputUrl = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      S3OutputUrl: Schema.optionalKey(S3OutputUrl),
    }).annotate({ identifier: "InstanceAssociationOutputUrl" }),
);

export type InstanceAssociationOutputUrl = {
  readonly S3OutputUrl?: S3OutputUrl;
};

export const InstanceAggregatedAssociationOverview =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DetailedStatus: Schema.optionalKey(Schema.String),
      InstanceAssociationStatusAggregatedCount: Schema.optionalKey(
        InstanceAssociationStatusAggregatedCount,
      ),
    }).annotate({ identifier: "InstanceAggregatedAssociationOverview" }),
  );

export type InstanceAggregatedAssociationOverview = {
  readonly DetailedStatus?: typeof Schema.String.Type;
  readonly InstanceAssociationStatusAggregatedCount?: InstanceAssociationStatusAggregatedCount;
};

export const SessionManagerOutputUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3OutputUrl: Schema.optionalKey(SessionManagerS3OutputUrl),
    CloudWatchOutputUrl: Schema.optionalKey(SessionManagerCloudWatchOutputUrl),
  }).annotate({ identifier: "SessionManagerOutputUrl" }),
);

export type SessionManagerOutputUrl = {
  readonly S3OutputUrl?: SessionManagerS3OutputUrl;
  readonly CloudWatchOutputUrl?: SessionManagerCloudWatchOutputUrl;
};

export const AutomationExecutionPreview = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StepPreviews: Schema.optionalKey(StepPreviewMap),
    Regions: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    TargetPreviews: Schema.optionalKey(
      Schema.Array(TargetPreview).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    TotalAccounts: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "AutomationExecutionPreview" }),
);

export type AutomationExecutionPreview = {
  readonly StepPreviews?: StepPreviewMap;
  readonly Regions?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetPreviews?: ReadonlyArray<TargetPreview>;
  readonly TotalAccounts?: typeof Schema.Number.Type;
};

export const InventoryItemAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String,
    DataType: InventoryAttributeDataType,
  }).annotate({ identifier: "InventoryItemAttribute" }),
);

export type InventoryItemAttribute = {
  readonly Name: typeof Schema.String.Type;
  readonly DataType: InventoryAttributeDataType;
};

export const MaintenanceWindowTaskParameterValueExpression =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Values: Schema.optionalKey(
        Schema.Array(MaintenanceWindowTaskParameterValue).annotate({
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
    Schema.Struct({
      Input: Schema.optionalKey(MaintenanceWindowStepFunctionsInput),
      Name: Schema.optionalKey(MaintenanceWindowStepFunctionsName),
    }).annotate({ identifier: "MaintenanceWindowStepFunctionsParameters" }),
  );

export type MaintenanceWindowStepFunctionsParameters = {
  readonly Input?: MaintenanceWindowStepFunctionsInput;
  readonly Name?: MaintenanceWindowStepFunctionsName;
};

export const MaintenanceWindowLambdaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientContext: Schema.optionalKey(MaintenanceWindowLambdaClientContext),
      Qualifier: Schema.optionalKey(MaintenanceWindowLambdaQualifier),
      Payload: Schema.optionalKey(MaintenanceWindowLambdaPayload),
    }).annotate({ identifier: "MaintenanceWindowLambdaParameters" }),
  );

export type MaintenanceWindowLambdaParameters = {
  readonly ClientContext?: MaintenanceWindowLambdaClientContext;
  readonly Qualifier?: MaintenanceWindowLambdaQualifier;
  readonly Payload?: MaintenanceWindowLambdaPayload;
};

export const OpsAggregatorValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, OpsAggregatorValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      identifier: "OpsAggregatorValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsAggregatorValueMap = Readonly<
  Record<typeof Schema.String.Type, OpsAggregatorValue>
>;

export const CommandPlugin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(CommandPluginName),
    Status: Schema.optionalKey(CommandPluginStatus),
    StatusDetails: Schema.optionalKey(StatusDetails),
    ResponseCode: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ResponseStartDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResponseFinishDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Output: Schema.optionalKey(CommandPluginOutput),
    StandardOutputUrl: Schema.optionalKey(Schema.String),
    StandardErrorUrl: Schema.optionalKey(Schema.String),
    OutputS3Region: Schema.optionalKey(S3Region),
    OutputS3BucketName: Schema.optionalKey(S3BucketName),
    OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
  }).annotate({ identifier: "CommandPlugin" }),
);

export type CommandPlugin = {
  readonly Name?: CommandPluginName;
  readonly Status?: CommandPluginStatus;
  readonly StatusDetails?: StatusDetails;
  readonly ResponseCode?: typeof Schema.Number.Type;
  readonly ResponseStartDateTime?: typeof Schema.Number.Type;
  readonly ResponseFinishDateTime?: typeof Schema.Number.Type;
  readonly Output?: CommandPluginOutput;
  readonly StandardOutputUrl?: typeof Schema.String.Type;
  readonly StandardErrorUrl?: typeof Schema.String.Type;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
};

export const CompliantSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CompliantCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SeveritySummary: Schema.optionalKey(SeveritySummary),
  }).annotate({ identifier: "CompliantSummary" }),
);

export type CompliantSummary = {
  readonly CompliantCount?: typeof Schema.Number.Type;
  readonly SeveritySummary?: SeveritySummary;
};

export const NonCompliantSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NonCompliantCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SeveritySummary: Schema.optionalKey(SeveritySummary),
  }).annotate({ identifier: "NonCompliantSummary" }),
);

export type NonCompliantSummary = {
  readonly NonCompliantCount?: typeof Schema.Number.Type;
  readonly SeveritySummary?: SeveritySummary;
};

export const NodeOwnerInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(NodeAccountId),
    OrganizationalUnitId: Schema.optionalKey(NodeOrganizationalUnitId),
    OrganizationalUnitPath: Schema.optionalKey(NodeOrganizationalUnitPath),
  }).annotate({ identifier: "NodeOwnerInfo" }),
);

export type NodeOwnerInfo = {
  readonly AccountId?: NodeAccountId;
  readonly OrganizationalUnitId?: NodeOrganizationalUnitId;
  readonly OrganizationalUnitPath?: NodeOrganizationalUnitPath;
};

export const DocumentReviewCommentSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: Schema.optionalKey(DocumentReviewCommentType),
      Content: Schema.optionalKey(DocumentReviewComment),
    }).annotate({ identifier: "DocumentReviewCommentSource" }),
);

export type DocumentReviewCommentSource = {
  readonly Type?: DocumentReviewCommentType;
  readonly Content?: DocumentReviewComment;
};

export const ValidationFindingScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(ValidationFindingScopeType),
    Id: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ValidationFindingScope" }),
);

export type ValidationFindingScope = {
  readonly Type?: ValidationFindingScopeType;
  readonly Id?: typeof Schema.String.Type;
};

export const ResourceDataSyncOrganizationalUnit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationalUnitId: Schema.optionalKey(
        ResourceDataSyncOrganizationalUnitId,
      ),
    }).annotate({ identifier: "ResourceDataSyncOrganizationalUnit" }),
  );

export type ResourceDataSyncOrganizationalUnit = {
  readonly OrganizationalUnitId?: ResourceDataSyncOrganizationalUnitId;
};

export const InstanceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AgentType: Schema.optionalKey(AgentType),
    AgentVersion: Schema.optionalKey(AgentVersion),
    ComputerName: Schema.optionalKey(ComputerName),
    InstanceStatus: Schema.optionalKey(InstanceStatus),
    IpAddress: Schema.optionalKey(IPAddress),
    ManagedStatus: Schema.optionalKey(ManagedStatus),
    Name: Schema.optionalKey(NodeName),
    PlatformType: Schema.optionalKey(PlatformType),
    PlatformName: Schema.optionalKey(PlatformName),
    PlatformVersion: Schema.optionalKey(PlatformVersion),
    ResourceType: Schema.optionalKey(ResourceType),
    SourceType: Schema.optionalKey(SourceType),
    SourceId: Schema.optionalKey(SourceId),
    SourceLocation: Schema.optionalKey(SourceLocation),
    AvailabilityZone: Schema.optionalKey(AvailabilityZone),
    AvailabilityZoneId: Schema.optionalKey(AvailabilityZoneId),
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
  Schema.Struct({
    Id: AzureSubscriptionId,
    DisplayName: Schema.optionalKey(AzureSubscriptionDisplayName),
  }).annotate({ identifier: "AzureSubscription" }),
);

export type AzureSubscription = {
  readonly Id: AzureSubscriptionId;
  readonly DisplayName?: AzureSubscriptionDisplayName;
};

export const ListCloudConnectorsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CloudConnectors: Schema.optionalKey(Schema.Array(CloudConnectorSummary)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListCloudConnectorsResult = {
  readonly CloudConnectors?: ReadonlyArray<CloudConnectorSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const UpdateDocumentDefaultVersionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Description: Schema.optionalKey(DocumentDefaultVersionDescription),
    }),
  );

export type UpdateDocumentDefaultVersionResult = {
  readonly Description?: DocumentDefaultVersionDescription;
};

export const DescribeMaintenanceWindowScheduleResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScheduledWindowExecutions: Schema.optionalKey(
        Schema.Array(ScheduledWindowExecution),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowScheduleResult = {
  readonly ScheduledWindowExecutions?: ReadonlyArray<ScheduledWindowExecution>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowIdentities: Schema.optionalKey(
        Schema.Array(MaintenanceWindowIdentity),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowsResult = {
  readonly WindowIdentities?: ReadonlyArray<MaintenanceWindowIdentity>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowsForTargetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowIdentities: Schema.optionalKey(
        Schema.Array(MaintenanceWindowIdentityForTarget),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowsForTargetResult = {
  readonly WindowIdentities?: ReadonlyArray<MaintenanceWindowIdentityForTarget>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListOpsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsMetadataList: Schema.optionalKey(
      Schema.Array(OpsMetadata).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListOpsMetadataResult = {
  readonly OpsMetadataList?: ReadonlyArray<OpsMetadata>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeAvailablePatchesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Patches: Schema.optionalKey(Schema.Array(Patch)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeAvailablePatchesResult = {
  readonly Patches?: ReadonlyArray<Patch>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribePatchBaselinesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BaselineIdentities: Schema.optionalKey(
        Schema.Array(PatchBaselineIdentity),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribePatchBaselinesResult = {
  readonly BaselineIdentities?: ReadonlyArray<PatchBaselineIdentity>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const PatchGroupPatchBaselineMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PatchGroup: Schema.optionalKey(PatchGroup),
      BaselineIdentity: Schema.optionalKey(PatchBaselineIdentity),
    }).annotate({ identifier: "PatchGroupPatchBaselineMapping" }),
);

export type PatchGroupPatchBaselineMapping = {
  readonly PatchGroup?: PatchGroup;
  readonly BaselineIdentity?: PatchBaselineIdentity;
};

export const DescribeEffectiveInstanceAssociationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Associations: Schema.optionalKey(Schema.Array(InstanceAssociation)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeEffectiveInstanceAssociationsResult = {
  readonly Associations?: ReadonlyArray<InstanceAssociation>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListDocumentVersionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DocumentVersions: Schema.optionalKey(
      Schema.Array(DocumentVersionInfo).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDocumentVersionsResult = {
  readonly DocumentVersions?: ReadonlyArray<DocumentVersionInfo>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutions: Schema.optionalKey(
        Schema.Array(MaintenanceWindowExecution),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowExecutionsResult = {
  readonly WindowExecutions?: ReadonlyArray<MaintenanceWindowExecution>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionTaskInvocationIdentities: Schema.optionalKey(
        Schema.Array(MaintenanceWindowExecutionTaskInvocationIdentity),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTaskInvocationsResult = {
  readonly WindowExecutionTaskInvocationIdentities?: ReadonlyArray<MaintenanceWindowExecutionTaskInvocationIdentity>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const InventoryDeletionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TotalCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    RemainingCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SummaryItems: Schema.optionalKey(
      Schema.Array(InventoryDeletionSummaryItem),
    ),
  }).annotate({ identifier: "InventoryDeletionSummary" }),
);

export type InventoryDeletionSummary = {
  readonly TotalCount?: typeof Schema.Number.Type;
  readonly RemainingCount?: typeof Schema.Number.Type;
  readonly SummaryItems?: ReadonlyArray<InventoryDeletionSummaryItem>;
};

export const DescribeDocumentPermissionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountIds: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      AccountSharingInfoList: Schema.optionalKey(
        Schema.Array(AccountSharingInfo),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeDocumentPermissionResponse = {
  readonly AccountIds?: ReadonlyArray<AccountId>;
  readonly AccountSharingInfoList?: ReadonlyArray<AccountSharingInfo>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Policies: Schema.optionalKey(
        Schema.Array(GetResourcePoliciesResponseEntry),
      ),
    }),
);

export type GetResourcePoliciesResponse = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly Policies?: ReadonlyArray<GetResourcePoliciesResponseEntry>;
};

export const InstanceAssociationOutputLocation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      S3Location: Schema.optionalKey(S3OutputLocation),
    }).annotate({ identifier: "InstanceAssociationOutputLocation" }),
  );

export type InstanceAssociationOutputLocation = {
  readonly S3Location?: S3OutputLocation;
};

export const GetServiceSettingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServiceSetting: Schema.optionalKey(ServiceSetting),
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
  Schema.Struct({
    ResourceType: ResourceTypeForTagging,
    ResourceId: Schema.String,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
  }),
);

export type AddTagsToResourceRequest = {
  readonly ResourceType: ResourceTypeForTagging;
  readonly ResourceId: typeof Schema.String.Type;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateMaintenanceWindowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: MaintenanceWindowName,
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      StartDate: Schema.optionalKey(Schema.String),
      EndDate: Schema.optionalKey(Schema.String),
      Schedule: MaintenanceWindowSchedule,
      ScheduleTimezone: Schema.optionalKey(Schema.String),
      ScheduleOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
      Cutoff: Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
      AllowUnassociatedTargets: Schema.Boolean.annotate({ default: false }),
      ClientToken: Schema.optionalKey(ClientToken),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
    }),
);

export type CreateMaintenanceWindowRequest = {
  readonly Name: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly StartDate?: typeof Schema.String.Type;
  readonly EndDate?: typeof Schema.String.Type;
  readonly Schedule: MaintenanceWindowSchedule;
  readonly ScheduleTimezone?: typeof Schema.String.Type;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration: typeof Schema.Number.Type;
  readonly Cutoff: typeof Schema.Number.Type;
  readonly AllowUnassociatedTargets: typeof Schema.Boolean.Type;
  readonly ClientToken?: ClientToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagList: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceResult = {
  readonly TagList?: ReadonlyArray<Tag>;
};

export const PutParameterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: PSParameterName,
    Description: Schema.optionalKey(ParameterDescription),
    Value: Schema.String.annotate({ format: "password" }),
    Type: Schema.optionalKey(ParameterType),
    KeyId: Schema.optionalKey(ParameterKeyId),
    Overwrite: Schema.optionalKey(Schema.Boolean),
    AllowedPattern: Schema.optionalKey(AllowedPattern),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    Tier: Schema.optionalKey(ParameterTier),
    Policies: Schema.optionalKey(ParameterPolicies),
    DataType: Schema.optionalKey(ParameterDataType),
  }),
);

export type PutParameterRequest = {
  readonly Name: PSParameterName;
  readonly Description?: ParameterDescription;
  readonly Value: typeof Schema.String.Type;
  readonly Type?: ParameterType;
  readonly KeyId?: ParameterKeyId;
  readonly Overwrite?: typeof Schema.Boolean.Type;
  readonly AllowedPattern?: AllowedPattern;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Tier?: ParameterTier;
  readonly Policies?: ParameterPolicies;
  readonly DataType?: ParameterDataType;
};

export const Activation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivationId: Schema.optionalKey(ActivationId),
    Description: Schema.optionalKey(ActivationDescription),
    DefaultInstanceName: Schema.optionalKey(DefaultInstanceName),
    IamRole: Schema.optionalKey(IamRole),
    RegistrationLimit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    RegistrationsCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    ExpirationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Expired: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
  }).annotate({ identifier: "Activation" }),
);

export type Activation = {
  readonly ActivationId?: ActivationId;
  readonly Description?: ActivationDescription;
  readonly DefaultInstanceName?: DefaultInstanceName;
  readonly IamRole?: IamRole;
  readonly RegistrationLimit?: typeof Schema.Number.Type;
  readonly RegistrationsCount?: typeof Schema.Number.Type;
  readonly ExpirationDate?: typeof Schema.Number.Type;
  readonly Expired?: typeof Schema.Boolean.Type;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateActivationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(ActivationDescription),
    DefaultInstanceName: Schema.optionalKey(DefaultInstanceName),
    IamRole: IamRole,
    RegistrationLimit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    ExpirationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    RegistrationMetadata: Schema.optionalKey(
      Schema.Array(RegistrationMetadataItem),
    ),
  }),
);

export type CreateActivationRequest = {
  readonly Description?: ActivationDescription;
  readonly DefaultInstanceName?: DefaultInstanceName;
  readonly IamRole: IamRole;
  readonly RegistrationLimit?: typeof Schema.Number.Type;
  readonly ExpirationDate?: typeof Schema.Number.Type;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly RegistrationMetadata?: ReadonlyArray<RegistrationMetadataItem>;
};

export const DescribeMaintenanceWindowsForTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Targets: Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      ResourceType: MaintenanceWindowResourceType,
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowsForTargetRequest = {
  readonly Targets: ReadonlyArray<Target>;
  readonly ResourceType: MaintenanceWindowResourceType;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const RegisterTargetWithMaintenanceWindowRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      ResourceType: MaintenanceWindowResourceType,
      Targets: Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      OwnerInformation: Schema.optionalKey(OwnerInformation),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      ClientToken: Schema.optionalKey(ClientToken),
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
  Schema.Struct({
    Reason: String1to256,
    Targets: Schema.Array(Target).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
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
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      WindowTargetId: MaintenanceWindowTargetId,
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      OwnerInformation: Schema.optionalKey(OwnerInformation),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      Replace: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type UpdateMaintenanceWindowTargetRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTargetId: MaintenanceWindowTargetId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly OwnerInformation?: OwnerInformation;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly Replace?: typeof Schema.Boolean.Type;
};

export const UpdateMaintenanceWindowTargetResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      WindowTargetId: Schema.optionalKey(MaintenanceWindowTargetId),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      OwnerInformation: Schema.optionalKey(OwnerInformation),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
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
  Schema.Struct({
    WindowId: Schema.optionalKey(MaintenanceWindowId),
    WindowTargetId: Schema.optionalKey(MaintenanceWindowTargetId),
    ResourceType: Schema.optionalKey(MaintenanceWindowResourceType),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    OwnerInformation: Schema.optionalKey(OwnerInformation),
    Name: Schema.optionalKey(MaintenanceWindowName),
    Description: Schema.optionalKey(MaintenanceWindowDescription),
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
  Schema.Struct({
    Name: Schema.optionalKey(DocumentARN),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DisplayName: Schema.optionalKey(DocumentDisplayName),
    Owner: Schema.optionalKey(Schema.String),
    VersionName: Schema.optionalKey(DocumentVersionName),
    PlatformTypes: Schema.optionalKey(Schema.Array(PlatformType)),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    DocumentType: Schema.optionalKey(DocumentType),
    SchemaVersion: Schema.optionalKey(DocumentSchemaVersion),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
    TargetType: Schema.optionalKey(TargetType),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    Requires: Schema.optionalKey(
      Schema.Array(DocumentRequires).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ReviewStatus: Schema.optionalKey(ReviewStatus),
    Author: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DocumentIdentifier" }),
);

export type DocumentIdentifier = {
  readonly Name?: DocumentARN;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly DisplayName?: DocumentDisplayName;
  readonly Owner?: typeof Schema.String.Type;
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
  readonly Author?: typeof Schema.String.Type;
};

export const CreateDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Content: DocumentContent,
    Requires: Schema.optionalKey(
      Schema.Array(DocumentRequires).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Attachments: Schema.optionalKey(
      Schema.Array(AttachmentsSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    Name: DocumentName,
    DisplayName: Schema.optionalKey(DocumentDisplayName),
    VersionName: Schema.optionalKey(DocumentVersionName),
    DocumentType: Schema.optionalKey(DocumentType),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
    TargetType: Schema.optionalKey(TargetType),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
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
};

export const UpdateDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Content: DocumentContent,
    Attachments: Schema.optionalKey(
      Schema.Array(AttachmentsSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    Name: DocumentName,
    DisplayName: Schema.optionalKey(DocumentDisplayName),
    VersionName: Schema.optionalKey(DocumentVersionName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
    TargetType: Schema.optionalKey(TargetType),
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
};

export const DescribeActivationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(DescribeActivationsFilter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeActivationsRequest = {
  readonly Filters?: ReadonlyArray<DescribeActivationsFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeAssociationExecutionTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: AssociationId,
      ExecutionId: AssociationExecutionId,
      Filters: Schema.optionalKey(
        Schema.Array(AssociationExecutionTargetsFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAssociationExecutionTargetsRequest = {
  readonly AssociationId: AssociationId;
  readonly ExecutionId: AssociationExecutionId;
  readonly Filters?: ReadonlyArray<AssociationExecutionTargetsFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeAssociationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationId: AssociationId,
      Filters: Schema.optionalKey(
        Schema.Array(AssociationExecutionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAssociationExecutionsRequest = {
  readonly AssociationId: AssociationId;
  readonly Filters?: ReadonlyArray<AssociationExecutionFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeAutomationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Filters: Schema.optionalKey(
        Schema.Array(AutomationExecutionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAutomationExecutionsRequest = {
  readonly Filters?: ReadonlyArray<AutomationExecutionFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeAutomationStepExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomationExecutionId: AutomationExecutionId,
      Filters: Schema.optionalKey(
        Schema.Array(StepExecutionFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(6).annotate({
            expected: "a value with a length of at most 6",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      ReverseOrder: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type DescribeAutomationStepExecutionsRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
  readonly Filters?: ReadonlyArray<StepExecutionFilter>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly ReverseOrder?: typeof Schema.Boolean.Type;
};

export const DescribeAvailablePatchesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Filters: Schema.optionalKey(
        Schema.Array(PatchOrchestratorFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeAvailablePatchesRequest = {
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePatchesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceId: InstanceId,
      Filters: Schema.optionalKey(
        Schema.Array(PatchOrchestratorFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type DescribeInstancePatchesRequest = {
  readonly InstanceId: InstanceId;
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const DescribeMaintenanceWindowScheduleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      ResourceType: Schema.optionalKey(MaintenanceWindowResourceType),
      Filters: Schema.optionalKey(
        Schema.Array(PatchOrchestratorFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowScheduleRequest = {
  readonly WindowId?: MaintenanceWindowId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ResourceType?: MaintenanceWindowResourceType;
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribePatchBaselinesRequest = DescribeAvailablePatchesRequest;

export type DescribePatchBaselinesRequest = {
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribePatchGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      Schema.Array(PatchOrchestratorFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribePatchGroupsRequest = {
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly Filters?: ReadonlyArray<PatchOrchestratorFilter>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstanceInformationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceInformationFilterList: Schema.optionalKey(
        Schema.Array(InstanceInformationFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        ),
      ),
      Filters: Schema.optionalKey(
        Schema.Array(InstanceInformationStringFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstanceInformationRequest = {
  readonly InstanceInformationFilterList?: ReadonlyArray<InstanceInformationFilter>;
  readonly Filters?: ReadonlyArray<InstanceInformationStringFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePatchStatesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstancePatchStates: Schema.optionalKey(Schema.Array(InstancePatchState)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstancePatchStatesResult = {
  readonly InstancePatchStates?: ReadonlyArray<InstancePatchState>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePatchStatesForPatchGroupResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstancePatchStates: Schema.optionalKey(
        Schema.Array(InstancePatchState).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstancePatchStatesForPatchGroupResult = {
  readonly InstancePatchStates?: ReadonlyArray<InstancePatchState>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePatchStatesForPatchGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PatchGroup: PatchGroup,
      Filters: Schema.optionalKey(
        Schema.Array(InstancePatchStateFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(4).annotate({
            expected: "a value with a length of at most 4",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeInstancePatchStatesForPatchGroupRequest = {
  readonly PatchGroup: PatchGroup;
  readonly Filters?: ReadonlyArray<InstancePatchStateFilter>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const DescribeInstancePatchesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Patches: Schema.optionalKey(Schema.Array(PatchComplianceData)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeInstancePatchesResult = {
  readonly Patches?: ReadonlyArray<PatchComplianceData>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePropertiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstancePropertyFilterList: Schema.optionalKey(
        Schema.Array(InstancePropertyFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(40).annotate({
            expected: "a value with a length of at most 40",
          }),
        ),
      ),
      FiltersWithOperator: Schema.optionalKey(
        Schema.Array(InstancePropertyStringFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(40).annotate({
            expected: "a value with a length of at most 40",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstancePropertiesRequest = {
  readonly InstancePropertyFilterList?: ReadonlyArray<InstancePropertyFilter>;
  readonly FiltersWithOperator?: ReadonlyArray<InstancePropertyStringFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowExecutionTaskInvocationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
      TaskId: MaintenanceWindowExecutionTaskId,
      Filters: Schema.optionalKey(
        Schema.Array(MaintenanceWindowFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTaskInvocationsRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
  readonly TaskId: MaintenanceWindowExecutionTaskId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowExecutionTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: MaintenanceWindowExecutionId,
      Filters: Schema.optionalKey(
        Schema.Array(MaintenanceWindowFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTasksRequest = {
  readonly WindowExecutionId: MaintenanceWindowExecutionId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      Filters: Schema.optionalKey(
        Schema.Array(MaintenanceWindowFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowExecutionsRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowTargetsRequest =
  DescribeMaintenanceWindowExecutionsRequest;

export type DescribeMaintenanceWindowTargetsRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowTasksRequest =
  DescribeMaintenanceWindowExecutionsRequest;

export type DescribeMaintenanceWindowTasksRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Filters: Schema.optionalKey(
        Schema.Array(MaintenanceWindowFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowsRequest = {
  readonly Filters?: ReadonlyArray<MaintenanceWindowFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeOpsItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItemFilters: Schema.optionalKey(Schema.Array(OpsItemFilter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeOpsItemsRequest = {
  readonly OpsItemFilters?: ReadonlyArray<OpsItemFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(ParametersFilter)),
    ParameterFilters: Schema.optionalKey(Schema.Array(ParameterStringFilter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    Shared: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DescribeParametersRequest = {
  readonly Filters?: ReadonlyArray<ParametersFilter>;
  readonly ParameterFilters?: ReadonlyArray<ParameterStringFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
  readonly Shared?: typeof Schema.Boolean.Type;
};

export const GetParametersByPathRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PSParameterName,
    Recursive: Schema.optionalKey(Schema.Boolean),
    ParameterFilters: Schema.optionalKey(Schema.Array(ParameterStringFilter)),
    WithDecryption: Schema.optionalKey(Schema.Boolean),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetParametersByPathRequest = {
  readonly Path: PSParameterName;
  readonly Recursive?: typeof Schema.Boolean.Type;
  readonly ParameterFilters?: ReadonlyArray<ParameterStringFilter>;
  readonly WithDecryption?: typeof Schema.Boolean.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeParametersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parameters: Schema.optionalKey(Schema.Array(ParameterMetadata)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeParametersResult = {
  readonly Parameters?: ReadonlyArray<ParameterMetadata>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetParameterHistoryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parameters: Schema.optionalKey(Schema.Array(ParameterHistory)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetParameterHistoryResult = {
  readonly Parameters?: ReadonlyArray<ParameterHistory>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribePatchPropertiesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Properties: Schema.optionalKey(Schema.Array(PatchPropertyEntry)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribePatchPropertiesResult = {
  readonly Properties?: ReadonlyArray<PatchPropertyEntry>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListInventoryEntriesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: Schema.optionalKey(InventoryItemTypeName),
    InstanceId: Schema.optionalKey(InstanceId),
    SchemaVersion: Schema.optionalKey(InventoryItemSchemaVersion),
    CaptureTime: Schema.optionalKey(InventoryItemCaptureTime),
    Entries: Schema.optionalKey(
      Schema.Array(InventoryItemEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListInventoryEntriesResult = {
  readonly TypeName?: InventoryItemTypeName;
  readonly InstanceId?: InstanceId;
  readonly SchemaVersion?: InventoryItemSchemaVersion;
  readonly CaptureTime?: InventoryItemCaptureTime;
  readonly Entries?: ReadonlyArray<InventoryItemEntry>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const InventoryResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: InventoryItemTypeName,
    SchemaVersion: InventoryItemSchemaVersion,
    CaptureTime: Schema.optionalKey(InventoryItemCaptureTime),
    ContentHash: Schema.optionalKey(InventoryItemContentHash),
    Content: Schema.Array(InventoryItemEntry).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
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
  Schema.Struct({
    Summary: Schema.optionalKey(
      Schema.Array(NodeSummary).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListNodesSummaryResult = {
  readonly Summary?: ReadonlyArray<NodeSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ComplianceItemEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    Title: Schema.optionalKey(ComplianceItemTitle),
    Severity: ComplianceSeverity,
    Status: ComplianceStatus,
    Details: Schema.optionalKey(ComplianceItemDetails),
  }).annotate({ identifier: "ComplianceItemEntry" }),
);

export type ComplianceItemEntry = {
  readonly Id?: typeof Schema.String.Type;
  readonly Title?: ComplianceItemTitle;
  readonly Severity: ComplianceSeverity;
  readonly Status: ComplianceStatus;
  readonly Details?: ComplianceItemDetails;
};

export const InventoryItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: InventoryItemTypeName,
    SchemaVersion: InventoryItemSchemaVersion,
    CaptureTime: InventoryItemCaptureTime,
    ContentHash: Schema.optionalKey(InventoryItemContentHash),
    Content: Schema.optionalKey(
      Schema.Array(InventoryItemEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
    ),
    Context: Schema.optionalKey(InventoryItemContentContext),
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
  Schema.Struct({
    CaptureTime: Schema.optionalKey(OpsEntityItemCaptureTime),
    Content: Schema.optionalKey(
      Schema.Array(OpsEntityItemEntry).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
    ),
  }).annotate({ identifier: "OpsEntityItem" }),
);

export type OpsEntityItem = {
  readonly CaptureTime?: OpsEntityItemCaptureTime;
  readonly Content?: ReadonlyArray<OpsEntityItemEntry>;
};

export const DescribeSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    State: SessionState,
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      Schema.Array(SessionFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
    ),
  }),
);

export type DescribeSessionsRequest = {
  readonly State: SessionState;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
  readonly Filters?: ReadonlyArray<SessionFilter>;
};

export const GetAccessTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Credentials: Schema.optionalKey(Credentials),
    AccessRequestStatus: Schema.optionalKey(AccessRequestStatus),
  }),
);

export type GetAccessTokenResponse = {
  readonly Credentials?: Credentials;
  readonly AccessRequestStatus?: AccessRequestStatus;
};

export const GetCommandInvocationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CommandId: Schema.optionalKey(CommandId),
    InstanceId: Schema.optionalKey(InstanceId),
    Comment: Schema.optionalKey(Comment),
    DocumentName: Schema.optionalKey(DocumentName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    PluginName: Schema.optionalKey(CommandPluginName),
    ResponseCode: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ExecutionStartDateTime: Schema.optionalKey(StringDateTime),
    ExecutionElapsedTime: Schema.optionalKey(StringDateTime),
    ExecutionEndDateTime: Schema.optionalKey(StringDateTime),
    Status: Schema.optionalKey(CommandInvocationStatus),
    StatusDetails: Schema.optionalKey(StatusDetails),
    StandardOutputContent: Schema.optionalKey(StandardOutputContent),
    StandardOutputUrl: Schema.optionalKey(Schema.String),
    StandardErrorContent: Schema.optionalKey(StandardErrorContent),
    StandardErrorUrl: Schema.optionalKey(Schema.String),
    CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  }),
);

export type GetCommandInvocationResult = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly Comment?: Comment;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly PluginName?: CommandPluginName;
  readonly ResponseCode?: typeof Schema.Number.Type;
  readonly ExecutionStartDateTime?: StringDateTime;
  readonly ExecutionElapsedTime?: StringDateTime;
  readonly ExecutionEndDateTime?: StringDateTime;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: StatusDetails;
  readonly StandardOutputContent?: StandardOutputContent;
  readonly StandardOutputUrl?: typeof Schema.String.Type;
  readonly StandardErrorContent?: StandardErrorContent;
  readonly StandardErrorUrl?: typeof Schema.String.Type;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const GetDocumentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DocumentARN),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DisplayName: Schema.optionalKey(DocumentDisplayName),
    VersionName: Schema.optionalKey(DocumentVersionName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    Status: Schema.optionalKey(DocumentStatus),
    StatusInformation: Schema.optionalKey(Schema.String),
    Content: Schema.optionalKey(DocumentContent),
    DocumentType: Schema.optionalKey(DocumentType),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
    Requires: Schema.optionalKey(
      Schema.Array(DocumentRequires).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    AttachmentsContent: Schema.optionalKey(Schema.Array(AttachmentContent)),
    ReviewStatus: Schema.optionalKey(ReviewStatus),
  }),
);

export type GetDocumentResult = {
  readonly Name?: DocumentARN;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly DisplayName?: DocumentDisplayName;
  readonly VersionName?: DocumentVersionName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: typeof Schema.String.Type;
  readonly Content?: DocumentContent;
  readonly DocumentType?: DocumentType;
  readonly DocumentFormat?: DocumentFormat;
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly AttachmentsContent?: ReadonlyArray<AttachmentContent>;
  readonly ReviewStatus?: ReviewStatus;
};

export const ListInventoryEntriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceId: InstanceId,
      TypeName: InventoryItemTypeName,
      Filters: Schema.optionalKey(
        Schema.Array(InventoryFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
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
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const InventoryGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: InventoryGroupName,
    Filters: Schema.Array(InventoryFilter).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "InventoryGroup" }),
);

export type InventoryGroup = {
  readonly Name: InventoryGroupName;
  readonly Filters: ReadonlyArray<InventoryFilter>;
};

export const AlarmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IgnorePollAlarmFailure: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Alarms: Schema.Array(Alarm).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  }).annotate({ identifier: "AlarmConfiguration" }),
);

export type AlarmConfiguration = {
  readonly IgnorePollAlarmFailure?: typeof Schema.Boolean.Type;
  readonly Alarms: ReadonlyArray<Alarm>;
};

export const GetParameterResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parameter: Schema.optionalKey(Parameter),
  }),
);

export type GetParameterResult = {
  readonly Parameter?: Parameter;
};

export const GetParametersResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parameters: Schema.optionalKey(Schema.Array(Parameter)),
    InvalidParameters: Schema.optionalKey(
      Schema.Array(PSParameterName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }),
);

export type GetParametersResult = {
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly InvalidParameters?: ReadonlyArray<PSParameterName>;
};

export const GetParametersByPathResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Parameters: Schema.optionalKey(Schema.Array(Parameter)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetParametersByPathResult = {
  readonly Parameters?: ReadonlyArray<Parameter>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListAssociationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationFilterList: Schema.optionalKey(
      Schema.Array(AssociationFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAssociationsRequest = {
  readonly AssociationFilterList?: ReadonlyArray<AssociationFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListCloudConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      Schema.Array(CloudConnectorFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
  }),
);

export type ListCloudConnectorsRequest = {
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
  readonly Filters?: ReadonlyArray<CloudConnectorFilter>;
};

export const ListCommandInvocationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CommandId: Schema.optionalKey(CommandId),
      InstanceId: Schema.optionalKey(InstanceId),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(
        Schema.Array(CommandFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      Details: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    }),
);

export type ListCommandInvocationsRequest = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
  readonly Filters?: ReadonlyArray<CommandFilter>;
  readonly Details?: typeof Schema.Boolean.Type;
};

export const ListCommandsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CommandId: Schema.optionalKey(CommandId),
    InstanceId: Schema.optionalKey(InstanceId),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      Schema.Array(CommandFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }),
);

export type ListCommandsRequest = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
  readonly Filters?: ReadonlyArray<CommandFilter>;
};

export const ListComplianceItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(ComplianceStringFilter)),
    ResourceIds: Schema.optionalKey(
      Schema.Array(ComplianceResourceId).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ResourceTypes: Schema.optionalKey(
      Schema.Array(ComplianceResourceType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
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
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListComplianceSummariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(ComplianceStringFilter)),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type ListComplianceSummariesRequest = {
  readonly Filters?: ReadonlyArray<ComplianceStringFilter>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListResourceComplianceSummariesRequest =
  ListComplianceSummariesRequest;

export type ListResourceComplianceSummariesRequest = {
  readonly Filters?: ReadonlyArray<ComplianceStringFilter>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListDocumentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DocumentFilterList: Schema.optionalKey(
      Schema.Array(DocumentFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      Schema.Array(DocumentKeyValuesFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDocumentsRequest = {
  readonly DocumentFilterList?: ReadonlyArray<DocumentFilter>;
  readonly Filters?: ReadonlyArray<DocumentKeyValuesFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListNodesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SyncName: Schema.optionalKey(ResourceDataSyncName),
    Filters: Schema.optionalKey(
      Schema.Array(NodeFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListNodesRequest = {
  readonly SyncName?: ResourceDataSyncName;
  readonly Filters?: ReadonlyArray<NodeFilter>;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListNodesSummaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SyncName: Schema.optionalKey(ResourceDataSyncName),
    Filters: Schema.optionalKey(
      Schema.Array(NodeFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    Aggregators: Schema.Array(NodeAggregator).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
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
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListOpsItemEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(Schema.Array(OpsItemEventFilter)),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListOpsItemEventsRequest = {
  readonly Filters?: ReadonlyArray<OpsItemEventFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListOpsItemEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    Summaries: Schema.optionalKey(Schema.Array(OpsItemEventSummary)),
  }),
);

export type ListOpsItemEventsResponse = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly Summaries?: ReadonlyArray<OpsItemEventSummary>;
};

export const ListOpsItemRelatedItemsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      Summaries: Schema.optionalKey(Schema.Array(OpsItemRelatedItemSummary)),
    }),
);

export type ListOpsItemRelatedItemsResponse = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly Summaries?: ReadonlyArray<OpsItemRelatedItemSummary>;
};

export const ListOpsItemRelatedItemsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OpsItemId: Schema.optionalKey(OpsItemId),
      Filters: Schema.optionalKey(Schema.Array(OpsItemRelatedItemsFilter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListOpsItemRelatedItemsRequest = {
  readonly OpsItemId?: OpsItemId;
  readonly Filters?: ReadonlyArray<OpsItemRelatedItemsFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(
      Schema.Array(OpsMetadataFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListOpsMetadataRequest = {
  readonly Filters?: ReadonlyArray<OpsMetadataFilter>;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ComplianceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceType: Schema.optionalKey(ComplianceTypeName),
    ResourceType: Schema.optionalKey(ComplianceResourceType),
    ResourceId: Schema.optionalKey(ComplianceResourceId),
    Id: Schema.optionalKey(Schema.String),
    Title: Schema.optionalKey(ComplianceItemTitle),
    Status: Schema.optionalKey(ComplianceStatus),
    Severity: Schema.optionalKey(ComplianceSeverity),
    ExecutionSummary: Schema.optionalKey(ComplianceExecutionSummary),
    Details: Schema.optionalKey(ComplianceItemDetails),
  }).annotate({ identifier: "ComplianceItem" }),
);

export type ComplianceItem = {
  readonly ComplianceType?: ComplianceTypeName;
  readonly ResourceType?: ComplianceResourceType;
  readonly ResourceId?: ComplianceResourceId;
  readonly Id?: typeof Schema.String.Type;
  readonly Title?: ComplianceItemTitle;
  readonly Status?: ComplianceStatus;
  readonly Severity?: ComplianceSeverity;
  readonly ExecutionSummary?: ComplianceExecutionSummary;
  readonly Details?: ComplianceItemDetails;
};

export const SendAutomationSignalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomationExecutionId: AutomationExecutionId,
      SignalType: SignalType,
      Payload: Schema.optionalKey(AutomationParameterMap),
    }),
);

export type SendAutomationSignalRequest = {
  readonly AutomationExecutionId: AutomationExecutionId;
  readonly SignalType: SignalType;
  readonly Payload?: AutomationParameterMap;
};

export const FailureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailureStage: Schema.optionalKey(Schema.String),
    FailureType: Schema.optionalKey(Schema.String),
    Details: Schema.optionalKey(AutomationParameterMap),
  }).annotate({ identifier: "FailureDetails" }),
);

export type FailureDetails = {
  readonly FailureStage?: typeof Schema.String.Type;
  readonly FailureType?: typeof Schema.String.Type;
  readonly Details?: AutomationParameterMap;
};

export const MaintenanceWindowAutomationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      Parameters: Schema.optionalKey(AutomationParameterMap),
    }).annotate({ identifier: "MaintenanceWindowAutomationParameters" }),
  );

export type MaintenanceWindowAutomationParameters = {
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: AutomationParameterMap;
};

export const MaintenanceWindowRunCommandParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Comment: Schema.optionalKey(Comment),
      CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
      DocumentHash: Schema.optionalKey(DocumentHash),
      DocumentHashType: Schema.optionalKey(DocumentHashType),
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      NotificationConfig: Schema.optionalKey(NotificationConfig),
      OutputS3BucketName: Schema.optionalKey(S3BucketName),
      OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
      Parameters: Schema.optionalKey(Parameters),
      ServiceRoleArn: Schema.optionalKey(Schema.String),
      TimeoutSeconds: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
          Schema.isLessThanOrEqualTo(2592000).annotate({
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
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly TimeoutSeconds?: typeof Schema.Number.Type;
};

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Target: SessionTarget,
    DocumentName: Schema.optionalKey(DocumentARN),
    Reason: Schema.optionalKey(SessionReason),
    Parameters: Schema.optionalKey(SessionManagerParameters),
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
    Schema.Struct({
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
  Schema.Struct({
    Name: Schema.optionalKey(DocumentARN),
    InstanceId: Schema.optionalKey(InstanceId),
    AssociationId: Schema.optionalKey(AssociationId),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    LastExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Overview: Schema.optionalKey(AssociationOverview),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    AssociationName: Schema.optionalKey(AssociationName),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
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
  readonly LastExecutionDate?: typeof Schema.Number.Type;
  readonly Overview?: AssociationOverview;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly AssociationName?: AssociationName;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
};

export const DocumentDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Sha1: Schema.optionalKey(Schema.String),
    Hash: Schema.optionalKey(DocumentHash),
    HashType: Schema.optionalKey(DocumentHashType),
    Name: Schema.optionalKey(DocumentARN),
    DisplayName: Schema.optionalKey(DocumentDisplayName),
    VersionName: Schema.optionalKey(DocumentVersionName),
    Owner: Schema.optionalKey(Schema.String),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(DocumentStatus),
    StatusInformation: Schema.optionalKey(Schema.String),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    Description: Schema.optionalKey(Schema.String),
    Parameters: Schema.optionalKey(Schema.Array(DocumentParameter)),
    PlatformTypes: Schema.optionalKey(Schema.Array(PlatformType)),
    DocumentType: Schema.optionalKey(DocumentType),
    SchemaVersion: Schema.optionalKey(DocumentSchemaVersion),
    LatestVersion: Schema.optionalKey(DocumentVersion),
    DefaultVersion: Schema.optionalKey(DocumentVersion),
    DocumentFormat: Schema.optionalKey(DocumentFormat),
    TargetType: Schema.optionalKey(TargetType),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    AttachmentsInformation: Schema.optionalKey(
      Schema.Array(AttachmentInformation),
    ),
    Requires: Schema.optionalKey(
      Schema.Array(DocumentRequires).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Author: Schema.optionalKey(Schema.String),
    ReviewInformation: Schema.optionalKey(
      Schema.Array(ReviewInformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ApprovedVersion: Schema.optionalKey(DocumentVersion),
    PendingReviewVersion: Schema.optionalKey(DocumentVersion),
    ReviewStatus: Schema.optionalKey(ReviewStatus),
    Category: Schema.optionalKey(
      Schema.Array(Category).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
    CategoryEnum: Schema.optionalKey(
      Schema.Array(Category).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
    ),
  }).annotate({ identifier: "DocumentDescription" }),
);

export type DocumentDescription = {
  readonly Sha1?: typeof Schema.String.Type;
  readonly Hash?: DocumentHash;
  readonly HashType?: DocumentHashType;
  readonly Name?: DocumentARN;
  readonly DisplayName?: DocumentDisplayName;
  readonly VersionName?: DocumentVersionName;
  readonly Owner?: typeof Schema.String.Type;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly Status?: DocumentStatus;
  readonly StatusInformation?: typeof Schema.String.Type;
  readonly DocumentVersion?: DocumentVersion;
  readonly Description?: typeof Schema.String.Type;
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
  readonly Author?: typeof Schema.String.Type;
  readonly ReviewInformation?: ReadonlyArray<ReviewInformation>;
  readonly ApprovedVersion?: DocumentVersion;
  readonly PendingReviewVersion?: DocumentVersion;
  readonly ReviewStatus?: ReviewStatus;
  readonly Category?: ReadonlyArray<Category>;
  readonly CategoryEnum?: ReadonlyArray<Category>;
};

export const OpsItemOperationalData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, OpsItemDataValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "OpsItemOperationalData",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsItemOperationalData = Readonly<
  Record<typeof Schema.String.Type, OpsItemDataValue>
>;

export const MetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MetadataValue).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataMap = Readonly<
  Record<typeof Schema.String.Type, MetadataValue>
>;

export const PatchFilterGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PatchFilters: Schema.Array(PatchFilter).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(4).annotate({
        expected: "a value with a length of at most 4",
      }),
    ),
  }).annotate({ identifier: "PatchFilterGroup" }),
);

export type PatchFilterGroup = {
  readonly PatchFilters: ReadonlyArray<PatchFilter>;
};

export const ResourceDataSyncS3Destination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BucketName: ResourceDataSyncS3BucketName,
      Prefix: Schema.optionalKey(ResourceDataSyncS3Prefix),
      SyncFormat: ResourceDataSyncS3Format,
      Region: ResourceDataSyncS3Region,
      AWSKMSKeyARN: Schema.optionalKey(ResourceDataSyncAWSKMSKeyARN),
      DestinationDataSharing: Schema.optionalKey(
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
  Schema.Struct({
    AssociationId: Schema.optionalKey(AssociationId),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
    ExecutionId: Schema.optionalKey(AssociationExecutionId),
    ResourceId: Schema.optionalKey(AssociationResourceId),
    ResourceType: Schema.optionalKey(AssociationResourceType),
    Status: Schema.optionalKey(Schema.String),
    DetailedStatus: Schema.optionalKey(Schema.String),
    LastExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OutputSource: Schema.optionalKey(OutputSource),
  }).annotate({ identifier: "AssociationExecutionTarget" }),
);

export type AssociationExecutionTarget = {
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly ExecutionId?: AssociationExecutionId;
  readonly ResourceId?: AssociationResourceId;
  readonly ResourceType?: AssociationResourceType;
  readonly Status?: typeof Schema.String.Type;
  readonly DetailedStatus?: typeof Schema.String.Type;
  readonly LastExecutionDate?: typeof Schema.Number.Type;
  readonly OutputSource?: OutputSource;
};

export const EffectivePatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Patch: Schema.optionalKey(Patch),
    PatchStatus: Schema.optionalKey(PatchStatus),
  }).annotate({ identifier: "EffectivePatch" }),
);

export type EffectivePatch = {
  readonly Patch?: Patch;
  readonly PatchStatus?: PatchStatus;
};

export const InstanceAssociationStatusInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AssociationId: Schema.optionalKey(AssociationId),
      Name: Schema.optionalKey(DocumentARN),
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      AssociationVersion: Schema.optionalKey(AssociationVersion),
      InstanceId: Schema.optionalKey(InstanceId),
      ExecutionDate: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(Schema.String),
      DetailedStatus: Schema.optionalKey(Schema.String),
      ExecutionSummary: Schema.optionalKey(InstanceAssociationExecutionSummary),
      ErrorCode: Schema.optionalKey(AgentErrorCode),
      OutputUrl: Schema.optionalKey(InstanceAssociationOutputUrl),
      AssociationName: Schema.optionalKey(AssociationName),
    }).annotate({ identifier: "InstanceAssociationStatusInfo" }),
);

export type InstanceAssociationStatusInfo = {
  readonly AssociationId?: AssociationId;
  readonly Name?: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly AssociationVersion?: AssociationVersion;
  readonly InstanceId?: InstanceId;
  readonly ExecutionDate?: typeof Schema.Number.Type;
  readonly Status?: typeof Schema.String.Type;
  readonly DetailedStatus?: typeof Schema.String.Type;
  readonly ExecutionSummary?: InstanceAssociationExecutionSummary;
  readonly ErrorCode?: AgentErrorCode;
  readonly OutputUrl?: InstanceAssociationOutputUrl;
  readonly AssociationName?: AssociationName;
};

export const InstanceInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceId: Schema.optionalKey(InstanceId),
    PingStatus: Schema.optionalKey(PingStatus),
    LastPingDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AgentVersion: Schema.optionalKey(Version),
    IsLatestVersion: Schema.optionalKey(Schema.Boolean),
    PlatformType: Schema.optionalKey(PlatformType),
    PlatformName: Schema.optionalKey(Schema.String),
    PlatformVersion: Schema.optionalKey(Schema.String),
    ActivationId: Schema.optionalKey(ActivationId),
    IamRole: Schema.optionalKey(IamRole),
    RegistrationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceType: Schema.optionalKey(ResourceType),
    Name: Schema.optionalKey(Schema.String),
    IPAddress: Schema.optionalKey(IPAddress),
    ComputerName: Schema.optionalKey(ComputerName),
    AssociationStatus: Schema.optionalKey(Schema.String),
    LastAssociationExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastSuccessfulAssociationExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AssociationOverview: Schema.optionalKey(
      InstanceAggregatedAssociationOverview,
    ),
    SourceId: Schema.optionalKey(SourceId),
    SourceType: Schema.optionalKey(SourceType),
    SourceLocation: Schema.optionalKey(SourceLocation),
  }).annotate({ identifier: "InstanceInformation" }),
);

export type InstanceInformation = {
  readonly InstanceId?: InstanceId;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: typeof Schema.Number.Type;
  readonly AgentVersion?: Version;
  readonly IsLatestVersion?: typeof Schema.Boolean.Type;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: typeof Schema.String.Type;
  readonly PlatformVersion?: typeof Schema.String.Type;
  readonly ActivationId?: ActivationId;
  readonly IamRole?: IamRole;
  readonly RegistrationDate?: typeof Schema.Number.Type;
  readonly ResourceType?: ResourceType;
  readonly Name?: typeof Schema.String.Type;
  readonly IPAddress?: IPAddress;
  readonly ComputerName?: ComputerName;
  readonly AssociationStatus?: typeof Schema.String.Type;
  readonly LastAssociationExecutionDate?: typeof Schema.Number.Type;
  readonly LastSuccessfulAssociationExecutionDate?: typeof Schema.Number.Type;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: SourceId;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: SourceLocation;
};

export const InstanceProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(InstanceName),
    InstanceId: Schema.optionalKey(InstanceId),
    InstanceType: Schema.optionalKey(InstanceType),
    InstanceRole: Schema.optionalKey(InstanceRole),
    KeyName: Schema.optionalKey(KeyName),
    InstanceState: Schema.optionalKey(InstanceState),
    Architecture: Schema.optionalKey(Architecture),
    IPAddress: Schema.optionalKey(IPAddress),
    LaunchTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PingStatus: Schema.optionalKey(PingStatus),
    LastPingDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AgentVersion: Schema.optionalKey(Version),
    PlatformType: Schema.optionalKey(PlatformType),
    PlatformName: Schema.optionalKey(PlatformName),
    PlatformVersion: Schema.optionalKey(PlatformVersion),
    ActivationId: Schema.optionalKey(ActivationId),
    IamRole: Schema.optionalKey(IamRole),
    RegistrationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceType: Schema.optionalKey(Schema.String),
    ComputerName: Schema.optionalKey(ComputerName),
    AssociationStatus: Schema.optionalKey(Schema.String),
    LastAssociationExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastSuccessfulAssociationExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AssociationOverview: Schema.optionalKey(
      InstanceAggregatedAssociationOverview,
    ),
    SourceId: Schema.optionalKey(SourceId),
    SourceType: Schema.optionalKey(SourceType),
    SourceLocation: Schema.optionalKey(SourceLocation),
    AvailabilityZone: Schema.optionalKey(AvailabilityZone),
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
  readonly LaunchTime?: typeof Schema.Number.Type;
  readonly PingStatus?: PingStatus;
  readonly LastPingDateTime?: typeof Schema.Number.Type;
  readonly AgentVersion?: Version;
  readonly PlatformType?: PlatformType;
  readonly PlatformName?: PlatformName;
  readonly PlatformVersion?: PlatformVersion;
  readonly ActivationId?: ActivationId;
  readonly IamRole?: IamRole;
  readonly RegistrationDate?: typeof Schema.Number.Type;
  readonly ResourceType?: typeof Schema.String.Type;
  readonly ComputerName?: ComputerName;
  readonly AssociationStatus?: typeof Schema.String.Type;
  readonly LastAssociationExecutionDate?: typeof Schema.Number.Type;
  readonly LastSuccessfulAssociationExecutionDate?: typeof Schema.Number.Type;
  readonly AssociationOverview?: InstanceAggregatedAssociationOverview;
  readonly SourceId?: SourceId;
  readonly SourceType?: SourceType;
  readonly SourceLocation?: SourceLocation;
  readonly AvailabilityZone?: AvailabilityZone;
};

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SessionId: Schema.optionalKey(SessionId),
    Target: Schema.optionalKey(SessionTarget),
    Status: Schema.optionalKey(SessionStatus),
    StartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DocumentName: Schema.optionalKey(DocumentName),
    Owner: Schema.optionalKey(SessionOwner),
    Reason: Schema.optionalKey(SessionReason),
    Details: Schema.optionalKey(SessionDetails),
    OutputUrl: Schema.optionalKey(SessionManagerOutputUrl),
    MaxSessionDuration: Schema.optionalKey(MaxSessionDuration),
    AccessType: Schema.optionalKey(AccessType),
  }).annotate({ identifier: "Session" }),
);

export type Session = {
  readonly SessionId?: SessionId;
  readonly Target?: SessionTarget;
  readonly Status?: SessionStatus;
  readonly StartDate?: typeof Schema.Number.Type;
  readonly EndDate?: typeof Schema.Number.Type;
  readonly DocumentName?: DocumentName;
  readonly Owner?: SessionOwner;
  readonly Reason?: SessionReason;
  readonly Details?: SessionDetails;
  readonly OutputUrl?: SessionManagerOutputUrl;
  readonly MaxSessionDuration?: MaxSessionDuration;
  readonly AccessType?: AccessType;
};

export const ExecutionPreview = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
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
  Schema.Struct({
    TypeName: InventoryItemTypeName,
    Version: Schema.optionalKey(InventoryItemSchemaVersion),
    Attributes: Schema.Array(InventoryItemAttribute).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
    DisplayName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "InventoryItemSchema" }),
);

export type InventoryItemSchema = {
  readonly TypeName: InventoryItemTypeName;
  readonly Version?: InventoryItemSchemaVersion;
  readonly Attributes: ReadonlyArray<InventoryItemAttribute>;
  readonly DisplayName?: typeof Schema.String.Type;
};

export const MaintenanceWindowTaskParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, MaintenanceWindowTaskParameterValueExpression)
      .annotate({ format: "password" })
      .check(
        Schema.isPropertyNames(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
        ).annotate({
          identifier: "MaintenanceWindowTaskParameters",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type MaintenanceWindowTaskParameters = Readonly<
  Record<
    typeof Schema.String.Type,
    MaintenanceWindowTaskParameterValueExpression
  >
>;

export const OpsAggregator: Schema.Codec<OpsAggregator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregatorType: Schema.optionalKey(OpsAggregatorType),
      TypeName: Schema.optionalKey(OpsDataTypeName),
      AttributeName: Schema.optionalKey(OpsDataAttributeName),
      Values: Schema.optionalKey(OpsAggregatorValueMap),
      Filters: Schema.optionalKey(
        Schema.Array(OpsFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      Aggregators: Schema.optionalKey(
        Schema.Array(
          Schema.suspend((): Schema.Codec<OpsAggregator> => OpsAggregator),
        ).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(12).annotate({
            expected: "a value with a length of at most 12",
          }),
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
  Schema.Struct({
    CommandId: Schema.optionalKey(CommandId),
    InstanceId: Schema.optionalKey(InstanceId),
    InstanceName: Schema.optionalKey(InstanceTagName),
    Comment: Schema.optionalKey(Comment),
    DocumentName: Schema.optionalKey(DocumentName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    RequestedDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(CommandInvocationStatus),
    StatusDetails: Schema.optionalKey(StatusDetails),
    TraceOutput: Schema.optionalKey(InvocationTraceOutput),
    StandardOutputUrl: Schema.optionalKey(Schema.String),
    StandardErrorUrl: Schema.optionalKey(Schema.String),
    CommandPlugins: Schema.optionalKey(Schema.Array(CommandPlugin)),
    ServiceRole: Schema.optionalKey(Schema.String),
    NotificationConfig: Schema.optionalKey(NotificationConfig),
    CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
  }).annotate({ identifier: "CommandInvocation" }),
);

export type CommandInvocation = {
  readonly CommandId?: CommandId;
  readonly InstanceId?: InstanceId;
  readonly InstanceName?: InstanceTagName;
  readonly Comment?: Comment;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly RequestedDateTime?: typeof Schema.Number.Type;
  readonly Status?: CommandInvocationStatus;
  readonly StatusDetails?: StatusDetails;
  readonly TraceOutput?: InvocationTraceOutput;
  readonly StandardOutputUrl?: typeof Schema.String.Type;
  readonly StandardErrorUrl?: typeof Schema.String.Type;
  readonly CommandPlugins?: ReadonlyArray<CommandPlugin>;
  readonly ServiceRole?: typeof Schema.String.Type;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
};

export const ComplianceSummaryItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceType: Schema.optionalKey(ComplianceTypeName),
    CompliantSummary: Schema.optionalKey(CompliantSummary),
    NonCompliantSummary: Schema.optionalKey(NonCompliantSummary),
  }).annotate({ identifier: "ComplianceSummaryItem" }),
);

export type ComplianceSummaryItem = {
  readonly ComplianceType?: ComplianceTypeName;
  readonly CompliantSummary?: CompliantSummary;
  readonly NonCompliantSummary?: NonCompliantSummary;
};

export const ResourceComplianceSummaryItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ComplianceType: Schema.optionalKey(ComplianceTypeName),
      ResourceType: Schema.optionalKey(ComplianceResourceType),
      ResourceId: Schema.optionalKey(ComplianceResourceId),
      Status: Schema.optionalKey(ComplianceStatus),
      OverallSeverity: Schema.optionalKey(ComplianceSeverity),
      ExecutionSummary: Schema.optionalKey(ComplianceExecutionSummary),
      CompliantSummary: Schema.optionalKey(CompliantSummary),
      NonCompliantSummary: Schema.optionalKey(NonCompliantSummary),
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
  Schema.Struct({
    Action: DocumentReviewAction,
    Comment: Schema.optionalKey(
      Schema.Array(DocumentReviewCommentSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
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
    Schema.Struct({
      CreateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      UpdatedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ReviewStatus: Schema.optionalKey(ReviewStatus),
      Comment: Schema.optionalKey(
        Schema.Array(DocumentReviewCommentSource).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      Reviewer: Schema.optionalKey(Reviewer),
    }).annotate({ identifier: "DocumentReviewerResponseSource" }),
);

export type DocumentReviewerResponseSource = {
  readonly CreateTime?: typeof Schema.Number.Type;
  readonly UpdatedTime?: typeof Schema.Number.Type;
  readonly ReviewStatus?: ReviewStatus;
  readonly Comment?: ReadonlyArray<DocumentReviewCommentSource>;
  readonly Reviewer?: Reviewer;
};

export const ValidationFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(ValidationFindingType),
    Code: Schema.optionalKey(ValidationFindingCode),
    Message: Schema.optionalKey(Schema.String),
    ProviderMessage: Schema.optionalKey(Schema.String),
    Scope: Schema.optionalKey(ValidationFindingScope),
  }).annotate({ identifier: "ValidationFinding" }),
);

export type ValidationFinding = {
  readonly Type?: ValidationFindingType;
  readonly Code?: ValidationFindingCode;
  readonly Message?: typeof Schema.String.Type;
  readonly ProviderMessage?: typeof Schema.String.Type;
  readonly Scope?: ValidationFindingScope;
};

export const ResourceDataSyncAwsOrganizationsSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationSourceType: ResourceDataSyncOrganizationSourceType,
      OrganizationalUnits: Schema.optionalKey(
        Schema.Array(ResourceDataSyncOrganizationalUnit).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
    }).annotate({ identifier: "ResourceDataSyncAwsOrganizationsSource" }),
  );

export type ResourceDataSyncAwsOrganizationsSource = {
  readonly OrganizationSourceType: ResourceDataSyncOrganizationSourceType;
  readonly OrganizationalUnits?: ReadonlyArray<ResourceDataSyncOrganizationalUnit>;
};

export const NodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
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
  Schema.Union(
    [
      Schema.Struct({
        Subscriptions: Schema.Array(AzureSubscription).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(75).annotate({
            expected: "a value with a length of at most 75",
          }),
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

export const DescribePatchGroupsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mappings: Schema.optionalKey(Schema.Array(PatchGroupPatchBaselineMapping)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribePatchGroupsResult = {
  readonly Mappings?: ReadonlyArray<PatchGroupPatchBaselineMapping>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DeleteInventoryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeletionId: Schema.optionalKey(UUID),
    TypeName: Schema.optionalKey(InventoryItemTypeName),
    DeletionSummary: Schema.optionalKey(InventoryDeletionSummary),
  }),
);

export type DeleteInventoryResult = {
  readonly DeletionId?: UUID;
  readonly TypeName?: InventoryItemTypeName;
  readonly DeletionSummary?: InventoryDeletionSummary;
};

export const InventoryDeletionStatusItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DeletionId: Schema.optionalKey(UUID),
      TypeName: Schema.optionalKey(InventoryItemTypeName),
      DeletionStartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastStatus: Schema.optionalKey(InventoryDeletionStatus),
      LastStatusMessage: Schema.optionalKey(Schema.String),
      DeletionSummary: Schema.optionalKey(InventoryDeletionSummary),
      LastStatusUpdateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "InventoryDeletionStatusItem" }),
);

export type InventoryDeletionStatusItem = {
  readonly DeletionId?: UUID;
  readonly TypeName?: InventoryItemTypeName;
  readonly DeletionStartTime?: typeof Schema.Number.Type;
  readonly LastStatus?: InventoryDeletionStatus;
  readonly LastStatusMessage?: typeof Schema.String.Type;
  readonly DeletionSummary?: InventoryDeletionSummary;
  readonly LastStatusUpdateTime?: typeof Schema.Number.Type;
};

export const DescribeActivationsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActivationList: Schema.optionalKey(Schema.Array(Activation)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeActivationsResult = {
  readonly ActivationList?: ReadonlyArray<Activation>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Targets: Schema.optionalKey(Schema.Array(MaintenanceWindowTarget)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowTargetsResult = {
  readonly Targets?: ReadonlyArray<MaintenanceWindowTarget>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListDocumentsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DocumentIdentifiers: Schema.optionalKey(Schema.Array(DocumentIdentifier)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDocumentsResult = {
  readonly DocumentIdentifiers?: ReadonlyArray<DocumentIdentifier>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const InventoryResultItemMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, InventoryResultItem).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "InventoryResultItemMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InventoryResultItemMap = Readonly<
  Record<typeof Schema.String.Type, InventoryResultItem>
>;

export const PutComplianceItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: ComplianceResourceId,
    ResourceType: ComplianceResourceType,
    ComplianceType: ComplianceTypeName,
    ExecutionSummary: ComplianceExecutionSummary,
    Items: Schema.Array(ComplianceItemEntry).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
    ItemContentHash: Schema.optionalKey(ComplianceItemContentHash),
    UploadType: Schema.optionalKey(ComplianceUploadType),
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
  Schema.Struct({
    InstanceId: InstanceId,
    Items: Schema.Array(InventoryItem).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(30).annotate({
        expected: "a value with a length of at most 30",
      }),
    ),
  }),
);

export type PutInventoryRequest = {
  readonly InstanceId: InstanceId;
  readonly Items: ReadonlyArray<InventoryItem>;
};

export const OpsEntityItemMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, OpsEntityItem).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "OpsEntityItemMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OpsEntityItemMap = Readonly<
  Record<typeof Schema.String.Type, OpsEntityItem>
>;

export const InventoryAggregator: Schema.Codec<InventoryAggregator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Expression: Schema.optionalKey(InventoryAggregatorExpression),
      Aggregators: Schema.optionalKey(
        Schema.Array(
          Schema.suspend(
            (): Schema.Codec<InventoryAggregator> => InventoryAggregator,
          ),
        ).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      Groups: Schema.optionalKey(
        Schema.Array(InventoryGroup).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(15).annotate({
            expected: "a value with a length of at most 15",
          }),
        ),
      ),
    }).annotate({ identifier: "InventoryAggregator" }),
  );

export type InventoryAggregator = {
  readonly Expression?: InventoryAggregatorExpression;
  readonly Aggregators?: ReadonlyArray<InventoryAggregator>;
  readonly Groups?: ReadonlyArray<InventoryGroup>;
};

export const SendCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceIds: Schema.optionalKey(
      Schema.Array(InstanceId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    DocumentName: DocumentARN,
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    DocumentHash: Schema.optionalKey(DocumentHash),
    DocumentHashType: Schema.optionalKey(DocumentHashType),
    TimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
    ),
    Comment: Schema.optionalKey(Comment),
    Parameters: Schema.optionalKey(Parameters),
    OutputS3Region: Schema.optionalKey(S3Region),
    OutputS3BucketName: Schema.optionalKey(S3BucketName),
    OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    MaxErrors: Schema.optionalKey(MaxErrors),
    ServiceRoleArn: Schema.optionalKey(Schema.String),
    NotificationConfig: Schema.optionalKey(NotificationConfig),
    CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  }),
);

export type SendCommandRequest = {
  readonly InstanceIds?: ReadonlyArray<InstanceId>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly DocumentName: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly DocumentHash?: DocumentHash;
  readonly DocumentHashType?: DocumentHashType;
  readonly TimeoutSeconds?: typeof Schema.Number.Type;
  readonly Comment?: Comment;
  readonly Parameters?: Parameters;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const TargetLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Accounts: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Regions: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    TargetLocationMaxConcurrency: Schema.optionalKey(MaxConcurrency),
    TargetLocationMaxErrors: Schema.optionalKey(MaxErrors),
    ExecutionRoleName: Schema.optionalKey(ExecutionRoleName),
    TargetLocationAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    IncludeChildOrganizationUnits: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    ExcludeAccounts: Schema.optionalKey(
      Schema.Array(ExcludeAccount).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5000).annotate({
          expected: "a value with a length of at most 5000",
        }),
      ),
    ),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    TargetsMaxConcurrency: Schema.optionalKey(MaxConcurrency),
    TargetsMaxErrors: Schema.optionalKey(MaxErrors),
  }).annotate({ identifier: "TargetLocation" }),
);

export type TargetLocation = {
  readonly Accounts?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Regions?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetLocationMaxConcurrency?: MaxConcurrency;
  readonly TargetLocationMaxErrors?: MaxErrors;
  readonly ExecutionRoleName?: ExecutionRoleName;
  readonly TargetLocationAlarmConfiguration?: AlarmConfiguration;
  readonly IncludeChildOrganizationUnits?: typeof Schema.Boolean.Type;
  readonly ExcludeAccounts?: ReadonlyArray<ExcludeAccount>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetsMaxConcurrency?: MaxConcurrency;
  readonly TargetsMaxErrors?: MaxErrors;
};

export const AssociationExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationId: Schema.optionalKey(AssociationId),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
    ExecutionId: Schema.optionalKey(AssociationExecutionId),
    Status: Schema.optionalKey(Schema.String),
    DetailedStatus: Schema.optionalKey(Schema.String),
    CreatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceCountByStatus: Schema.optionalKey(Schema.String),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    TriggeredAlarms: Schema.optionalKey(
      Schema.Array(AlarmStateInformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "AssociationExecution" }),
);

export type AssociationExecution = {
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly ExecutionId?: AssociationExecutionId;
  readonly Status?: typeof Schema.String.Type;
  readonly DetailedStatus?: typeof Schema.String.Type;
  readonly CreatedTime?: typeof Schema.Number.Type;
  readonly LastExecutionDate?: typeof Schema.Number.Type;
  readonly ResourceCountByStatus?: typeof Schema.String.Type;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const MaintenanceWindowExecutionTaskIdentity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: Schema.optionalKey(MaintenanceWindowExecutionTaskId),
      Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: Schema.optionalKey(
        MaintenanceWindowExecutionStatusDetails,
      ),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      TaskArn: Schema.optionalKey(MaintenanceWindowTaskArn),
      TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
      TriggeredAlarms: Schema.optionalKey(
        Schema.Array(AlarmStateInformation).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }).annotate({ identifier: "MaintenanceWindowExecutionTaskIdentity" }),
  );

export type MaintenanceWindowExecutionTaskIdentity = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const Command = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CommandId: Schema.optionalKey(CommandId),
    DocumentName: Schema.optionalKey(DocumentName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    Comment: Schema.optionalKey(Comment),
    ExpiresAfter: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Parameters: Schema.optionalKey(Parameters),
    InstanceIds: Schema.optionalKey(
      Schema.Array(InstanceId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    RequestedDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(CommandStatus),
    StatusDetails: Schema.optionalKey(StatusDetails),
    OutputS3Region: Schema.optionalKey(S3Region),
    OutputS3BucketName: Schema.optionalKey(S3BucketName),
    OutputS3KeyPrefix: Schema.optionalKey(S3KeyPrefix),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    MaxErrors: Schema.optionalKey(MaxErrors),
    TargetCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CompletedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ErrorCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    DeliveryTimedOutCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ServiceRole: Schema.optionalKey(Schema.String),
    NotificationConfig: Schema.optionalKey(NotificationConfig),
    CloudWatchOutputConfig: Schema.optionalKey(CloudWatchOutputConfig),
    TimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
    ),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    TriggeredAlarms: Schema.optionalKey(
      Schema.Array(AlarmStateInformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "Command" }),
);

export type Command = {
  readonly CommandId?: CommandId;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Comment?: Comment;
  readonly ExpiresAfter?: typeof Schema.Number.Type;
  readonly Parameters?: Parameters;
  readonly InstanceIds?: ReadonlyArray<InstanceId>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly RequestedDateTime?: typeof Schema.Number.Type;
  readonly Status?: CommandStatus;
  readonly StatusDetails?: StatusDetails;
  readonly OutputS3Region?: S3Region;
  readonly OutputS3BucketName?: S3BucketName;
  readonly OutputS3KeyPrefix?: S3KeyPrefix;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly TargetCount?: typeof Schema.Number.Type;
  readonly CompletedCount?: typeof Schema.Number.Type;
  readonly ErrorCount?: typeof Schema.Number.Type;
  readonly DeliveryTimedOutCount?: typeof Schema.Number.Type;
  readonly ServiceRole?: typeof Schema.String.Type;
  readonly NotificationConfig?: NotificationConfig;
  readonly CloudWatchOutputConfig?: CloudWatchOutputConfig;
  readonly TimeoutSeconds?: typeof Schema.Number.Type;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const ListComplianceItemsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceItems: Schema.optionalKey(Schema.Array(ComplianceItem)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListComplianceItemsResult = {
  readonly ComplianceItems?: ReadonlyArray<ComplianceItem>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const MaintenanceWindowTaskInvocationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RunCommand: Schema.optionalKey(MaintenanceWindowRunCommandParameters),
      Automation: Schema.optionalKey(MaintenanceWindowAutomationParameters),
      StepFunctions: Schema.optionalKey(
        MaintenanceWindowStepFunctionsParameters,
      ),
      Lambda: Schema.optionalKey(MaintenanceWindowLambdaParameters),
    }).annotate({ identifier: "MaintenanceWindowTaskInvocationParameters" }),
  );

export type MaintenanceWindowTaskInvocationParameters = {
  readonly RunCommand?: MaintenanceWindowRunCommandParameters;
  readonly Automation?: MaintenanceWindowAutomationParameters;
  readonly StepFunctions?: MaintenanceWindowStepFunctionsParameters;
  readonly Lambda?: MaintenanceWindowLambdaParameters;
};

export const ListAssociationsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Associations: Schema.optionalKey(Schema.Array(Association)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAssociationsResult = {
  readonly Associations?: ReadonlyArray<Association>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateDocumentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DocumentDescription: Schema.optionalKey(DocumentDescription),
  }),
);

export type CreateDocumentResult = {
  readonly DocumentDescription?: DocumentDescription;
};

export const DescribeDocumentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Document: Schema.optionalKey(DocumentDescription),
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
  Schema.Struct({
    Description: OpsItemDescription,
    OpsItemType: Schema.optionalKey(Schema.String),
    OperationalData: Schema.optionalKey(OpsItemOperationalData),
    Notifications: Schema.optionalKey(Schema.Array(OpsItemNotification)),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    RelatedOpsItems: Schema.optionalKey(Schema.Array(RelatedOpsItem)),
    Source: OpsItemSource,
    Title: OpsItemTitle,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    Category: Schema.optionalKey(OpsItemCategory),
    Severity: Schema.optionalKey(OpsItemSeverity),
    ActualStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActualEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AccountId: Schema.optionalKey(OpsItemAccountId),
  }),
);

export type CreateOpsItemRequest = {
  readonly Description: OpsItemDescription;
  readonly OpsItemType?: typeof Schema.String.Type;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Notifications?: ReadonlyArray<OpsItemNotification>;
  readonly Priority?: typeof Schema.Number.Type;
  readonly RelatedOpsItems?: ReadonlyArray<RelatedOpsItem>;
  readonly Source: OpsItemSource;
  readonly Title: OpsItemTitle;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly ActualStartTime?: typeof Schema.Number.Type;
  readonly ActualEndTime?: typeof Schema.Number.Type;
  readonly PlannedStartTime?: typeof Schema.Number.Type;
  readonly PlannedEndTime?: typeof Schema.Number.Type;
  readonly AccountId?: OpsItemAccountId;
};

export const UpdateOpsItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(OpsItemDescription),
    OperationalData: Schema.optionalKey(OpsItemOperationalData),
    OperationalDataToDelete: Schema.optionalKey(Schema.Array(Schema.String)),
    Notifications: Schema.optionalKey(Schema.Array(OpsItemNotification)),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    RelatedOpsItems: Schema.optionalKey(Schema.Array(RelatedOpsItem)),
    Status: Schema.optionalKey(OpsItemStatus),
    OpsItemId: OpsItemId,
    Title: Schema.optionalKey(OpsItemTitle),
    Category: Schema.optionalKey(OpsItemCategory),
    Severity: Schema.optionalKey(OpsItemSeverity),
    ActualStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActualEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OpsItemArn: Schema.optionalKey(OpsItemArn),
  }),
);

export type UpdateOpsItemRequest = {
  readonly Description?: OpsItemDescription;
  readonly OperationalData?: OpsItemOperationalData;
  readonly OperationalDataToDelete?: ReadonlyArray<typeof Schema.String.Type>;
  readonly Notifications?: ReadonlyArray<OpsItemNotification>;
  readonly Priority?: typeof Schema.Number.Type;
  readonly RelatedOpsItems?: ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId: OpsItemId;
  readonly Title?: OpsItemTitle;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly ActualStartTime?: typeof Schema.Number.Type;
  readonly ActualEndTime?: typeof Schema.Number.Type;
  readonly PlannedStartTime?: typeof Schema.Number.Type;
  readonly PlannedEndTime?: typeof Schema.Number.Type;
  readonly OpsItemArn?: OpsItemArn;
};

export const OpsItemSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatedBy: Schema.optionalKey(Schema.String),
    CreatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedBy: Schema.optionalKey(Schema.String),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    Source: Schema.optionalKey(OpsItemSource),
    Status: Schema.optionalKey(OpsItemStatus),
    OpsItemId: Schema.optionalKey(OpsItemId),
    Title: Schema.optionalKey(OpsItemTitle),
    OperationalData: Schema.optionalKey(OpsItemOperationalData),
    Category: Schema.optionalKey(OpsItemCategory),
    Severity: Schema.optionalKey(OpsItemSeverity),
    OpsItemType: Schema.optionalKey(Schema.String),
    ActualStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActualEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "OpsItemSummary" }),
);

export type OpsItemSummary = {
  readonly CreatedBy?: typeof Schema.String.Type;
  readonly CreatedTime?: typeof Schema.Number.Type;
  readonly LastModifiedBy?: typeof Schema.String.Type;
  readonly LastModifiedTime?: typeof Schema.Number.Type;
  readonly Priority?: typeof Schema.Number.Type;
  readonly Source?: OpsItemSource;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: OpsItemId;
  readonly Title?: OpsItemTitle;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly OpsItemType?: typeof Schema.String.Type;
  readonly ActualStartTime?: typeof Schema.Number.Type;
  readonly ActualEndTime?: typeof Schema.Number.Type;
  readonly PlannedStartTime?: typeof Schema.Number.Type;
  readonly PlannedEndTime?: typeof Schema.Number.Type;
};

export const OpsItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreatedBy: Schema.optionalKey(Schema.String),
    OpsItemType: Schema.optionalKey(Schema.String),
    CreatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Description: Schema.optionalKey(OpsItemDescription),
    LastModifiedBy: Schema.optionalKey(Schema.String),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Notifications: Schema.optionalKey(Schema.Array(OpsItemNotification)),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
    RelatedOpsItems: Schema.optionalKey(Schema.Array(RelatedOpsItem)),
    Status: Schema.optionalKey(OpsItemStatus),
    OpsItemId: Schema.optionalKey(OpsItemId),
    Version: Schema.optionalKey(Schema.String),
    Title: Schema.optionalKey(OpsItemTitle),
    Source: Schema.optionalKey(OpsItemSource),
    OperationalData: Schema.optionalKey(OpsItemOperationalData),
    Category: Schema.optionalKey(OpsItemCategory),
    Severity: Schema.optionalKey(OpsItemSeverity),
    ActualStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActualEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    PlannedEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OpsItemArn: Schema.optionalKey(OpsItemArn),
  }).annotate({ identifier: "OpsItem" }),
);

export type OpsItem = {
  readonly CreatedBy?: typeof Schema.String.Type;
  readonly OpsItemType?: typeof Schema.String.Type;
  readonly CreatedTime?: typeof Schema.Number.Type;
  readonly Description?: OpsItemDescription;
  readonly LastModifiedBy?: typeof Schema.String.Type;
  readonly LastModifiedTime?: typeof Schema.Number.Type;
  readonly Notifications?: ReadonlyArray<OpsItemNotification>;
  readonly Priority?: typeof Schema.Number.Type;
  readonly RelatedOpsItems?: ReadonlyArray<RelatedOpsItem>;
  readonly Status?: OpsItemStatus;
  readonly OpsItemId?: OpsItemId;
  readonly Version?: typeof Schema.String.Type;
  readonly Title?: OpsItemTitle;
  readonly Source?: OpsItemSource;
  readonly OperationalData?: OpsItemOperationalData;
  readonly Category?: OpsItemCategory;
  readonly Severity?: OpsItemSeverity;
  readonly ActualStartTime?: typeof Schema.Number.Type;
  readonly ActualEndTime?: typeof Schema.Number.Type;
  readonly PlannedStartTime?: typeof Schema.Number.Type;
  readonly PlannedEndTime?: typeof Schema.Number.Type;
  readonly OpsItemArn?: OpsItemArn;
};

export const CreateOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: OpsMetadataResourceId,
    Metadata: Schema.optionalKey(MetadataMap),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
  }),
);

export type CreateOpsMetadataRequest = {
  readonly ResourceId: OpsMetadataResourceId;
  readonly Metadata?: MetadataMap;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetOpsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: Schema.optionalKey(OpsMetadataResourceId),
    Metadata: Schema.optionalKey(MetadataMap),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetOpsMetadataResult = {
  readonly ResourceId?: OpsMetadataResourceId;
  readonly Metadata?: MetadataMap;
  readonly NextToken?: typeof Schema.String.Type;
};

export const UpdateOpsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsMetadataArn: OpsMetadataArn,
    MetadataToUpdate: Schema.optionalKey(MetadataMap),
    KeysToDelete: Schema.optionalKey(
      Schema.Array(MetadataKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }),
);

export type UpdateOpsMetadataRequest = {
  readonly OpsMetadataArn: OpsMetadataArn;
  readonly MetadataToUpdate?: MetadataMap;
  readonly KeysToDelete?: ReadonlyArray<MetadataKey>;
};

export const PatchRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PatchFilterGroup: PatchFilterGroup,
    ComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    ApproveAfterDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(360).annotate({
          expected: "a value less than or equal to 360",
        }),
      ),
    ),
    ApproveUntilDate: Schema.optionalKey(PatchStringDateTime),
    EnableNonSecurity: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "PatchRule" }),
);

export type PatchRule = {
  readonly PatchFilterGroup: PatchFilterGroup;
  readonly ComplianceLevel?: PatchComplianceLevel;
  readonly ApproveAfterDays?: typeof Schema.Number.Type;
  readonly ApproveUntilDate?: PatchStringDateTime;
  readonly EnableNonSecurity?: typeof Schema.Boolean.Type;
};

export const DescribeAssociationExecutionTargetsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AssociationExecutionTargets: Schema.optionalKey(
        Schema.Array(AssociationExecutionTarget),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAssociationExecutionTargetsResult = {
  readonly AssociationExecutionTargets?: ReadonlyArray<AssociationExecutionTarget>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeEffectivePatchesForPatchBaselineResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EffectivePatches: Schema.optionalKey(Schema.Array(EffectivePatch)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeEffectivePatchesForPatchBaselineResult = {
  readonly EffectivePatches?: ReadonlyArray<EffectivePatch>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstanceAssociationsStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceAssociationStatusInfos: Schema.optionalKey(
        Schema.Array(InstanceAssociationStatusInfo),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstanceAssociationsStatusResult = {
  readonly InstanceAssociationStatusInfos?: ReadonlyArray<InstanceAssociationStatusInfo>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstanceInformationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceInformationList: Schema.optionalKey(
        Schema.Array(InstanceInformation),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstanceInformationResult = {
  readonly InstanceInformationList?: ReadonlyArray<InstanceInformation>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeInstancePropertiesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceProperties: Schema.optionalKey(Schema.Array(InstanceProperty)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInstancePropertiesResult = {
  readonly InstanceProperties?: ReadonlyArray<InstanceProperty>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Sessions: Schema.optionalKey(Schema.Array(Session)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeSessionsResponse = {
  readonly Sessions?: ReadonlyArray<Session>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetExecutionPreviewResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExecutionPreviewId: Schema.optionalKey(ExecutionPreviewId),
      EndedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Status: Schema.optionalKey(ExecutionPreviewStatus),
      StatusMessage: Schema.optionalKey(Schema.String),
      ExecutionPreview: Schema.optionalKey(ExecutionPreview),
    }),
);

export type GetExecutionPreviewResponse = {
  readonly ExecutionPreviewId?: ExecutionPreviewId;
  readonly EndedAt?: typeof Schema.Number.Type;
  readonly Status?: ExecutionPreviewStatus;
  readonly StatusMessage?: typeof Schema.String.Type;
  readonly ExecutionPreview?: ExecutionPreview;
};

export const GetInventorySchemaResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Schemas: Schema.optionalKey(Schema.Array(InventoryItemSchema)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetInventorySchemaResult = {
  readonly Schemas?: ReadonlyArray<InventoryItemSchema>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetMaintenanceWindowExecutionTaskResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionId: Schema.optionalKey(MaintenanceWindowExecutionId),
      TaskExecutionId: Schema.optionalKey(MaintenanceWindowExecutionTaskId),
      TaskArn: Schema.optionalKey(MaintenanceWindowTaskArn),
      ServiceRole: Schema.optionalKey(Schema.String),
      Type: Schema.optionalKey(MaintenanceWindowTaskType),
      TaskParameters: Schema.optionalKey(
        Schema.Array(MaintenanceWindowTaskParameters).annotate({
          format: "password",
        }),
      ),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      Status: Schema.optionalKey(MaintenanceWindowExecutionStatus),
      StatusDetails: Schema.optionalKey(
        MaintenanceWindowExecutionStatusDetails,
      ),
      StartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
      TriggeredAlarms: Schema.optionalKey(
        Schema.Array(AlarmStateInformation).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }),
  );

export type GetMaintenanceWindowExecutionTaskResult = {
  readonly WindowExecutionId?: MaintenanceWindowExecutionId;
  readonly TaskExecutionId?: MaintenanceWindowExecutionTaskId;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRole?: typeof Schema.String.Type;
  readonly Type?: MaintenanceWindowTaskType;
  readonly TaskParameters?: ReadonlyArray<MaintenanceWindowTaskParameters>;
  readonly Priority?: typeof Schema.Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Status?: MaintenanceWindowExecutionStatus;
  readonly StatusDetails?: MaintenanceWindowExecutionStatusDetails;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
};

export const MaintenanceWindowTask = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WindowId: Schema.optionalKey(MaintenanceWindowId),
    WindowTaskId: Schema.optionalKey(MaintenanceWindowTaskId),
    TaskArn: Schema.optionalKey(MaintenanceWindowTaskArn),
    Type: Schema.optionalKey(MaintenanceWindowTaskType),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LoggingInfo: Schema.optionalKey(LoggingInfo),
    ServiceRoleArn: Schema.optionalKey(Schema.String),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    MaxErrors: Schema.optionalKey(MaxErrors),
    Name: Schema.optionalKey(MaintenanceWindowName),
    Description: Schema.optionalKey(MaintenanceWindowDescription),
    CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
  }).annotate({ identifier: "MaintenanceWindowTask" }),
);

export type MaintenanceWindowTask = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly Type?: MaintenanceWindowTaskType;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly Priority?: typeof Schema.Number.Type;
  readonly LoggingInfo?: LoggingInfo;
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const GetOpsSummaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SyncName: Schema.optionalKey(ResourceDataSyncName),
    Filters: Schema.optionalKey(
      Schema.Array(OpsFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    Aggregators: Schema.optionalKey(
      Schema.Array(OpsAggregator).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(12).annotate({
          expected: "a value with a length of at most 12",
        }),
      ),
    ),
    ResultAttributes: Schema.optionalKey(
      Schema.Array(OpsResultAttribute).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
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
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListCommandInvocationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CommandInvocations: Schema.optionalKey(Schema.Array(CommandInvocation)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListCommandInvocationsResult = {
  readonly CommandInvocations?: ReadonlyArray<CommandInvocation>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListComplianceSummariesResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ComplianceSummaryItems: Schema.optionalKey(
        Schema.Array(ComplianceSummaryItem),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListComplianceSummariesResult = {
  readonly ComplianceSummaryItems?: ReadonlyArray<ComplianceSummaryItem>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListResourceComplianceSummariesResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceComplianceSummaryItems: Schema.optionalKey(
        Schema.Array(ResourceComplianceSummaryItem),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListResourceComplianceSummariesResult = {
  readonly ResourceComplianceSummaryItems?: ReadonlyArray<ResourceComplianceSummaryItem>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const UpdateDocumentMetadataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: DocumentName,
      DocumentVersion: Schema.optionalKey(DocumentVersion),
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
    Schema.Struct({
      ReviewerResponse: Schema.optionalKey(
        Schema.Array(DocumentReviewerResponseSource),
      ),
    }).annotate({ identifier: "DocumentMetadataResponseInfo" }),
);

export type DocumentMetadataResponseInfo = {
  readonly ReviewerResponse?: ReadonlyArray<DocumentReviewerResponseSource>;
};

export const ValidateCloudConnectorResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ValidationFindings: Schema.optionalKey(Schema.Array(ValidationFinding)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ValidateCloudConnectorResult = {
  readonly ValidationFindings?: ReadonlyArray<ValidationFinding>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ResourceDataSyncSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceType: ResourceDataSyncSourceType,
    AwsOrganizationsSource: Schema.optionalKey(
      ResourceDataSyncAwsOrganizationsSource,
    ),
    SourceRegions: Schema.Array(ResourceDataSyncSourceRegion),
    IncludeFutureRegions: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    EnableAllOpsDataSources: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ResourceDataSyncSource" }),
);

export type ResourceDataSyncSource = {
  readonly SourceType: ResourceDataSyncSourceType;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions: ReadonlyArray<ResourceDataSyncSourceRegion>;
  readonly IncludeFutureRegions?: typeof Schema.Boolean.Type;
  readonly EnableAllOpsDataSources?: typeof Schema.Boolean.Type;
};

export const ResourceDataSyncSourceWithState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceType: Schema.optionalKey(ResourceDataSyncSourceType),
      AwsOrganizationsSource: Schema.optionalKey(
        ResourceDataSyncAwsOrganizationsSource,
      ),
      SourceRegions: Schema.optionalKey(
        Schema.Array(ResourceDataSyncSourceRegion),
      ),
      IncludeFutureRegions: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      State: Schema.optionalKey(ResourceDataSyncState),
      EnableAllOpsDataSources: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ResourceDataSyncSourceWithState" }),
);

export type ResourceDataSyncSourceWithState = {
  readonly SourceType?: ResourceDataSyncSourceType;
  readonly AwsOrganizationsSource?: ResourceDataSyncAwsOrganizationsSource;
  readonly SourceRegions?: ReadonlyArray<ResourceDataSyncSourceRegion>;
  readonly IncludeFutureRegions?: typeof Schema.Boolean.Type;
  readonly State?: ResourceDataSyncState;
  readonly EnableAllOpsDataSources?: typeof Schema.Boolean.Type;
};

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CaptureTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Id: Schema.optionalKey(NodeId),
    Owner: Schema.optionalKey(NodeOwnerInfo),
    Region: Schema.optionalKey(NodeRegion),
    NodeType: Schema.optionalKey(NodeType),
  }).annotate({ identifier: "Node" }),
);

export type Node = {
  readonly CaptureTime?: typeof Schema.Number.Type;
  readonly Id?: NodeId;
  readonly Owner?: NodeOwnerInfo;
  readonly Region?: NodeRegion;
  readonly NodeType?: NodeType;
};

export const AzureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TenantId: AzureTenantId,
    TenantDisplayName: Schema.optionalKey(AzureTenantDisplayName),
    ApplicationId: AzureApplicationId,
    ApplicationDisplayName: Schema.optionalKey(AzureApplicationDisplayName),
    Targets: Schema.optionalKey(ConfigurationTargets),
  }).annotate({ identifier: "AzureConfiguration" }),
);

export type AzureConfiguration = {
  readonly TenantId: AzureTenantId;
  readonly TenantDisplayName?: AzureTenantDisplayName;
  readonly ApplicationId: AzureApplicationId;
  readonly ApplicationDisplayName?: AzureApplicationDisplayName;
  readonly Targets?: ConfigurationTargets;
};

export const DescribeInventoryDeletionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InventoryDeletions: Schema.optionalKey(
        Schema.Array(InventoryDeletionStatusItem),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeInventoryDeletionsResult = {
  readonly InventoryDeletions?: ReadonlyArray<InventoryDeletionStatusItem>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const InventoryResultEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    Data: Schema.optionalKey(InventoryResultItemMap),
  }).annotate({ identifier: "InventoryResultEntity" }),
);

export type InventoryResultEntity = {
  readonly Id?: typeof Schema.String.Type;
  readonly Data?: InventoryResultItemMap;
};

export const OpsEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    Data: Schema.optionalKey(OpsEntityItemMap),
  }).annotate({ identifier: "OpsEntity" }),
);

export type OpsEntity = {
  readonly Id?: typeof Schema.String.Type;
  readonly Data?: OpsEntityItemMap;
};

export const GetInventoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(
      Schema.Array(InventoryFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    Aggregators: Schema.optionalKey(
      Schema.Array(InventoryAggregator).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    ResultAttributes: Schema.optionalKey(
      Schema.Array(ResultAttribute).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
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
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const CreateAssociationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DocumentARN,
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    InstanceId: Schema.optionalKey(InstanceId),
    Parameters: Schema.optionalKey(Parameters),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
    AssociationName: Schema.optionalKey(AssociationName),
    AutomationTargetParameterName: Schema.optionalKey(
      AutomationTargetParameterName,
    ),
    MaxErrors: Schema.optionalKey(MaxErrors),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
    SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    AssociationDispatchAssumeRole: Schema.optionalKey(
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
  readonly ApplyOnlyAtCronInterval?: typeof Schema.Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const StartAutomationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DocumentName: DocumentARN,
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      Parameters: Schema.optionalKey(AutomationParameterMap),
      ClientToken: Schema.optionalKey(IdempotencyToken),
      Mode: Schema.optionalKey(ExecutionMode),
      TargetParameterName: Schema.optionalKey(AutomationParameterKey),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      TargetMaps: Schema.optionalKey(
        Schema.Array(TargetMap).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(300).annotate({
            expected: "a value with a length of at most 300",
          }),
        ),
      ),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      TargetLocations: Schema.optionalKey(
        Schema.Array(TargetLocation).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
      TargetLocationsURL: Schema.optionalKey(TargetLocationsURL),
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
  Schema.Struct({
    AssociationId: AssociationId,
    Parameters: Schema.optionalKey(Parameters),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
    Name: Schema.optionalKey(DocumentARN),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AssociationName: Schema.optionalKey(AssociationName),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
    AutomationTargetParameterName: Schema.optionalKey(
      AutomationTargetParameterName,
    ),
    MaxErrors: Schema.optionalKey(MaxErrors),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
    SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    AssociationDispatchAssumeRole: Schema.optionalKey(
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
  readonly ApplyOnlyAtCronInterval?: typeof Schema.Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const AssociationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(DocumentARN),
    InstanceId: Schema.optionalKey(InstanceId),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
    Date: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdateAssociationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(AssociationStatus),
    Overview: Schema.optionalKey(AssociationOverview),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    AutomationTargetParameterName: Schema.optionalKey(
      AutomationTargetParameterName,
    ),
    Parameters: Schema.optionalKey(Parameters),
    AssociationId: Schema.optionalKey(AssociationId),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
    LastExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastSuccessfulExecutionDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AssociationName: Schema.optionalKey(AssociationName),
    MaxErrors: Schema.optionalKey(MaxErrors),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
    SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    TriggeredAlarms: Schema.optionalKey(
      Schema.Array(AlarmStateInformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    AssociationDispatchAssumeRole: Schema.optionalKey(
      AssociationDispatchAssumeRoleArn,
    ),
  }).annotate({ identifier: "AssociationDescription" }),
);

export type AssociationDescription = {
  readonly Name?: DocumentARN;
  readonly InstanceId?: InstanceId;
  readonly AssociationVersion?: AssociationVersion;
  readonly Date?: typeof Schema.Number.Type;
  readonly LastUpdateAssociationDate?: typeof Schema.Number.Type;
  readonly Status?: AssociationStatus;
  readonly Overview?: AssociationOverview;
  readonly DocumentVersion?: DocumentVersion;
  readonly AutomationTargetParameterName?: AutomationTargetParameterName;
  readonly Parameters?: Parameters;
  readonly AssociationId?: AssociationId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly ScheduleExpression?: ScheduleExpression;
  readonly OutputLocation?: InstanceAssociationOutputLocation;
  readonly LastExecutionDate?: typeof Schema.Number.Type;
  readonly LastSuccessfulExecutionDate?: typeof Schema.Number.Type;
  readonly AssociationName?: AssociationName;
  readonly MaxErrors?: MaxErrors;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly ComplianceSeverity?: AssociationComplianceSeverity;
  readonly SyncCompliance?: AssociationSyncCompliance;
  readonly ApplyOnlyAtCronInterval?: typeof Schema.Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const CreateAssociationBatchRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: DocumentARN,
      InstanceId: Schema.optionalKey(InstanceId),
      Parameters: Schema.optionalKey(Parameters),
      AutomationTargetParameterName: Schema.optionalKey(
        AutomationTargetParameterName,
      ),
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      ScheduleExpression: Schema.optionalKey(ScheduleExpression),
      OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
      AssociationName: Schema.optionalKey(AssociationName),
      MaxErrors: Schema.optionalKey(MaxErrors),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
      SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
      ApplyOnlyAtCronInterval: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
      TargetLocations: Schema.optionalKey(
        Schema.Array(TargetLocation).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      ScheduleOffset: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      Duration: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      TargetMaps: Schema.optionalKey(
        Schema.Array(TargetMap).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(300).annotate({
            expected: "a value with a length of at most 300",
          }),
        ),
      ),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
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
  readonly ApplyOnlyAtCronInterval?: typeof Schema.Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const StepExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StepName: Schema.optionalKey(Schema.String),
    Action: Schema.optionalKey(AutomationActionName),
    TimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    OnFailure: Schema.optionalKey(Schema.String),
    MaxAttempts: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ExecutionStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExecutionEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StepStatus: Schema.optionalKey(AutomationExecutionStatus),
    ResponseCode: Schema.optionalKey(Schema.String),
    Inputs: Schema.optionalKey(NormalStringMap),
    Outputs: Schema.optionalKey(AutomationParameterMap),
    Response: Schema.optionalKey(Schema.String),
    FailureMessage: Schema.optionalKey(Schema.String),
    WarningMessage: Schema.optionalKey(Schema.String),
    FailureDetails: Schema.optionalKey(FailureDetails),
    StepExecutionId: Schema.optionalKey(Schema.String),
    OverriddenParameters: Schema.optionalKey(AutomationParameterMap),
    IsEnd: Schema.optionalKey(Schema.Boolean),
    NextStep: Schema.optionalKey(Schema.String),
    IsCritical: Schema.optionalKey(Schema.Boolean),
    ValidNextSteps: Schema.optionalKey(Schema.Array(ValidNextStep)),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    TargetLocation: Schema.optionalKey(TargetLocation),
    TriggeredAlarms: Schema.optionalKey(
      Schema.Array(AlarmStateInformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    ParentStepDetails: Schema.optionalKey(ParentStepDetails),
  }).annotate({ identifier: "StepExecution" }),
);

export type StepExecution = {
  readonly StepName?: typeof Schema.String.Type;
  readonly Action?: AutomationActionName;
  readonly TimeoutSeconds?: typeof Schema.Number.Type;
  readonly OnFailure?: typeof Schema.String.Type;
  readonly MaxAttempts?: typeof Schema.Number.Type;
  readonly ExecutionStartTime?: typeof Schema.Number.Type;
  readonly ExecutionEndTime?: typeof Schema.Number.Type;
  readonly StepStatus?: AutomationExecutionStatus;
  readonly ResponseCode?: typeof Schema.String.Type;
  readonly Inputs?: NormalStringMap;
  readonly Outputs?: AutomationParameterMap;
  readonly Response?: typeof Schema.String.Type;
  readonly FailureMessage?: typeof Schema.String.Type;
  readonly WarningMessage?: typeof Schema.String.Type;
  readonly FailureDetails?: FailureDetails;
  readonly StepExecutionId?: typeof Schema.String.Type;
  readonly OverriddenParameters?: AutomationParameterMap;
  readonly IsEnd?: typeof Schema.Boolean.Type;
  readonly NextStep?: typeof Schema.String.Type;
  readonly IsCritical?: typeof Schema.Boolean.Type;
  readonly ValidNextSteps?: ReadonlyArray<ValidNextStep>;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetLocation?: TargetLocation;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly ParentStepDetails?: ParentStepDetails;
};

export const AssociationVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationId: Schema.optionalKey(AssociationId),
    AssociationVersion: Schema.optionalKey(AssociationVersion),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Name: Schema.optionalKey(DocumentARN),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    Parameters: Schema.optionalKey(Parameters),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    OutputLocation: Schema.optionalKey(InstanceAssociationOutputLocation),
    AssociationName: Schema.optionalKey(AssociationName),
    MaxErrors: Schema.optionalKey(MaxErrors),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    ComplianceSeverity: Schema.optionalKey(AssociationComplianceSeverity),
    SyncCompliance: Schema.optionalKey(AssociationSyncCompliance),
    ApplyOnlyAtCronInterval: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CalendarNames: Schema.optionalKey(Schema.Array(Schema.String)),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ScheduleOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    Duration: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(24).annotate({
          expected: "a value less than or equal to 24",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    AssociationDispatchAssumeRole: Schema.optionalKey(
      AssociationDispatchAssumeRoleArn,
    ),
  }).annotate({ identifier: "AssociationVersionInfo" }),
);

export type AssociationVersionInfo = {
  readonly AssociationId?: AssociationId;
  readonly AssociationVersion?: AssociationVersion;
  readonly CreatedDate?: typeof Schema.Number.Type;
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
  readonly ApplyOnlyAtCronInterval?: typeof Schema.Boolean.Type;
  readonly CalendarNames?: ReadonlyArray<typeof Schema.String.Type>;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ScheduleOffset?: typeof Schema.Number.Type;
  readonly Duration?: typeof Schema.Number.Type;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const Runbook = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DocumentName: DocumentARN,
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    Parameters: Schema.optionalKey(AutomationParameterMap),
    TargetParameterName: Schema.optionalKey(AutomationParameterKey),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    MaxErrors: Schema.optionalKey(MaxErrors),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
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
  Schema.Struct({
    Parameters: Schema.optionalKey(AutomationParameterMap),
    TargetParameterName: Schema.optionalKey(AutomationParameterKey),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    TargetLocationsURL: Schema.optionalKey(TargetLocationsURL),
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
    Schema.Struct({
      AssociationExecutions: Schema.optionalKey(
        Schema.Array(AssociationExecution),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAssociationExecutionsResult = {
  readonly AssociationExecutions?: ReadonlyArray<AssociationExecution>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeMaintenanceWindowExecutionTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowExecutionTaskIdentities: Schema.optionalKey(
        Schema.Array(MaintenanceWindowExecutionTaskIdentity),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowExecutionTasksResult = {
  readonly WindowExecutionTaskIdentities?: ReadonlyArray<MaintenanceWindowExecutionTaskIdentity>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListCommandsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Commands: Schema.optionalKey(Schema.Array(Command)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListCommandsResult = {
  readonly Commands?: ReadonlyArray<Command>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const SendCommandResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Command: Schema.optionalKey(Command),
  }),
);

export type SendCommandResult = {
  readonly Command?: Command;
};

export const GetMaintenanceWindowTaskResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      WindowTaskId: Schema.optionalKey(MaintenanceWindowTaskId),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      TaskArn: Schema.optionalKey(MaintenanceWindowTaskArn),
      ServiceRoleArn: Schema.optionalKey(Schema.String),
      TaskType: Schema.optionalKey(MaintenanceWindowTaskType),
      TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: Schema.optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      LoggingInfo: Schema.optionalKey(LoggingInfo),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    }),
);

export type GetMaintenanceWindowTaskResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly TaskType?: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema.Number.Type;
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
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      TaskArn: MaintenanceWindowTaskArn,
      ServiceRoleArn: Schema.optionalKey(Schema.String),
      TaskType: MaintenanceWindowTaskType,
      TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: Schema.optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      LoggingInfo: Schema.optionalKey(LoggingInfo),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      ClientToken: Schema.optionalKey(ClientToken),
      CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    }),
  );

export type RegisterTaskWithMaintenanceWindowRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly TaskType: MaintenanceWindowTaskType;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema.Number.Type;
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
    Schema.Struct({
      WindowId: MaintenanceWindowId,
      WindowTaskId: MaintenanceWindowTaskId,
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      TaskArn: Schema.optionalKey(MaintenanceWindowTaskArn),
      ServiceRoleArn: Schema.optionalKey(Schema.String),
      TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: Schema.optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      LoggingInfo: Schema.optionalKey(LoggingInfo),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      Replace: Schema.optionalKey(Schema.Boolean),
      CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    }),
  );

export type UpdateMaintenanceWindowTaskRequest = {
  readonly WindowId: MaintenanceWindowId;
  readonly WindowTaskId: MaintenanceWindowTaskId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema.Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly Replace?: typeof Schema.Boolean.Type;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const UpdateMaintenanceWindowTaskResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WindowId: Schema.optionalKey(MaintenanceWindowId),
      WindowTaskId: Schema.optionalKey(MaintenanceWindowTaskId),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      TaskArn: Schema.optionalKey(MaintenanceWindowTaskArn),
      ServiceRoleArn: Schema.optionalKey(Schema.String),
      TaskParameters: Schema.optionalKey(MaintenanceWindowTaskParameters),
      TaskInvocationParameters: Schema.optionalKey(
        MaintenanceWindowTaskInvocationParameters,
      ),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      LoggingInfo: Schema.optionalKey(LoggingInfo),
      Name: Schema.optionalKey(MaintenanceWindowName),
      Description: Schema.optionalKey(MaintenanceWindowDescription),
      CutoffBehavior: Schema.optionalKey(MaintenanceWindowTaskCutoffBehavior),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    }),
  );

export type UpdateMaintenanceWindowTaskResult = {
  readonly WindowId?: MaintenanceWindowId;
  readonly WindowTaskId?: MaintenanceWindowTaskId;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TaskArn?: MaintenanceWindowTaskArn;
  readonly ServiceRoleArn?: typeof Schema.String.Type;
  readonly TaskParameters?: MaintenanceWindowTaskParameters;
  readonly TaskInvocationParameters?: MaintenanceWindowTaskInvocationParameters;
  readonly Priority?: typeof Schema.Number.Type;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly LoggingInfo?: LoggingInfo;
  readonly Name?: MaintenanceWindowName;
  readonly Description?: MaintenanceWindowDescription;
  readonly CutoffBehavior?: MaintenanceWindowTaskCutoffBehavior;
  readonly AlarmConfiguration?: AlarmConfiguration;
};

export const DescribeOpsItemsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    OpsItemSummaries: Schema.optionalKey(Schema.Array(OpsItemSummary)),
  }),
);

export type DescribeOpsItemsResponse = {
  readonly NextToken?: typeof Schema.String.Type;
  readonly OpsItemSummaries?: ReadonlyArray<OpsItemSummary>;
};

export const GetOpsItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OpsItem: Schema.optionalKey(OpsItem),
  }),
);

export type GetOpsItemResponse = {
  readonly OpsItem?: OpsItem;
};

export const PatchRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PatchRules: Schema.Array(PatchRule).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "PatchRuleGroup" }),
);

export type PatchRuleGroup = {
  readonly PatchRules: ReadonlyArray<PatchRule>;
};

export const DescribeMaintenanceWindowTasksResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Tasks: Schema.optionalKey(Schema.Array(MaintenanceWindowTask)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeMaintenanceWindowTasksResult = {
  readonly Tasks?: ReadonlyArray<MaintenanceWindowTask>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListDocumentMetadataHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: Schema.optionalKey(DocumentName),
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      Author: Schema.optionalKey(Schema.String),
      Metadata: Schema.optionalKey(DocumentMetadataResponseInfo),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListDocumentMetadataHistoryResponse = {
  readonly Name?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly Author?: typeof Schema.String.Type;
  readonly Metadata?: DocumentMetadataResponseInfo;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateResourceDataSyncRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SyncName: ResourceDataSyncName,
      S3Destination: Schema.optionalKey(ResourceDataSyncS3Destination),
      SyncType: Schema.optionalKey(ResourceDataSyncType),
      SyncSource: Schema.optionalKey(ResourceDataSyncSource),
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
    Schema.Struct({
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
  Schema.Struct({
    SyncName: Schema.optionalKey(ResourceDataSyncName),
    SyncType: Schema.optionalKey(ResourceDataSyncType),
    SyncSource: Schema.optionalKey(ResourceDataSyncSourceWithState),
    S3Destination: Schema.optionalKey(ResourceDataSyncS3Destination),
    LastSyncTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastSuccessfulSyncTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    SyncLastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastStatus: Schema.optionalKey(LastResourceDataSyncStatus),
    SyncCreatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastSyncStatusMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResourceDataSyncItem" }),
);

export type ResourceDataSyncItem = {
  readonly SyncName?: ResourceDataSyncName;
  readonly SyncType?: ResourceDataSyncType;
  readonly SyncSource?: ResourceDataSyncSourceWithState;
  readonly S3Destination?: ResourceDataSyncS3Destination;
  readonly LastSyncTime?: typeof Schema.Number.Type;
  readonly LastSuccessfulSyncTime?: typeof Schema.Number.Type;
  readonly SyncLastModifiedTime?: typeof Schema.Number.Type;
  readonly LastStatus?: LastResourceDataSyncStatus;
  readonly SyncCreatedTime?: typeof Schema.Number.Type;
  readonly LastSyncStatusMessage?: typeof Schema.String.Type;
};

export const ListNodesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Nodes: Schema.optionalKey(
      Schema.Array(Node).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListNodesResult = {
  readonly Nodes?: ReadonlyArray<Node>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CloudConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          AzureConfiguration: AzureConfiguration,
        }).annotate({ title: "AzureConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CloudConnectorConfiguration" }),
);

export type CloudConnectorConfiguration = {
  readonly AzureConfiguration: AzureConfiguration;
};

export const GetInventoryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Entities: Schema.optionalKey(Schema.Array(InventoryResultEntity)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetInventoryResult = {
  readonly Entities?: ReadonlyArray<InventoryResultEntity>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetOpsSummaryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Entities: Schema.optionalKey(Schema.Array(OpsEntity)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type GetOpsSummaryResult = {
  readonly Entities?: ReadonlyArray<OpsEntity>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateAssociationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociationDescription: Schema.optionalKey(AssociationDescription),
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
    Schema.Struct({
      Entries: Schema.Array(CreateAssociationBatchRequestEntry).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      AssociationDispatchAssumeRole: Schema.optionalKey(
        AssociationDispatchAssumeRoleArn,
      ),
    }),
);

export type CreateAssociationBatchRequest = {
  readonly Entries: ReadonlyArray<CreateAssociationBatchRequestEntry>;
  readonly AssociationDispatchAssumeRole?: AssociationDispatchAssumeRoleArn;
};

export const FailedCreateAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Entry: Schema.optionalKey(CreateAssociationBatchRequestEntry),
    Message: Schema.optionalKey(Schema.String),
    Fault: Schema.optionalKey(Fault),
  }).annotate({ identifier: "FailedCreateAssociation" }),
);

export type FailedCreateAssociation = {
  readonly Entry?: CreateAssociationBatchRequestEntry;
  readonly Message?: typeof Schema.String.Type;
  readonly Fault?: Fault;
};

export const DescribeAutomationStepExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StepExecutions: Schema.optionalKey(Schema.Array(StepExecution)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAutomationStepExecutionsResult = {
  readonly StepExecutions?: ReadonlyArray<StepExecution>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ListAssociationVersionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AssociationVersions: Schema.optionalKey(
        Schema.Array(AssociationVersionInfo).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListAssociationVersionsResult = {
  readonly AssociationVersions?: ReadonlyArray<AssociationVersionInfo>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const StartChangeRequestExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ScheduledTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DocumentName: DocumentARN,
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      Parameters: Schema.optionalKey(AutomationParameterMap),
      ChangeRequestName: Schema.optionalKey(ChangeRequestName),
      ClientToken: Schema.optionalKey(IdempotencyToken),
      AutoApprove: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Runbooks: Schema.Array(Runbook).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      ScheduledEndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ChangeDetails: Schema.optionalKey(ChangeDetailsValue),
    }),
  );

export type StartChangeRequestExecutionRequest = {
  readonly ScheduledTime?: typeof Schema.Number.Type;
  readonly DocumentName: DocumentARN;
  readonly DocumentVersion?: DocumentVersion;
  readonly Parameters?: AutomationParameterMap;
  readonly ChangeRequestName?: ChangeRequestName;
  readonly ClientToken?: IdempotencyToken;
  readonly AutoApprove?: typeof Schema.Boolean.Type;
  readonly Runbooks: ReadonlyArray<Runbook>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ScheduledEndTime?: typeof Schema.Number.Type;
  readonly ChangeDetails?: ChangeDetailsValue;
};

export const AutomationExecutionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomationExecutionId: Schema.optionalKey(AutomationExecutionId),
      DocumentName: Schema.optionalKey(DocumentName),
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      AutomationExecutionStatus: Schema.optionalKey(AutomationExecutionStatus),
      ExecutionStartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ExecutionEndTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ExecutedBy: Schema.optionalKey(Schema.String),
      LogFile: Schema.optionalKey(Schema.String),
      Outputs: Schema.optionalKey(AutomationParameterMap),
      Mode: Schema.optionalKey(ExecutionMode),
      ParentAutomationExecutionId: Schema.optionalKey(AutomationExecutionId),
      CurrentStepName: Schema.optionalKey(Schema.String),
      CurrentAction: Schema.optionalKey(Schema.String),
      FailureMessage: Schema.optionalKey(Schema.String),
      WarningMessage: Schema.optionalKey(Schema.String),
      TargetParameterName: Schema.optionalKey(AutomationParameterKey),
      Targets: Schema.optionalKey(
        Schema.Array(Target).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      TargetMaps: Schema.optionalKey(
        Schema.Array(TargetMap).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(300).annotate({
            expected: "a value with a length of at most 300",
          }),
        ),
      ),
      ResolvedTargets: Schema.optionalKey(ResolvedTargets),
      MaxConcurrency: Schema.optionalKey(MaxConcurrency),
      MaxErrors: Schema.optionalKey(MaxErrors),
      Target: Schema.optionalKey(Schema.String),
      AutomationType: Schema.optionalKey(AutomationType),
      AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
      TriggeredAlarms: Schema.optionalKey(
        Schema.Array(AlarmStateInformation).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      TargetLocationsURL: Schema.optionalKey(TargetLocationsURL),
      AutomationSubtype: Schema.optionalKey(AutomationSubtype),
      ScheduledTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Runbooks: Schema.optionalKey(
        Schema.Array(Runbook).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      OpsItemId: Schema.optionalKey(Schema.String),
      AssociationId: Schema.optionalKey(Schema.String),
      ChangeRequestName: Schema.optionalKey(ChangeRequestName),
    }).annotate({ identifier: "AutomationExecutionMetadata" }),
);

export type AutomationExecutionMetadata = {
  readonly AutomationExecutionId?: AutomationExecutionId;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly ExecutionStartTime?: typeof Schema.Number.Type;
  readonly ExecutionEndTime?: typeof Schema.Number.Type;
  readonly ExecutedBy?: typeof Schema.String.Type;
  readonly LogFile?: typeof Schema.String.Type;
  readonly Outputs?: AutomationParameterMap;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: AutomationExecutionId;
  readonly CurrentStepName?: typeof Schema.String.Type;
  readonly CurrentAction?: typeof Schema.String.Type;
  readonly FailureMessage?: typeof Schema.String.Type;
  readonly WarningMessage?: typeof Schema.String.Type;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Target?: typeof Schema.String.Type;
  readonly AutomationType?: AutomationType;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: TargetLocationsURL;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: typeof Schema.Number.Type;
  readonly Runbooks?: ReadonlyArray<Runbook>;
  readonly OpsItemId?: typeof Schema.String.Type;
  readonly AssociationId?: typeof Schema.String.Type;
  readonly ChangeRequestName?: ChangeRequestName;
};

export const AutomationExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AutomationExecutionId: Schema.optionalKey(AutomationExecutionId),
    DocumentName: Schema.optionalKey(DocumentName),
    DocumentVersion: Schema.optionalKey(DocumentVersion),
    ExecutionStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExecutionEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AutomationExecutionStatus: Schema.optionalKey(AutomationExecutionStatus),
    StepExecutions: Schema.optionalKey(Schema.Array(StepExecution)),
    StepExecutionsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Parameters: Schema.optionalKey(AutomationParameterMap),
    Outputs: Schema.optionalKey(AutomationParameterMap),
    FailureMessage: Schema.optionalKey(Schema.String),
    WarningMessage: Schema.optionalKey(Schema.String),
    Mode: Schema.optionalKey(ExecutionMode),
    ParentAutomationExecutionId: Schema.optionalKey(AutomationExecutionId),
    ExecutedBy: Schema.optionalKey(Schema.String),
    CurrentStepName: Schema.optionalKey(Schema.String),
    CurrentAction: Schema.optionalKey(Schema.String),
    TargetParameterName: Schema.optionalKey(AutomationParameterKey),
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    TargetMaps: Schema.optionalKey(
      Schema.Array(TargetMap).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(300).annotate({
          expected: "a value with a length of at most 300",
        }),
      ),
    ),
    ResolvedTargets: Schema.optionalKey(ResolvedTargets),
    MaxConcurrency: Schema.optionalKey(MaxConcurrency),
    MaxErrors: Schema.optionalKey(MaxErrors),
    Target: Schema.optionalKey(Schema.String),
    TargetLocations: Schema.optionalKey(
      Schema.Array(TargetLocation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ProgressCounters: Schema.optionalKey(ProgressCounters),
    AlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    TriggeredAlarms: Schema.optionalKey(
      Schema.Array(AlarmStateInformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    TargetLocationsURL: Schema.optionalKey(TargetLocationsURL),
    AutomationSubtype: Schema.optionalKey(AutomationSubtype),
    ScheduledTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Runbooks: Schema.optionalKey(
      Schema.Array(Runbook).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    OpsItemId: Schema.optionalKey(Schema.String),
    AssociationId: Schema.optionalKey(Schema.String),
    ChangeRequestName: Schema.optionalKey(ChangeRequestName),
    Variables: Schema.optionalKey(AutomationParameterMap),
  }).annotate({ identifier: "AutomationExecution" }),
);

export type AutomationExecution = {
  readonly AutomationExecutionId?: AutomationExecutionId;
  readonly DocumentName?: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly ExecutionStartTime?: typeof Schema.Number.Type;
  readonly ExecutionEndTime?: typeof Schema.Number.Type;
  readonly AutomationExecutionStatus?: AutomationExecutionStatus;
  readonly StepExecutions?: ReadonlyArray<StepExecution>;
  readonly StepExecutionsTruncated?: typeof Schema.Boolean.Type;
  readonly Parameters?: AutomationParameterMap;
  readonly Outputs?: AutomationParameterMap;
  readonly FailureMessage?: typeof Schema.String.Type;
  readonly WarningMessage?: typeof Schema.String.Type;
  readonly Mode?: ExecutionMode;
  readonly ParentAutomationExecutionId?: AutomationExecutionId;
  readonly ExecutedBy?: typeof Schema.String.Type;
  readonly CurrentStepName?: typeof Schema.String.Type;
  readonly CurrentAction?: typeof Schema.String.Type;
  readonly TargetParameterName?: AutomationParameterKey;
  readonly Targets?: ReadonlyArray<Target>;
  readonly TargetMaps?: ReadonlyArray<TargetMap>;
  readonly ResolvedTargets?: ResolvedTargets;
  readonly MaxConcurrency?: MaxConcurrency;
  readonly MaxErrors?: MaxErrors;
  readonly Target?: typeof Schema.String.Type;
  readonly TargetLocations?: ReadonlyArray<TargetLocation>;
  readonly ProgressCounters?: ProgressCounters;
  readonly AlarmConfiguration?: AlarmConfiguration;
  readonly TriggeredAlarms?: ReadonlyArray<AlarmStateInformation>;
  readonly TargetLocationsURL?: TargetLocationsURL;
  readonly AutomationSubtype?: AutomationSubtype;
  readonly ScheduledTime?: typeof Schema.Number.Type;
  readonly Runbooks?: ReadonlyArray<Runbook>;
  readonly OpsItemId?: typeof Schema.String.Type;
  readonly AssociationId?: typeof Schema.String.Type;
  readonly ChangeRequestName?: ChangeRequestName;
  readonly Variables?: AutomationParameterMap;
};

export const ExecutionInputs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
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
  Schema.Struct({
    OperatingSystem: Schema.optionalKey(OperatingSystem),
    Name: BaselineName,
    GlobalFilters: Schema.optionalKey(PatchFilterGroup),
    ApprovalRules: Schema.optionalKey(PatchRuleGroup),
    ApprovedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
    RejectedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    RejectedPatchesAction: Schema.optionalKey(PatchAction),
    Description: Schema.optionalKey(BaselineDescription),
    Sources: Schema.optionalKey(
      Schema.Array(PatchSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
      PatchComplianceStatus,
    ),
    ClientToken: Schema.optionalKey(ClientToken),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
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
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema.Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly ClientToken?: ClientToken;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetPatchBaselineResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BaselineId: Schema.optionalKey(BaselineId),
    Name: Schema.optionalKey(BaselineName),
    OperatingSystem: Schema.optionalKey(OperatingSystem),
    GlobalFilters: Schema.optionalKey(PatchFilterGroup),
    ApprovalRules: Schema.optionalKey(PatchRuleGroup),
    ApprovedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
    RejectedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    RejectedPatchesAction: Schema.optionalKey(PatchAction),
    PatchGroups: Schema.optionalKey(Schema.Array(PatchGroup)),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Description: Schema.optionalKey(BaselineDescription),
    Sources: Schema.optionalKey(
      Schema.Array(PatchSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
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
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema.Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly PatchGroups?: ReadonlyArray<PatchGroup>;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly ModifiedDate?: typeof Schema.Number.Type;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const UpdatePatchBaselineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BaselineId: BaselineId,
    Name: Schema.optionalKey(BaselineName),
    GlobalFilters: Schema.optionalKey(PatchFilterGroup),
    ApprovalRules: Schema.optionalKey(PatchRuleGroup),
    ApprovedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
    RejectedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    RejectedPatchesAction: Schema.optionalKey(PatchAction),
    Description: Schema.optionalKey(BaselineDescription),
    Sources: Schema.optionalKey(
      Schema.Array(PatchSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
      PatchComplianceStatus,
    ),
    Replace: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdatePatchBaselineRequest = {
  readonly BaselineId: BaselineId;
  readonly Name?: BaselineName;
  readonly GlobalFilters?: PatchFilterGroup;
  readonly ApprovalRules?: PatchRuleGroup;
  readonly ApprovedPatches?: ReadonlyArray<PatchId>;
  readonly ApprovedPatchesComplianceLevel?: PatchComplianceLevel;
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema.Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
  readonly Replace?: typeof Schema.Boolean.Type;
};

export const UpdatePatchBaselineResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BaselineId: Schema.optionalKey(BaselineId),
    Name: Schema.optionalKey(BaselineName),
    OperatingSystem: Schema.optionalKey(OperatingSystem),
    GlobalFilters: Schema.optionalKey(PatchFilterGroup),
    ApprovalRules: Schema.optionalKey(PatchRuleGroup),
    ApprovedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    ApprovedPatchesEnableNonSecurity: Schema.optionalKey(Schema.Boolean),
    RejectedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    RejectedPatchesAction: Schema.optionalKey(PatchAction),
    CreatedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ModifiedDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Description: Schema.optionalKey(BaselineDescription),
    Sources: Schema.optionalKey(
      Schema.Array(PatchSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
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
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema.Boolean.Type;
  readonly RejectedPatches?: ReadonlyArray<PatchId>;
  readonly RejectedPatchesAction?: PatchAction;
  readonly CreatedDate?: typeof Schema.Number.Type;
  readonly ModifiedDate?: typeof Schema.Number.Type;
  readonly Description?: BaselineDescription;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const BaselineOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OperatingSystem: Schema.optionalKey(OperatingSystem),
    GlobalFilters: Schema.optionalKey(PatchFilterGroup),
    ApprovalRules: Schema.optionalKey(PatchRuleGroup),
    ApprovedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ApprovedPatchesComplianceLevel: Schema.optionalKey(PatchComplianceLevel),
    RejectedPatches: Schema.optionalKey(
      Schema.Array(PatchId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    RejectedPatchesAction: Schema.optionalKey(PatchAction),
    ApprovedPatchesEnableNonSecurity: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Sources: Schema.optionalKey(
      Schema.Array(PatchSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    AvailableSecurityUpdatesComplianceStatus: Schema.optionalKey(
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
  readonly ApprovedPatchesEnableNonSecurity?: typeof Schema.Boolean.Type;
  readonly Sources?: ReadonlyArray<PatchSource>;
  readonly AvailableSecurityUpdatesComplianceStatus?: PatchComplianceStatus;
};

export const ListResourceDataSyncResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceDataSyncItems: Schema.optionalKey(
      Schema.Array(ResourceDataSyncItem),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListResourceDataSyncResult = {
  readonly ResourceDataSyncItems?: ReadonlyArray<ResourceDataSyncItem>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DisplayName: DisplayName,
      RoleArn: CloudConnectorIamRoleArn,
      Description: Schema.optionalKey(CloudConnectorDescription),
      Configuration: CloudConnectorConfiguration,
      ConfigConnectorArn: ConfigConnectorArn,
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
    }),
);

export type CreateCloudConnectorRequest = {
  readonly DisplayName: DisplayName;
  readonly RoleArn: CloudConnectorIamRoleArn;
  readonly Description?: CloudConnectorDescription;
  readonly Configuration: CloudConnectorConfiguration;
  readonly ConfigConnectorArn: ConfigConnectorArn;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const GetCloudConnectorResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CloudConnectorArn: Schema.optionalKey(CloudConnectorArn),
    DisplayName: Schema.optionalKey(DisplayName),
    Description: Schema.optionalKey(CloudConnectorDescription),
    RoleArn: Schema.optionalKey(CloudConnectorIamRoleArn),
    Configuration: Schema.optionalKey(CloudConnectorConfiguration),
    ConfigConnectorArn: Schema.optionalKey(ConfigConnectorArn),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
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
  readonly CreatedAt?: typeof Schema.Number.Type;
  readonly UpdatedAt?: typeof Schema.Number.Type;
};

export const UpdateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CloudConnectorId: CloudConnectorId,
      DisplayName: Schema.optionalKey(DisplayName),
      Configuration: Schema.optionalKey(CloudConnectorConfiguration),
      Description: Schema.optionalKey(CloudConnectorDescription),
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
    Schema.Struct({
      Successful: Schema.optionalKey(Schema.Array(AssociationDescription)),
      Failed: Schema.optionalKey(Schema.Array(FailedCreateAssociation)),
    }),
);

export type CreateAssociationBatchResult = {
  readonly Successful?: ReadonlyArray<AssociationDescription>;
  readonly Failed?: ReadonlyArray<FailedCreateAssociation>;
};

export const DescribeAutomationExecutionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AutomationExecutionMetadataList: Schema.optionalKey(
        Schema.Array(AutomationExecutionMetadata),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAutomationExecutionsResult = {
  readonly AutomationExecutionMetadataList?: ReadonlyArray<AutomationExecutionMetadata>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const GetAutomationExecutionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AutomationExecution: Schema.optionalKey(AutomationExecution),
    }),
);

export type GetAutomationExecutionResult = {
  readonly AutomationExecution?: AutomationExecution;
};

export const StartExecutionPreviewRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DocumentName: DocumentName,
      DocumentVersion: Schema.optionalKey(DocumentVersion),
      ExecutionInputs: Schema.optionalKey(ExecutionInputs),
    }),
);

export type StartExecutionPreviewRequest = {
  readonly DocumentName: DocumentName;
  readonly DocumentVersion?: DocumentVersion;
  readonly ExecutionInputs?: ExecutionInputs;
};

export const GetDeployablePatchSnapshotForInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InstanceId: InstanceId,
      SnapshotId: SnapshotId,
      BaselineOverride: Schema.optionalKey(BaselineOverride),
      UseS3DualStackEndpoint: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
  );

export type GetDeployablePatchSnapshotForInstanceRequest = {
  readonly InstanceId: InstanceId;
  readonly SnapshotId: SnapshotId;
  readonly BaselineOverride?: BaselineOverride;
  readonly UseS3DualStackEndpoint?: typeof Schema.Boolean.Type;
};
