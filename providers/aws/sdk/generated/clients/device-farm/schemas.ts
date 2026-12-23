// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:devicefarm:.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9])([a-zA-Z0-9-.]+)([a-zA-Z0-9])$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.]+$", "u")),
);

export const CreateTestGridUrlResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(Schema_String.annotate({ format: "password" })),
    expires: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateTestGridUrlResult = typeof CreateTestGridUrlResult.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(16384).annotate({ identifier: "Message" }),
  ),
);

export type Message = typeof Message.Type;

export const NetworkProfileType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CURATED"), Literal("PRIVATE")]).annotate({
    identifier: "NetworkProfileType",
  }),
);

export type NetworkProfileType = typeof NetworkProfileType.Type;

export const AmazonRoleResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "AmazonRoleResourceName" }),
  ),
);

export type AmazonRoleResourceName = typeof AmazonRoleResourceName.Type;

export const InteractionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INTERACTIVE"),
    Literal("NO_VIDEO"),
    Literal("VIDEO_ONLY"),
  ]).annotate({ identifier: "InteractionMode" }),
);

export type InteractionMode = typeof InteractionMode.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const ResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "ResourceDescription" }),
  ),
);

export type ResourceDescription = typeof ResourceDescription.Type;

export const DeviceFarmArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "DeviceFarmArn" }),
  ),
);

export type DeviceFarmArn = typeof DeviceFarmArn.Type;

export const UploadType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ANDROID_APP"),
    Literal("IOS_APP"),
    Literal("WEB_APP"),
    Literal("EXTERNAL_DATA"),
    Literal("APPIUM_JAVA_JUNIT_TEST_PACKAGE"),
    Literal("APPIUM_JAVA_TESTNG_TEST_PACKAGE"),
    Literal("APPIUM_PYTHON_TEST_PACKAGE"),
    Literal("APPIUM_NODE_TEST_PACKAGE"),
    Literal("APPIUM_RUBY_TEST_PACKAGE"),
    Literal("APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE"),
    Literal("APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE"),
    Literal("APPIUM_WEB_PYTHON_TEST_PACKAGE"),
    Literal("APPIUM_WEB_NODE_TEST_PACKAGE"),
    Literal("APPIUM_WEB_RUBY_TEST_PACKAGE"),
    Literal("CALABASH_TEST_PACKAGE"),
    Literal("INSTRUMENTATION_TEST_PACKAGE"),
    Literal("UIAUTOMATION_TEST_PACKAGE"),
    Literal("UIAUTOMATOR_TEST_PACKAGE"),
    Literal("XCTEST_TEST_PACKAGE"),
    Literal("XCTEST_UI_TEST_PACKAGE"),
    Literal("APPIUM_JAVA_JUNIT_TEST_SPEC"),
    Literal("APPIUM_JAVA_TESTNG_TEST_SPEC"),
    Literal("APPIUM_PYTHON_TEST_SPEC"),
    Literal("APPIUM_NODE_TEST_SPEC"),
    Literal("APPIUM_RUBY_TEST_SPEC"),
    Literal("APPIUM_WEB_JAVA_JUNIT_TEST_SPEC"),
    Literal("APPIUM_WEB_JAVA_TESTNG_TEST_SPEC"),
    Literal("APPIUM_WEB_PYTHON_TEST_SPEC"),
    Literal("APPIUM_WEB_NODE_TEST_SPEC"),
    Literal("APPIUM_WEB_RUBY_TEST_SPEC"),
    Literal("INSTRUMENTATION_TEST_SPEC"),
    Literal("XCTEST_UI_TEST_SPEC"),
  ]).annotate({ identifier: "UploadType" }),
);

export type UploadType = typeof UploadType.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64).annotate({ identifier: "ContentType" }),
  ),
);

export type ContentType = typeof ContentType.Type;

export const VPCEConfigurationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "VPCEConfigurationName" }),
  ),
);

export type VPCEConfigurationName = typeof VPCEConfigurationName.Type;

export const VPCEServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "VPCEServiceName" }),
  ),
);

export type VPCEServiceName = typeof VPCEServiceName.Type;

export const ServiceDnsName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "ServiceDnsName" }),
  ),
);

export type ServiceDnsName = typeof ServiceDnsName.Type;

export const VPCEConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048).annotate({
        identifier: "VPCEConfigurationDescription",
      }),
    ),
);

export type VPCEConfigurationDescription =
  typeof VPCEConfigurationDescription.Type;

export const TestType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BUILTIN_FUZZ"),
    Literal("APPIUM_JAVA_JUNIT"),
    Literal("APPIUM_JAVA_TESTNG"),
    Literal("APPIUM_PYTHON"),
    Literal("APPIUM_NODE"),
    Literal("APPIUM_RUBY"),
    Literal("APPIUM_WEB_JAVA_JUNIT"),
    Literal("APPIUM_WEB_JAVA_TESTNG"),
    Literal("APPIUM_WEB_PYTHON"),
    Literal("APPIUM_WEB_NODE"),
    Literal("APPIUM_WEB_RUBY"),
    Literal("INSTRUMENTATION"),
    Literal("XCTEST"),
    Literal("XCTEST_UI"),
  ]).annotate({ identifier: "TestType" }),
);

export type TestType = typeof TestType.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4),
    isMaxCodePoints(1024).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ArtifactCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SCREENSHOT"), Literal("FILE"), Literal("LOG")]).annotate({
    identifier: "ArtifactCategory",
  }),
);

export type ArtifactCategory = typeof ArtifactCategory.Type;

export const DevicePoolType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CURATED"), Literal("PRIVATE")]).annotate({
    identifier: "DevicePoolType",
  }),
);

export type DevicePoolType = typeof DevicePoolType.Type;

export const TestGridSessionAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(Schema_String),
    started: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    duration: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    statusCode: optionalKey(Schema_String),
    requestMethod: optionalKey(Schema_String),
  }).annotate({ identifier: "TestGridSessionAction" }),
);

export type TestGridSessionAction = typeof TestGridSessionAction.Type;

export const TestGridSessionArtifactCategory = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("VIDEO"), Literal("LOG")]).annotate({
      identifier: "TestGridSessionArtifactCategory",
    }),
);

export type TestGridSessionArtifactCategory =
  typeof TestGridSessionArtifactCategory.Type;

export const TestGridSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("CLOSED"), Literal("ERRORED")]).annotate({
    identifier: "TestGridSessionStatus",
  }),
);

export type TestGridSessionStatus = typeof TestGridSessionStatus.Type;

export const OfferingIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32).annotate({ identifier: "OfferingIdentifier" }),
  ),
);

export type OfferingIdentifier = typeof OfferingIdentifier.Type;

export const OfferingPromotionIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(4).annotate({
        identifier: "OfferingPromotionIdentifier",
      }),
    ),
);

export type OfferingPromotionIdentifier =
  typeof OfferingPromotionIdentifier.Type;

export const ExecutionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    accountsCleanup: optionalKey(Schema_Boolean),
    appPackagesCleanup: optionalKey(Schema_Boolean),
    videoCapture: optionalKey(Schema_Boolean),
    skipAppResign: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ExecutionConfiguration" }),
);

export type ExecutionConfiguration = typeof ExecutionConfiguration.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DeviceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ARN"),
    Literal("PLATFORM"),
    Literal("FORM_FACTOR"),
    Literal("DEVICE_TYPE"),
    Literal("MANUFACTURER"),
    Literal("REMOTE_ACCESS_ENABLED"),
    Literal("REMOTE_DEBUG_ENABLED"),
    Literal("APPIUM_VERSION"),
    Literal("INSTANCE_ARN"),
    Literal("INSTANCE_LABELS"),
    Literal("FLEET_TYPE"),
    Literal("OS_VERSION"),
    Literal("MODEL"),
    Literal("AVAILABILITY"),
  ]).annotate({ identifier: "DeviceAttribute" }),
);

export type DeviceAttribute = typeof DeviceAttribute.Type;

export const RuleOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("LESS_THAN"),
    Literal("LESS_THAN_OR_EQUALS"),
    Literal("GREATER_THAN"),
    Literal("GREATER_THAN_OR_EQUALS"),
    Literal("IN"),
    Literal("NOT_IN"),
    Literal("CONTAINS"),
  ]).annotate({ identifier: "RuleOperator" }),
);

export type RuleOperator = typeof RuleOperator.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_4.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_5.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_3.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const EnvironmentVariableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "EnvironmentVariableName" }),
  ),
);

export type EnvironmentVariableName = typeof EnvironmentVariableName.Type;

export const EnvironmentVariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "EnvironmentVariableValue" }),
  ),
);

export type EnvironmentVariableValue = typeof EnvironmentVariableValue.Type;

export const BillingMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("METERED"), Literal("UNMETERED")]).annotate({
    identifier: "BillingMethod",
  }),
);

export type BillingMethod = typeof BillingMethod.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("PENDING_CONCURRENCY"),
    Literal("PENDING_DEVICE"),
    Literal("PROCESSING"),
    Literal("SCHEDULING"),
    Literal("PREPARING"),
    Literal("RUNNING"),
    Literal("COMPLETED"),
    Literal("STOPPING"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("PASSED"),
    Literal("WARNED"),
    Literal("FAILED"),
    Literal("SKIPPED"),
    Literal("ERRORED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "ExecutionResult" }),
);

export type ExecutionResult = typeof ExecutionResult.Type;

export const DeviceMinutes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    total: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    metered: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    unmetered: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DeviceMinutes" }),
);

export type DeviceMinutes = typeof DeviceMinutes.Type;

export const UploadStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INITIALIZED"),
    Literal("PROCESSING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "UploadStatus" }),
);

export type UploadStatus = typeof UploadStatus.Type;

export const SensitiveURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "SensitiveURL" }),
  ),
);

export type SensitiveURL = typeof SensitiveURL.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192).annotate({ identifier: "Metadata" }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const UploadCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CURATED"), Literal("PRIVATE")]).annotate({
    identifier: "UploadCategory",
  }),
);

export type UploadCategory = typeof UploadCategory.Type;

export const AWSAccountNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(16).annotate({ identifier: "AWSAccountNumber" }),
  ),
);

export type AWSAccountNumber = typeof AWSAccountNumber.Type;

export const PurchasedDevicesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(isInt()),
  ).check(
    isPropertyNames(Union([Literal("ANDROID"), Literal("IOS")])).annotate({
      identifier: "PurchasedDevicesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PurchasedDevicesMap = typeof PurchasedDevicesMap.Type;

export const TrialMinutes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    total: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    remaining: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TrialMinutes" }),
);

export type TrialMinutes = typeof TrialMinutes.Type;

export const MaxSlotMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(isInt()),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MaxSlotMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MaxSlotMap = typeof MaxSlotMap.Type;

export const DeviceFormFactor = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PHONE"), Literal("TABLET")]).annotate({
    identifier: "DeviceFormFactor",
  }),
);

export type DeviceFormFactor = typeof DeviceFormFactor.Type;

export const DevicePlatform = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ANDROID"), Literal("IOS")]).annotate({
    identifier: "DevicePlatform",
  }),
);

export type DevicePlatform = typeof DevicePlatform.Type;

export const DeviceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PHYSICAL"), Literal("VIRTUAL")]).annotate({
    identifier: "DeviceType",
  }),
);

export type DeviceType = typeof DeviceType.Type;

export const CPU = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frequency: optionalKey(Schema_String),
    architecture: optionalKey(Schema_String),
    clock: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CPU" }),
);

export type CPU = typeof CPU.Type;

export const Resolution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    width: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    height: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "Resolution" }),
);

export type Resolution = typeof Resolution.Type;

export const DeviceAvailability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TEMPORARY_NOT_AVAILABLE"),
    Literal("BUSY"),
    Literal("AVAILABLE"),
    Literal("HIGHLY_AVAILABLE"),
  ]).annotate({ identifier: "DeviceAvailability" }),
);

export type DeviceAvailability = typeof DeviceAvailability.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_USE"),
    Literal("PREPARING"),
    Literal("AVAILABLE"),
    Literal("NOT_AVAILABLE"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192).annotate({ identifier: "Filter" }),
  ),
);

export type Filter = typeof Filter.Type;

export const TestParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TestParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TestParameters = typeof TestParameters.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    iosPaths: optionalKey(Schema_Array(Schema_String)),
    androidPaths: optionalKey(Schema_Array(Schema_String)),
    deviceHostPaths: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "CustomerArtifactPaths" }),
);

export type CustomerArtifactPaths = typeof CustomerArtifactPaths.Type;

export const Radios = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    wifi: optionalKey(Schema_Boolean),
    bluetooth: optionalKey(Schema_Boolean),
    nfc: optionalKey(Schema_Boolean),
    gps: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Radios" }),
);

export type Radios = typeof Radios.Type;

export const InsightsType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TEST_REPORT"), Literal("NONE")]).annotate({
    identifier: "InsightsType",
  }),
);

export type InsightsType = typeof InsightsType.Type;

export const Counters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    total: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    passed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    failed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    warned: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    errored: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    stopped: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    skipped: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "Counters" }),
);

export type Counters = typeof Counters.Type;

export const ExecutionResultCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PARSING_FAILED"),
    Literal("VPC_ENDPOINT_SETUP_FAILED"),
  ]).annotate({ identifier: "ExecutionResultCode" }),
);

export type ExecutionResultCode = typeof ExecutionResultCode.Type;

export const ArtifactType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNKNOWN"),
    Literal("SCREENSHOT"),
    Literal("DEVICE_LOG"),
    Literal("MESSAGE_LOG"),
    Literal("VIDEO_LOG"),
    Literal("RESULT_LOG"),
    Literal("SERVICE_LOG"),
    Literal("WEBKIT_LOG"),
    Literal("INSTRUMENTATION_OUTPUT"),
    Literal("EXERCISER_MONKEY_OUTPUT"),
    Literal("CALABASH_JSON_OUTPUT"),
    Literal("CALABASH_PRETTY_OUTPUT"),
    Literal("CALABASH_STANDARD_OUTPUT"),
    Literal("CALABASH_JAVA_XML_OUTPUT"),
    Literal("AUTOMATION_OUTPUT"),
    Literal("APPIUM_SERVER_OUTPUT"),
    Literal("APPIUM_JAVA_OUTPUT"),
    Literal("APPIUM_JAVA_XML_OUTPUT"),
    Literal("APPIUM_PYTHON_OUTPUT"),
    Literal("APPIUM_PYTHON_XML_OUTPUT"),
    Literal("EXPLORER_EVENT_LOG"),
    Literal("EXPLORER_SUMMARY_LOG"),
    Literal("APPLICATION_CRASH_REPORT"),
    Literal("XCTEST_LOG"),
    Literal("VIDEO"),
    Literal("CUSTOMER_ARTIFACT"),
    Literal("CUSTOMER_ARTIFACT_LOG"),
    Literal("TESTSPEC_OUTPUT"),
    Literal("DEVICE_CONNECT_COMMAND_LOG"),
  ]).annotate({ identifier: "ArtifactType" }),
);

export type ArtifactType = typeof ArtifactType.Type;

export const URL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "URL" }),
  ),
);

export type URL = typeof URL.Type;

export const DeviceFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ARN"),
    Literal("PLATFORM"),
    Literal("OS_VERSION"),
    Literal("MODEL"),
    Literal("AVAILABILITY"),
    Literal("FORM_FACTOR"),
    Literal("DEVICE_TYPE"),
    Literal("MANUFACTURER"),
    Literal("REMOTE_ACCESS_ENABLED"),
    Literal("REMOTE_DEBUG_ENABLED"),
    Literal("INSTANCE_ARN"),
    Literal("INSTANCE_LABELS"),
    Literal("FLEET_TYPE"),
  ]).annotate({ identifier: "DeviceFilterAttribute" }),
);

export type DeviceFilterAttribute = typeof DeviceFilterAttribute.Type;

export const TransactionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32).annotate({ identifier: "TransactionIdentifier" }),
  ),
);

export type TransactionIdentifier = typeof TransactionIdentifier.Type;

export const OfferingType = /* @__PURE__ */ initializeSchema(() =>
  Literal("RECURRING").annotate({ identifier: "OfferingType" }),
);

export type OfferingType = typeof OfferingType.Type;

export const SampleType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CPU"),
    Literal("MEMORY"),
    Literal("THREADS"),
    Literal("RX_RATE"),
    Literal("TX_RATE"),
    Literal("RX"),
    Literal("TX"),
    Literal("NATIVE_FRAMES"),
    Literal("NATIVE_FPS"),
    Literal("NATIVE_MIN_DRAWTIME"),
    Literal("NATIVE_AVG_DRAWTIME"),
    Literal("NATIVE_MAX_DRAWTIME"),
    Literal("OPENGL_FRAMES"),
    Literal("OPENGL_FPS"),
    Literal("OPENGL_MIN_DRAWTIME"),
    Literal("OPENGL_AVG_DRAWTIME"),
    Literal("OPENGL_MAX_DRAWTIME"),
  ]).annotate({ identifier: "SampleType" }),
);

export type SampleType = typeof SampleType.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TestGridSessionArtifactType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("UNKNOWN"),
      Literal("VIDEO"),
      Literal("SELENIUM_LOG"),
    ]).annotate({ identifier: "TestGridSessionArtifactType" }),
);

export type TestGridSessionArtifactType =
  typeof TestGridSessionArtifactType.Type;

export const DeviceProxyHost = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "DeviceProxyHost" }),
  ),
);

export type DeviceProxyHost = typeof DeviceProxyHost.Type;

export const RemoteAccessParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "RemoteAccessParameterValue" }),
  ),
);

export type RemoteAccessParameterValue = typeof RemoteAccessParameterValue.Type;

export const ReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("RUNNING"),
    Literal("COMPLETED"),
    Literal("SKIPPED"),
    Literal("ERRORED"),
  ]).annotate({ identifier: "ReportStatus" }),
);

export type ReportStatus = typeof ReportStatus.Type;

export const OfferingTransactionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PURCHASE"), Literal("RENEW"), Literal("SYSTEM")]).annotate({
    identifier: "OfferingTransactionType",
  }),
);

export type OfferingTransactionType = typeof OfferingTransactionType.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("USD").annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const RecurringChargeFrequency = /* @__PURE__ */ initializeSchema(() =>
  Literal("MONTHLY").annotate({ identifier: "RecurringChargeFrequency" }),
);

export type RecurringChargeFrequency = typeof RecurringChargeFrequency.Type;

export const ReportMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "ReportMessage" }),
  ),
);

export type ReportMessage = typeof ReportMessage.Type;

export const TestReportMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testsTotal: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    testsPassed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    testsFailed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    testsSkipped: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    testsErrored: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    testsOther: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    testsPassedPercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    totalTestExecutionDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    medianTestExecutionDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TestReportMetrics" }),
);

export type TestReportMetrics = typeof TestReportMetrics.Type;

export const JobReportMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobsTotal: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobsPassed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobsFailed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobsSkipped: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobsErrored: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobsStopped: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobsPassedPercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    totalJobExecutionDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    averageJobExecutionDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    medianJobExecutionDurationSeconds: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "JobReportMetrics" }),
);

export type JobReportMetrics = typeof JobReportMetrics.Type;

export const TagOperationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    resourceName: optionalKey(AmazonResourceName),
  }),
);

export type TagOperationException = typeof TagOperationException.Type;

export const DeleteDevicePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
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
    Struct({
      arn: AmazonResourceName,
      profileArn: optionalKey(AmazonResourceName),
      labels: optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UpdateDeviceInstanceRequest =
  typeof UpdateDeviceInstanceRequest.Type;

export const ProblemDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
  }).annotate({ identifier: "ProblemDetail" }),
);

export type ProblemDetail = typeof ProblemDetail.Type;

export const ArgumentException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Message),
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
    Struct({
      name: Name,
      description: optionalKey(Message),
      packageCleanup: optionalKey(Schema_Boolean),
      excludeAppPackagesFromCleanup: optionalKey(Schema_Array(Schema_String)),
      rebootAfterUse: optionalKey(Schema_Boolean),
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
    Struct({
      arn: AmazonResourceName,
      name: optionalKey(Name),
      description: optionalKey(Message),
      packageCleanup: optionalKey(Schema_Boolean),
      excludeAppPackagesFromCleanup: optionalKey(Schema_Array(Schema_String)),
      rebootAfterUse: optionalKey(Schema_Boolean),
    }),
);

export type UpdateInstanceProfileRequest =
  typeof UpdateInstanceProfileRequest.Type;

export const InstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    packageCleanup: optionalKey(Schema_Boolean),
    excludeAppPackagesFromCleanup: optionalKey(Schema_Array(Schema_String)),
    rebootAfterUse: optionalKey(Schema_Boolean),
    name: optionalKey(Name),
    description: optionalKey(Message),
  }).annotate({ identifier: "InstanceProfile" }),
);

export type InstanceProfile = typeof InstanceProfile.Type;

export const CreateNetworkProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectArn: AmazonResourceName,
      name: Name,
      description: optionalKey(Message),
      type: optionalKey(NetworkProfileType),
      uplinkBandwidthBits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      downlinkBandwidthBits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      uplinkDelayMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      downlinkDelayMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      uplinkJitterMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      downlinkJitterMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      uplinkLossPercent: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      downlinkLossPercent: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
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
    Struct({
      arn: AmazonResourceName,
      name: optionalKey(Name),
      description: optionalKey(Message),
      type: optionalKey(NetworkProfileType),
      uplinkBandwidthBits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      downlinkBandwidthBits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      uplinkDelayMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      downlinkDelayMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      uplinkJitterMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      downlinkJitterMs: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      uplinkLossPercent: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      downlinkLossPercent: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type UpdateNetworkProfileRequest =
  typeof UpdateNetworkProfileRequest.Type;

export const NetworkProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    description: optionalKey(Message),
    type: optionalKey(NetworkProfileType),
    uplinkBandwidthBits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    downlinkBandwidthBits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    uplinkDelayMs: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    downlinkDelayMs: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    uplinkJitterMs: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    downlinkJitterMs: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    uplinkLossPercent: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    downlinkLossPercent: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "NetworkProfile" }),
);

export type NetworkProfile = typeof NetworkProfile.Type;

export const CreateTestGridUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectArn: DeviceFarmArn,
    expiresInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
  }),
);

export type CreateTestGridUrlRequest = typeof CreateTestGridUrlRequest.Type;

export const DeleteTestGridProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectArn: DeviceFarmArn,
    }),
);

export type DeleteTestGridProjectRequest =
  typeof DeleteTestGridProjectRequest.Type;

export const GetTestGridProjectRequest = DeleteTestGridProjectRequest;

export type GetTestGridProjectRequest = typeof GetTestGridProjectRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: DeviceFarmArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const CreateUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectArn: AmazonResourceName,
    name: Name,
    type: UploadType,
    contentType: optionalKey(ContentType),
  }),
);

export type CreateUploadRequest = typeof CreateUploadRequest.Type;

export const UpdateUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    name: optionalKey(Name),
    contentType: optionalKey(ContentType),
    editContent: optionalKey(Schema_Boolean),
  }),
);

export type UpdateUploadRequest = typeof UpdateUploadRequest.Type;

export const CreateVPCEConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vpceConfigurationName: VPCEConfigurationName,
      vpceServiceName: VPCEServiceName,
      serviceDnsName: ServiceDnsName,
      vpceConfigurationDescription: optionalKey(VPCEConfigurationDescription),
    }),
);

export type CreateVPCEConfigurationRequest =
  typeof CreateVPCEConfigurationRequest.Type;

export const UpdateVPCEConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: AmazonResourceName,
      vpceConfigurationName: optionalKey(VPCEConfigurationName),
      vpceServiceName: optionalKey(VPCEServiceName),
      serviceDnsName: optionalKey(ServiceDnsName),
      vpceConfigurationDescription: optionalKey(VPCEConfigurationDescription),
    }),
);

export type UpdateVPCEConfigurationRequest =
  typeof UpdateVPCEConfigurationRequest.Type;

export const VPCEConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    vpceConfigurationName: optionalKey(VPCEConfigurationName),
    vpceServiceName: optionalKey(VPCEServiceName),
    serviceDnsName: optionalKey(ServiceDnsName),
    vpceConfigurationDescription: optionalKey(VPCEConfigurationDescription),
  }).annotate({ identifier: "VPCEConfiguration" }),
);

export type VPCEConfiguration = typeof VPCEConfiguration.Type;

export const GetOfferingStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(PaginationToken),
  }),
);

export type GetOfferingStatusRequest = typeof GetOfferingStatusRequest.Type;

export const ListDeviceInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListDeviceInstancesRequest = typeof ListDeviceInstancesRequest.Type;

export const ListInstanceProfilesRequest = ListDeviceInstancesRequest;

export type ListInstanceProfilesRequest =
  typeof ListInstanceProfilesRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const ListNetworkProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    type: optionalKey(NetworkProfileType),
    nextToken: optionalKey(PaginationToken),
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
  Struct({
    arn: optionalKey(AmazonResourceName),
    nextToken: optionalKey(PaginationToken),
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
    Struct({
      maxResult: optionalKey(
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
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListTestGridProjectsRequest =
  typeof ListTestGridProjectsRequest.Type;

export const ListTestGridSessionActionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionArn: DeviceFarmArn,
      maxResult: optionalKey(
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
      nextToken: optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionActionsRequest =
  typeof ListTestGridSessionActionsRequest.Type;

export const ListTestsRequest = ListJobsRequest;

export type ListTestsRequest = typeof ListTestsRequest.Type;

export const ListUniqueProblemsRequest = ListJobsRequest;

export type ListUniqueProblemsRequest = typeof ListUniqueProblemsRequest.Type;

export const ListUploadsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    type: optionalKey(UploadType),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListUploadsRequest = typeof ListUploadsRequest.Type;

export const ListVPCEConfigurationsRequest = ListDeviceInstancesRequest;

export type ListVPCEConfigurationsRequest =
  typeof ListVPCEConfigurationsRequest.Type;

export const GetTestGridSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectArn: optionalKey(DeviceFarmArn),
    sessionId: optionalKey(ResourceId),
    sessionArn: optionalKey(DeviceFarmArn),
  }),
);

export type GetTestGridSessionRequest = typeof GetTestGridSessionRequest.Type;

export const ListArtifactsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    type: ArtifactCategory,
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListArtifactsRequest = typeof ListArtifactsRequest.Type;

export const ListDevicePoolsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    type: optionalKey(DevicePoolType),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListDevicePoolsRequest = typeof ListDevicePoolsRequest.Type;

export const ListTestGridSessionActionsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actions: optionalKey(Schema_Array(TestGridSessionAction)),
      nextToken: optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionActionsResult =
  typeof ListTestGridSessionActionsResult.Type;

export const ListTestGridSessionArtifactsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sessionArn: DeviceFarmArn,
      type: optionalKey(TestGridSessionArtifactCategory),
      maxResult: optionalKey(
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
      nextToken: optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionArtifactsRequest =
  typeof ListTestGridSessionArtifactsRequest.Type;

export const ListTestGridSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectArn: DeviceFarmArn,
      status: optionalKey(TestGridSessionStatus),
      creationTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      creationTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxResult: optionalKey(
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
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListTestGridSessionsRequest =
  typeof ListTestGridSessionsRequest.Type;

export const TestGridSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(DeviceFarmArn),
    status: optionalKey(TestGridSessionStatus),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ended: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    billingMinutes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    seleniumProperties: optionalKey(Schema_String),
  }).annotate({ identifier: "TestGridSession" }),
);

export type TestGridSession = typeof TestGridSession.Type;

export const RenewOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offeringId: OfferingIdentifier,
    quantity: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }),
);

export type RenewOfferingRequest = typeof RenewOfferingRequest.Type;

export const PurchaseOfferingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offeringId: OfferingIdentifier,
    quantity: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    offeringPromotionId: optionalKey(OfferingPromotionIdentifier),
  }),
);

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequest.Type;

export const OfferingPromotion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(OfferingPromotionIdentifier),
    description: optionalKey(Message),
  }).annotate({ identifier: "OfferingPromotion" }),
);

export type OfferingPromotion = typeof OfferingPromotion.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: DeviceFarmArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(150)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const IncompatibilityMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Message),
    type: optionalKey(DeviceAttribute),
  }).annotate({ identifier: "IncompatibilityMessage" }),
);

export type IncompatibilityMessage = typeof IncompatibilityMessage.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: optionalKey(DeviceAttribute),
    operator: optionalKey(RuleOperator),
    value: optionalKey(Schema_String),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    securityGroupIds: Schema_Array(SecurityGroupId).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    subnetIds: Schema_Array(SubnetId).check(isMinLength(1), isMaxLength(8)),
    vpcId: NonEmptyString,
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const TestGridVpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    securityGroupIds: Schema_Array(NonEmptyString).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    subnetIds: Schema_Array(NonEmptyString).check(
      isMinLength(1),
      isMaxLength(8),
    ),
    vpcId: NonEmptyString,
  }).annotate({ identifier: "TestGridVpcConfig" }),
);

export type TestGridVpcConfig = typeof TestGridVpcConfig.Type;

export const EnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: EnvironmentVariableName,
    value: EnvironmentVariableValue,
  }).annotate({ identifier: "EnvironmentVariable" }),
);

export type EnvironmentVariable = typeof EnvironmentVariable.Type;

export const RemoteAccessEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    remoteDriverEndpoint: optionalKey(SensitiveURL),
    interactiveEndpoint: optionalKey(SensitiveURL),
  }).annotate({ identifier: "RemoteAccessEndpoints" }),
);

export type RemoteAccessEndpoints = typeof RemoteAccessEndpoints.Type;

export const Upload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    type: optionalKey(UploadType),
    status: optionalKey(UploadStatus),
    url: optionalKey(SensitiveURL),
    metadata: optionalKey(Metadata),
    contentType: optionalKey(ContentType),
    message: optionalKey(Message),
    category: optionalKey(UploadCategory),
  }).annotate({ identifier: "Upload" }),
);

export type Upload = typeof Upload.Type;

export const AccountSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountNumber: optionalKey(AWSAccountNumber),
    unmeteredDevices: optionalKey(PurchasedDevicesMap),
    unmeteredRemoteAccessDevices: optionalKey(PurchasedDevicesMap),
    maxJobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    trialMinutes: optionalKey(TrialMinutes),
    maxSlots: optionalKey(MaxSlotMap),
    defaultJobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    skipAppResign: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AccountSettings" }),
);

export type AccountSettings = typeof AccountSettings.Type;

export const ScheduleRunTest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: TestType,
    testPackageArn: optionalKey(AmazonResourceName),
    testSpecArn: optionalKey(AmazonResourceName),
    filter: optionalKey(Filter),
    parameters: optionalKey(TestParameters),
  }).annotate({ identifier: "ScheduleRunTest" }),
);

export type ScheduleRunTest = typeof ScheduleRunTest.Type;

export const Suite = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    type: optionalKey(TestType),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(ExecutionStatus),
    result: optionalKey(ExecutionResult),
    started: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: optionalKey(Counters),
    message: optionalKey(Message),
    deviceMinutes: optionalKey(DeviceMinutes),
  }).annotate({ identifier: "Suite" }),
);

export type Suite = typeof Suite.Type;

export const Test = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    type: optionalKey(TestType),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(ExecutionStatus),
    result: optionalKey(ExecutionResult),
    started: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: optionalKey(Counters),
    message: optionalKey(Message),
    deviceMinutes: optionalKey(DeviceMinutes),
  }).annotate({ identifier: "Test" }),
);

export type Test = typeof Test.Type;

export const Artifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    type: optionalKey(ArtifactType),
    extension: optionalKey(Schema_String),
    url: optionalKey(URL),
  }).annotate({ identifier: "Artifact" }),
);

export type Artifact = typeof Artifact.Type;

export const DeviceFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attribute: DeviceFilterAttribute,
    operator: RuleOperator,
    values: Schema_Array(Schema_String),
  }).annotate({ identifier: "DeviceFilter" }),
);

export type DeviceFilter = typeof DeviceFilter.Type;

export const Sample = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    type: optionalKey(SampleType),
    url: optionalKey(URL),
  }).annotate({ identifier: "Sample" }),
);

export type Sample = typeof Sample.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TestGridSessionArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filename: optionalKey(Schema_String),
    type: optionalKey(TestGridSessionArtifactType),
    url: optionalKey(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "TestGridSessionArtifact" }),
);

export type TestGridSessionArtifact = typeof TestGridSessionArtifact.Type;

export const DeviceProxy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    host: DeviceProxyHost,
    port: Schema_Number.annotate({ format: "int32", default: 3128 }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "DeviceProxy" }),
);

export type DeviceProxy = typeof DeviceProxy.Type;

export const RemoteAccessParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RemoteAccessParameterValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(3).annotate({ expected: "a value with at most 3 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    amount: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    currencyCode: optionalKey(CurrencyCode),
  }).annotate({ identifier: "MonetaryAmount" }),
);

export type MonetaryAmount = typeof MonetaryAmount.Type;

export const TestReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(ReportMessage),
    metrics: optionalKey(TestReportMetrics),
    testDetailsUrl: optionalKey(SensitiveURL),
  }).annotate({ identifier: "TestReport" }),
);

export type TestReport = typeof TestReport.Type;

export const JobReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(ReportMessage),
    metrics: optionalKey(JobReportMetrics),
    jobDetailsUrl: optionalKey(SensitiveURL),
  }).annotate({ identifier: "JobReport" }),
);

export type JobReport = typeof JobReport.Type;

export const CreateInstanceProfileResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      instanceProfile: optionalKey(InstanceProfile),
    }),
);

export type CreateInstanceProfileResult =
  typeof CreateInstanceProfileResult.Type;

export const GetInstanceProfileResult = CreateInstanceProfileResult;

export type GetInstanceProfileResult = typeof GetInstanceProfileResult.Type;

export const ListInstanceProfilesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    instanceProfiles: optionalKey(Schema_Array(InstanceProfile)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListInstanceProfilesResult = typeof ListInstanceProfilesResult.Type;

export const UpdateInstanceProfileResult = CreateInstanceProfileResult;

export type UpdateInstanceProfileResult =
  typeof UpdateInstanceProfileResult.Type;

export const DeviceInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    deviceArn: optionalKey(AmazonResourceName),
    labels: optionalKey(Schema_Array(Schema_String)),
    status: optionalKey(InstanceStatus),
    udid: optionalKey(Schema_String),
    instanceProfile: optionalKey(InstanceProfile),
  }).annotate({ identifier: "DeviceInstance" }),
);

export type DeviceInstance = typeof DeviceInstance.Type;

export const CreateNetworkProfileResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkProfile: optionalKey(NetworkProfile),
  }),
);

export type CreateNetworkProfileResult = typeof CreateNetworkProfileResult.Type;

export const GetNetworkProfileResult = CreateNetworkProfileResult;

export type GetNetworkProfileResult = typeof GetNetworkProfileResult.Type;

export const ListNetworkProfilesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkProfiles: optionalKey(Schema_Array(NetworkProfile)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListNetworkProfilesResult = typeof ListNetworkProfilesResult.Type;

export const UpdateNetworkProfileResult = CreateNetworkProfileResult;

export type UpdateNetworkProfileResult = typeof UpdateNetworkProfileResult.Type;

export const CreateVPCEConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vpceConfiguration: optionalKey(VPCEConfiguration),
    }),
);

export type CreateVPCEConfigurationResult =
  typeof CreateVPCEConfigurationResult.Type;

export const GetVPCEConfigurationResult = CreateVPCEConfigurationResult;

export type GetVPCEConfigurationResult = typeof GetVPCEConfigurationResult.Type;

export const ListVPCEConfigurationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vpceConfigurations: optionalKey(Schema_Array(VPCEConfiguration)),
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListVPCEConfigurationsResult =
  typeof ListVPCEConfigurationsResult.Type;

export const UpdateVPCEConfigurationResult = CreateVPCEConfigurationResult;

export type UpdateVPCEConfigurationResult =
  typeof UpdateVPCEConfigurationResult.Type;

export const GetTestGridSessionResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testGridSession: optionalKey(TestGridSession),
  }),
);

export type GetTestGridSessionResult = typeof GetTestGridSessionResult.Type;

export const ListTestGridSessionsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testGridSessions: optionalKey(Schema_Array(TestGridSession)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListTestGridSessionsResult = typeof ListTestGridSessionsResult.Type;

export const ListOfferingPromotionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      offeringPromotions: optionalKey(Schema_Array(OfferingPromotion)),
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListOfferingPromotionsResult =
  typeof ListOfferingPromotionsResult.Type;

export const CreateDevicePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectArn: AmazonResourceName,
    name: Name,
    description: optionalKey(Message),
    rules: Schema_Array(Rule),
    maxDevices: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type CreateDevicePoolRequest = typeof CreateDevicePoolRequest.Type;

export const UpdateDevicePoolRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    name: optionalKey(Name),
    description: optionalKey(Message),
    rules: optionalKey(Schema_Array(Rule)),
    maxDevices: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    clearMaxDevices: optionalKey(Schema_Boolean),
  }),
);

export type UpdateDevicePoolRequest = typeof UpdateDevicePoolRequest.Type;

export const DevicePool = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    description: optionalKey(Message),
    type: optionalKey(DevicePoolType),
    rules: optionalKey(Schema_Array(Rule)),
    maxDevices: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DevicePool" }),
);

export type DevicePool = typeof DevicePool.Type;

export const CreateTestGridProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: ResourceName,
      description: optionalKey(ResourceDescription),
      vpcConfig: optionalKey(TestGridVpcConfig),
    }),
);

export type CreateTestGridProjectRequest =
  typeof CreateTestGridProjectRequest.Type;

export const UpdateTestGridProjectRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      projectArn: DeviceFarmArn,
      name: optionalKey(ResourceName),
      description: optionalKey(ResourceDescription),
      vpcConfig: optionalKey(TestGridVpcConfig),
    }),
);

export type UpdateTestGridProjectRequest =
  typeof UpdateTestGridProjectRequest.Type;

export const TestGridProject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(DeviceFarmArn),
    name: optionalKey(Schema_String),
    description: optionalKey(Schema_String),
    vpcConfig: optionalKey(TestGridVpcConfig),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TestGridProject" }),
);

export type TestGridProject = typeof TestGridProject.Type;

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Name,
    defaultJobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vpcConfig: optionalKey(VpcConfig),
    environmentVariables: optionalKey(
      Schema_Array(EnvironmentVariable).check(isMinLength(1), isMaxLength(32)),
    ),
    executionRoleArn: optionalKey(AmazonRoleResourceName),
  }),
);

export type CreateProjectRequest = typeof CreateProjectRequest.Type;

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    name: optionalKey(Name),
    defaultJobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    vpcConfig: optionalKey(VpcConfig),
    environmentVariables: optionalKey(
      Schema_Array(EnvironmentVariable).check(isMinLength(1), isMaxLength(32)),
    ),
    executionRoleArn: optionalKey(AmazonRoleResourceName),
  }),
);

export type UpdateProjectRequest = typeof UpdateProjectRequest.Type;

export const Project = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    defaultJobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    vpcConfig: optionalKey(VpcConfig),
    environmentVariables: optionalKey(
      Schema_Array(EnvironmentVariable).check(isMinLength(1), isMaxLength(32)),
    ),
    executionRoleArn: optionalKey(AmazonRoleResourceName),
  }).annotate({ identifier: "Project" }),
);

export type Project = typeof Project.Type;

export const CreateUploadResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    upload: optionalKey(Upload),
  }),
);

export type CreateUploadResult = typeof CreateUploadResult.Type;

export const GetUploadResult = CreateUploadResult;

export type GetUploadResult = typeof GetUploadResult.Type;

export const InstallToRemoteAccessSessionResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appUpload: optionalKey(Upload),
    }),
  );

export type InstallToRemoteAccessSessionResult =
  typeof InstallToRemoteAccessSessionResult.Type;

export const ListUploadsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uploads: optionalKey(Schema_Array(Upload)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListUploadsResult = typeof ListUploadsResult.Type;

export const UpdateUploadResult = CreateUploadResult;

export type UpdateUploadResult = typeof UpdateUploadResult.Type;

export const GetAccountSettingsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountSettings: optionalKey(AccountSettings),
  }),
);

export type GetAccountSettingsResult = typeof GetAccountSettingsResult.Type;

export const GetSuiteResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    suite: optionalKey(Suite),
  }),
);

export type GetSuiteResult = typeof GetSuiteResult.Type;

export const ListSuitesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    suites: optionalKey(Schema_Array(Suite)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListSuitesResult = typeof ListSuitesResult.Type;

export const GetTestResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    test: optionalKey(Test),
  }),
);

export type GetTestResult = typeof GetTestResult.Type;

export const ListTestsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tests: optionalKey(Schema_Array(Test)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListTestsResult = typeof ListTestsResult.Type;

export const ListArtifactsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    artifacts: optionalKey(Schema_Array(Artifact)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListArtifactsResult = typeof ListArtifactsResult.Type;

export const ListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    nextToken: optionalKey(PaginationToken),
    filters: optionalKey(Schema_Array(DeviceFilter)),
  }),
);

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const DeviceSelectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: Schema_Array(DeviceFilter),
      maxDevices: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    }).annotate({ identifier: "DeviceSelectionConfiguration" }),
);

export type DeviceSelectionConfiguration =
  typeof DeviceSelectionConfiguration.Type;

export const DeviceSelectionResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(Schema_Array(DeviceFilter)),
    matchedDevicesCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    maxDevices: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DeviceSelectionResult" }),
);

export type DeviceSelectionResult = typeof DeviceSelectionResult.Type;

export const ListSamplesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    samples: optionalKey(Schema_Array(Sample)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListSamplesResult = typeof ListSamplesResult.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(150)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: DeviceFarmArn,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(150)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListTestGridSessionArtifactsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      artifacts: optionalKey(Schema_Array(TestGridSessionArtifact)),
      nextToken: optionalKey(PaginationToken),
    }),
  );

export type ListTestGridSessionArtifactsResult =
  typeof ListTestGridSessionArtifactsResult.Type;

export const ScheduleRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    extraDataPackageArn: optionalKey(AmazonResourceName),
    networkProfileArn: optionalKey(AmazonResourceName),
    locale: optionalKey(Schema_String),
    location: optionalKey(Location),
    vpceConfigurationArns: optionalKey(Schema_Array(AmazonResourceName)),
    deviceProxy: optionalKey(DeviceProxy),
    customerArtifactPaths: optionalKey(CustomerArtifactPaths),
    radios: optionalKey(Radios),
    auxiliaryApps: optionalKey(Schema_Array(AmazonResourceName)),
    billingMethod: optionalKey(BillingMethod),
    environmentVariables: optionalKey(
      Schema_Array(EnvironmentVariable).check(isMinLength(1), isMaxLength(32)),
    ),
    executionRoleArn: optionalKey(AmazonRoleResourceName),
    insightsTypes: optionalKey(
      Schema_Array(InsightsType).check(isMinLength(1), isMaxLength(5)),
    ),
  }).annotate({ identifier: "ScheduleRunConfiguration" }),
);

export type ScheduleRunConfiguration = typeof ScheduleRunConfiguration.Type;

export const CreateRemoteAccessSessionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      auxiliaryApps: optionalKey(
        Schema_Array(AmazonResourceName).check(isMinLength(0), isMaxLength(3)),
      ),
      billingMethod: optionalKey(BillingMethod),
      vpceConfigurationArns: optionalKey(Schema_Array(AmazonResourceName)),
      deviceProxy: optionalKey(DeviceProxy),
      parameters: optionalKey(RemoteAccessParameters),
    }).annotate({ identifier: "CreateRemoteAccessSessionConfiguration" }),
  );

export type CreateRemoteAccessSessionConfiguration =
  typeof CreateRemoteAccessSessionConfiguration.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cost: optionalKey(MonetaryAmount),
    frequency: optionalKey(RecurringChargeFrequency),
  }).annotate({ identifier: "RecurringCharge" }),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const JobInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ReportStatus),
    testReport: optionalKey(TestReport),
  }).annotate({ identifier: "JobInsights" }),
);

export type JobInsights = typeof JobInsights.Type;

export const RunInsights = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(ReportStatus),
    jobReport: optionalKey(JobReport),
  }).annotate({ identifier: "RunInsights" }),
);

export type RunInsights = typeof RunInsights.Type;

export const GetDeviceInstanceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceInstance: optionalKey(DeviceInstance),
  }),
);

export type GetDeviceInstanceResult = typeof GetDeviceInstanceResult.Type;

export const ListDeviceInstancesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceInstances: optionalKey(Schema_Array(DeviceInstance)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListDeviceInstancesResult = typeof ListDeviceInstancesResult.Type;

export const UpdateDeviceInstanceResult = GetDeviceInstanceResult;

export type UpdateDeviceInstanceResult = typeof UpdateDeviceInstanceResult.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    manufacturer: optionalKey(Schema_String),
    model: optionalKey(Schema_String),
    modelId: optionalKey(Schema_String),
    formFactor: optionalKey(DeviceFormFactor),
    platform: optionalKey(DevicePlatform),
    type: optionalKey(DeviceType),
    os: optionalKey(Schema_String),
    cpu: optionalKey(CPU),
    resolution: optionalKey(Resolution),
    heapSize: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    memory: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    image: optionalKey(Schema_String),
    carrier: optionalKey(Schema_String),
    radio: optionalKey(Schema_String),
    remoteAccessEnabled: optionalKey(Schema_Boolean),
    remoteDebugEnabled: optionalKey(Schema_Boolean),
    fleetType: optionalKey(Schema_String),
    fleetName: optionalKey(Schema_String),
    instances: optionalKey(Schema_Array(DeviceInstance)),
    availability: optionalKey(DeviceAvailability),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const CreateDevicePoolResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    devicePool: optionalKey(DevicePool),
  }),
);

export type CreateDevicePoolResult = typeof CreateDevicePoolResult.Type;

export const GetDevicePoolResult = CreateDevicePoolResult;

export type GetDevicePoolResult = typeof GetDevicePoolResult.Type;

export const ListDevicePoolsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    devicePools: optionalKey(Schema_Array(DevicePool)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListDevicePoolsResult = typeof ListDevicePoolsResult.Type;

export const UpdateDevicePoolResult = CreateDevicePoolResult;

export type UpdateDevicePoolResult = typeof UpdateDevicePoolResult.Type;

export const CreateTestGridProjectResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testGridProject: optionalKey(TestGridProject),
    }),
);

export type CreateTestGridProjectResult =
  typeof CreateTestGridProjectResult.Type;

export const GetTestGridProjectResult = CreateTestGridProjectResult;

export type GetTestGridProjectResult = typeof GetTestGridProjectResult.Type;

export const ListTestGridProjectsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testGridProjects: optionalKey(Schema_Array(TestGridProject)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListTestGridProjectsResult = typeof ListTestGridProjectsResult.Type;

export const UpdateTestGridProjectResult = CreateTestGridProjectResult;

export type UpdateTestGridProjectResult =
  typeof UpdateTestGridProjectResult.Type;

export const CreateProjectResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    project: optionalKey(Project),
  }),
);

export type CreateProjectResult = typeof CreateProjectResult.Type;

export const GetProjectResult = CreateProjectResult;

export type GetProjectResult = typeof GetProjectResult.Type;

export const ListProjectsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projects: optionalKey(Schema_Array(Project)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListProjectsResult = typeof ListProjectsResult.Type;

export const UpdateProjectResult = CreateProjectResult;

export type UpdateProjectResult = typeof UpdateProjectResult.Type;

export const GetDevicePoolCompatibilityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      devicePoolArn: AmazonResourceName,
      appArn: optionalKey(AmazonResourceName),
      testType: optionalKey(TestType),
      test: optionalKey(ScheduleRunTest),
      configuration: optionalKey(ScheduleRunConfiguration),
      projectArn: optionalKey(AmazonResourceName),
    }),
  );

export type GetDevicePoolCompatibilityRequest =
  typeof GetDevicePoolCompatibilityRequest.Type;

export const ScheduleRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    projectArn: AmazonResourceName,
    appArn: optionalKey(AmazonResourceName),
    devicePoolArn: optionalKey(AmazonResourceName),
    deviceSelectionConfiguration: optionalKey(DeviceSelectionConfiguration),
    name: optionalKey(Name),
    test: ScheduleRunTest,
    configuration: optionalKey(ScheduleRunConfiguration),
    executionConfiguration: optionalKey(ExecutionConfiguration),
  }),
);

export type ScheduleRunRequest = typeof ScheduleRunRequest.Type;

export const CreateRemoteAccessSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      projectArn: AmazonResourceName,
      deviceArn: AmazonResourceName,
      appArn: optionalKey(AmazonResourceName),
      instanceArn: optionalKey(AmazonResourceName),
      name: optionalKey(Name),
      configuration: optionalKey(CreateRemoteAccessSessionConfiguration),
      interactionMode: optionalKey(InteractionMode),
      skipAppResign: optionalKey(Schema_Boolean),
    }),
  );

export type CreateRemoteAccessSessionRequest =
  typeof CreateRemoteAccessSessionRequest.Type;

export const Offering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(OfferingIdentifier),
    description: optionalKey(Message),
    type: optionalKey(OfferingType),
    platform: optionalKey(DevicePlatform),
    recurringCharges: optionalKey(Schema_Array(RecurringCharge)),
  }).annotate({ identifier: "Offering" }),
);

export type Offering = typeof Offering.Type;

export const Run = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    type: optionalKey(TestType),
    platform: optionalKey(DevicePlatform),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(ExecutionStatus),
    result: optionalKey(ExecutionResult),
    started: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: optionalKey(Counters),
    message: optionalKey(Message),
    totalJobs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    completedJobs: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    billingMethod: optionalKey(BillingMethod),
    deviceMinutes: optionalKey(DeviceMinutes),
    networkProfile: optionalKey(NetworkProfile),
    deviceProxy: optionalKey(DeviceProxy),
    parsingResultUrl: optionalKey(Schema_String),
    resultCode: optionalKey(ExecutionResultCode),
    seed: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    appUpload: optionalKey(AmazonResourceName),
    eventCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    jobTimeoutMinutes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    devicePoolArn: optionalKey(AmazonResourceName),
    locale: optionalKey(Schema_String),
    radios: optionalKey(Radios),
    location: optionalKey(Location),
    customerArtifactPaths: optionalKey(CustomerArtifactPaths),
    webUrl: optionalKey(Schema_String),
    skipAppResign: optionalKey(Schema_Boolean),
    testSpecArn: optionalKey(AmazonResourceName),
    testPackageArn: optionalKey(AmazonResourceName),
    deviceSelectionResult: optionalKey(DeviceSelectionResult),
    vpcConfig: optionalKey(VpcConfig),
    executionRoleArn: optionalKey(AmazonRoleResourceName),
    environmentVariables: optionalKey(
      Schema_Array(EnvironmentVariable).check(isMinLength(1), isMaxLength(32)),
    ),
    insightsTypes: optionalKey(
      Schema_Array(InsightsType).check(isMinLength(1), isMaxLength(5)),
    ),
    insights: optionalKey(RunInsights),
  }).annotate({ identifier: "Run" }),
);

export type Run = typeof Run.Type;

export const GetDeviceResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    device: optionalKey(Device),
  }),
);

export type GetDeviceResult = typeof GetDeviceResult.Type;

export const ListDevicesResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    devices: optionalKey(Schema_Array(Device)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListDevicesResult = typeof ListDevicesResult.Type;

export const RemoteAccessSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(ExecutionStatus),
    result: optionalKey(ExecutionResult),
    message: optionalKey(Message),
    started: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    device: optionalKey(Device),
    instanceArn: optionalKey(AmazonResourceName),
    billingMethod: optionalKey(BillingMethod),
    deviceMinutes: optionalKey(DeviceMinutes),
    endpoint: optionalKey(Schema_String),
    deviceUdid: optionalKey(Schema_String),
    interactionMode: optionalKey(InteractionMode),
    skipAppResign: optionalKey(Schema_Boolean),
    vpcConfig: optionalKey(VpcConfig),
    deviceProxy: optionalKey(DeviceProxy),
    appUpload: optionalKey(AmazonResourceName),
    endpoints: optionalKey(RemoteAccessEndpoints),
  }).annotate({ identifier: "RemoteAccessSession" }),
);

export type RemoteAccessSession = typeof RemoteAccessSession.Type;

export const DevicePoolCompatibilityResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      device: optionalKey(Device),
      compatible: optionalKey(Schema_Boolean),
      incompatibilityMessages: optionalKey(
        Schema_Array(IncompatibilityMessage),
      ),
    }).annotate({ identifier: "DevicePoolCompatibilityResult" }),
);

export type DevicePoolCompatibilityResult =
  typeof DevicePoolCompatibilityResult.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(Name),
    type: optionalKey(TestType),
    created: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    status: optionalKey(ExecutionStatus),
    result: optionalKey(ExecutionResult),
    started: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    stopped: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    counters: optionalKey(Counters),
    message: optionalKey(Message),
    device: optionalKey(Device),
    instanceArn: optionalKey(AmazonResourceName),
    deviceMinutes: optionalKey(DeviceMinutes),
    videoEndpoint: optionalKey(Schema_String),
    videoCapture: optionalKey(Schema_Boolean),
    insights: optionalKey(JobInsights),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const Problem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    run: optionalKey(ProblemDetail),
    job: optionalKey(ProblemDetail),
    suite: optionalKey(ProblemDetail),
    test: optionalKey(ProblemDetail),
    device: optionalKey(Device),
    result: optionalKey(ExecutionResult),
    message: optionalKey(Message),
  }).annotate({ identifier: "Problem" }),
);

export type Problem = typeof Problem.Type;

export const ListOfferingsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offerings: optionalKey(Schema_Array(Offering)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListOfferingsResult = typeof ListOfferingsResult.Type;

export const OfferingStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(OfferingTransactionType),
    offering: optionalKey(Offering),
    quantity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    effectiveOn: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OfferingStatus" }),
);

export type OfferingStatus = typeof OfferingStatus.Type;

export const GetRunResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    run: optionalKey(Run),
  }),
);

export type GetRunResult = typeof GetRunResult.Type;

export const ListRunsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runs: optionalKey(Schema_Array(Run)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListRunsResult = typeof ListRunsResult.Type;

export const ScheduleRunResult = GetRunResult;

export type ScheduleRunResult = typeof ScheduleRunResult.Type;

export const StopRunResult = GetRunResult;

export type StopRunResult = typeof StopRunResult.Type;

export const CreateRemoteAccessSessionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      remoteAccessSession: optionalKey(RemoteAccessSession),
    }),
);

export type CreateRemoteAccessSessionResult =
  typeof CreateRemoteAccessSessionResult.Type;

export const GetRemoteAccessSessionResult = CreateRemoteAccessSessionResult;

export type GetRemoteAccessSessionResult =
  typeof GetRemoteAccessSessionResult.Type;

export const ListRemoteAccessSessionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      remoteAccessSessions: optionalKey(Schema_Array(RemoteAccessSession)),
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListRemoteAccessSessionsResult =
  typeof ListRemoteAccessSessionsResult.Type;

export const StopRemoteAccessSessionResult = CreateRemoteAccessSessionResult;

export type StopRemoteAccessSessionResult =
  typeof StopRemoteAccessSessionResult.Type;

export const GetDevicePoolCompatibilityResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      compatibleDevices: optionalKey(
        Schema_Array(DevicePoolCompatibilityResult),
      ),
      incompatibleDevices: optionalKey(
        Schema_Array(DevicePoolCompatibilityResult),
      ),
    }),
  );

export type GetDevicePoolCompatibilityResult =
  typeof GetDevicePoolCompatibilityResult.Type;

export const GetJobResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    job: optionalKey(Job),
  }),
);

export type GetJobResult = typeof GetJobResult.Type;

export const ListJobsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: optionalKey(Schema_Array(Job)),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListJobsResult = typeof ListJobsResult.Type;

export const StopJobResult = GetJobResult;

export type StopJobResult = typeof StopJobResult.Type;

export const UniqueProblem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Message),
    problems: optionalKey(Schema_Array(Problem)),
  }).annotate({ identifier: "UniqueProblem" }),
);

export type UniqueProblem = typeof UniqueProblem.Type;

export const OfferingStatusMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, OfferingStatus).check(
    isPropertyNames(Schema_String.check(isMinCodePoints(32))).annotate({
      identifier: "OfferingStatusMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OfferingStatusMap = typeof OfferingStatusMap.Type;

export const OfferingTransaction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offeringStatus: optionalKey(OfferingStatus),
    transactionId: optionalKey(TransactionIdentifier),
    offeringPromotionId: optionalKey(OfferingPromotionIdentifier),
    createdOn: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    cost: optionalKey(MonetaryAmount),
  }).annotate({ identifier: "OfferingTransaction" }),
);

export type OfferingTransaction = typeof OfferingTransaction.Type;

export const UniqueProblemsByExecutionResultMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Array(UniqueProblem)).check(
      isPropertyNames(
        Union([
          Literal("PENDING"),
          Literal("PASSED"),
          Literal("WARNED"),
          Literal("FAILED"),
          Literal("SKIPPED"),
          Literal("ERRORED"),
          Literal("STOPPED"),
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
  Struct({
    current: optionalKey(OfferingStatusMap),
    nextPeriod: optionalKey(OfferingStatusMap),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type GetOfferingStatusResult = typeof GetOfferingStatusResult.Type;

export const ListOfferingTransactionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      offeringTransactions: optionalKey(Schema_Array(OfferingTransaction)),
      nextToken: optionalKey(PaginationToken),
    }),
);

export type ListOfferingTransactionsResult =
  typeof ListOfferingTransactionsResult.Type;

export const PurchaseOfferingResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offeringTransaction: optionalKey(OfferingTransaction),
  }),
);

export type PurchaseOfferingResult = typeof PurchaseOfferingResult.Type;

export const RenewOfferingResult = PurchaseOfferingResult;

export type RenewOfferingResult = typeof RenewOfferingResult.Type;

export const ListUniqueProblemsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uniqueProblems: optionalKey(UniqueProblemsByExecutionResultMap),
    nextToken: optionalKey(PaginationToken),
  }),
);

export type ListUniqueProblemsResult = typeof ListUniqueProblemsResult.Type;
