// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^[0-9\\p{Alphabetic}+:,.@'\" -][0-9\\p{Alphabetic}+=:,.@'\" -]*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[0-9]{0,12}:[a-zA-Z0-9\\-\\/\\._]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https:\\/\\/)[a-z0-9]+([\\-\\.]{1}[a-z0-9]+)*\\.[a-z]{2,32}(:[0-9]{1,5})?(\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{1,9}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[0-9]{0,12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{24}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{9}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^$|^[0-9\\p{Alphabetic}+:,.@'\" -]*$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{0,9}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[A-Za-z0-9 _=@:.+-/]+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z]{2}[a-z0-9]{6}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_6),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type DeleteDeviceRequest = typeof DeleteDeviceRequest.Type;

export const DeleteEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_7),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const GetDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_6),
  }),
);

export type GetDeviceRequest = typeof GetDeviceRequest.Type;

export const GetEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_7),
  }),
);

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const GetSoftwareSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_4),
  }),
);

export type GetSoftwareSetRequest = typeof GetSoftwareSetRequest.Type;

export const ListDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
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

export type ListDevicesRequest = typeof ListDevicesRequest.Type;

export const ListEnvironmentsRequest = ListDevicesRequest;

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const ListSoftwareSetsRequest = ListDevicesRequest;

export type ListSoftwareSetsRequest = typeof ListSoftwareSetsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String).annotate({ format: "password" }),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const SoftwareSetUpdateSchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SoftwareSetUpdateSchedule" }),
);

export type SoftwareSetUpdateSchedule = typeof SoftwareSetUpdateSchedule.Type;

export const SoftwareSetUpdateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SoftwareSetUpdateMode" }),
);

export type SoftwareSetUpdateMode = typeof SoftwareSetUpdateMode.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = typeof TagsMap.Type;

export const DeviceCreationTagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ).annotate({
        identifier: "DeviceCreationTagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DeviceCreationTagsMap = typeof DeviceCreationTagsMap.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const TargetDeviceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDeviceStatus" }),
);

export type TargetDeviceStatus = typeof TargetDeviceStatus.Type;

export const SoftwareSetValidationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SoftwareSetValidationStatus" }),
);

export type SoftwareSetValidationStatus =
  typeof SoftwareSetValidationStatus.Type;

export const MaintenanceWindowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaintenanceWindowType" }),
);

export type MaintenanceWindowType = typeof MaintenanceWindowType.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const ApplyTimeOf = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplyTimeOf" }),
);

export type ApplyTimeOf = typeof ApplyTimeOf.Type;

export const DesktopType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DesktopType" }),
);

export type DesktopType = typeof DesktopType.Type;

export const DeviceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceStatus" }),
);

export type DeviceStatus = typeof DeviceStatus.Type;

export const DeviceSoftwareSetComplianceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DeviceSoftwareSetComplianceStatus" }),
  );

export type DeviceSoftwareSetComplianceStatus =
  typeof DeviceSoftwareSetComplianceStatus.Type;

export const SoftwareSetUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SoftwareSetUpdateStatus" }),
);

export type SoftwareSetUpdateStatus = typeof SoftwareSetUpdateStatus.Type;

export const EnvironmentSoftwareSetComplianceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EnvironmentSoftwareSetComplianceStatus",
    }),
  );

export type EnvironmentSoftwareSetComplianceStatus =
  typeof EnvironmentSoftwareSetComplianceStatus.Type;

export const Software = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Software" }),
);

export type Software = typeof Software.Type;

export const UpdateDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_6),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
  }),
);

export type UpdateDeviceRequest = typeof UpdateDeviceRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeregisterDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_6),
    targetDeviceStatus: Schema_optionalKey(
      optionalRestJsonMember(TargetDeviceStatus),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type DeregisterDeviceRequest = typeof DeregisterDeviceRequest.Type;

export const UpdateSoftwareSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_4),
    validationStatus: SoftwareSetValidationStatus,
  }),
);

export type UpdateSoftwareSetRequest = typeof UpdateSoftwareSetRequest.Type;

export const SoftwareSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    releasedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    supportedUntil: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    validationStatus: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetValidationStatus),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SoftwareSetSummary" }),
);

export type SoftwareSetSummary = typeof SoftwareSetSummary.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: MaintenanceWindowType,
    startTimeHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
    ),
    startTimeMinute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
    ),
    endTimeHour: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(23).annotate({
            expected: "a value less than or equal to 23",
          }),
        ),
      ),
    ),
    endTimeMinute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(59).annotate({
            expected: "a value less than or equal to 59",
          }),
        ),
      ),
    ),
    daysOfTheWeek: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DayOfWeek).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(7),
        ),
      ),
    ),
    applyTimeOf: Schema_optionalKey(optionalRestJsonMember(ApplyTimeOf)),
  }).annotate({ identifier: "MaintenanceWindow" }),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const DeviceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    serialNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    environmentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DeviceStatus)),
    currentSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    pendingSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
    lastConnectedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastPostureAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    lastUserId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "DeviceSummary" }),
);

export type DeviceSummary = typeof DeviceSummary.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    serialNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    environmentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(DeviceStatus)),
    currentSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    currentSoftwareSetVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    pendingSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    pendingSoftwareSetVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
    softwareSetComplianceStatus: Schema_optionalKey(
      optionalRestJsonMember(DeviceSoftwareSetComplianceStatus),
    ),
    softwareSetUpdateStatus: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateStatus),
    ),
    lastConnectedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastPostureAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    lastUserId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const SoftwareSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    releasedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    supportedUntil: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    validationStatus: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetValidationStatus),
    ),
    software: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Software)),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SoftwareSet" }),
);

export type SoftwareSet = typeof SoftwareSet.Type;

export const ListSoftwareSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      softwareSets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SoftwareSetSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListSoftwareSetsResponseContent =
  typeof ListSoftwareSetsResponseContent.Type;

export const CreateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    desktopArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    desktopEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
    maintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(MaintenanceWindow),
    ),
    softwareSetUpdateMode: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateMode),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    deviceCreationTags: Schema_optionalKey(
      optionalRestJsonMember(DeviceCreationTagsMap),
    ),
  }),
);

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequest.Type;

export const UpdateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(schemaPattern_7),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    desktopArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    desktopEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
    maintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(MaintenanceWindow),
    ),
    softwareSetUpdateMode: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateMode),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    deviceCreationTags: Schema_optionalKey(
      optionalRestJsonMember(DeviceCreationTagsMap),
    ),
  }),
);

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequest.Type;

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    desktopArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    desktopEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    desktopType: Schema_optionalKey(optionalRestJsonMember(DesktopType)),
    activationCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_13),
      ),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
    maintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(MaintenanceWindow),
    ),
    softwareSetUpdateMode: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateMode),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    pendingSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = typeof EnvironmentSummary.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    desktopArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    desktopEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    desktopType: Schema_optionalKey(optionalRestJsonMember(DesktopType)),
    activationCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_13),
      ),
    ),
    registeredDevicesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    softwareSetUpdateSchedule: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateSchedule),
    ),
    maintenanceWindow: Schema_optionalKey(
      optionalRestJsonMember(MaintenanceWindow),
    ),
    softwareSetUpdateMode: Schema_optionalKey(
      optionalRestJsonMember(SoftwareSetUpdateMode),
    ),
    desiredSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    pendingSoftwareSetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    pendingSoftwareSetVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    softwareSetComplianceStatus: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentSoftwareSetComplianceStatus),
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
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    deviceCreationTags: Schema_optionalKey(
      optionalRestJsonMember(DeviceCreationTagsMap),
    ),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const ListDevicesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    devices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DeviceSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type ListDevicesResponseContent = typeof ListDevicesResponseContent.Type;

export const UpdateDeviceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      device: Schema_optionalKey(optionalRestJsonMember(DeviceSummary)),
    }),
);

export type UpdateDeviceResponseContent =
  typeof UpdateDeviceResponseContent.Type;

export const GetDeviceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    device: Schema_optionalKey(optionalRestJsonMember(Device)),
  }),
);

export type GetDeviceResponseContent = typeof GetDeviceResponseContent.Type;

export const GetSoftwareSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      softwareSet: Schema_optionalKey(optionalRestJsonMember(SoftwareSet)),
    }),
);

export type GetSoftwareSetResponseContent =
  typeof GetSoftwareSetResponseContent.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environment: Schema_optionalKey(
        optionalRestJsonMember(EnvironmentSummary),
      ),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const UpdateEnvironmentResponseContent =
  CreateEnvironmentResponseContent;

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environment: Schema_optionalKey(optionalRestJsonMember(Environment)),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;
