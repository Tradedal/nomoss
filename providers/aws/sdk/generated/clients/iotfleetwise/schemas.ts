// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotfleetwise:[a-z0-9-]+:[0-9]{12}:model-manifest\\/[a-zA-Z\\d\\-_:]{1,100}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z\\d\\-_:]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotfleetwise:[a-z0-9-]+:[0-9]{12}:campaign\\/[a-zA-Z\\d\\-_:]{1,100}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_.]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w|*|-]+(\\.[\\w|*|-]+)*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_\\/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:(aws[a-zA-Z0-9-]*):s3:::.+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_:./!*'()]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):timestream:[a-zA-Z0-9-]+:[0-9]{12}:database\\/[a-zA-Z0-9_.-]+\\/table\\/[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-#:./]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!.*\\.\\.)[a-zA-Z0-9_\\-#:.]+$", "u"),
  ),
);

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type LimitExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = LimitExceededException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    quotaCode: Schema_optionalKey(Schema_String),
    serviceCode: Schema_optionalKey(Schema_String),
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resource: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resource: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const GetEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetEncryptionConfigurationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const GetLoggingOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type GetLoggingOptionsRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const GetRegisterAccountStatusRequest = GetLoggingOptionsRequest;

export type GetRegisterAccountStatusRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const VehicleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "vehicleName" }),
  ),
);

export type VehicleName = typeof Schema_String.Type;

export const FleetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "fleetId" }),
  ),
);

export type FleetId = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "unknownOperation"
  | "cannotParse"
  | "fieldValidationFailed"
  | "other";

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const CampaignName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "campaignName" }),
  ),
);

export type CampaignName = typeof Schema_String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "description" }),
  ),
);

export type Description = typeof Schema_String.Type;

export const DiagnosticsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OFF"),
    Schema_Literal("SEND_ACTIVE_DTCS"),
  ]).annotate({ identifier: "DiagnosticsMode" }),
);

export type DiagnosticsMode = "OFF" | "SEND_ACTIVE_DTCS";

export const SpoolingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OFF"), Schema_Literal("TO_DISK")]).annotate({
    identifier: "SpoolingMode",
  }),
);

export type SpoolingMode = "OFF" | "TO_DISK";

export const Compression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OFF"), Schema_Literal("SNAPPY")]).annotate({
    identifier: "Compression",
  }),
);

export type Compression = "OFF" | "SNAPPY";

export const NodePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150),
    schemaPattern_5.annotate({ identifier: "NodePath" }),
  ),
);

export type NodePath = typeof Schema_String.Type;

export const CampaignArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "campaignArn" })),
);

export type CampaignArn = typeof Schema_String.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "resourceName" }),
  ),
);

export type ResourceName = typeof Schema_String.Type;

export const DefaultForUnmappedSignalsType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("CUSTOM_DECODING").annotate({
      identifier: "DefaultForUnmappedSignalsType",
    }),
);

export type DefaultForUnmappedSignalsType = "CUSTOM_DECODING";

export const ResourceUniqueId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(26),
    Schema_isMaxCodePoints(26),
    schemaPattern_7.annotate({ identifier: "ResourceUniqueId" }),
  ),
);

export type ResourceUniqueId = typeof Schema_String.Type;

export const AttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(150),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "attributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const VehicleAssociationBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CreateIotThing"),
    Schema_Literal("ValidateIotThingExists"),
  ]).annotate({ identifier: "VehicleAssociationBehavior" }),
);

export type VehicleAssociationBehavior =
  | "CreateIotThing"
  | "ValidateIotThingExists";

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "ResourceIdentifier" }),
  ),
);

export type ResourceIdentifier = typeof Schema_String.Type;

export const CampaignStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("WAITING_FOR_APPROVAL"),
    Schema_Literal("RUNNING"),
    Schema_Literal("SUSPENDED"),
  ]).annotate({ identifier: "CampaignStatus" }),
);

export type CampaignStatus =
  | "CREATING"
  | "WAITING_FOR_APPROVAL"
  | "RUNNING"
  | "SUSPENDED";

export const ManifestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DRAFT"),
    Schema_Literal("INVALID"),
    Schema_Literal("VALIDATING"),
  ]).annotate({ identifier: "ManifestStatus" }),
);

export type ManifestStatus = "ACTIVE" | "DRAFT" | "INVALID" | "VALIDATING";

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "message" }),
  ),
);

export type Message = typeof Schema_String.Type;

export const EncryptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILURE"),
  ]).annotate({ identifier: "EncryptionStatus" }),
);

export type EncryptionStatus = "PENDING" | "SUCCESS" | "FAILURE";

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KMS_BASED_ENCRYPTION"),
    Schema_Literal("FLEETWISE_DEFAULT_ENCRYPTION"),
  ]).annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType =
  | "KMS_BASED_ENCRYPTION"
  | "FLEETWISE_DEFAULT_ENCRYPTION";

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGISTRATION_PENDING"),
    Schema_Literal("REGISTRATION_SUCCESS"),
    Schema_Literal("REGISTRATION_FAILURE"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus =
  | "REGISTRATION_PENDING"
  | "REGISTRATION_SUCCESS"
  | "REGISTRATION_FAILURE";

export const NodeCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalNodes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    totalBranches: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    totalSensors: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    totalAttributes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    totalActuators: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    totalStructs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    totalProperties: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "NodeCounts" }),
);

export type NodeCounts = {
  readonly totalNodes?: typeof Schema_Number.Type;
  readonly totalBranches?: typeof Schema_Number.Type;
  readonly totalSensors?: typeof Schema_Number.Type;
  readonly totalAttributes?: typeof Schema_Number.Type;
  readonly totalActuators?: typeof Schema_Number.Type;
  readonly totalStructs?: typeof Schema_Number.Type;
  readonly totalProperties?: typeof Schema_Number.Type;
};

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "nextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const FormattedVss = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        vssJson: Schema_String,
      }).annotate({ title: "vssJson" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FormattedVss" }),
);

export type FormattedVss = {
  readonly vssJson: typeof Schema_String.Type;
};

export const StatusStr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_9.annotate({ identifier: "statusStr" }),
  ),
);

export type StatusStr = typeof Schema_String.Type;

export const ListResponseScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("METADATA_ONLY").annotate({ identifier: "ListResponseScope" }),
);

export type ListResponseScope = "METADATA_ONLY";

export const SignalNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SENSOR"),
    Schema_Literal("ACTUATOR"),
    Schema_Literal("ATTRIBUTE"),
    Schema_Literal("BRANCH"),
    Schema_Literal("CUSTOM_STRUCT"),
    Schema_Literal("CUSTOM_PROPERTY"),
  ]).annotate({ identifier: "SignalNodeType" }),
);

export type SignalNodeType =
  | "SENSOR"
  | "ACTUATOR"
  | "ATTRIBUTE"
  | "BRANCH"
  | "CUSTOM_STRUCT"
  | "CUSTOM_PROPERTY";

export const SignalCatalogSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    creationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SignalCatalogSummary" }),
);

export type SignalCatalogSummary = {
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
};

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_10.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150),
    schemaPattern_8.annotate({ identifier: "attributeName" }),
  ),
);

export type AttributeName = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const UpdateCampaignAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("APPROVE"),
    Schema_Literal("SUSPEND"),
    Schema_Literal("RESUME"),
    Schema_Literal("UPDATE"),
  ]).annotate({ identifier: "UpdateCampaignAction" }),
);

export type UpdateCampaignAction = "APPROVE" | "SUSPEND" | "RESUME" | "UPDATE";

export const FullyQualifiedName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150),
    schemaPattern_5.annotate({ identifier: "FullyQualifiedName" }),
  ),
);

export type FullyQualifiedName = typeof Schema_String.Type;

export const InterfaceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_11.annotate({ identifier: "InterfaceId" }),
  ),
);

export type InterfaceId = typeof Schema_String.Type;

export const UpdateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Overwrite"), Schema_Literal("Merge")]).annotate(
    { identifier: "UpdateMode" },
  ),
);

export type UpdateMode = "Overwrite" | "Merge";

export const WildcardSignalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150),
    schemaPattern_12.annotate({ identifier: "wildcardSignalName" }),
  ),
);

export type WildcardSignalName = typeof Schema_String.Type;

export const DataPartitionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "DataPartitionId" }),
  ),
);

export type DataPartitionId = typeof Schema_String.Type;

export const TimeBasedCollectionScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    periodMs: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(10000).annotate({
        expected: "a value greater than or equal to 10000",
      }),
      Schema_isLessThanOrEqualTo(86400000).annotate({
        expected: "a value less than or equal to 86400000",
      }),
    ),
  }).annotate({ identifier: "TimeBasedCollectionScheme" }),
);

export type TimeBasedCollectionScheme = {
  readonly periodMs: typeof Schema_Number.Type;
};

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ActionEventExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "actionEventExpression",
    }),
  ),
);

export type ActionEventExpression = typeof Schema_String.Type;

export const SignalDecoderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CAN_SIGNAL"),
    Schema_Literal("OBD_SIGNAL"),
    Schema_Literal("MESSAGE_SIGNAL"),
    Schema_Literal("CUSTOM_DECODING_SIGNAL"),
  ]).annotate({ identifier: "SignalDecoderType" }),
);

export type SignalDecoderType =
  | "CAN_SIGNAL"
  | "OBD_SIGNAL"
  | "MESSAGE_SIGNAL"
  | "CUSTOM_DECODING_SIGNAL";

export const NetworkInterfaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CAN_INTERFACE"),
    Schema_Literal("OBD_INTERFACE"),
    Schema_Literal("VEHICLE_MIDDLEWARE"),
    Schema_Literal("CUSTOM_DECODING_INTERFACE"),
  ]).annotate({ identifier: "NetworkInterfaceType" }),
);

export type NetworkInterfaceType =
  | "CAN_INTERFACE"
  | "OBD_INTERFACE"
  | "VEHICLE_MIDDLEWARE"
  | "CUSTOM_DECODING_INTERFACE";

export const SignalDecoderFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DUPLICATE_SIGNAL"),
    Schema_Literal("CONFLICTING_SIGNAL"),
    Schema_Literal("SIGNAL_TO_ADD_ALREADY_EXISTS"),
    Schema_Literal("SIGNAL_NOT_ASSOCIATED_WITH_NETWORK_INTERFACE"),
    Schema_Literal(
      "NETWORK_INTERFACE_TYPE_INCOMPATIBLE_WITH_SIGNAL_DECODER_TYPE",
    ),
    Schema_Literal("SIGNAL_NOT_IN_MODEL"),
    Schema_Literal("CAN_SIGNAL_INFO_IS_NULL"),
    Schema_Literal("OBD_SIGNAL_INFO_IS_NULL"),
    Schema_Literal("NO_DECODER_INFO_FOR_SIGNAL_IN_MODEL"),
    Schema_Literal("MESSAGE_SIGNAL_INFO_IS_NULL"),
    Schema_Literal("SIGNAL_DECODER_TYPE_INCOMPATIBLE_WITH_MESSAGE_SIGNAL_TYPE"),
    Schema_Literal("STRUCT_SIZE_MISMATCH"),
    Schema_Literal("NO_SIGNAL_IN_CATALOG_FOR_DECODER_SIGNAL"),
    Schema_Literal("SIGNAL_DECODER_INCOMPATIBLE_WITH_SIGNAL_CATALOG"),
    Schema_Literal("EMPTY_MESSAGE_SIGNAL"),
    Schema_Literal("CUSTOM_DECODING_SIGNAL_INFO_IS_NULL"),
  ]).annotate({ identifier: "SignalDecoderFailureReason" }),
);

export type SignalDecoderFailureReason =
  | "DUPLICATE_SIGNAL"
  | "CONFLICTING_SIGNAL"
  | "SIGNAL_TO_ADD_ALREADY_EXISTS"
  | "SIGNAL_NOT_ASSOCIATED_WITH_NETWORK_INTERFACE"
  | "NETWORK_INTERFACE_TYPE_INCOMPATIBLE_WITH_SIGNAL_DECODER_TYPE"
  | "SIGNAL_NOT_IN_MODEL"
  | "CAN_SIGNAL_INFO_IS_NULL"
  | "OBD_SIGNAL_INFO_IS_NULL"
  | "NO_DECODER_INFO_FOR_SIGNAL_IN_MODEL"
  | "MESSAGE_SIGNAL_INFO_IS_NULL"
  | "SIGNAL_DECODER_TYPE_INCOMPATIBLE_WITH_MESSAGE_SIGNAL_TYPE"
  | "STRUCT_SIZE_MISMATCH"
  | "NO_SIGNAL_IN_CATALOG_FOR_DECODER_SIGNAL"
  | "SIGNAL_DECODER_INCOMPATIBLE_WITH_SIGNAL_CATALOG"
  | "EMPTY_MESSAGE_SIGNAL"
  | "CUSTOM_DECODING_SIGNAL_INFO_IS_NULL";

export const NetworkInterfaceFailureReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DUPLICATE_NETWORK_INTERFACE"),
      Schema_Literal("CONFLICTING_NETWORK_INTERFACE"),
      Schema_Literal("NETWORK_INTERFACE_TO_ADD_ALREADY_EXISTS"),
      Schema_Literal("CAN_NETWORK_INTERFACE_INFO_IS_NULL"),
      Schema_Literal("OBD_NETWORK_INTERFACE_INFO_IS_NULL"),
      Schema_Literal("NETWORK_INTERFACE_TO_REMOVE_ASSOCIATED_WITH_SIGNALS"),
      Schema_Literal("VEHICLE_MIDDLEWARE_NETWORK_INTERFACE_INFO_IS_NULL"),
      Schema_Literal("CUSTOM_DECODING_SIGNAL_NETWORK_INTERFACE_INFO_IS_NULL"),
    ]).annotate({ identifier: "NetworkInterfaceFailureReason" }),
);

export type NetworkInterfaceFailureReason =
  | "DUPLICATE_NETWORK_INTERFACE"
  | "CONFLICTING_NETWORK_INTERFACE"
  | "NETWORK_INTERFACE_TO_ADD_ALREADY_EXISTS"
  | "CAN_NETWORK_INTERFACE_INFO_IS_NULL"
  | "OBD_NETWORK_INTERFACE_INFO_IS_NULL"
  | "NETWORK_INTERFACE_TO_REMOVE_ASSOCIATED_WITH_SIGNALS"
  | "VEHICLE_MIDDLEWARE_NETWORK_INTERFACE_INFO_IS_NULL"
  | "CUSTOM_DECODING_SIGNAL_NETWORK_INTERFACE_INFO_IS_NULL";

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OFF"), Schema_Literal("ERROR")]).annotate({
    identifier: "LogType",
  }),
);

export type LogType = "OFF" | "ERROR";

export const CloudWatchLogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "CloudWatchLogGroupName" }),
  ),
);

export type CloudWatchLogGroupName = typeof Schema_String.Type;

export const TimestreamDatabaseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "TimestreamDatabaseName" }),
  ),
);

export type TimestreamDatabaseName = typeof Schema_String.Type;

export const TimestreamTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "TimestreamTableName" }),
  ),
);

export type TimestreamTableName = typeof Schema_String.Type;

export const VehicleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("READY"),
    Schema_Literal("HEALTHY"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("DELETING"),
    Schema_Literal("READY_FOR_CHECKIN"),
  ]).annotate({ identifier: "VehicleState" }),
);

export type VehicleState =
  | "CREATED"
  | "READY"
  | "HEALTHY"
  | "SUSPENDED"
  | "DELETING"
  | "READY_FOR_CHECKIN";

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_15.annotate({ identifier: "IAMRoleArn" }),
  ),
);

export type IAMRoleArn = typeof Schema_String.Type;

export const EventExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "eventExpression" }),
  ),
);

export type EventExpression = typeof Schema_String.Type;

export const TriggerMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALWAYS"),
    Schema_Literal("RISING_EDGE"),
  ]).annotate({ identifier: "TriggerMode" }),
);

export type TriggerMode = "ALWAYS" | "RISING_EDGE";

export const S3BucketArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(100),
    schemaPattern_16.annotate({ identifier: "S3BucketArn" }),
  ),
);

export type S3BucketArn = typeof Schema_String.Type;

export const DataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSON"), Schema_Literal("PARQUET")]).annotate({
    identifier: "DataFormat",
  }),
);

export type DataFormat = "JSON" | "PARQUET";

export const StorageCompressionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NONE"), Schema_Literal("GZIP")]).annotate({
    identifier: "StorageCompressionFormat",
  }),
);

export type StorageCompressionFormat = "NONE" | "GZIP";

export const Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_17.annotate({ identifier: "Prefix" }),
  ),
);

export type Prefix = typeof Schema_String.Type;

export const TimestreamTableArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "TimestreamTableArn" }),
  ),
);

export type TimestreamTableArn = typeof Schema_String.Type;

export const MqttTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_19.annotate({ identifier: "MqttTopicArn" }),
  ),
);

export type MqttTopicArn = typeof Schema_String.Type;

export const StorageLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "StorageLocation" }),
  ),
);

export type StorageLocation = typeof Schema_String.Type;

export const TimeBasedSignalFetchConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionFrequencyMs: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(9223372036854776000).annotate({
        expected: "a value less than or equal to 9223372036854776000",
      }),
    ),
  }).annotate({ identifier: "TimeBasedSignalFetchConfig" }),
);

export type TimeBasedSignalFetchConfig = {
  readonly executionFrequencyMs: typeof Schema_Number.Type;
};

export const CanSignalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_5.annotate({ identifier: "CanSignalName" }),
  ),
);

export type CanSignalName = typeof Schema_String.Type;

export const SignalValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INTEGER"),
    Schema_Literal("FLOATING_POINT"),
  ]).annotate({ identifier: "SignalValueType" }),
);

export type SignalValueType = "INTEGER" | "FLOATING_POINT";

export const TopicName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150),
    schemaPattern_20.annotate({ identifier: "TopicName" }),
  ),
);

export type TopicName = typeof Schema_String.Type;

export const CustomDecodingId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150),
    schemaPattern_21.annotate({ identifier: "CustomDecodingId" }),
  ),
);

export type CustomDecodingId = typeof Schema_String.Type;

export const CanInterfaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_5.annotate({ identifier: "CanInterfaceName" }),
  ),
);

export type CanInterfaceName = typeof Schema_String.Type;

export const ProtocolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_5.annotate({ identifier: "ProtocolName" }),
  ),
);

export type ProtocolName = typeof Schema_String.Type;

export const ProtocolVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_5.annotate({ identifier: "ProtocolVersion" }),
  ),
);

export type ProtocolVersion = typeof Schema_String.Type;

export const ObdInterfaceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_5.annotate({ identifier: "ObdInterfaceName" }),
  ),
);

export type ObdInterfaceName = typeof Schema_String.Type;

export const ObdStandard = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "ObdStandard" }),
  ),
);

export type ObdStandard = typeof Schema_String.Type;

export const VehicleMiddlewareName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({
      identifier: "VehicleMiddlewareName",
    }),
  ),
);

export type VehicleMiddlewareName = typeof Schema_String.Type;

export const VehicleMiddlewareProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ROS_2").annotate({ identifier: "VehicleMiddlewareProtocol" }),
);

export type VehicleMiddlewareProtocol = "ROS_2";

export const CustomDecodingSignalInterfaceName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2.annotate({
        identifier: "CustomDecodingSignalInterfaceName",
      }),
    ),
  );

export type CustomDecodingSignalInterfaceName = typeof Schema_String.Type;

export const NodeDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INT8"),
    Schema_Literal("UINT8"),
    Schema_Literal("INT16"),
    Schema_Literal("UINT16"),
    Schema_Literal("INT32"),
    Schema_Literal("UINT32"),
    Schema_Literal("INT64"),
    Schema_Literal("UINT64"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("FLOAT"),
    Schema_Literal("DOUBLE"),
    Schema_Literal("STRING"),
    Schema_Literal("UNIX_TIMESTAMP"),
    Schema_Literal("INT8_ARRAY"),
    Schema_Literal("UINT8_ARRAY"),
    Schema_Literal("INT16_ARRAY"),
    Schema_Literal("UINT16_ARRAY"),
    Schema_Literal("INT32_ARRAY"),
    Schema_Literal("UINT32_ARRAY"),
    Schema_Literal("INT64_ARRAY"),
    Schema_Literal("UINT64_ARRAY"),
    Schema_Literal("BOOLEAN_ARRAY"),
    Schema_Literal("FLOAT_ARRAY"),
    Schema_Literal("DOUBLE_ARRAY"),
    Schema_Literal("STRING_ARRAY"),
    Schema_Literal("UNIX_TIMESTAMP_ARRAY"),
    Schema_Literal("UNKNOWN"),
    Schema_Literal("STRUCT"),
    Schema_Literal("STRUCT_ARRAY"),
  ]).annotate({ identifier: "NodeDataType" }),
);

export type NodeDataType =
  | "INT8"
  | "UINT8"
  | "INT16"
  | "UINT16"
  | "INT32"
  | "UINT32"
  | "INT64"
  | "UINT64"
  | "BOOLEAN"
  | "FLOAT"
  | "DOUBLE"
  | "STRING"
  | "UNIX_TIMESTAMP"
  | "INT8_ARRAY"
  | "UINT8_ARRAY"
  | "INT16_ARRAY"
  | "UINT16_ARRAY"
  | "INT32_ARRAY"
  | "UINT32_ARRAY"
  | "INT64_ARRAY"
  | "UINT64_ARRAY"
  | "BOOLEAN_ARRAY"
  | "FLOAT_ARRAY"
  | "DOUBLE_ARRAY"
  | "STRING_ARRAY"
  | "UNIX_TIMESTAMP_ARRAY"
  | "UNKNOWN"
  | "STRUCT"
  | "STRUCT_ARRAY";

export const NodeDataEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("BINARY"), Schema_Literal("TYPED")]).annotate({
    identifier: "NodeDataEncoding",
  }),
);

export type NodeDataEncoding = "BINARY" | "TYPED";

export const OnChangeStateTemplateUpdateStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "OnChangeStateTemplateUpdateStrategy" }),
  );

export type OnChangeStateTemplateUpdateStrategy = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const NetworkFileBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(200000000).annotate({
      identifier: "NetworkFileBlob",
    }),
  ),
);

export type NetworkFileBlob = typeof Schema_String.Type;

export const ModelSignalsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ModelSignalsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ModelSignalsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const StorageMaximumSizeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MB"),
    Schema_Literal("GB"),
    Schema_Literal("TB"),
  ]).annotate({ identifier: "StorageMaximumSizeUnit" }),
);

export type StorageMaximumSizeUnit = "MB" | "GB" | "TB";

export const StorageMinimumTimeToLiveUnit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("HOURS"),
      Schema_Literal("DAYS"),
      Schema_Literal("WEEKS"),
    ]).annotate({ identifier: "StorageMinimumTimeToLiveUnit" }),
);

export type StorageMinimumTimeToLiveUnit = "HOURS" | "DAYS" | "WEEKS";

export const FetchConfigEventExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(400).annotate({
      identifier: "fetchConfigEventExpression",
    }),
  ),
);

export type FetchConfigEventExpression = typeof Schema_String.Type;

export const StructureMessageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(150).annotate({
      identifier: "StructureMessageName",
    }),
  ),
);

export type StructureMessageName = typeof Schema_String.Type;

export const StructuredMessageListType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FIXED_CAPACITY"),
    Schema_Literal("DYNAMIC_UNBOUNDED_CAPACITY"),
    Schema_Literal("DYNAMIC_BOUNDED_CAPACITY"),
  ]).annotate({ identifier: "StructuredMessageListType" }),
);

export type StructuredMessageListType =
  | "FIXED_CAPACITY"
  | "DYNAMIC_UNBOUNDED_CAPACITY"
  | "DYNAMIC_BOUNDED_CAPACITY";

export const TimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MILLISECOND"),
    Schema_Literal("SECOND"),
    Schema_Literal("MINUTE"),
    Schema_Literal("HOUR"),
  ]).annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit = "MILLISECOND" | "SECOND" | "MINUTE" | "HOUR";

export const ROS2PrimitiveType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BOOL"),
    Schema_Literal("BYTE"),
    Schema_Literal("CHAR"),
    Schema_Literal("FLOAT32"),
    Schema_Literal("FLOAT64"),
    Schema_Literal("INT8"),
    Schema_Literal("UINT8"),
    Schema_Literal("INT16"),
    Schema_Literal("UINT16"),
    Schema_Literal("INT32"),
    Schema_Literal("UINT32"),
    Schema_Literal("INT64"),
    Schema_Literal("UINT64"),
    Schema_Literal("STRING"),
    Schema_Literal("WSTRING"),
  ]).annotate({ identifier: "ROS2PrimitiveType" }),
);

export type ROS2PrimitiveType =
  | "BOOL"
  | "BYTE"
  | "CHAR"
  | "FLOAT32"
  | "FLOAT64"
  | "INT8"
  | "UINT8"
  | "INT16"
  | "UINT16"
  | "INT32"
  | "UINT32"
  | "INT64"
  | "UINT64"
  | "STRING"
  | "WSTRING";

export const CreateVehicleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    arn: Schema_optionalKey(Schema_String),
    thingArn: Schema_optionalKey(Schema_String),
  }),
);

export type CreateVehicleResponse = {
  readonly vehicleName?: VehicleName;
  readonly arn?: typeof Schema_String.Type;
  readonly thingArn?: typeof Schema_String.Type;
};

export const DeleteVehicleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
  }),
);

export type DeleteVehicleRequest = {
  readonly vehicleName: VehicleName;
};

export const DeleteVehicleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
    arn: Schema_String,
  }),
);

export type DeleteVehicleResponse = {
  readonly vehicleName: VehicleName;
  readonly arn: typeof Schema_String.Type;
};

export const GetVehicleRequest = DeleteVehicleRequest;

export type GetVehicleRequest = {
  readonly vehicleName: VehicleName;
};

export const UpdateVehicleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    arn: Schema_optionalKey(Schema_String),
  }),
);

export type UpdateVehicleResponse = {
  readonly vehicleName?: VehicleName;
  readonly arn?: typeof Schema_String.Type;
};

export const CreateVehicleResponseItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    arn: Schema_optionalKey(Schema_String),
    thingArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CreateVehicleResponseItem" }),
);

export type CreateVehicleResponseItem = {
  readonly vehicleName?: VehicleName;
  readonly arn?: typeof Schema_String.Type;
  readonly thingArn?: typeof Schema_String.Type;
};

export const CreateVehicleError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    code: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CreateVehicleError" }),
);

export type CreateVehicleError = {
  readonly vehicleName?: VehicleName;
  readonly code?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const UpdateVehicleResponseItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    arn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UpdateVehicleResponseItem" }),
);

export type UpdateVehicleResponseItem = {
  readonly vehicleName?: VehicleName;
  readonly arn?: typeof Schema_String.Type;
};

export const UpdateVehicleError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UpdateVehicleError" }),
);

export type UpdateVehicleError = {
  readonly vehicleName?: VehicleName;
  readonly code?: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const AssociateVehicleFleetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vehicleName: VehicleName,
      fleetId: FleetId,
    }),
);

export type AssociateVehicleFleetRequest = {
  readonly vehicleName: VehicleName;
  readonly fleetId: FleetId;
};

export const CreateFleetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: FleetId,
    arn: Schema_String,
  }),
);

export type CreateFleetResponse = {
  readonly id: FleetId;
  readonly arn: typeof Schema_String.Type;
};

export const DeleteFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: FleetId,
  }),
);

export type DeleteFleetRequest = {
  readonly fleetId: FleetId;
};

export const DeleteFleetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(FleetId),
    arn: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteFleetResponse = {
  readonly id?: FleetId;
  readonly arn?: typeof Schema_String.Type;
};

export const DisassociateVehicleFleetRequest = AssociateVehicleFleetRequest;

export type DisassociateVehicleFleetRequest = {
  readonly vehicleName: VehicleName;
  readonly fleetId: FleetId;
};

export const GetFleetRequest = DeleteFleetRequest;

export type GetFleetRequest = {
  readonly fleetId: FleetId;
};

export const UpdateFleetResponse = DeleteFleetResponse;

export type UpdateFleetResponse = {
  readonly id?: FleetId;
  readonly arn?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(ValidationExceptionReason),
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const DeleteCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CampaignName,
  }),
);

export type DeleteCampaignRequest = {
  readonly name: CampaignName;
};

export const GetCampaignRequest = DeleteCampaignRequest;

export type GetCampaignRequest = {
  readonly name: CampaignName;
};

export const GetFleetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: FleetId,
    arn: Schema_String,
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_String,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetFleetResponse = {
  readonly id: FleetId;
  readonly arn: typeof Schema_String.Type;
  readonly description?: Description;
  readonly signalCatalogArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const UpdateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: FleetId,
    description: Schema_optionalKey(Description),
  }),
);

export type UpdateFleetRequest = {
  readonly fleetId: FleetId;
  readonly description?: Description;
};

export const FleetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: FleetId,
    arn: Schema_String,
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_String,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FleetSummary" }),
);

export type FleetSummary = {
  readonly id: FleetId;
  readonly arn: typeof Schema_String.Type;
  readonly description?: Description;
  readonly signalCatalogArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
};

export const CreateCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(CampaignName),
    arn: Schema_optionalKey(CampaignArn),
  }),
);

export type CreateCampaignResponse = {
  readonly name?: CampaignName;
  readonly arn?: CampaignArn;
};

export const DeleteCampaignResponse = CreateCampaignResponse;

export type DeleteCampaignResponse = {
  readonly name?: CampaignName;
  readonly arn?: CampaignArn;
};

export const CreateDecoderManifestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      arn: Schema_String,
    }),
);

export type CreateDecoderManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const CreateModelManifestResponse = CreateDecoderManifestResponse;

export type CreateModelManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const CreateSignalCatalogResponse = CreateDecoderManifestResponse;

export type CreateSignalCatalogResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const DeleteDecoderManifestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
    }),
);

export type DeleteDecoderManifestRequest = {
  readonly name: ResourceName;
};

export const DeleteDecoderManifestResponse = CreateDecoderManifestResponse;

export type DeleteDecoderManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const DeleteModelManifestRequest = DeleteDecoderManifestRequest;

export type DeleteModelManifestRequest = {
  readonly name: ResourceName;
};

export const DeleteModelManifestResponse = CreateDecoderManifestResponse;

export type DeleteModelManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const DeleteSignalCatalogRequest = DeleteDecoderManifestRequest;

export type DeleteSignalCatalogRequest = {
  readonly name: ResourceName;
};

export const DeleteSignalCatalogResponse = CreateDecoderManifestResponse;

export type DeleteSignalCatalogResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const GetDecoderManifestRequest = DeleteDecoderManifestRequest;

export type GetDecoderManifestRequest = {
  readonly name: ResourceName;
};

export const GetModelManifestRequest = DeleteDecoderManifestRequest;

export type GetModelManifestRequest = {
  readonly name: ResourceName;
};

export const GetSignalCatalogRequest = DeleteDecoderManifestRequest;

export type GetSignalCatalogRequest = {
  readonly name: ResourceName;
};

export const ImportDecoderManifestResponse = CreateDecoderManifestResponse;

export type ImportDecoderManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const ImportSignalCatalogResponse = CreateDecoderManifestResponse;

export type ImportSignalCatalogResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const UpdateDecoderManifestResponse = CreateDecoderManifestResponse;

export type UpdateDecoderManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const UpdateModelManifestResponse = CreateDecoderManifestResponse;

export type UpdateModelManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const UpdateSignalCatalogResponse = CreateDecoderManifestResponse;

export type UpdateSignalCatalogResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
};

export const CreateStateTemplateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(ResourceName),
      arn: Schema_optionalKey(Schema_String),
      id: Schema_optionalKey(ResourceUniqueId),
    }),
);

export type CreateStateTemplateResponse = {
  readonly name?: ResourceName;
  readonly arn?: typeof Schema_String.Type;
  readonly id?: ResourceUniqueId;
};

export const DeleteStateTemplateResponse = CreateStateTemplateResponse;

export type DeleteStateTemplateResponse = {
  readonly name?: ResourceName;
  readonly arn?: typeof Schema_String.Type;
  readonly id?: ResourceUniqueId;
};

export const GetStateTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_optionalKey(Schema_String),
    stateTemplateProperties: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    ),
    dataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    metadataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    creationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    id: Schema_optionalKey(ResourceUniqueId),
  }),
);

export type GetStateTemplateResponse = {
  readonly name?: ResourceName;
  readonly arn?: typeof Schema_String.Type;
  readonly description?: Description;
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly stateTemplateProperties?: ReadonlyArray<NodePath>;
  readonly dataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly metadataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
  readonly id?: ResourceUniqueId;
};

export const UpdateStateTemplateResponse = CreateStateTemplateResponse;

export type UpdateStateTemplateResponse = {
  readonly name?: ResourceName;
  readonly arn?: typeof Schema_String.Type;
  readonly id?: ResourceUniqueId;
};

export const StateTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ResourceName),
    arn: Schema_optionalKey(Schema_String),
    signalCatalogArn: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    creationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    id: Schema_optionalKey(ResourceUniqueId),
  }).annotate({ identifier: "StateTemplateSummary" }),
);

export type StateTemplateSummary = {
  readonly name?: ResourceName;
  readonly arn?: typeof Schema_String.Type;
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly description?: Description;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
  readonly id?: ResourceUniqueId;
};

export const VehicleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
    arn: Schema_String,
    modelManifestArn: Schema_String,
    decoderManifestArn: Schema_String,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    attributes: Schema_optionalKey(AttributesMap),
  }).annotate({ identifier: "VehicleSummary" }),
);

export type VehicleSummary = {
  readonly vehicleName: VehicleName;
  readonly arn: typeof Schema_String.Type;
  readonly modelManifestArn: typeof Schema_String.Type;
  readonly decoderManifestArn: typeof Schema_String.Type;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
  readonly attributes?: AttributesMap;
};

export const DeleteStateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ResourceIdentifier,
  }),
);

export type DeleteStateTemplateRequest = {
  readonly identifier: ResourceIdentifier;
};

export const GetStateTemplateRequest = DeleteStateTemplateRequest;

export type GetStateTemplateRequest = {
  readonly identifier: ResourceIdentifier;
};

export const UpdateStateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ResourceIdentifier,
    description: Schema_optionalKey(Description),
    stateTemplatePropertiesToAdd: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    ),
    stateTemplatePropertiesToRemove: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    ),
    dataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    metadataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
  }),
);

export type UpdateStateTemplateRequest = {
  readonly identifier: ResourceIdentifier;
  readonly description?: Description;
  readonly stateTemplatePropertiesToAdd?: ReadonlyArray<NodePath>;
  readonly stateTemplatePropertiesToRemove?: ReadonlyArray<NodePath>;
  readonly dataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly metadataExtraDimensions?: ReadonlyArray<NodePath>;
};

export const UpdateCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(CampaignArn),
    name: Schema_optionalKey(CampaignName),
    status: Schema_optionalKey(CampaignStatus),
  }),
);

export type UpdateCampaignResponse = {
  readonly arn?: CampaignArn;
  readonly name?: CampaignName;
  readonly status?: CampaignStatus;
};

export const CampaignSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(CampaignArn),
    name: Schema_optionalKey(CampaignName),
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_optionalKey(Schema_String),
    targetArn: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(CampaignStatus),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CampaignSummary" }),
);

export type CampaignSummary = {
  readonly arn?: CampaignArn;
  readonly name?: CampaignName;
  readonly description?: Description;
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly targetArn?: typeof Schema_String.Type;
  readonly status?: CampaignStatus;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const GetModelManifestResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ManifestStatus),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetModelManifestResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
  readonly description?: Description;
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly status?: ManifestStatus;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const UpdateModelManifestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    nodesToAdd: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    ),
    nodesToRemove: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    ),
    status: Schema_optionalKey(ManifestStatus),
  }),
);

export type UpdateModelManifestRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly nodesToAdd?: ReadonlyArray<NodePath>;
  readonly nodesToRemove?: ReadonlyArray<NodePath>;
  readonly status?: ManifestStatus;
};

export const ModelManifestSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    signalCatalogArn: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    status: Schema_optionalKey(ManifestStatus),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ModelManifestSummary" }),
);

export type ModelManifestSummary = {
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly description?: Description;
  readonly status?: ManifestStatus;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const GetDecoderManifestResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    arn: Schema_String,
    description: Schema_optionalKey(Description),
    modelManifestArn: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(ManifestStatus),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    message: Schema_optionalKey(Message),
  }),
);

export type GetDecoderManifestResponse = {
  readonly name: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description?: Description;
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly status?: ManifestStatus;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
  readonly message?: Message;
};

export const DecoderManifestSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    modelManifestArn: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    status: Schema_optionalKey(ManifestStatus),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    message: Schema_optionalKey(Message),
  }).annotate({ identifier: "DecoderManifestSummary" }),
);

export type DecoderManifestSummary = {
  readonly name?: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly description?: Description;
  readonly status?: ManifestStatus;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
  readonly message?: Message;
};

export const Branch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(Description),
    deprecationMessage: Schema_optionalKey(Message),
    comment: Schema_optionalKey(Message),
  }).annotate({ identifier: "Branch" }),
);

export type Branch = {
  readonly fullyQualifiedName: typeof Schema_String.Type;
  readonly description?: Description;
  readonly deprecationMessage?: Message;
  readonly comment?: Message;
};

export const CustomStruct = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(Description),
    deprecationMessage: Schema_optionalKey(Message),
    comment: Schema_optionalKey(Message),
  }).annotate({ identifier: "CustomStruct" }),
);

export type CustomStruct = {
  readonly fullyQualifiedName: typeof Schema_String.Type;
  readonly description?: Description;
  readonly deprecationMessage?: Message;
  readonly comment?: Message;
};

export const GetEncryptionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyId: Schema_optionalKey(Schema_String),
      encryptionStatus: EncryptionStatus,
      encryptionType: EncryptionType,
      errorMessage: Schema_optionalKey(Schema_String),
      creationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      lastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetEncryptionConfigurationResponse = {
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly encryptionStatus: EncryptionStatus;
  readonly encryptionType: EncryptionType;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
};

export const PutEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyId: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
      encryptionType: EncryptionType,
    }),
  );

export type PutEncryptionConfigurationRequest = {
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly encryptionType: EncryptionType;
};

export const PutEncryptionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kmsKeyId: Schema_optionalKey(Schema_String),
      encryptionStatus: EncryptionStatus,
      encryptionType: EncryptionType,
    }),
  );

export type PutEncryptionConfigurationResponse = {
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly encryptionStatus: EncryptionStatus;
  readonly encryptionType: EncryptionType;
};

export const IamRegistrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    registrationStatus: RegistrationStatus,
    errorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "IamRegistrationResponse" }),
);

export type IamRegistrationResponse = {
  readonly roleArn: typeof Schema_String.Type;
  readonly registrationStatus: RegistrationStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const GetSignalCatalogResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    description: Schema_optionalKey(Description),
    nodeCounts: Schema_optionalKey(NodeCounts),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetSignalCatalogResponse = {
  readonly name: ResourceName;
  readonly arn: typeof Schema_String.Type;
  readonly description?: Description;
  readonly nodeCounts?: NodeCounts;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const GetVehicleStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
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
    vehicleName: VehicleName,
  }),
);

export type GetVehicleStatusRequest = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly vehicleName: VehicleName;
};

export const ListDecoderManifestNetworkInterfacesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: ResourceName,
      nextToken: Schema_optionalKey(NextToken),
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

export type ListDecoderManifestNetworkInterfacesRequest = {
  readonly name: ResourceName;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDecoderManifestSignalsRequest =
  ListDecoderManifestNetworkInterfacesRequest;

export type ListDecoderManifestSignalsRequest = {
  readonly name: ResourceName;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListFleetsForVehicleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vehicleName: VehicleName,
      nextToken: Schema_optionalKey(NextToken),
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

export type ListFleetsForVehicleRequest = {
  readonly vehicleName: VehicleName;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListFleetsForVehicleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fleets: Schema_optionalKey(Schema_Array(FleetId)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListFleetsForVehicleResponse = {
  readonly fleets?: ReadonlyArray<FleetId>;
  readonly nextToken?: NextToken;
};

export const ListModelManifestNodesRequest =
  ListDecoderManifestNetworkInterfacesRequest;

export type ListModelManifestNodesRequest = {
  readonly name: ResourceName;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListSignalCatalogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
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

export type ListSignalCatalogsRequest = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListVehiclesInFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: FleetId,
    nextToken: Schema_optionalKey(NextToken),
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

export type ListVehiclesInFleetRequest = {
  readonly fleetId: FleetId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListVehiclesInFleetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vehicles: Schema_optionalKey(Schema_Array(VehicleName)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListVehiclesInFleetResponse = {
  readonly vehicles?: ReadonlyArray<VehicleName>;
  readonly nextToken?: NextToken;
};

export const ListCampaignsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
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
    status: Schema_optionalKey(StatusStr),
    listResponseScope: Schema_optionalKey(ListResponseScope),
  }),
);

export type ListCampaignsRequest = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly status?: StatusStr;
  readonly listResponseScope?: ListResponseScope;
};

export const ListDecoderManifestsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      modelManifestArn: Schema_optionalKey(Schema_String),
      nextToken: Schema_optionalKey(NextToken),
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
      listResponseScope: Schema_optionalKey(ListResponseScope),
    }),
);

export type ListDecoderManifestsRequest = {
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly listResponseScope?: ListResponseScope;
};

export const ListFleetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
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
    listResponseScope: Schema_optionalKey(ListResponseScope),
  }),
);

export type ListFleetsRequest = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly listResponseScope?: ListResponseScope;
};

export const ListModelManifestsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signalCatalogArn: Schema_optionalKey(Schema_String),
    nextToken: Schema_optionalKey(NextToken),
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
    listResponseScope: Schema_optionalKey(ListResponseScope),
  }),
);

export type ListModelManifestsRequest = {
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly listResponseScope?: ListResponseScope;
};

export const ListStateTemplatesRequest = ListFleetsRequest;

export type ListStateTemplatesRequest = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly listResponseScope?: ListResponseScope;
};

export const ListSignalCatalogNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      nextToken: Schema_optionalKey(NextToken),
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
      signalNodeType: Schema_optionalKey(SignalNodeType),
    }),
);

export type ListSignalCatalogNodesRequest = {
  readonly name: ResourceName;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly signalNodeType?: SignalNodeType;
};

export const ListSignalCatalogsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summaries: Schema_optionalKey(Schema_Array(SignalCatalogSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListSignalCatalogsResponse = {
  readonly summaries?: ReadonlyArray<SignalCatalogSummary>;
  readonly nextToken?: NextToken;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
};

export const ListVehiclesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelManifestArn: Schema_optionalKey(Schema_String),
    attributeNames: Schema_optionalKey(
      Schema_Array(AttributeName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    attributeValues: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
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
    listResponseScope: Schema_optionalKey(ListResponseScope),
  }),
);

export type ListVehiclesRequest = {
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly attributeNames?: ReadonlyArray<AttributeName>;
  readonly attributeValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly listResponseScope?: ListResponseScope;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const UpdateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CampaignName,
    description: Schema_optionalKey(Description),
    dataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    action: UpdateCampaignAction,
  }),
);

export type UpdateCampaignRequest = {
  readonly name: CampaignName;
  readonly description?: Description;
  readonly dataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly action: UpdateCampaignAction;
};

export const InvalidSignal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(FullyQualifiedName),
    reason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "InvalidSignal" }),
);

export type InvalidSignal = {
  readonly name?: FullyQualifiedName;
  readonly reason?: typeof Schema_String.Type;
};

export const SignalInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: WildcardSignalName,
    maxSampleCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    ),
    minimumSamplingIntervalMs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    ),
    dataPartitionId: Schema_optionalKey(DataPartitionId),
  }).annotate({ identifier: "SignalInformation" }),
);

export type SignalInformation = {
  readonly name: WildcardSignalName;
  readonly maxSampleCount?: typeof Schema_Number.Type;
  readonly minimumSamplingIntervalMs?: typeof Schema_Number.Type;
  readonly dataPartitionId?: DataPartitionId;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const InvalidSignalDecoder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(FullyQualifiedName),
    reason: Schema_optionalKey(SignalDecoderFailureReason),
    hint: Schema_optionalKey(Message),
  }).annotate({ identifier: "InvalidSignalDecoder" }),
);

export type InvalidSignalDecoder = {
  readonly name?: FullyQualifiedName;
  readonly reason?: SignalDecoderFailureReason;
  readonly hint?: Message;
};

export const InvalidNetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interfaceId: Schema_optionalKey(InterfaceId),
    reason: Schema_optionalKey(NetworkInterfaceFailureReason),
  }).annotate({ identifier: "InvalidNetworkInterface" }),
);

export type InvalidNetworkInterface = {
  readonly interfaceId?: InterfaceId;
  readonly reason?: NetworkInterfaceFailureReason;
};

export const CloudWatchLogDeliveryOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      logType: LogType,
      logGroupName: Schema_optionalKey(CloudWatchLogGroupName),
    }).annotate({ identifier: "CloudWatchLogDeliveryOptions" }),
);

export type CloudWatchLogDeliveryOptions = {
  readonly logType: LogType;
  readonly logGroupName?: CloudWatchLogGroupName;
};

export const TimestreamRegistrationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timestreamDatabaseName: TimestreamDatabaseName,
      timestreamTableName: TimestreamTableName,
      timestreamDatabaseArn: Schema_optionalKey(Schema_String),
      timestreamTableArn: Schema_optionalKey(Schema_String),
      registrationStatus: RegistrationStatus,
      errorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "TimestreamRegistrationResponse" }),
);

export type TimestreamRegistrationResponse = {
  readonly timestreamDatabaseName: TimestreamDatabaseName;
  readonly timestreamTableName: TimestreamTableName;
  readonly timestreamDatabaseArn?: typeof Schema_String.Type;
  readonly timestreamTableArn?: typeof Schema_String.Type;
  readonly registrationStatus: RegistrationStatus;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const TimestreamResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestreamDatabaseName: TimestreamDatabaseName,
    timestreamTableName: TimestreamTableName,
  }).annotate({ identifier: "TimestreamResources" }),
);

export type TimestreamResources = {
  readonly timestreamDatabaseName: TimestreamDatabaseName;
  readonly timestreamTableName: TimestreamTableName;
};

export const VehicleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaignName: Schema_optionalKey(CampaignName),
    vehicleName: Schema_optionalKey(VehicleName),
    status: Schema_optionalKey(VehicleState),
  }).annotate({ identifier: "VehicleStatus" }),
);

export type VehicleStatus = {
  readonly campaignName?: CampaignName;
  readonly vehicleName?: VehicleName;
  readonly status?: VehicleState;
};

export const IamResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: IAMRoleArn,
  }).annotate({ identifier: "IamResources" }),
);

export type IamResources = {
  readonly roleArn: IAMRoleArn;
};

export const DataPartitionUploadOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expression: EventExpression,
    conditionLanguageVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "DataPartitionUploadOptions" }),
);

export type DataPartitionUploadOptions = {
  readonly expression: EventExpression;
  readonly conditionLanguageVersion?: typeof Schema_Number.Type;
};

export const ConditionBasedCollectionScheme = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      expression: EventExpression,
      minimumTriggerIntervalMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(4294967295).annotate({
            expected: "a value less than or equal to 4294967295",
          }),
        ),
      ),
      triggerMode: Schema_optionalKey(TriggerMode),
      conditionLanguageVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "ConditionBasedCollectionScheme" }),
);

export type ConditionBasedCollectionScheme = {
  readonly expression: EventExpression;
  readonly minimumTriggerIntervalMs?: typeof Schema_Number.Type;
  readonly triggerMode?: TriggerMode;
  readonly conditionLanguageVersion?: typeof Schema_Number.Type;
};

export const S3Config = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketArn: S3BucketArn,
    dataFormat: Schema_optionalKey(DataFormat),
    storageCompressionFormat: Schema_optionalKey(StorageCompressionFormat),
    prefix: Schema_optionalKey(Prefix),
  }).annotate({ identifier: "S3Config" }),
);

export type S3Config = {
  readonly bucketArn: S3BucketArn;
  readonly dataFormat?: DataFormat;
  readonly storageCompressionFormat?: StorageCompressionFormat;
  readonly prefix?: Prefix;
};

export const TimestreamConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestreamTableArn: TimestreamTableArn,
    executionRoleArn: IAMRoleArn,
  }).annotate({ identifier: "TimestreamConfig" }),
);

export type TimestreamConfig = {
  readonly timestreamTableArn: TimestreamTableArn;
  readonly executionRoleArn: IAMRoleArn;
};

export const MqttTopicConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mqttTopicArn: MqttTopicArn,
    executionRoleArn: IAMRoleArn,
  }).annotate({ identifier: "MqttTopicConfig" }),
);

export type MqttTopicConfig = {
  readonly mqttTopicArn: MqttTopicArn;
  readonly executionRoleArn: IAMRoleArn;
};

export const CanSignal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    isBigEndian: Schema_Boolean.annotate({ default: false }),
    isSigned: Schema_Boolean.annotate({ default: false }),
    startBit: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    offset: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    factor: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    length: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    name: Schema_optionalKey(CanSignalName),
    signalValueType: Schema_optionalKey(SignalValueType),
  }).annotate({ identifier: "CanSignal" }),
);

export type CanSignal = {
  readonly messageId: typeof Schema_Number.Type;
  readonly isBigEndian: typeof Schema_Boolean.Type;
  readonly isSigned: typeof Schema_Boolean.Type;
  readonly startBit: typeof Schema_Number.Type;
  readonly offset: typeof Schema_Number.Type;
  readonly factor: typeof Schema_Number.Type;
  readonly length: typeof Schema_Number.Type;
  readonly name?: CanSignalName;
  readonly signalValueType?: SignalValueType;
};

export const ObdSignal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pidResponseLength: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    serviceMode: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    pid: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    scaling: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    offset: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startByte: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    byteLength: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(8).annotate({
        expected: "a value less than or equal to 8",
      }),
    ),
    bitRightShift: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    bitMaskLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(8).annotate({
          expected: "a value less than or equal to 8",
        }),
      ),
    ),
    isSigned: Schema_optionalKey(Schema_Boolean),
    signalValueType: Schema_optionalKey(SignalValueType),
  }).annotate({ identifier: "ObdSignal" }),
);

export type ObdSignal = {
  readonly pidResponseLength: typeof Schema_Number.Type;
  readonly serviceMode: typeof Schema_Number.Type;
  readonly pid: typeof Schema_Number.Type;
  readonly scaling: typeof Schema_Number.Type;
  readonly offset: typeof Schema_Number.Type;
  readonly startByte: typeof Schema_Number.Type;
  readonly byteLength: typeof Schema_Number.Type;
  readonly bitRightShift?: typeof Schema_Number.Type;
  readonly bitMaskLength?: typeof Schema_Number.Type;
  readonly isSigned?: typeof Schema_Boolean.Type;
  readonly signalValueType?: SignalValueType;
};

export const CustomDecodingSignal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: CustomDecodingId,
  }).annotate({ identifier: "CustomDecodingSignal" }),
);

export type CustomDecodingSignal = {
  readonly id: CustomDecodingId;
};

export const CanInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CanInterfaceName,
    protocolName: Schema_optionalKey(ProtocolName),
    protocolVersion: Schema_optionalKey(ProtocolVersion),
  }).annotate({ identifier: "CanInterface" }),
);

export type CanInterface = {
  readonly name: CanInterfaceName;
  readonly protocolName?: ProtocolName;
  readonly protocolVersion?: ProtocolVersion;
};

export const ObdInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ObdInterfaceName,
    requestMessageId: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    obdStandard: Schema_optionalKey(ObdStandard),
    pidRequestIntervalSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    dtcRequestIntervalSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    useExtendedIds: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    hasTransmissionEcu: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ObdInterface" }),
);

export type ObdInterface = {
  readonly name: ObdInterfaceName;
  readonly requestMessageId: typeof Schema_Number.Type;
  readonly obdStandard?: ObdStandard;
  readonly pidRequestIntervalSeconds?: typeof Schema_Number.Type;
  readonly dtcRequestIntervalSeconds?: typeof Schema_Number.Type;
  readonly useExtendedIds?: typeof Schema_Boolean.Type;
  readonly hasTransmissionEcu?: typeof Schema_Boolean.Type;
};

export const VehicleMiddleware = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: VehicleMiddlewareName,
    protocolName: VehicleMiddlewareProtocol,
  }).annotate({ identifier: "VehicleMiddleware" }),
);

export type VehicleMiddleware = {
  readonly name: VehicleMiddlewareName;
  readonly protocolName: VehicleMiddlewareProtocol;
};

export const CustomDecodingInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CustomDecodingSignalInterfaceName,
  }).annotate({ identifier: "CustomDecodingInterface" }),
);

export type CustomDecodingInterface = {
  readonly name: CustomDecodingSignalInterfaceName;
};

export const Sensor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_5,
    ),
    dataType: NodeDataType,
    description: Schema_optionalKey(Description),
    unit: Schema_optionalKey(Schema_String),
    allowedValues: Schema_optionalKey(Schema_Array(Schema_String)),
    min: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deprecationMessage: Schema_optionalKey(Message),
    comment: Schema_optionalKey(Message),
    structFullyQualifiedName: Schema_optionalKey(NodePath),
  }).annotate({ identifier: "Sensor" }),
);

export type Sensor = {
  readonly fullyQualifiedName: typeof Schema_String.Type;
  readonly dataType: NodeDataType;
  readonly description?: Description;
  readonly unit?: typeof Schema_String.Type;
  readonly allowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
  readonly deprecationMessage?: Message;
  readonly comment?: Message;
  readonly structFullyQualifiedName?: NodePath;
};

export const Actuator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_5,
    ),
    dataType: NodeDataType,
    description: Schema_optionalKey(Description),
    unit: Schema_optionalKey(Schema_String),
    allowedValues: Schema_optionalKey(Schema_Array(Schema_String)),
    min: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    assignedValue: Schema_optionalKey(Schema_String),
    deprecationMessage: Schema_optionalKey(Message),
    comment: Schema_optionalKey(Message),
    structFullyQualifiedName: Schema_optionalKey(NodePath),
  }).annotate({ identifier: "Actuator" }),
);

export type Actuator = {
  readonly fullyQualifiedName: typeof Schema_String.Type;
  readonly dataType: NodeDataType;
  readonly description?: Description;
  readonly unit?: typeof Schema_String.Type;
  readonly allowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
  readonly assignedValue?: typeof Schema_String.Type;
  readonly deprecationMessage?: Message;
  readonly comment?: Message;
  readonly structFullyQualifiedName?: NodePath;
};

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_5,
    ),
    dataType: NodeDataType,
    description: Schema_optionalKey(Description),
    unit: Schema_optionalKey(Schema_String),
    allowedValues: Schema_optionalKey(Schema_Array(Schema_String)),
    min: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    max: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    assignedValue: Schema_optionalKey(Schema_String),
    defaultValue: Schema_optionalKey(Schema_String),
    deprecationMessage: Schema_optionalKey(Message),
    comment: Schema_optionalKey(Message),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = {
  readonly fullyQualifiedName: typeof Schema_String.Type;
  readonly dataType: NodeDataType;
  readonly description?: Description;
  readonly unit?: typeof Schema_String.Type;
  readonly allowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
  readonly assignedValue?: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
  readonly deprecationMessage?: Message;
  readonly comment?: Message;
};

export const CustomProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern_5,
    ),
    dataType: NodeDataType,
    dataEncoding: Schema_optionalKey(NodeDataEncoding),
    description: Schema_optionalKey(Description),
    deprecationMessage: Schema_optionalKey(Message),
    comment: Schema_optionalKey(Message),
    structFullyQualifiedName: Schema_optionalKey(NodePath),
  }).annotate({ identifier: "CustomProperty" }),
);

export type CustomProperty = {
  readonly fullyQualifiedName: typeof Schema_String.Type;
  readonly dataType: NodeDataType;
  readonly dataEncoding?: NodeDataEncoding;
  readonly description?: Description;
  readonly deprecationMessage?: Message;
  readonly comment?: Message;
  readonly structFullyQualifiedName?: NodePath;
};

export const CanDbcDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkInterface: InterfaceId,
    canDbcFiles: Schema_Array(NetworkFileBlob).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    signalsMap: Schema_optionalKey(ModelSignalsMap),
  }).annotate({ identifier: "CanDbcDefinition" }),
);

export type CanDbcDefinition = {
  readonly networkInterface: InterfaceId;
  readonly canDbcFiles: ReadonlyArray<NetworkFileBlob>;
  readonly signalsMap?: ModelSignalsMap;
};

export const StorageMaximumSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unit: StorageMaximumSizeUnit,
    value: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1073741824).annotate({
        expected: "a value less than or equal to 1073741824",
      }),
    ),
  }).annotate({ identifier: "StorageMaximumSize" }),
);

export type StorageMaximumSize = {
  readonly unit: StorageMaximumSizeUnit;
  readonly value: typeof Schema_Number.Type;
};

export const StorageMinimumTimeToLive = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unit: StorageMinimumTimeToLiveUnit,
    value: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(876600).annotate({
        expected: "a value less than or equal to 876600",
      }),
    ),
  }).annotate({ identifier: "StorageMinimumTimeToLive" }),
);

export type StorageMinimumTimeToLive = {
  readonly unit: StorageMinimumTimeToLiveUnit;
  readonly value: typeof Schema_Number.Type;
};

export const ConditionBasedSignalFetchConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      conditionExpression: FetchConfigEventExpression,
      triggerMode: TriggerMode,
    }).annotate({ identifier: "ConditionBasedSignalFetchConfig" }),
);

export type ConditionBasedSignalFetchConfig = {
  readonly conditionExpression: FetchConfigEventExpression;
  readonly triggerMode: TriggerMode;
};

export const StructuredMessageFieldNameAndDataTypePair =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fieldName: StructureMessageName,
      dataType: Schema_suspend(
        (): Schema_Codec<StructuredMessage> => StructuredMessage,
      ),
    }).annotate({ identifier: "StructuredMessageFieldNameAndDataTypePair" }),
  );

export type StructuredMessageFieldNameAndDataTypePair = {
  readonly fieldName: StructureMessageName;
  readonly dataType: StructuredMessage;
};

export const StructuredMessageListDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: StructureMessageName,
      memberType: Schema_suspend(
        (): Schema_Codec<StructuredMessage> => StructuredMessage,
      ),
      listType: StructuredMessageListType,
      capacity: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    }).annotate({ identifier: "StructuredMessageListDefinition" }),
);

export type StructuredMessageListDefinition = {
  readonly name: StructureMessageName;
  readonly memberType: StructuredMessage;
  readonly listType: StructuredMessageListType;
  readonly capacity?: typeof Schema_Number.Type;
};

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    unit: TimeUnit,
    value: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = {
  readonly unit: TimeUnit;
  readonly value: typeof Schema_Number.Type;
};

export const ROS2PrimitiveMessageDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      primitiveType: ROS2PrimitiveType,
      offset: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      scaling: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      upperBound: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2048).annotate({
            expected: "a value less than or equal to 2048",
          }),
        ),
      ),
    }).annotate({ identifier: "ROS2PrimitiveMessageDefinition" }),
);

export type ROS2PrimitiveMessageDefinition = {
  readonly primitiveType: ROS2PrimitiveType;
  readonly offset?: typeof Schema_Number.Type;
  readonly scaling?: typeof Schema_Number.Type;
  readonly upperBound?: typeof Schema_Number.Type;
};

export const BatchCreateVehicleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicles: Schema_optionalKey(Schema_Array(CreateVehicleResponseItem)),
    errors: Schema_optionalKey(Schema_Array(CreateVehicleError)),
  }),
);

export type BatchCreateVehicleResponse = {
  readonly vehicles?: ReadonlyArray<CreateVehicleResponseItem>;
  readonly errors?: ReadonlyArray<CreateVehicleError>;
};

export const BatchUpdateVehicleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicles: Schema_optionalKey(Schema_Array(UpdateVehicleResponseItem)),
    errors: Schema_optionalKey(Schema_Array(UpdateVehicleError)),
  }),
);

export type BatchUpdateVehicleResponse = {
  readonly vehicles?: ReadonlyArray<UpdateVehicleResponseItem>;
  readonly errors?: ReadonlyArray<UpdateVehicleError>;
};

export const ListFleetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetSummaries: Schema_optionalKey(Schema_Array(FleetSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListFleetsResponse = {
  readonly fleetSummaries?: ReadonlyArray<FleetSummary>;
  readonly nextToken?: NextToken;
};

export const ListStateTemplatesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summaries: Schema_optionalKey(Schema_Array(StateTemplateSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListStateTemplatesResponse = {
  readonly summaries?: ReadonlyArray<StateTemplateSummary>;
  readonly nextToken?: NextToken;
};

export const ListVehiclesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleSummaries: Schema_optionalKey(Schema_Array(VehicleSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListVehiclesResponse = {
  readonly vehicleSummaries?: ReadonlyArray<VehicleSummary>;
  readonly nextToken?: NextToken;
};

export const ListCampaignsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaignSummaries: Schema_optionalKey(Schema_Array(CampaignSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListCampaignsResponse = {
  readonly campaignSummaries?: ReadonlyArray<CampaignSummary>;
  readonly nextToken?: NextToken;
};

export const ListModelManifestsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summaries: Schema_optionalKey(Schema_Array(ModelManifestSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListModelManifestsResponse = {
  readonly summaries?: ReadonlyArray<ModelManifestSummary>;
  readonly nextToken?: NextToken;
};

export const ListDecoderManifestsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      summaries: Schema_optionalKey(Schema_Array(DecoderManifestSummary)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDecoderManifestsResponse = {
  readonly summaries?: ReadonlyArray<DecoderManifestSummary>;
  readonly nextToken?: NextToken;
};

export const InvalidSignalsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    invalidSignals: Schema_optionalKey(Schema_Array(InvalidSignal)),
  }),
);

export type InvalidSignalsException = {
  readonly message?: typeof Schema_String.Type;
  readonly invalidSignals?: ReadonlyArray<InvalidSignal>;
};

export const CreateFleetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fleetId: FleetId,
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_String,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateFleetRequest = {
  readonly fleetId: FleetId;
  readonly description?: Description;
  readonly signalCatalogArn: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateModelManifestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    nodes: Schema_Array(Schema_String).check(Schema_isMaxLength(500)),
    signalCatalogArn: Schema_String,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateModelManifestRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly nodes: ReadonlyArray<typeof Schema_String.Type>;
  readonly signalCatalogArn: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateStateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_String,
    stateTemplateProperties: Schema_Array(NodePath).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(500),
    ),
    dataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    metadataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateStateTemplateRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly signalCatalogArn: typeof Schema_String.Type;
  readonly stateTemplateProperties: ReadonlyArray<NodePath>;
  readonly dataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly metadataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly tags?: ReadonlyArray<Tag>;
};

export const ImportSignalCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    vss: Schema_optionalKey(FormattedVss),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type ImportSignalCatalogRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly vss?: FormattedVss;
  readonly tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly Tags: ReadonlyArray<Tag>;
};

export const DecoderManifestValidationException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invalidSignals: Schema_optionalKey(Schema_Array(InvalidSignalDecoder)),
      invalidNetworkInterfaces: Schema_optionalKey(
        Schema_Array(InvalidNetworkInterface),
      ),
      message: Schema_optionalKey(Schema_String),
    }),
  );

export type DecoderManifestValidationException = {
  readonly invalidSignals?: ReadonlyArray<InvalidSignalDecoder>;
  readonly invalidNetworkInterfaces?: ReadonlyArray<InvalidNetworkInterface>;
  readonly message?: typeof Schema_String.Type;
};

export const GetLoggingOptionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogDelivery: CloudWatchLogDeliveryOptions,
  }),
);

export type GetLoggingOptionsResponse = {
  readonly cloudWatchLogDelivery: CloudWatchLogDeliveryOptions;
};

export const PutLoggingOptionsRequest = GetLoggingOptionsResponse;

export type PutLoggingOptionsRequest = {
  readonly cloudWatchLogDelivery: CloudWatchLogDeliveryOptions;
};

export const GetRegisterAccountStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      customerAccountId: Schema_String,
      accountStatus: RegistrationStatus,
      timestreamRegistrationResponse: Schema_optionalKey(
        TimestreamRegistrationResponse,
      ),
      iamRegistrationResponse: IamRegistrationResponse,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetRegisterAccountStatusResponse = {
  readonly customerAccountId: typeof Schema_String.Type;
  readonly accountStatus: RegistrationStatus;
  readonly timestreamRegistrationResponse?: TimestreamRegistrationResponse;
  readonly iamRegistrationResponse: IamRegistrationResponse;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const GetVehicleStatusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaigns: Schema_optionalKey(Schema_Array(VehicleStatus)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetVehicleStatusResponse = {
  readonly campaigns?: ReadonlyArray<VehicleStatus>;
  readonly nextToken?: NextToken;
};

export const RegisterAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestreamResources: Schema_optionalKey(TimestreamResources),
    iamResources: Schema_optionalKey(IamResources),
  }),
);

export type RegisterAccountRequest = {
  readonly timestreamResources?: TimestreamResources;
  readonly iamResources?: IamResources;
};

export const RegisterAccountResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registerAccountStatus: RegistrationStatus,
    timestreamResources: Schema_optionalKey(TimestreamResources),
    iamResources: IamResources,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModificationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type RegisterAccountResponse = {
  readonly registerAccountStatus: RegistrationStatus;
  readonly timestreamResources?: TimestreamResources;
  readonly iamResources: IamResources;
  readonly creationTime: typeof Schema_Number.Type;
  readonly lastModificationTime: typeof Schema_Number.Type;
};

export const CollectionScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        timeBasedCollectionScheme: TimeBasedCollectionScheme,
      }).annotate({ title: "timeBasedCollectionScheme" }),
      Schema_Struct({
        conditionBasedCollectionScheme: ConditionBasedCollectionScheme,
      }).annotate({ title: "conditionBasedCollectionScheme" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CollectionScheme" }),
);

export type CollectionScheme =
  | {
      readonly timeBasedCollectionScheme: TimeBasedCollectionScheme;
    }
  | {
      readonly conditionBasedCollectionScheme: ConditionBasedCollectionScheme;
    };

export const DataDestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3Config: S3Config,
      }).annotate({ title: "s3Config" }),
      Schema_Struct({
        timestreamConfig: TimestreamConfig,
      }).annotate({ title: "timestreamConfig" }),
      Schema_Struct({
        mqttTopicConfig: MqttTopicConfig,
      }).annotate({ title: "mqttTopicConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataDestinationConfig" }),
);

export type DataDestinationConfig =
  | {
      readonly s3Config: S3Config;
    }
  | {
      readonly timestreamConfig: TimestreamConfig;
    }
  | {
      readonly mqttTopicConfig: MqttTopicConfig;
    };

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interfaceId: InterfaceId,
    type: NetworkInterfaceType,
    canInterface: Schema_optionalKey(CanInterface),
    obdInterface: Schema_optionalKey(ObdInterface),
    vehicleMiddleware: Schema_optionalKey(VehicleMiddleware),
    customDecodingInterface: Schema_optionalKey(CustomDecodingInterface),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = {
  readonly interfaceId: InterfaceId;
  readonly type: NetworkInterfaceType;
  readonly canInterface?: CanInterface;
  readonly obdInterface?: ObdInterface;
  readonly vehicleMiddleware?: VehicleMiddleware;
  readonly customDecodingInterface?: CustomDecodingInterface;
};

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        branch: Branch,
      }).annotate({ title: "branch" }),
      Schema_Struct({
        sensor: Sensor,
      }).annotate({ title: "sensor" }),
      Schema_Struct({
        actuator: Actuator,
      }).annotate({ title: "actuator" }),
      Schema_Struct({
        attribute: Attribute,
      }).annotate({ title: "attribute" }),
      Schema_Struct({
        struct: CustomStruct,
      }).annotate({ title: "struct" }),
      Schema_Struct({
        property: CustomProperty,
      }).annotate({ title: "property" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Node" }),
);

export type Node =
  | {
      readonly branch: Branch;
    }
  | {
      readonly sensor: Sensor;
    }
  | {
      readonly actuator: Actuator;
    }
  | {
      readonly attribute: Attribute;
    }
  | {
      readonly struct: CustomStruct;
    }
  | {
      readonly property: CustomProperty;
    };

export const NetworkFileDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        canDbc: CanDbcDefinition,
      }).annotate({ title: "canDbc" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "NetworkFileDefinition" }),
);

export type NetworkFileDefinition = {
  readonly canDbc: CanDbcDefinition;
};

export const DataPartitionStorageOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maximumSize: StorageMaximumSize,
      storageLocation: StorageLocation,
      minimumTimeToLive: StorageMinimumTimeToLive,
    }).annotate({ identifier: "DataPartitionStorageOptions" }),
);

export type DataPartitionStorageOptions = {
  readonly maximumSize: StorageMaximumSize;
  readonly storageLocation: StorageLocation;
  readonly minimumTimeToLive: StorageMinimumTimeToLive;
};

export const SignalFetchConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        timeBased: TimeBasedSignalFetchConfig,
      }).annotate({ title: "timeBased" }),
      Schema_Struct({
        conditionBased: ConditionBasedSignalFetchConfig,
      }).annotate({ title: "conditionBased" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SignalFetchConfig" }),
);

export type SignalFetchConfig =
  | {
      readonly timeBased: TimeBasedSignalFetchConfig;
    }
  | {
      readonly conditionBased: ConditionBasedSignalFetchConfig;
    };

export const PeriodicStateTemplateUpdateStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stateTemplateUpdateRate: TimePeriod,
    }).annotate({ identifier: "PeriodicStateTemplateUpdateStrategy" }),
  );

export type PeriodicStateTemplateUpdateStrategy = {
  readonly stateTemplateUpdateRate: TimePeriod;
};

export const PrimitiveMessageDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ros2PrimitiveMessageDefinition: ROS2PrimitiveMessageDefinition,
      }).annotate({ title: "ros2PrimitiveMessageDefinition" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrimitiveMessageDefinition" }),
);

export type PrimitiveMessageDefinition = {
  readonly ros2PrimitiveMessageDefinition: ROS2PrimitiveMessageDefinition;
};

export const ListDecoderManifestNetworkInterfacesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkInterfaces: Schema_optionalKey(
        Schema_Array(NetworkInterface).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListDecoderManifestNetworkInterfacesResponse = {
  readonly networkInterfaces?: ReadonlyArray<NetworkInterface>;
  readonly nextToken?: NextToken;
};

export const CreateSignalCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    nodes: Schema_optionalKey(
      Schema_Array(Node).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateSignalCatalogRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly nodes?: ReadonlyArray<Node>;
  readonly tags?: ReadonlyArray<Tag>;
};

export const InvalidNodeException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invalidNodes: Schema_optionalKey(
      Schema_Array(Node).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
    ),
    reason: Schema_optionalKey(Schema_String),
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidNodeException = {
  readonly invalidNodes?: ReadonlyArray<Node>;
  readonly reason?: typeof Schema_String.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ListModelManifestNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nodes: Schema_optionalKey(
        Schema_Array(Node).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(500),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListModelManifestNodesResponse = {
  readonly nodes?: ReadonlyArray<Node>;
  readonly nextToken?: NextToken;
};

export const ListSignalCatalogNodesResponse = ListModelManifestNodesResponse;

export type ListSignalCatalogNodesResponse = {
  readonly nodes?: ReadonlyArray<Node>;
  readonly nextToken?: NextToken;
};

export const UpdateSignalCatalogRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    nodesToAdd: Schema_optionalKey(
      Schema_Array(Node).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
    ),
    nodesToUpdate: Schema_optionalKey(
      Schema_Array(Node).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
    ),
    nodesToRemove: Schema_optionalKey(
      Schema_Array(NodePath).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    ),
  }),
);

export type UpdateSignalCatalogRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly nodesToAdd?: ReadonlyArray<Node>;
  readonly nodesToUpdate?: ReadonlyArray<Node>;
  readonly nodesToRemove?: ReadonlyArray<NodePath>;
};

export const ImportDecoderManifestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      networkFileDefinitions: Schema_Array(NetworkFileDefinition),
    }),
);

export type ImportDecoderManifestRequest = {
  readonly name: ResourceName;
  readonly networkFileDefinitions: ReadonlyArray<NetworkFileDefinition>;
};

export const DataPartition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DataPartitionId,
    storageOptions: DataPartitionStorageOptions,
    uploadOptions: Schema_optionalKey(DataPartitionUploadOptions),
  }).annotate({ identifier: "DataPartition" }),
);

export type DataPartition = {
  readonly id: DataPartitionId;
  readonly storageOptions: DataPartitionStorageOptions;
  readonly uploadOptions?: DataPartitionUploadOptions;
};

export const SignalFetchInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: NodePath,
    signalFetchConfig: SignalFetchConfig,
    conditionLanguageVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    actions: Schema_Array(ActionEventExpression).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "SignalFetchInformation" }),
);

export type SignalFetchInformation = {
  readonly fullyQualifiedName: NodePath;
  readonly signalFetchConfig: SignalFetchConfig;
  readonly conditionLanguageVersion?: typeof Schema_Number.Type;
  readonly actions: ReadonlyArray<ActionEventExpression>;
};

export const StateTemplateUpdateStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          periodic: PeriodicStateTemplateUpdateStrategy,
        }).annotate({ title: "periodic" }),
        Schema_Struct({
          onChange: OnChangeStateTemplateUpdateStrategy,
        }).annotate({ title: "onChange" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StateTemplateUpdateStrategy" }),
);

export type StateTemplateUpdateStrategy =
  | {
      readonly periodic: PeriodicStateTemplateUpdateStrategy;
    }
  | {
      readonly onChange: OnChangeStateTemplateUpdateStrategy;
    };

export const StructuredMessage: Schema_Codec<StructuredMessage> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          primitiveMessageDefinition: PrimitiveMessageDefinition,
        }).annotate({ title: "primitiveMessageDefinition" }),
        Schema_Struct({
          structuredMessageListDefinition: StructuredMessageListDefinition,
        }).annotate({ title: "structuredMessageListDefinition" }),
        Schema_Struct({
          structuredMessageDefinition: Schema_Array(
            StructuredMessageFieldNameAndDataTypePair,
          ).check(Schema_isMinLength(1), Schema_isMaxLength(500)),
        }).annotate({ title: "structuredMessageDefinition" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StructuredMessage" }),
  );

export type StructuredMessage =
  | {
      readonly primitiveMessageDefinition: PrimitiveMessageDefinition;
    }
  | {
      readonly structuredMessageListDefinition: StructuredMessageListDefinition;
    }
  | {
      readonly structuredMessageDefinition: ReadonlyArray<StructuredMessageFieldNameAndDataTypePair>;
    };

export const CreateCampaignRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CampaignName,
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_String,
    targetArn: Schema_String,
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiryTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    postTriggerCollectionDuration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    ),
    diagnosticsMode: Schema_optionalKey(DiagnosticsMode),
    spoolingMode: Schema_optionalKey(SpoolingMode),
    compression: Schema_optionalKey(Compression),
    priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    signalsToCollect: Schema_optionalKey(
      Schema_Array(SignalInformation)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
    ),
    collectionScheme: CollectionScheme,
    dataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    dataDestinationConfigs: Schema_optionalKey(
      Schema_Array(DataDestinationConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    dataPartitions: Schema_optionalKey(
      Schema_Array(DataPartition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    signalsToFetch: Schema_optionalKey(
      Schema_Array(SignalFetchInformation)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1), Schema_isMaxLength(2)),
    ),
  }),
);

export type CreateCampaignRequest = {
  readonly name: CampaignName;
  readonly description?: Description;
  readonly signalCatalogArn: typeof Schema_String.Type;
  readonly targetArn: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly expiryTime?: typeof Schema_Number.Type;
  readonly postTriggerCollectionDuration?: typeof Schema_Number.Type;
  readonly diagnosticsMode?: DiagnosticsMode;
  readonly spoolingMode?: SpoolingMode;
  readonly compression?: Compression;
  readonly priority?: typeof Schema_Number.Type;
  readonly signalsToCollect?: ReadonlyArray<SignalInformation>;
  readonly collectionScheme: CollectionScheme;
  readonly dataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly tags?: ReadonlyArray<Tag>;
  readonly dataDestinationConfigs?: ReadonlyArray<DataDestinationConfig>;
  readonly dataPartitions?: ReadonlyArray<DataPartition>;
  readonly signalsToFetch?: ReadonlyArray<SignalFetchInformation>;
};

export const GetCampaignResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(CampaignName),
    arn: Schema_optionalKey(CampaignArn),
    description: Schema_optionalKey(Description),
    signalCatalogArn: Schema_optionalKey(Schema_String),
    targetArn: Schema_optionalKey(Schema_String),
    status: Schema_optionalKey(CampaignStatus),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiryTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    postTriggerCollectionDuration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    ),
    diagnosticsMode: Schema_optionalKey(DiagnosticsMode),
    spoolingMode: Schema_optionalKey(SpoolingMode),
    compression: Schema_optionalKey(Compression),
    priority: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    signalsToCollect: Schema_optionalKey(
      Schema_Array(SignalInformation)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
    ),
    collectionScheme: Schema_optionalKey(CollectionScheme),
    dataExtraDimensions: Schema_optionalKey(
      Schema_Array(NodePath)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(0), Schema_isMaxLength(5)),
    ),
    creationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    dataDestinationConfigs: Schema_optionalKey(
      Schema_Array(DataDestinationConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    dataPartitions: Schema_optionalKey(
      Schema_Array(DataPartition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    signalsToFetch: Schema_optionalKey(
      Schema_Array(SignalFetchInformation)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1), Schema_isMaxLength(2)),
    ),
  }),
);

export type GetCampaignResponse = {
  readonly name?: CampaignName;
  readonly arn?: CampaignArn;
  readonly description?: Description;
  readonly signalCatalogArn?: typeof Schema_String.Type;
  readonly targetArn?: typeof Schema_String.Type;
  readonly status?: CampaignStatus;
  readonly startTime?: typeof Schema_Number.Type;
  readonly expiryTime?: typeof Schema_Number.Type;
  readonly postTriggerCollectionDuration?: typeof Schema_Number.Type;
  readonly diagnosticsMode?: DiagnosticsMode;
  readonly spoolingMode?: SpoolingMode;
  readonly compression?: Compression;
  readonly priority?: typeof Schema_Number.Type;
  readonly signalsToCollect?: ReadonlyArray<SignalInformation>;
  readonly collectionScheme?: CollectionScheme;
  readonly dataExtraDimensions?: ReadonlyArray<NodePath>;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
  readonly dataDestinationConfigs?: ReadonlyArray<DataDestinationConfig>;
  readonly dataPartitions?: ReadonlyArray<DataPartition>;
  readonly signalsToFetch?: ReadonlyArray<SignalFetchInformation>;
};

export const StateTemplateAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: ResourceIdentifier,
    stateTemplateUpdateStrategy: StateTemplateUpdateStrategy,
  }).annotate({ identifier: "StateTemplateAssociation" }),
);

export type StateTemplateAssociation = {
  readonly identifier: ResourceIdentifier;
  readonly stateTemplateUpdateStrategy: StateTemplateUpdateStrategy;
};

export const MessageSignal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicName: TopicName,
    structuredMessage: StructuredMessage,
  }).annotate({ identifier: "MessageSignal" }),
);

export type MessageSignal = {
  readonly topicName: TopicName;
  readonly structuredMessage: StructuredMessage;
};

export const CreateVehicleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
    modelManifestArn: Schema_String,
    decoderManifestArn: Schema_String,
    attributes: Schema_optionalKey(AttributesMap),
    associationBehavior: Schema_optionalKey(VehicleAssociationBehavior),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    stateTemplates: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }),
);

export type CreateVehicleRequest = {
  readonly vehicleName: VehicleName;
  readonly modelManifestArn: typeof Schema_String.Type;
  readonly decoderManifestArn: typeof Schema_String.Type;
  readonly attributes?: AttributesMap;
  readonly associationBehavior?: VehicleAssociationBehavior;
  readonly tags?: ReadonlyArray<Tag>;
  readonly stateTemplates?: ReadonlyArray<StateTemplateAssociation>;
};

export const GetVehicleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: Schema_optionalKey(VehicleName),
    arn: Schema_optionalKey(Schema_String),
    modelManifestArn: Schema_optionalKey(Schema_String),
    decoderManifestArn: Schema_optionalKey(Schema_String),
    attributes: Schema_optionalKey(AttributesMap),
    stateTemplates: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    creationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetVehicleResponse = {
  readonly vehicleName?: VehicleName;
  readonly arn?: typeof Schema_String.Type;
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly decoderManifestArn?: typeof Schema_String.Type;
  readonly attributes?: AttributesMap;
  readonly stateTemplates?: ReadonlyArray<StateTemplateAssociation>;
  readonly creationTime?: typeof Schema_Number.Type;
  readonly lastModificationTime?: typeof Schema_Number.Type;
};

export const UpdateVehicleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
    modelManifestArn: Schema_optionalKey(Schema_String),
    decoderManifestArn: Schema_optionalKey(Schema_String),
    attributes: Schema_optionalKey(AttributesMap),
    attributeUpdateMode: Schema_optionalKey(UpdateMode),
    stateTemplatesToAdd: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    stateTemplatesToRemove: Schema_optionalKey(
      Schema_Array(ResourceIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    stateTemplatesToUpdate: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }),
);

export type UpdateVehicleRequest = {
  readonly vehicleName: VehicleName;
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly decoderManifestArn?: typeof Schema_String.Type;
  readonly attributes?: AttributesMap;
  readonly attributeUpdateMode?: UpdateMode;
  readonly stateTemplatesToAdd?: ReadonlyArray<StateTemplateAssociation>;
  readonly stateTemplatesToRemove?: ReadonlyArray<ResourceIdentifier>;
  readonly stateTemplatesToUpdate?: ReadonlyArray<StateTemplateAssociation>;
};

export const CreateVehicleRequestItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
    modelManifestArn: Schema_String,
    decoderManifestArn: Schema_String,
    attributes: Schema_optionalKey(AttributesMap),
    associationBehavior: Schema_optionalKey(VehicleAssociationBehavior),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    stateTemplates: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "CreateVehicleRequestItem" }),
);

export type CreateVehicleRequestItem = {
  readonly vehicleName: VehicleName;
  readonly modelManifestArn: typeof Schema_String.Type;
  readonly decoderManifestArn: typeof Schema_String.Type;
  readonly attributes?: AttributesMap;
  readonly associationBehavior?: VehicleAssociationBehavior;
  readonly tags?: ReadonlyArray<Tag>;
  readonly stateTemplates?: ReadonlyArray<StateTemplateAssociation>;
};

export const UpdateVehicleRequestItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicleName: VehicleName,
    modelManifestArn: Schema_optionalKey(Schema_String),
    decoderManifestArn: Schema_optionalKey(Schema_String),
    attributes: Schema_optionalKey(AttributesMap),
    attributeUpdateMode: Schema_optionalKey(UpdateMode),
    stateTemplatesToAdd: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    stateTemplatesToRemove: Schema_optionalKey(
      Schema_Array(ResourceIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    stateTemplatesToUpdate: Schema_optionalKey(
      Schema_Array(StateTemplateAssociation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "UpdateVehicleRequestItem" }),
);

export type UpdateVehicleRequestItem = {
  readonly vehicleName: VehicleName;
  readonly modelManifestArn?: typeof Schema_String.Type;
  readonly decoderManifestArn?: typeof Schema_String.Type;
  readonly attributes?: AttributesMap;
  readonly attributeUpdateMode?: UpdateMode;
  readonly stateTemplatesToAdd?: ReadonlyArray<StateTemplateAssociation>;
  readonly stateTemplatesToRemove?: ReadonlyArray<ResourceIdentifier>;
  readonly stateTemplatesToUpdate?: ReadonlyArray<StateTemplateAssociation>;
};

export const SignalDecoder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullyQualifiedName: FullyQualifiedName,
    type: SignalDecoderType,
    interfaceId: InterfaceId,
    canSignal: Schema_optionalKey(CanSignal),
    obdSignal: Schema_optionalKey(ObdSignal),
    messageSignal: Schema_optionalKey(MessageSignal),
    customDecodingSignal: Schema_optionalKey(CustomDecodingSignal),
  }).annotate({ identifier: "SignalDecoder" }),
);

export type SignalDecoder = {
  readonly fullyQualifiedName: FullyQualifiedName;
  readonly type: SignalDecoderType;
  readonly interfaceId: InterfaceId;
  readonly canSignal?: CanSignal;
  readonly obdSignal?: ObdSignal;
  readonly messageSignal?: MessageSignal;
  readonly customDecodingSignal?: CustomDecodingSignal;
};

export const BatchCreateVehicleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicles: Schema_Array(CreateVehicleRequestItem).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchCreateVehicleRequest = {
  readonly vehicles: ReadonlyArray<CreateVehicleRequestItem>;
};

export const BatchUpdateVehicleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vehicles: Schema_Array(UpdateVehicleRequestItem).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchUpdateVehicleRequest = {
  readonly vehicles: ReadonlyArray<UpdateVehicleRequestItem>;
};

export const CreateDecoderManifestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      description: Schema_optionalKey(Description),
      modelManifestArn: Schema_String.check(schemaPattern),
      signalDecoders: Schema_optionalKey(
        Schema_Array(SignalDecoder).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      networkInterfaces: Schema_optionalKey(
        Schema_Array(NetworkInterface).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      defaultForUnmappedSignals: Schema_optionalKey(
        DefaultForUnmappedSignalsType,
      ),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateDecoderManifestRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly modelManifestArn: typeof Schema_String.Type;
  readonly signalDecoders?: ReadonlyArray<SignalDecoder>;
  readonly networkInterfaces?: ReadonlyArray<NetworkInterface>;
  readonly defaultForUnmappedSignals?: DefaultForUnmappedSignalsType;
  readonly tags?: ReadonlyArray<Tag>;
};

export const ListDecoderManifestSignalsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      signalDecoders: Schema_optionalKey(
        Schema_Array(SignalDecoder).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListDecoderManifestSignalsResponse = {
  readonly signalDecoders?: ReadonlyArray<SignalDecoder>;
  readonly nextToken?: NextToken;
};

export const UpdateDecoderManifestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      description: Schema_optionalKey(Description),
      signalDecodersToAdd: Schema_optionalKey(
        Schema_Array(SignalDecoder).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      signalDecodersToUpdate: Schema_optionalKey(
        Schema_Array(SignalDecoder).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      signalDecodersToRemove: Schema_optionalKey(
        Schema_Array(FullyQualifiedName).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      networkInterfacesToAdd: Schema_optionalKey(
        Schema_Array(NetworkInterface).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      networkInterfacesToUpdate: Schema_optionalKey(
        Schema_Array(NetworkInterface).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      networkInterfacesToRemove: Schema_optionalKey(
        Schema_Array(InterfaceId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(500),
        ),
      ),
      status: Schema_optionalKey(ManifestStatus),
      defaultForUnmappedSignals: Schema_optionalKey(
        DefaultForUnmappedSignalsType,
      ),
    }),
);

export type UpdateDecoderManifestRequest = {
  readonly name: ResourceName;
  readonly description?: Description;
  readonly signalDecodersToAdd?: ReadonlyArray<SignalDecoder>;
  readonly signalDecodersToUpdate?: ReadonlyArray<SignalDecoder>;
  readonly signalDecodersToRemove?: ReadonlyArray<FullyQualifiedName>;
  readonly networkInterfacesToAdd?: ReadonlyArray<NetworkInterface>;
  readonly networkInterfacesToUpdate?: ReadonlyArray<NetworkInterface>;
  readonly networkInterfacesToRemove?: ReadonlyArray<InterfaceId>;
  readonly status?: ManifestStatus;
  readonly defaultForUnmappedSignals?: DefaultForUnmappedSignalsType;
};
