// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Literal as Schema_Literal,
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
  Schema_isPattern(new globalThis.RegExp("^arn:aws:devicefarm:.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9])([a-zA-Z0-9-.]+)([a-zA-Z0-9])$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.]+$", "u")),
);

export const CreateTestGridUrlResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
    expires: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateTestGridUrlResult = typeof CreateTestGridUrlResult.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(16384).annotate({ identifier: "Message" }),
  ),
);

export type Message = typeof Message.Type;

export const NetworkProfileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CURATED"), Schema_Literal("PRIVATE")]).annotate(
    { identifier: "NetworkProfileType" },
  ),
);

export type NetworkProfileType = typeof NetworkProfileType.Type;

export const AmazonRoleResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "AmazonRoleResourceName" }),
  ),
);

export type AmazonRoleResourceName = typeof AmazonRoleResourceName.Type;

export const InteractionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INTERACTIVE"),
    Schema_Literal("NO_VIDEO"),
    Schema_Literal("VIDEO_ONLY"),
  ]).annotate({ identifier: "InteractionMode" }),
);

export type InteractionMode = typeof InteractionMode.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const ResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "ResourceDescription" }),
  ),
);

export type ResourceDescription = typeof ResourceDescription.Type;

export const DeviceFarmArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "DeviceFarmArn" }),
  ),
);

export type DeviceFarmArn = typeof DeviceFarmArn.Type;

export const UploadType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ANDROID_APP"),
    Schema_Literal("IOS_APP"),
    Schema_Literal("WEB_APP"),
    Schema_Literal("EXTERNAL_DATA"),
    Schema_Literal("APPIUM_JAVA_JUNIT_TEST_PACKAGE"),
    Schema_Literal("APPIUM_JAVA_TESTNG_TEST_PACKAGE"),
    Schema_Literal("APPIUM_PYTHON_TEST_PACKAGE"),
    Schema_Literal("APPIUM_NODE_TEST_PACKAGE"),
    Schema_Literal("APPIUM_RUBY_TEST_PACKAGE"),
    Schema_Literal("APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE"),
    Schema_Literal("APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE"),
    Schema_Literal("APPIUM_WEB_PYTHON_TEST_PACKAGE"),
    Schema_Literal("APPIUM_WEB_NODE_TEST_PACKAGE"),
    Schema_Literal("APPIUM_WEB_RUBY_TEST_PACKAGE"),
    Schema_Literal("CALABASH_TEST_PACKAGE"),
    Schema_Literal("INSTRUMENTATION_TEST_PACKAGE"),
    Schema_Literal("UIAUTOMATION_TEST_PACKAGE"),
    Schema_Literal("UIAUTOMATOR_TEST_PACKAGE"),
    Schema_Literal("XCTEST_TEST_PACKAGE"),
    Schema_Literal("XCTEST_UI_TEST_PACKAGE"),
    Schema_Literal("APPIUM_JAVA_JUNIT_TEST_SPEC"),
    Schema_Literal("APPIUM_JAVA_TESTNG_TEST_SPEC"),
    Schema_Literal("APPIUM_PYTHON_TEST_SPEC"),
    Schema_Literal("APPIUM_NODE_TEST_SPEC"),
    Schema_Literal("APPIUM_RUBY_TEST_SPEC"),
    Schema_Literal("APPIUM_WEB_JAVA_JUNIT_TEST_SPEC"),
    Schema_Literal("APPIUM_WEB_JAVA_TESTNG_TEST_SPEC"),
    Schema_Literal("APPIUM_WEB_PYTHON_TEST_SPEC"),
    Schema_Literal("APPIUM_WEB_NODE_TEST_SPEC"),
    Schema_Literal("APPIUM_WEB_RUBY_TEST_SPEC"),
    Schema_Literal("INSTRUMENTATION_TEST_SPEC"),
    Schema_Literal("XCTEST_UI_TEST_SPEC"),
  ]).annotate({ identifier: "UploadType" }),
);

export type UploadType = typeof UploadType.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64).annotate({ identifier: "ContentType" }),
  ),
);

export type ContentType = typeof ContentType.Type;

export const VPCEConfigurationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "VPCEConfigurationName",
    }),
  ),
);

export type VPCEConfigurationName = typeof VPCEConfigurationName.Type;

export const VPCEServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "VPCEServiceName" }),
  ),
);

export type VPCEServiceName = typeof VPCEServiceName.Type;

export const ServiceDnsName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "ServiceDnsName" }),
  ),
);

export type ServiceDnsName = typeof ServiceDnsName.Type;

export const VPCEConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048).annotate({
        identifier: "VPCEConfigurationDescription",
      }),
    ),
);

export type VPCEConfigurationDescription =
  typeof VPCEConfigurationDescription.Type;

export const TestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BUILTIN_FUZZ"),
    Schema_Literal("APPIUM_JAVA_JUNIT"),
    Schema_Literal("APPIUM_JAVA_TESTNG"),
    Schema_Literal("APPIUM_PYTHON"),
    Schema_Literal("APPIUM_NODE"),
    Schema_Literal("APPIUM_RUBY"),
    Schema_Literal("APPIUM_WEB_JAVA_JUNIT"),
    Schema_Literal("APPIUM_WEB_JAVA_TESTNG"),
    Schema_Literal("APPIUM_WEB_PYTHON"),
    Schema_Literal("APPIUM_WEB_NODE"),
    Schema_Literal("APPIUM_WEB_RUBY"),
    Schema_Literal("INSTRUMENTATION"),
    Schema_Literal("XCTEST"),
    Schema_Literal("XCTEST_UI"),
  ]).annotate({ identifier: "TestType" }),
);

export type TestType = typeof TestType.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ArtifactCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SCREENSHOT"),
    Schema_Literal("FILE"),
    Schema_Literal("LOG"),
  ]).annotate({ identifier: "ArtifactCategory" }),
);

export type ArtifactCategory = typeof ArtifactCategory.Type;

export const DevicePoolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CURATED"), Schema_Literal("PRIVATE")]).annotate(
    { identifier: "DevicePoolType" },
  ),
);

export type DevicePoolType = typeof DevicePoolType.Type;

export const TestGridSessionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(Schema_String),
    started: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    statusCode: Schema_optionalKey(Schema_String),
    requestMethod: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TestGridSessionAction" }),
);

export type TestGridSessionAction = typeof TestGridSessionAction.Type;

export const TestGridSessionArtifactCategory = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("VIDEO"), Schema_Literal("LOG")]).annotate({
      identifier: "TestGridSessionArtifactCategory",
    }),
);

export type TestGridSessionArtifactCategory =
  typeof TestGridSessionArtifactCategory.Type;

export const TestGridSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("CLOSED"),
    Schema_Literal("ERRORED"),
  ]).annotate({ identifier: "TestGridSessionStatus" }),
);

export type TestGridSessionStatus = typeof TestGridSessionStatus.Type;

export const OfferingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32).annotate({ identifier: "OfferingIdentifier" }),
  ),
);

export type OfferingIdentifier = typeof OfferingIdentifier.Type;

export const OfferingPromotionIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(4).annotate({
        identifier: "OfferingPromotionIdentifier",
      }),
    ),
);

export type OfferingPromotionIdentifier =
  typeof OfferingPromotionIdentifier.Type;

export const ExecutionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    accountsCleanup: Schema_optionalKey(Schema_Boolean),
    appPackagesCleanup: Schema_optionalKey(Schema_Boolean),
    videoCapture: Schema_optionalKey(Schema_Boolean),
    skipAppResign: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ExecutionConfiguration" }),
);

export type ExecutionConfiguration = typeof ExecutionConfiguration.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DeviceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ARN"),
    Schema_Literal("PLATFORM"),
    Schema_Literal("FORM_FACTOR"),
    Schema_Literal("MANUFACTURER"),
    Schema_Literal("REMOTE_ACCESS_ENABLED"),
    Schema_Literal("REMOTE_DEBUG_ENABLED"),
    Schema_Literal("APPIUM_VERSION"),
    Schema_Literal("INSTANCE_ARN"),
    Schema_Literal("INSTANCE_LABELS"),
    Schema_Literal("FLEET_TYPE"),
    Schema_Literal("OS_VERSION"),
    Schema_Literal("MODEL"),
    Schema_Literal("AVAILABILITY"),
  ]).annotate({ identifier: "DeviceAttribute" }),
);

export type DeviceAttribute = typeof DeviceAttribute.Type;

export const RuleOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("LESS_THAN_OR_EQUALS"),
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("GREATER_THAN_OR_EQUALS"),
    Schema_Literal("IN"),
    Schema_Literal("NOT_IN"),
    Schema_Literal("CONTAINS"),
  ]).annotate({ identifier: "RuleOperator" }),
);

export type RuleOperator = typeof RuleOperator.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_4.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_5.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_3.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const EnvironmentVariableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "EnvironmentVariableName" }),
  ),
);

export type EnvironmentVariableName = typeof EnvironmentVariableName.Type;

export const EnvironmentVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({
      identifier: "EnvironmentVariableValue",
    }),
  ),
);

export type EnvironmentVariableValue = typeof EnvironmentVariableValue.Type;

export const BillingMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("METERED"),
    Schema_Literal("UNMETERED"),
  ]).annotate({ identifier: "BillingMethod" }),
);

export type BillingMethod = typeof BillingMethod.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("PENDING_CONCURRENCY"),
    Schema_Literal("PENDING_DEVICE"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("SCHEDULING"),
    Schema_Literal("PREPARING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("STOPPING"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("PASSED"),
    Schema_Literal("WARNED"),
    Schema_Literal("FAILED"),
    Schema_Literal("SKIPPED"),
    Schema_Literal("ERRORED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "ExecutionResult" }),
);

export type ExecutionResult = typeof ExecutionResult.Type;

export const DeviceMinutes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    metered: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    unmetered: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DeviceMinutes" }),
);

export type DeviceMinutes = typeof DeviceMinutes.Type;

export const UploadStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INITIALIZED"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "UploadStatus" }),
);

export type UploadStatus = typeof UploadStatus.Type;

export const SensitiveURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "SensitiveURL" }),
  ),
);

export type SensitiveURL = typeof SensitiveURL.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192).annotate({ identifier: "Metadata" }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const UploadCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CURATED"), Schema_Literal("PRIVATE")]).annotate(
    { identifier: "UploadCategory" },
  ),
);

export type UploadCategory = typeof UploadCategory.Type;

export const AWSAccountNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(16).annotate({ identifier: "AWSAccountNumber" }),
  ),
);

export type AWSAccountNumber = typeof AWSAccountNumber.Type;

export const PurchasedDevicesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
  ).check(
    Schema_isPropertyNames(
      Schema_Union([Schema_Literal("ANDROID"), Schema_Literal("IOS")]),
    ).annotate({
      identifier: "PurchasedDevicesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PurchasedDevicesMap = typeof PurchasedDevicesMap.Type;

export const TrialMinutes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    remaining: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TrialMinutes" }),
);

export type TrialMinutes = typeof TrialMinutes.Type;

export const MaxSlotMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MaxSlotMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MaxSlotMap = typeof MaxSlotMap.Type;

export const DeviceFormFactor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PHONE"), Schema_Literal("TABLET")]).annotate({
    identifier: "DeviceFormFactor",
  }),
);

export type DeviceFormFactor = typeof DeviceFormFactor.Type;

export const DevicePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ANDROID"), Schema_Literal("IOS")]).annotate({
    identifier: "DevicePlatform",
  }),
);

export type DevicePlatform = typeof DevicePlatform.Type;

export const CPU = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    frequency: Schema_optionalKey(Schema_String),
    architecture: Schema_optionalKey(Schema_String),
    clock: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CPU" }),
);

export type CPU = typeof CPU.Type;

export const Resolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    width: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    height: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Resolution" }),
);

export type Resolution = typeof Resolution.Type;

export const DeviceAvailability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEMPORARY_NOT_AVAILABLE"),
    Schema_Literal("BUSY"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("HIGHLY_AVAILABLE"),
  ]).annotate({ identifier: "DeviceAvailability" }),
);

export type DeviceAvailability = typeof DeviceAvailability.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_USE"),
    Schema_Literal("PREPARING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("NOT_AVAILABLE"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192).annotate({ identifier: "Filter" }),
  ),
);

export type Filter = typeof Filter.Type;

export const TestParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TestParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TestParameters = typeof TestParameters.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Location" }),
);

export type Location = typeof Location.Type;

export const CustomerArtifactPaths = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    iosPaths: Schema_optionalKey(Schema_Array(Schema_String)),
    androidPaths: Schema_optionalKey(Schema_Array(Schema_String)),
    deviceHostPaths: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "CustomerArtifactPaths" }),
);

export type CustomerArtifactPaths = typeof CustomerArtifactPaths.Type;

export const Radios = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    wifi: Schema_optionalKey(Schema_Boolean),
    bluetooth: Schema_optionalKey(Schema_Boolean),
    nfc: Schema_optionalKey(Schema_Boolean),
    gps: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Radios" }),
);

export type Radios = typeof Radios.Type;

export const InsightsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("TEST_REPORT").annotate({ identifier: "InsightsType" }),
);

export type InsightsType = typeof InsightsType.Type;

export const Counters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    passed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    failed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    warned: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    errored: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    stopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    skipped: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Counters" }),
);

export type Counters = typeof Counters.Type;

export const ExecutionResultCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PARSING_FAILED"),
    Schema_Literal("VPC_ENDPOINT_SETUP_FAILED"),
  ]).annotate({ identifier: "ExecutionResultCode" }),
);

export type ExecutionResultCode = typeof ExecutionResultCode.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNKNOWN"),
    Schema_Literal("SCREENSHOT"),
    Schema_Literal("DEVICE_LOG"),
    Schema_Literal("MESSAGE_LOG"),
    Schema_Literal("VIDEO_LOG"),
    Schema_Literal("RESULT_LOG"),
    Schema_Literal("SERVICE_LOG"),
    Schema_Literal("WEBKIT_LOG"),
    Schema_Literal("INSTRUMENTATION_OUTPUT"),
    Schema_Literal("EXERCISER_MONKEY_OUTPUT"),
    Schema_Literal("CALABASH_JSON_OUTPUT"),
    Schema_Literal("CALABASH_PRETTY_OUTPUT"),
    Schema_Literal("CALABASH_STANDARD_OUTPUT"),
    Schema_Literal("CALABASH_JAVA_XML_OUTPUT"),
    Schema_Literal("AUTOMATION_OUTPUT"),
    Schema_Literal("APPIUM_SERVER_OUTPUT"),
    Schema_Literal("APPIUM_JAVA_OUTPUT"),
    Schema_Literal("APPIUM_JAVA_XML_OUTPUT"),
    Schema_Literal("APPIUM_PYTHON_OUTPUT"),
    Schema_Literal("APPIUM_PYTHON_XML_OUTPUT"),
    Schema_Literal("EXPLORER_EVENT_LOG"),
    Schema_Literal("EXPLORER_SUMMARY_LOG"),
    Schema_Literal("APPLICATION_CRASH_REPORT"),
    Schema_Literal("XCTEST_LOG"),
    Schema_Literal("VIDEO"),
    Schema_Literal("CUSTOMER_ARTIFACT"),
    Schema_Literal("CUSTOMER_ARTIFACT_LOG"),
    Schema_Literal("TESTSPEC_OUTPUT"),
  ]).annotate({ identifier: "ArtifactType" }),
);

export type ArtifactType = typeof ArtifactType.Type;

export const URL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "URL" }),
  ),
);

export type URL = typeof URL.Type;

export const DeviceFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ARN"),
    Schema_Literal("PLATFORM"),
    Schema_Literal("OS_VERSION"),
    Schema_Literal("MODEL"),
    Schema_Literal("AVAILABILITY"),
    Schema_Literal("FORM_FACTOR"),
    Schema_Literal("MANUFACTURER"),
    Schema_Literal("REMOTE_ACCESS_ENABLED"),
    Schema_Literal("REMOTE_DEBUG_ENABLED"),
    Schema_Literal("INSTANCE_ARN"),
    Schema_Literal("INSTANCE_LABELS"),
    Schema_Literal("FLEET_TYPE"),
  ]).annotate({ identifier: "DeviceFilterAttribute" }),
);

export type DeviceFilterAttribute = typeof DeviceFilterAttribute.Type;

export const TransactionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32).annotate({
      identifier: "TransactionIdentifier",
    }),
  ),
);

export type TransactionIdentifier = typeof TransactionIdentifier.Type;

export const OfferingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("RECURRING").annotate({ identifier: "OfferingType" }),
);

export type OfferingType = typeof OfferingType.Type;

export const SampleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPU"),
    Schema_Literal("MEMORY"),
    Schema_Literal("THREADS"),
    Schema_Literal("RX_RATE"),
    Schema_Literal("TX_RATE"),
    Schema_Literal("RX"),
    Schema_Literal("TX"),
    Schema_Literal("NATIVE_FRAMES"),
    Schema_Literal("NATIVE_FPS"),
    Schema_Literal("NATIVE_MIN_DRAWTIME"),
    Schema_Literal("NATIVE_AVG_DRAWTIME"),
    Schema_Literal("NATIVE_MAX_DRAWTIME"),
    Schema_Literal("OPENGL_FRAMES"),
    Schema_Literal("OPENGL_FPS"),
    Schema_Literal("OPENGL_MIN_DRAWTIME"),
    Schema_Literal("OPENGL_AVG_DRAWTIME"),
    Schema_Literal("OPENGL_MAX_DRAWTIME"),
  ]).annotate({ identifier: "SampleType" }),
);

export type SampleType = typeof SampleType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TestGridSessionArtifactType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("UNKNOWN"),
      Schema_Literal("VIDEO"),
      Schema_Literal("SELENIUM_LOG"),
    ]).annotate({ identifier: "TestGridSessionArtifactType" }),
);

export type TestGridSessionArtifactType =
  typeof TestGridSessionArtifactType.Type;

export const DeviceProxyHost = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "DeviceProxyHost" }),
  ),
);

export type DeviceProxyHost = typeof DeviceProxyHost.Type;

export const RemoteAccessParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "RemoteAccessParameterValue" }),
  ),
);

export type RemoteAccessParameterValue = typeof RemoteAccessParameterValue.Type;

export const ReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("SKIPPED"),
    Schema_Literal("ERRORED"),
  ]).annotate({ identifier: "ReportStatus" }),
);

export type ReportStatus = typeof ReportStatus.Type;

export const OfferingTransactionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PURCHASE"),
    Schema_Literal("RENEW"),
    Schema_Literal("SYSTEM"),
  ]).annotate({ identifier: "OfferingTransactionType" }),
);

export type OfferingTransactionType = typeof OfferingTransactionType.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("USD").annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const RecurringChargeFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("MONTHLY").annotate({
    identifier: "RecurringChargeFrequency",
  }),
);

export type RecurringChargeFrequency = typeof RecurringChargeFrequency.Type;

export const ReportMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "ReportMessage" }),
  ),
);

export type ReportMessage = typeof ReportMessage.Type;

export const TestReportMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testsTotal: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    testsPassed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    testsFailed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    testsSkipped: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    testsErrored: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    testsOther: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    testsPassedPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    totalTestExecutionDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    medianTestExecutionDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TestReportMetrics" }),
);

export type TestReportMetrics = typeof TestReportMetrics.Type;

export const JobReportMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobsTotal: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobsPassed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobsFailed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobsSkipped: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobsErrored: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobsStopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobsPassedPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    totalJobExecutionDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    averageJobExecutionDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    medianJobExecutionDurationSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "JobReportMetrics" }),
);

export type JobReportMetrics = typeof JobReportMetrics.Type;

export const TagOperationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    resourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type TagOperationException = typeof TagOperationException.Type;

export const DeleteDevicePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
  }),
);

export type DeleteDevicePoolRequest = typeof DeleteDevicePoolRequest.Type;

export const DeleteInstanceProfileRequest = DeleteDevicePoolRequest;

export type DeleteInstanceProfileRequest =
  typeof DeleteInstanceProfileRequest.Type;

export const DeleteNetworkProfileRequest = DeleteDevicePoolRequest;

export type DeleteNetworkProfileRequest =
  typeof DeleteNetworkProfileRequest.Type;

export const DeleteProjectRequest = DeleteDevicePoolRequest;

export type DeleteProjectRequest = typeof DeleteProjectRequest.Type;

export const DeleteRemoteAccessSessionRequest = DeleteDevicePoolRequest;

export type DeleteRemoteAccessSessionRequest =
  typeof DeleteRemoteAccessSessionRequest.Type;

export const DeleteRunRequest = DeleteDevicePoolRequest;

export type DeleteRunRequest = typeof DeleteRunRequest.Type;

export const DeleteUploadRequest = DeleteDevicePoolRequest;

export type DeleteUploadRequest = typeof DeleteUploadRequest.Type;

export const DeleteVPCEConfigurationRequest = DeleteDevicePoolRequest;

export type DeleteVPCEConfigurationRequest =
  typeof DeleteVPCEConfigurationRequest.Type;

export const GetDeviceRequest = DeleteDevicePoolRequest;

export type GetDeviceRequest = typeof GetDeviceRequest.Type;

export const GetDeviceInstanceRequest = DeleteDevicePoolRequest;

export type GetDeviceInstanceRequest = typeof GetDeviceInstanceRequest.Type;

export const GetDevicePoolRequest = DeleteDevicePoolRequest;

export type GetDevicePoolRequest = typeof GetDevicePoolRequest.Type;

export const GetInstanceProfileRequest = DeleteDevicePoolRequest;

export type GetInstanceProfileRequest = typeof GetInstanceProfileRequest.Type;

export const GetJobRequest = DeleteDevicePoolRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetNetworkProfileRequest = DeleteDevicePoolRequest;

export type GetNetworkProfileRequest = typeof GetNetworkProfileRequest.Type;

export const GetProjectRequest = DeleteDevicePoolRequest;

export type GetProjectRequest = typeof GetProjectRequest.Type;

export const GetRemoteAccessSessionRequest = DeleteDevicePoolRequest;

export type GetRemoteAccessSessionRequest =
  typeof GetRemoteAccessSessionRequest.Type;

export const GetRunRequest = DeleteDevicePoolRequest;

export type GetRunRequest = typeof GetRunRequest.Type;

export const GetSuiteRequest = DeleteDevicePoolRequest;

export type GetSuiteRequest = typeof GetSuiteRequest.Type;

export const GetTestRequest = DeleteDevicePoolRequest;

export type GetTestRequest = typeof GetTestRequest.Type;

export const GetUploadRequest = DeleteDevicePoolRequest;

export type GetUploadRequest = typeof GetUploadRequest.Type;

export const GetVPCEConfigurationRequest = DeleteDevicePoolRequest;

export type GetVPCEConfigurationRequest =
  typeof GetVPCEConfigurationRequest.Type;

export const InstallToRemoteAccessSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      remoteAccessSessionArn: AmazonResourceName,
      appArn: AmazonResourceName,
    }),
  );

export type InstallToRemoteAccessSessionRequest =
  typeof InstallToRemoteAccessSessionRequest.Type;

export const StopJobRequest = DeleteDevicePoolRequest;

export type StopJobRequest = typeof StopJobRequest.Type;

export const StopRemoteAccessSessionRequest = DeleteDevicePoolRequest;

export type StopRemoteAccessSessionRequest =
  typeof StopRemoteAccessSessionRequest.Type;

export const StopRunRequest = DeleteDevicePoolRequest;

export type StopRunRequest = typeof StopRunRequest.Type;

export const TagPolicyException = TagOperationException;

export type TagPolicyException = typeof TagPolicyException.Type;

export const TooManyTagsException = TagOperationException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UpdateDeviceInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: AmazonResourceName,
      profileArn: Schema_optionalKey(AmazonResourceName),
      labels: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UpdateDeviceInstanceRequest =
  typeof UpdateDeviceInstanceRequest.Type;

export const ProblemDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
  }).annotate({ identifier: "ProblemDetail" }),
);

export type ProblemDetail = typeof ProblemDetail.Type;

export const ArgumentException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Message),
  }),
);

export type ArgumentException = typeof ArgumentException.Type;

export const LimitExceededException = ArgumentException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = ArgumentException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceAccountException = ArgumentException;

export type ServiceAccountException = typeof ServiceAccountException.Type;

export const CreateInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Name,
      description: Schema_optionalKey(Message),
      packageCleanup: Schema_optionalKey(Schema_Boolean),
      excludeAppPackagesFromCleanup: Schema_optionalKey(
        Schema_Array(Schema_String),
      ),
      rebootAfterUse: Schema_optionalKey(Schema_Boolean),
    }),
);

export type CreateInstanceProfileRequest =
  typeof CreateInstanceProfileRequest.Type;

export const InternalServiceException = ArgumentException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const CannotDeleteException = ArgumentException;

export type CannotDeleteException = typeof CannotDeleteException.Type;

export const InvalidOperationException = ArgumentException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const NotEligibleException = ArgumentException;

export type NotEligibleException = typeof NotEligibleException.Type;

export const IdempotencyException = ArgumentException;

export type IdempotencyException = typeof IdempotencyException.Type;

export const UpdateInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: AmazonResourceName,
      name: Schema_optionalKey(Name),
      description: Schema_optionalKey(Message),
      packageCleanup: Schema_optionalKey(Schema_Boolean),
      excludeAppPackagesFromCleanup: Schema_optionalKey(
        Schema_Array(Schema_String),
      ),
      rebootAfterUse: Schema_optionalKey(Schema_Boolean),
    }),
);

export type UpdateInstanceProfileRequest =
  typeof UpdateInstanceProfileRequest.Type;

export const InstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    packageCleanup: Schema_optionalKey(Schema_Boolean),
    excludeAppPackagesFromCleanup: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    rebootAfterUse: Schema_optionalKey(Schema_Boolean),
    name: Schema_optionalKey(Name),
    description: Schema_optionalKey(Message),
  }).annotate({ identifier: "InstanceProfile" }),
);

export type InstanceProfile = typeof InstanceProfile.Type;

export const CreateNetworkProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: AmazonResourceName,
      name: Name,
      description: Schema_optionalKey(Message),
      type: Schema_optionalKey(NetworkProfileType),
      uplinkBandwidthBits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      downlinkBandwidthBits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      uplinkDelayMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      downlinkDelayMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      uplinkJitterMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      downlinkJitterMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      uplinkLossPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      downlinkLossPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type CreateNetworkProfileRequest =
  typeof CreateNetworkProfileRequest.Type;

export const UpdateNetworkProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: AmazonResourceName,
      name: Schema_optionalKey(Name),
      description: Schema_optionalKey(Message),
      type: Schema_optionalKey(NetworkProfileType),
      uplinkBandwidthBits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      downlinkBandwidthBits: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      uplinkDelayMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      downlinkDelayMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      uplinkJitterMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      downlinkJitterMs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      uplinkLossPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      downlinkLossPercent: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type UpdateNetworkProfileRequest =
  typeof UpdateNetworkProfileRequest.Type;

export const NetworkProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    description: Schema_optionalKey(Message),
    type: Schema_optionalKey(NetworkProfileType),
    uplinkBandwidthBits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    downlinkBandwidthBits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    uplinkDelayMs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    downlinkDelayMs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    uplinkJitterMs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    downlinkJitterMs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    uplinkLossPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    downlinkLossPercent: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "NetworkProfile" }),
);

export type NetworkProfile = typeof NetworkProfile.Type;

export const CreateTestGridUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectArn: DeviceFarmArn,
    expiresInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
  }),
);

export type CreateTestGridUrlRequest = typeof CreateTestGridUrlRequest.Type;

export const DeleteTestGridProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: DeviceFarmArn,
    }),
);

export type DeleteTestGridProjectRequest =
  typeof DeleteTestGridProjectRequest.Type;

export const GetTestGridProjectRequest = DeleteTestGridProjectRequest;

export type GetTestGridProjectRequest = typeof GetTestGridProjectRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: DeviceFarmArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const CreateUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectArn: AmazonResourceName,
    name: Name,
    type: UploadType,
    contentType: Schema_optionalKey(ContentType),
  }),
);

export type CreateUploadRequest = typeof CreateUploadRequest.Type;

export const UpdateUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    name: Schema_optionalKey(Name),
    contentType: Schema_optionalKey(ContentType),
    editContent: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateUploadRequest = typeof UpdateUploadRequest.Type;

export const CreateVPCEConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpceConfigurationName: VPCEConfigurationName,
      vpceServiceName: VPCEServiceName,
      serviceDnsName: ServiceDnsName,
      vpceConfigurationDescription: Schema_optionalKey(
        VPCEConfigurationDescription,
      ),
    }),
);

export type CreateVPCEConfigurationRequest =
  typeof CreateVPCEConfigurationRequest.Type;

export const UpdateVPCEConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: AmazonResourceName,
      vpceConfigurationName: Schema_optionalKey(VPCEConfigurationName),
      vpceServiceName: Schema_optionalKey(VPCEServiceName),
      serviceDnsName: Schema_optionalKey(ServiceDnsName),
      vpceConfigurationDescription: Schema_optionalKey(
        VPCEConfigurationDescription,
      ),
    }),
);

export type UpdateVPCEConfigurationRequest =
  typeof UpdateVPCEConfigurationRequest.Type;

export const VPCEConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    vpceConfigurationName: Schema_optionalKey(VPCEConfigurationName),
    vpceServiceName: Schema_optionalKey(VPCEServiceName),
    serviceDnsName: Schema_optionalKey(ServiceDnsName),
    vpceConfigurationDescription: Schema_optionalKey(
      VPCEConfigurationDescription,
    ),
  }).annotate({ identifier: "VPCEConfiguration" }),
);

export type VPCEConfiguration = typeof VPCEConfiguration.Type;

export const GetOfferingStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type GetOfferingStatusRequest = typeof GetOfferingStatusRequest.Type;

export const ListDeviceInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListDeviceInstancesRequest = typeof ListDeviceInstancesRequest.Type;

export const ListInstanceProfilesRequest = ListDeviceInstancesRequest;

export type ListInstanceProfilesRequest =
  typeof ListInstanceProfilesRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListNetworkProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    type: Schema_optionalKey(NetworkProfileType),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListNetworkProfilesRequest = typeof ListNetworkProfilesRequest.Type;

export const ListOfferingPromotionsRequest = GetOfferingStatusRequest;

export type ListOfferingPromotionsRequest =
  typeof ListOfferingPromotionsRequest.Type;

export const ListOfferingTransactionsRequest = GetOfferingStatusRequest;

export type ListOfferingTransactionsRequest =
  typeof ListOfferingTransactionsRequest.Type;

export const ListOfferingsRequest = GetOfferingStatusRequest;

export type ListOfferingsRequest = typeof ListOfferingsRequest.Type;

export const ListProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListProjectsRequest = typeof ListProjectsRequest.Type;

export const ListRemoteAccessSessionsRequest = ListJobsRequest;

export type ListRemoteAccessSessionsRequest =
  typeof ListRemoteAccessSessionsRequest.Type;

export const ListRunsRequest = ListJobsRequest;

export type ListRunsRequest = typeof ListRunsRequest.Type;

export const ListSamplesRequest = ListJobsRequest;

export type ListSamplesRequest = typeof ListSamplesRequest.Type;

export const ListSuitesRequest = ListJobsRequest;

export type ListSuitesRequest = typeof ListSuitesRequest.Type;

export const ListTestGridProjectsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResult: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListTestGridProjectsRequest =
  typeof ListTestGridProjectsRequest.Type;

export const ListTestGridSessionActionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionArn: DeviceFarmArn,
      maxResult: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionActionsRequest =
  typeof ListTestGridSessionActionsRequest.Type;

export const ListTestsRequest = ListJobsRequest;

export type ListTestsRequest = typeof ListTestsRequest.Type;

export const ListUniqueProblemsRequest = ListJobsRequest;

export type ListUniqueProblemsRequest = typeof ListUniqueProblemsRequest.Type;

export const ListUploadsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    type: Schema_optionalKey(UploadType),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListUploadsRequest = typeof ListUploadsRequest.Type;

export const ListVPCEConfigurationsRequest = ListDeviceInstancesRequest;

export type ListVPCEConfigurationsRequest =
  typeof ListVPCEConfigurationsRequest.Type;

export const GetTestGridSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectArn: Schema_optionalKey(DeviceFarmArn),
    sessionId: Schema_optionalKey(ResourceId),
    sessionArn: Schema_optionalKey(DeviceFarmArn),
  }),
);

export type GetTestGridSessionRequest = typeof GetTestGridSessionRequest.Type;

export const ListArtifactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    type: ArtifactCategory,
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListArtifactsRequest = typeof ListArtifactsRequest.Type;

export const ListDevicePoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    type: Schema_optionalKey(DevicePoolType),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListDevicePoolsRequest = typeof ListDevicePoolsRequest.Type;

export const ListTestGridSessionActionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actions: Schema_optionalKey(Schema_Array(TestGridSessionAction)),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionActionsResult =
  typeof ListTestGridSessionActionsResult.Type;

export const ListTestGridSessionArtifactsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionArn: DeviceFarmArn,
      type: Schema_optionalKey(TestGridSessionArtifactCategory),
      maxResult: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionArtifactsRequest =
  typeof ListTestGridSessionArtifactsRequest.Type;

export const ListTestGridSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: DeviceFarmArn,
      status: Schema_optionalKey(TestGridSessionStatus),
      creationTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      creationTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxResult: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListTestGridSessionsRequest =
  typeof ListTestGridSessionsRequest.Type;

export const TestGridSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(DeviceFarmArn),
    status: Schema_optionalKey(TestGridSessionStatus),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ended: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    billingMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    seleniumProperties: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TestGridSession" }),
);

export type TestGridSession = typeof TestGridSession.Type;

export const RenewOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringId: OfferingIdentifier,
    quantity: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
  }),
);

export type RenewOfferingRequest = typeof RenewOfferingRequest.Type;

export const PurchaseOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringId: OfferingIdentifier,
    quantity: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    offeringPromotionId: Schema_optionalKey(OfferingPromotionIdentifier),
  }),
);

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequest.Type;

export const OfferingPromotion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(OfferingPromotionIdentifier),
    description: Schema_optionalKey(Message),
  }).annotate({ identifier: "OfferingPromotion" }),
);

export type OfferingPromotion = typeof OfferingPromotion.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: DeviceFarmArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(150),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const IncompatibilityMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Message),
    type: Schema_optionalKey(DeviceAttribute),
  }).annotate({ identifier: "IncompatibilityMessage" }),
);

export type IncompatibilityMessage = typeof IncompatibilityMessage.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: Schema_optionalKey(DeviceAttribute),
    operator: Schema_optionalKey(RuleOperator),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroupIds: Schema_Array(SecurityGroupId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    subnetIds: Schema_Array(SubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(8),
    ),
    vpcId: NonEmptyString,
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const TestGridVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroupIds: Schema_Array(NonEmptyString).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    subnetIds: Schema_Array(NonEmptyString).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(8),
    ),
    vpcId: NonEmptyString,
  }).annotate({ identifier: "TestGridVpcConfig" }),
);

export type TestGridVpcConfig = typeof TestGridVpcConfig.Type;

export const EnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: EnvironmentVariableName,
    value: EnvironmentVariableValue,
  }).annotate({ identifier: "EnvironmentVariable" }),
);

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const RemoteAccessEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    remoteDriverEndpoint: Schema_optionalKey(SensitiveURL),
    interactiveEndpoint: Schema_optionalKey(SensitiveURL),
  }).annotate({ identifier: "RemoteAccessEndpoints" }),
);

export type RemoteAccessEndpoints = typeof RemoteAccessEndpoints.Type;

export const Upload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    type: Schema_optionalKey(UploadType),
    status: Schema_optionalKey(UploadStatus),
    url: Schema_optionalKey(SensitiveURL),
    metadata: Schema_optionalKey(Metadata),
    contentType: Schema_optionalKey(ContentType),
    message: Schema_optionalKey(Message),
    category: Schema_optionalKey(UploadCategory),
  }).annotate({ identifier: "Upload" }),
);

export type Upload = typeof Upload.Type;

export const AccountSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsAccountNumber: Schema_optionalKey(AWSAccountNumber),
    unmeteredDevices: Schema_optionalKey(PurchasedDevicesMap),
    unmeteredRemoteAccessDevices: Schema_optionalKey(PurchasedDevicesMap),
    maxJobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    trialMinutes: Schema_optionalKey(TrialMinutes),
    maxSlots: Schema_optionalKey(MaxSlotMap),
    defaultJobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    skipAppResign: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AccountSettings" }),
);

export type AccountSettings = typeof AccountSettings.Type;

export const ScheduleRunTest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: TestType,
    testPackageArn: Schema_optionalKey(AmazonResourceName),
    testSpecArn: Schema_optionalKey(AmazonResourceName),
    filter: Schema_optionalKey(Filter),
    parameters: Schema_optionalKey(TestParameters),
  }).annotate({ identifier: "ScheduleRunTest" }),
);

export type ScheduleRunTest = typeof ScheduleRunTest.Type;

export const Suite = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    type: Schema_optionalKey(TestType),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(ExecutionStatus),
    result: Schema_optionalKey(ExecutionResult),
    started: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: Schema_optionalKey(Counters),
    message: Schema_optionalKey(Message),
    deviceMinutes: Schema_optionalKey(DeviceMinutes),
  }).annotate({ identifier: "Suite" }),
);

export type Suite = typeof Suite.Type;

export const Test = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    type: Schema_optionalKey(TestType),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(ExecutionStatus),
    result: Schema_optionalKey(ExecutionResult),
    started: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: Schema_optionalKey(Counters),
    message: Schema_optionalKey(Message),
    deviceMinutes: Schema_optionalKey(DeviceMinutes),
  }).annotate({ identifier: "Test" }),
);

export type Test = typeof Test.Type;

export const Artifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    type: Schema_optionalKey(ArtifactType),
    extension: Schema_optionalKey(Schema_String),
    url: Schema_optionalKey(URL),
  }).annotate({ identifier: "Artifact" }),
);

export type Artifact = typeof Artifact.Type;

export const DeviceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attribute: DeviceFilterAttribute,
    operator: RuleOperator,
    values: Schema_Array(Schema_String),
  }).annotate({ identifier: "DeviceFilter" }),
);

export type DeviceFilter = typeof DeviceFilter.Type;

export const Sample = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    type: Schema_optionalKey(SampleType),
    url: Schema_optionalKey(URL),
  }).annotate({ identifier: "Sample" }),
);

export type Sample = typeof Sample.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TestGridSessionArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filename: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(TestGridSessionArtifactType),
    url: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "TestGridSessionArtifact" }),
);

export type TestGridSessionArtifact = typeof TestGridSessionArtifact.Type;

export const DeviceProxy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    host: DeviceProxyHost,
    port: Schema_Number.annotate({ format: "int32", default: 3128 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "DeviceProxy" }),
);

export type DeviceProxy = typeof DeviceProxy.Type;

export const RemoteAccessParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RemoteAccessParameterValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(3).annotate({
      expected: "a value with at most 3 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "RemoteAccessParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RemoteAccessParameters = typeof RemoteAccessParameters.Type;

export const MonetaryAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currencyCode: Schema_optionalKey(CurrencyCode),
  }).annotate({ identifier: "MonetaryAmount" }),
);

export type MonetaryAmount = typeof MonetaryAmount.Type;

export const TestReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(ReportMessage),
    metrics: Schema_optionalKey(TestReportMetrics),
    testDetailsUrl: Schema_optionalKey(SensitiveURL),
  }).annotate({ identifier: "TestReport" }),
);

export type TestReport = typeof TestReport.Type;

export const JobReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(ReportMessage),
    metrics: Schema_optionalKey(JobReportMetrics),
    jobDetailsUrl: Schema_optionalKey(SensitiveURL),
  }).annotate({ identifier: "JobReport" }),
);

export type JobReport = typeof JobReport.Type;

export const CreateInstanceProfileResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceProfile: Schema_optionalKey(InstanceProfile),
    }),
);

export type CreateInstanceProfileResult =
  typeof CreateInstanceProfileResult.Type;

export const GetInstanceProfileResult = CreateInstanceProfileResult;

export type GetInstanceProfileResult = typeof GetInstanceProfileResult.Type;

export const ListInstanceProfilesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instanceProfiles: Schema_optionalKey(Schema_Array(InstanceProfile)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListInstanceProfilesResult = typeof ListInstanceProfilesResult.Type;

export const UpdateInstanceProfileResult = CreateInstanceProfileResult;

export type UpdateInstanceProfileResult =
  typeof UpdateInstanceProfileResult.Type;

export const DeviceInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    deviceArn: Schema_optionalKey(AmazonResourceName),
    labels: Schema_optionalKey(Schema_Array(Schema_String)),
    status: Schema_optionalKey(InstanceStatus),
    udid: Schema_optionalKey(Schema_String),
    instanceProfile: Schema_optionalKey(InstanceProfile),
  }).annotate({ identifier: "DeviceInstance" }),
);

export type DeviceInstance = typeof DeviceInstance.Type;

export const CreateNetworkProfileResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkProfile: Schema_optionalKey(NetworkProfile),
  }),
);

export type CreateNetworkProfileResult = typeof CreateNetworkProfileResult.Type;

export const GetNetworkProfileResult = CreateNetworkProfileResult;

export type GetNetworkProfileResult = typeof GetNetworkProfileResult.Type;

export const ListNetworkProfilesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkProfiles: Schema_optionalKey(Schema_Array(NetworkProfile)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListNetworkProfilesResult = typeof ListNetworkProfilesResult.Type;

export const UpdateNetworkProfileResult = CreateNetworkProfileResult;

export type UpdateNetworkProfileResult = typeof UpdateNetworkProfileResult.Type;

export const CreateVPCEConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpceConfiguration: Schema_optionalKey(VPCEConfiguration),
    }),
);

export type CreateVPCEConfigurationResult =
  typeof CreateVPCEConfigurationResult.Type;

export const GetVPCEConfigurationResult = CreateVPCEConfigurationResult;

export type GetVPCEConfigurationResult = typeof GetVPCEConfigurationResult.Type;

export const ListVPCEConfigurationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpceConfigurations: Schema_optionalKey(Schema_Array(VPCEConfiguration)),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListVPCEConfigurationsResult =
  typeof ListVPCEConfigurationsResult.Type;

export const UpdateVPCEConfigurationResult = CreateVPCEConfigurationResult;

export type UpdateVPCEConfigurationResult =
  typeof UpdateVPCEConfigurationResult.Type;

export const GetTestGridSessionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testGridSession: Schema_optionalKey(TestGridSession),
  }),
);

export type GetTestGridSessionResult = typeof GetTestGridSessionResult.Type;

export const ListTestGridSessionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testGridSessions: Schema_optionalKey(Schema_Array(TestGridSession)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListTestGridSessionsResult = typeof ListTestGridSessionsResult.Type;

export const ListOfferingPromotionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      offeringPromotions: Schema_optionalKey(Schema_Array(OfferingPromotion)),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListOfferingPromotionsResult =
  typeof ListOfferingPromotionsResult.Type;

export const CreateDevicePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectArn: AmazonResourceName,
    name: Name,
    description: Schema_optionalKey(Message),
    rules: Schema_Array(Rule),
    maxDevices: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type CreateDevicePoolRequest = typeof CreateDevicePoolRequest.Type;

export const UpdateDevicePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    name: Schema_optionalKey(Name),
    description: Schema_optionalKey(Message),
    rules: Schema_optionalKey(Schema_Array(Rule)),
    maxDevices: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    clearMaxDevices: Schema_optionalKey(Schema_Boolean),
  }),
);

export type UpdateDevicePoolRequest = typeof UpdateDevicePoolRequest.Type;

export const DevicePool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    description: Schema_optionalKey(Message),
    type: Schema_optionalKey(DevicePoolType),
    rules: Schema_optionalKey(Schema_Array(Rule)),
    maxDevices: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DevicePool" }),
);

export type DevicePool = typeof DevicePool.Type;

export const CreateTestGridProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      description: Schema_optionalKey(ResourceDescription),
      vpcConfig: Schema_optionalKey(TestGridVpcConfig),
    }),
);

export type CreateTestGridProjectRequest =
  typeof CreateTestGridProjectRequest.Type;

export const UpdateTestGridProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      projectArn: DeviceFarmArn,
      name: Schema_optionalKey(ResourceName),
      description: Schema_optionalKey(ResourceDescription),
      vpcConfig: Schema_optionalKey(TestGridVpcConfig),
    }),
);

export type UpdateTestGridProjectRequest =
  typeof UpdateTestGridProjectRequest.Type;

export const TestGridProject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(DeviceFarmArn),
    name: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    vpcConfig: Schema_optionalKey(TestGridVpcConfig),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TestGridProject" }),
);

export type TestGridProject = typeof TestGridProject.Type;

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Name,
    defaultJobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    vpcConfig: Schema_optionalKey(VpcConfig),
    environmentVariables: Schema_optionalKey(
      Schema_Array(EnvironmentVariable).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(32),
      ),
    ),
    executionRoleArn: Schema_optionalKey(AmazonRoleResourceName),
  }),
);

export type CreateProjectRequest = typeof CreateProjectRequest.Type;

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: AmazonResourceName,
    name: Schema_optionalKey(Name),
    defaultJobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    vpcConfig: Schema_optionalKey(VpcConfig),
    environmentVariables: Schema_optionalKey(
      Schema_Array(EnvironmentVariable).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(32),
      ),
    ),
    executionRoleArn: Schema_optionalKey(AmazonRoleResourceName),
  }),
);

export type UpdateProjectRequest = typeof UpdateProjectRequest.Type;

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    defaultJobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    vpcConfig: Schema_optionalKey(VpcConfig),
    environmentVariables: Schema_optionalKey(
      Schema_Array(EnvironmentVariable).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(32),
      ),
    ),
    executionRoleArn: Schema_optionalKey(AmazonRoleResourceName),
  }).annotate({ identifier: "Project" }),
);

export type Project = typeof Project.Type;

export const CreateUploadResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    upload: Schema_optionalKey(Upload),
  }),
);

export type CreateUploadResult = typeof CreateUploadResult.Type;

export const GetUploadResult = CreateUploadResult;

export type GetUploadResult = typeof GetUploadResult.Type;

export const InstallToRemoteAccessSessionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appUpload: Schema_optionalKey(Upload),
    }),
  );

export type InstallToRemoteAccessSessionResult =
  typeof InstallToRemoteAccessSessionResult.Type;

export const ListUploadsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uploads: Schema_optionalKey(Schema_Array(Upload)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListUploadsResult = typeof ListUploadsResult.Type;

export const UpdateUploadResult = CreateUploadResult;

export type UpdateUploadResult = typeof UpdateUploadResult.Type;

export const GetAccountSettingsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountSettings: Schema_optionalKey(AccountSettings),
  }),
);

export type GetAccountSettingsResult = typeof GetAccountSettingsResult.Type;

export const GetSuiteResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suite: Schema_optionalKey(Suite),
  }),
);

export type GetSuiteResult = typeof GetSuiteResult.Type;

export const ListSuitesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suites: Schema_optionalKey(Schema_Array(Suite)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListSuitesResult = typeof ListSuitesResult.Type;

export const GetTestResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    test: Schema_optionalKey(Test),
  }),
);

export type GetTestResult = typeof GetTestResult.Type;

export const ListTestsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tests: Schema_optionalKey(Schema_Array(Test)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListTestsResult = typeof ListTestsResult.Type;

export const ListArtifactsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    artifacts: Schema_optionalKey(Schema_Array(Artifact)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListArtifactsResult = typeof ListArtifactsResult.Type;

export const ListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    nextToken: Schema_optionalKey(PaginationToken),
    filters: Schema_optionalKey(Schema_Array(DeviceFilter)),
  }),
);

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const DeviceSelectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_Array(DeviceFilter),
      maxDevices: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
    }).annotate({ identifier: "DeviceSelectionConfiguration" }),
);

export type DeviceSelectionConfiguration =
  typeof DeviceSelectionConfiguration.Type;

export const DeviceSelectionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(Schema_Array(DeviceFilter)),
    matchedDevicesCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    maxDevices: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DeviceSelectionResult" }),
);

export type DeviceSelectionResult = typeof DeviceSelectionResult.Type;

export const ListSamplesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    samples: Schema_optionalKey(Schema_Array(Sample)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListSamplesResult = typeof ListSamplesResult.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(150)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: DeviceFarmArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(150),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListTestGridSessionArtifactsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      artifacts: Schema_optionalKey(Schema_Array(TestGridSessionArtifact)),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionArtifactsResult =
  typeof ListTestGridSessionArtifactsResult.Type;

export const ScheduleRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    extraDataPackageArn: Schema_optionalKey(AmazonResourceName),
    networkProfileArn: Schema_optionalKey(AmazonResourceName),
    locale: Schema_optionalKey(Schema_String),
    location: Schema_optionalKey(Location),
    vpceConfigurationArns: Schema_optionalKey(Schema_Array(AmazonResourceName)),
    deviceProxy: Schema_optionalKey(DeviceProxy),
    customerArtifactPaths: Schema_optionalKey(CustomerArtifactPaths),
    radios: Schema_optionalKey(Radios),
    auxiliaryApps: Schema_optionalKey(Schema_Array(AmazonResourceName)),
    billingMethod: Schema_optionalKey(BillingMethod),
    environmentVariables: Schema_optionalKey(
      Schema_Array(EnvironmentVariable).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(32),
      ),
    ),
    executionRoleArn: Schema_optionalKey(AmazonRoleResourceName),
    insightsTypes: Schema_optionalKey(
      Schema_Array(InsightsType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "ScheduleRunConfiguration" }),
);

export type ScheduleRunConfiguration = typeof ScheduleRunConfiguration.Type;

export const CreateRemoteAccessSessionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      auxiliaryApps: Schema_optionalKey(
        Schema_Array(AmazonResourceName).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
      billingMethod: Schema_optionalKey(BillingMethod),
      vpceConfigurationArns: Schema_optionalKey(
        Schema_Array(AmazonResourceName),
      ),
      deviceProxy: Schema_optionalKey(DeviceProxy),
      parameters: Schema_optionalKey(RemoteAccessParameters),
    }).annotate({ identifier: "CreateRemoteAccessSessionConfiguration" }),
  );

export type CreateRemoteAccessSessionConfiguration =
  typeof CreateRemoteAccessSessionConfiguration.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cost: Schema_optionalKey(MonetaryAmount),
    frequency: Schema_optionalKey(RecurringChargeFrequency),
  }).annotate({ identifier: "RecurringCharge" }),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const JobInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ReportStatus),
    testReport: Schema_optionalKey(TestReport),
  }).annotate({ identifier: "JobInsights" }),
);

export type JobInsights = typeof JobInsights.Type;

export const RunInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(ReportStatus),
    jobReport: Schema_optionalKey(JobReport),
  }).annotate({ identifier: "RunInsights" }),
);

export type RunInsights = typeof RunInsights.Type;

export const GetDeviceInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceInstance: Schema_optionalKey(DeviceInstance),
  }),
);

export type GetDeviceInstanceResult = typeof GetDeviceInstanceResult.Type;

export const ListDeviceInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceInstances: Schema_optionalKey(Schema_Array(DeviceInstance)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListDeviceInstancesResult = typeof ListDeviceInstancesResult.Type;

export const UpdateDeviceInstanceResult = GetDeviceInstanceResult;

export type UpdateDeviceInstanceResult = typeof UpdateDeviceInstanceResult.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    manufacturer: Schema_optionalKey(Schema_String),
    model: Schema_optionalKey(Schema_String),
    modelId: Schema_optionalKey(Schema_String),
    formFactor: Schema_optionalKey(DeviceFormFactor),
    platform: Schema_optionalKey(DevicePlatform),
    os: Schema_optionalKey(Schema_String),
    cpu: Schema_optionalKey(CPU),
    resolution: Schema_optionalKey(Resolution),
    heapSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    memory: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    image: Schema_optionalKey(Schema_String),
    carrier: Schema_optionalKey(Schema_String),
    radio: Schema_optionalKey(Schema_String),
    remoteAccessEnabled: Schema_optionalKey(Schema_Boolean),
    remoteDebugEnabled: Schema_optionalKey(Schema_Boolean),
    fleetType: Schema_optionalKey(Schema_String),
    fleetName: Schema_optionalKey(Schema_String),
    instances: Schema_optionalKey(Schema_Array(DeviceInstance)),
    availability: Schema_optionalKey(DeviceAvailability),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const CreateDevicePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    devicePool: Schema_optionalKey(DevicePool),
  }),
);

export type CreateDevicePoolResult = typeof CreateDevicePoolResult.Type;

export const GetDevicePoolResult = CreateDevicePoolResult;

export type GetDevicePoolResult = typeof GetDevicePoolResult.Type;

export const ListDevicePoolsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    devicePools: Schema_optionalKey(Schema_Array(DevicePool)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListDevicePoolsResult = typeof ListDevicePoolsResult.Type;

export const UpdateDevicePoolResult = CreateDevicePoolResult;

export type UpdateDevicePoolResult = typeof UpdateDevicePoolResult.Type;

export const CreateTestGridProjectResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testGridProject: Schema_optionalKey(TestGridProject),
    }),
);

export type CreateTestGridProjectResult =
  typeof CreateTestGridProjectResult.Type;

export const GetTestGridProjectResult = CreateTestGridProjectResult;

export type GetTestGridProjectResult = typeof GetTestGridProjectResult.Type;

export const ListTestGridProjectsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testGridProjects: Schema_optionalKey(Schema_Array(TestGridProject)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListTestGridProjectsResult = typeof ListTestGridProjectsResult.Type;

export const UpdateTestGridProjectResult = CreateTestGridProjectResult;

export type UpdateTestGridProjectResult =
  typeof UpdateTestGridProjectResult.Type;

export const CreateProjectResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    project: Schema_optionalKey(Project),
  }),
);

export type CreateProjectResult = typeof CreateProjectResult.Type;

export const GetProjectResult = CreateProjectResult;

export type GetProjectResult = typeof GetProjectResult.Type;

export const ListProjectsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projects: Schema_optionalKey(Schema_Array(Project)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListProjectsResult = typeof ListProjectsResult.Type;

export const UpdateProjectResult = CreateProjectResult;

export type UpdateProjectResult = typeof UpdateProjectResult.Type;

export const GetDevicePoolCompatibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      devicePoolArn: AmazonResourceName,
      appArn: Schema_optionalKey(AmazonResourceName),
      testType: Schema_optionalKey(TestType),
      test: Schema_optionalKey(ScheduleRunTest),
      configuration: Schema_optionalKey(ScheduleRunConfiguration),
      projectArn: Schema_optionalKey(AmazonResourceName),
    }),
  );

export type GetDevicePoolCompatibilityRequest =
  typeof GetDevicePoolCompatibilityRequest.Type;

export const ScheduleRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    projectArn: AmazonResourceName,
    appArn: Schema_optionalKey(AmazonResourceName),
    devicePoolArn: Schema_optionalKey(AmazonResourceName),
    deviceSelectionConfiguration: Schema_optionalKey(
      DeviceSelectionConfiguration,
    ),
    name: Schema_optionalKey(Name),
    test: ScheduleRunTest,
    configuration: Schema_optionalKey(ScheduleRunConfiguration),
    executionConfiguration: Schema_optionalKey(ExecutionConfiguration),
  }),
);

export type ScheduleRunRequest = typeof ScheduleRunRequest.Type;

export const CreateRemoteAccessSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      projectArn: AmazonResourceName,
      deviceArn: AmazonResourceName,
      appArn: Schema_optionalKey(AmazonResourceName),
      instanceArn: Schema_optionalKey(AmazonResourceName),
      name: Schema_optionalKey(Name),
      configuration: Schema_optionalKey(CreateRemoteAccessSessionConfiguration),
      interactionMode: Schema_optionalKey(InteractionMode),
      skipAppResign: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type CreateRemoteAccessSessionRequest =
  typeof CreateRemoteAccessSessionRequest.Type;

export const Offering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(OfferingIdentifier),
    description: Schema_optionalKey(Message),
    type: Schema_optionalKey(OfferingType),
    platform: Schema_optionalKey(DevicePlatform),
    recurringCharges: Schema_optionalKey(Schema_Array(RecurringCharge)),
  }).annotate({ identifier: "Offering" }),
);

export type Offering = typeof Offering.Type;

export const Run = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    type: Schema_optionalKey(TestType),
    platform: Schema_optionalKey(DevicePlatform),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(ExecutionStatus),
    result: Schema_optionalKey(ExecutionResult),
    started: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: Schema_optionalKey(Counters),
    message: Schema_optionalKey(Message),
    totalJobs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    completedJobs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    billingMethod: Schema_optionalKey(BillingMethod),
    deviceMinutes: Schema_optionalKey(DeviceMinutes),
    networkProfile: Schema_optionalKey(NetworkProfile),
    deviceProxy: Schema_optionalKey(DeviceProxy),
    parsingResultUrl: Schema_optionalKey(Schema_String),
    resultCode: Schema_optionalKey(ExecutionResultCode),
    seed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    appUpload: Schema_optionalKey(AmazonResourceName),
    eventCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    jobTimeoutMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    devicePoolArn: Schema_optionalKey(AmazonResourceName),
    locale: Schema_optionalKey(Schema_String),
    radios: Schema_optionalKey(Radios),
    location: Schema_optionalKey(Location),
    customerArtifactPaths: Schema_optionalKey(CustomerArtifactPaths),
    webUrl: Schema_optionalKey(Schema_String),
    skipAppResign: Schema_optionalKey(Schema_Boolean),
    testSpecArn: Schema_optionalKey(AmazonResourceName),
    deviceSelectionResult: Schema_optionalKey(DeviceSelectionResult),
    vpcConfig: Schema_optionalKey(VpcConfig),
    executionRoleArn: Schema_optionalKey(AmazonRoleResourceName),
    environmentVariables: Schema_optionalKey(
      Schema_Array(EnvironmentVariable).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(32),
      ),
    ),
    insightsTypes: Schema_optionalKey(
      Schema_Array(InsightsType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    insights: Schema_optionalKey(RunInsights),
  }).annotate({ identifier: "Run" }),
);

export type Run = typeof Run.Type;

export const GetDeviceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    device: Schema_optionalKey(Device),
  }),
);

export type GetDeviceResult = typeof GetDeviceResult.Type;

export const ListDevicesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    devices: Schema_optionalKey(Schema_Array(Device)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListDevicesResult = typeof ListDevicesResult.Type;

export const RemoteAccessSession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(ExecutionStatus),
    result: Schema_optionalKey(ExecutionResult),
    message: Schema_optionalKey(Message),
    started: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    device: Schema_optionalKey(Device),
    instanceArn: Schema_optionalKey(AmazonResourceName),
    billingMethod: Schema_optionalKey(BillingMethod),
    deviceMinutes: Schema_optionalKey(DeviceMinutes),
    endpoint: Schema_optionalKey(Schema_String),
    deviceUdid: Schema_optionalKey(Schema_String),
    interactionMode: Schema_optionalKey(InteractionMode),
    skipAppResign: Schema_optionalKey(Schema_Boolean),
    vpcConfig: Schema_optionalKey(VpcConfig),
    deviceProxy: Schema_optionalKey(DeviceProxy),
    appUpload: Schema_optionalKey(AmazonResourceName),
    endpoints: Schema_optionalKey(RemoteAccessEndpoints),
  }).annotate({ identifier: "RemoteAccessSession" }),
);

export type RemoteAccessSession = typeof RemoteAccessSession.Type;

export const DevicePoolCompatibilityResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      device: Schema_optionalKey(Device),
      compatible: Schema_optionalKey(Schema_Boolean),
      incompatibilityMessages: Schema_optionalKey(
        Schema_Array(IncompatibilityMessage),
      ),
    }).annotate({ identifier: "DevicePoolCompatibilityResult" }),
);

export type DevicePoolCompatibilityResult =
  typeof DevicePoolCompatibilityResult.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(AmazonResourceName),
    name: Schema_optionalKey(Name),
    type: Schema_optionalKey(TestType),
    created: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: Schema_optionalKey(ExecutionStatus),
    result: Schema_optionalKey(ExecutionResult),
    started: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: Schema_optionalKey(Counters),
    message: Schema_optionalKey(Message),
    device: Schema_optionalKey(Device),
    instanceArn: Schema_optionalKey(AmazonResourceName),
    deviceMinutes: Schema_optionalKey(DeviceMinutes),
    videoEndpoint: Schema_optionalKey(Schema_String),
    videoCapture: Schema_optionalKey(Schema_Boolean),
    insights: Schema_optionalKey(JobInsights),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const Problem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    run: Schema_optionalKey(ProblemDetail),
    job: Schema_optionalKey(ProblemDetail),
    suite: Schema_optionalKey(ProblemDetail),
    test: Schema_optionalKey(ProblemDetail),
    device: Schema_optionalKey(Device),
    result: Schema_optionalKey(ExecutionResult),
    message: Schema_optionalKey(Message),
  }).annotate({ identifier: "Problem" }),
);

export type Problem = typeof Problem.Type;

export const ListOfferingsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offerings: Schema_optionalKey(Schema_Array(Offering)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListOfferingsResult = typeof ListOfferingsResult.Type;

export const OfferingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(OfferingTransactionType),
    offering: Schema_optionalKey(Offering),
    quantity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    effectiveOn: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OfferingStatus" }),
);

export type OfferingStatus = typeof OfferingStatus.Type;

export const GetRunResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    run: Schema_optionalKey(Run),
  }),
);

export type GetRunResult = typeof GetRunResult.Type;

export const ListRunsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runs: Schema_optionalKey(Schema_Array(Run)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListRunsResult = typeof ListRunsResult.Type;

export const ScheduleRunResult = GetRunResult;

export type ScheduleRunResult = typeof ScheduleRunResult.Type;

export const StopRunResult = GetRunResult;

export type StopRunResult = typeof StopRunResult.Type;

export const CreateRemoteAccessSessionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      remoteAccessSession: Schema_optionalKey(RemoteAccessSession),
    }),
);

export type CreateRemoteAccessSessionResult =
  typeof CreateRemoteAccessSessionResult.Type;

export const GetRemoteAccessSessionResult = CreateRemoteAccessSessionResult;

export type GetRemoteAccessSessionResult =
  typeof GetRemoteAccessSessionResult.Type;

export const ListRemoteAccessSessionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      remoteAccessSessions: Schema_optionalKey(
        Schema_Array(RemoteAccessSession),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListRemoteAccessSessionsResult =
  typeof ListRemoteAccessSessionsResult.Type;

export const StopRemoteAccessSessionResult = CreateRemoteAccessSessionResult;

export type StopRemoteAccessSessionResult =
  typeof StopRemoteAccessSessionResult.Type;

export const GetDevicePoolCompatibilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      compatibleDevices: Schema_optionalKey(
        Schema_Array(DevicePoolCompatibilityResult),
      ),
      incompatibleDevices: Schema_optionalKey(
        Schema_Array(DevicePoolCompatibilityResult),
      ),
    }),
  );

export type GetDevicePoolCompatibilityResult =
  typeof GetDevicePoolCompatibilityResult.Type;

export const GetJobResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    job: Schema_optionalKey(Job),
  }),
);

export type GetJobResult = typeof GetJobResult.Type;

export const ListJobsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_optionalKey(Schema_Array(Job)),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListJobsResult = typeof ListJobsResult.Type;

export const StopJobResult = GetJobResult;

export type StopJobResult = typeof StopJobResult.Type;

export const UniqueProblem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Message),
    problems: Schema_optionalKey(Schema_Array(Problem)),
  }).annotate({ identifier: "UniqueProblem" }),
);

export type UniqueProblem = typeof UniqueProblem.Type;

export const OfferingStatusMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OfferingStatus).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinCodePoints(32)),
    ).annotate({
      identifier: "OfferingStatusMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OfferingStatusMap = typeof OfferingStatusMap.Type;

export const OfferingTransaction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringStatus: Schema_optionalKey(OfferingStatus),
    transactionId: Schema_optionalKey(TransactionIdentifier),
    offeringPromotionId: Schema_optionalKey(OfferingPromotionIdentifier),
    createdOn: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    cost: Schema_optionalKey(MonetaryAmount),
  }).annotate({ identifier: "OfferingTransaction" }),
);

export type OfferingTransaction = typeof OfferingTransaction.Type;

export const UniqueProblemsByExecutionResultMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Array(UniqueProblem)).check(
      Schema_isPropertyNames(
        Schema_Union([
          Schema_Literal("PENDING"),
          Schema_Literal("PASSED"),
          Schema_Literal("WARNED"),
          Schema_Literal("FAILED"),
          Schema_Literal("SKIPPED"),
          Schema_Literal("ERRORED"),
          Schema_Literal("STOPPED"),
        ]),
      ).annotate({
        identifier: "UniqueProblemsByExecutionResultMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UniqueProblemsByExecutionResultMap =
  typeof UniqueProblemsByExecutionResultMap.Type;

export const GetOfferingStatusResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    current: Schema_optionalKey(OfferingStatusMap),
    nextPeriod: Schema_optionalKey(OfferingStatusMap),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type GetOfferingStatusResult = typeof GetOfferingStatusResult.Type;

export const ListOfferingTransactionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      offeringTransactions: Schema_optionalKey(
        Schema_Array(OfferingTransaction),
      ),
      nextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListOfferingTransactionsResult =
  typeof ListOfferingTransactionsResult.Type;

export const PurchaseOfferingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringTransaction: Schema_optionalKey(OfferingTransaction),
  }),
);

export type PurchaseOfferingResult = typeof PurchaseOfferingResult.Type;

export const RenewOfferingResult = PurchaseOfferingResult;

export type RenewOfferingResult = typeof RenewOfferingResult.Type;

export const ListUniqueProblemsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uniqueProblems: Schema_optionalKey(UniqueProblemsByExecutionResultMap),
    nextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListUniqueProblemsResult = typeof ListUniqueProblemsResult.Type;
