// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+.\\d+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws[0-9a-zA-Z_\\-:\\/]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+(?:\\.\\d+){0,2}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:controltower:[a-z0-9-]*:[0-9]{0,12}:baseline\\/[A-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S+", "u")),
);

export const CreateLandingZoneResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      operationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
    }),
  );

export type CreateLandingZoneResponseContent =
  typeof CreateLandingZoneResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteLandingZoneInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    landingZoneIdentifier: Schema_String,
  }),
);

export type DeleteLandingZoneInput = typeof DeleteLandingZoneInput.Type;

export const DeleteLandingZoneResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      operationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
    }),
  );

export type DeleteLandingZoneResponseContent =
  typeof DeleteLandingZoneResponseContent.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DisableBaselineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabledBaselineIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type DisableBaselineInput = typeof DisableBaselineInput.Type;

export const DisableBaselineResponseContent = DeleteLandingZoneResponseContent;

export type DisableBaselineResponseContent =
  typeof DisableBaselineResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DisableControlInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    targetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    enabledControlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DisableControlInput = typeof DisableControlInput.Type;

export const DisableControlResponseContent = DeleteLandingZoneResponseContent;

export type DisableControlResponseContent =
  typeof DisableControlResponseContent.Type;

export const EnableBaselineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      operationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    }),
);

export type EnableBaselineResponseContent =
  typeof EnableBaselineResponseContent.Type;

export const EnableControlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      operationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_3,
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
    }),
);

export type EnableControlResponseContent =
  typeof EnableControlResponseContent.Type;

export const GetBaselineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baselineIdentifier: Schema_String.check(schemaPattern_5),
  }),
);

export type GetBaselineInput = typeof GetBaselineInput.Type;

export const GetBaselineResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_5),
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetBaselineResponseContent = typeof GetBaselineResponseContent.Type;

export const GetBaselineOperationInput = DeleteLandingZoneResponseContent;

export type GetBaselineOperationInput = typeof GetBaselineOperationInput.Type;

export const GetControlOperationInput = DeleteLandingZoneResponseContent;

export type GetControlOperationInput = typeof GetControlOperationInput.Type;

export const GetEnabledBaselineInput = DisableBaselineInput;

export type GetEnabledBaselineInput = typeof GetEnabledBaselineInput.Type;

export const GetEnabledControlInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabledControlIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type GetEnabledControlInput = typeof GetEnabledControlInput.Type;

export const GetLandingZoneInput = DeleteLandingZoneInput;

export type GetLandingZoneInput = typeof GetLandingZoneInput.Type;

export const GetLandingZoneOperationInput = DeleteLandingZoneResponseContent;

export type GetLandingZoneOperationInput =
  typeof GetLandingZoneOperationInput.Type;

export const ListBaselinesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListBaselinesInput = typeof ListBaselinesInput.Type;

export const ListLandingZonesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type ListLandingZonesInput = typeof ListLandingZonesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ResetEnabledBaselineInput = DisableBaselineInput;

export type ResetEnabledBaselineInput = typeof ResetEnabledBaselineInput.Type;

export const ResetEnabledBaselineResponseContent =
  DeleteLandingZoneResponseContent;

export type ResetEnabledBaselineResponseContent =
  typeof ResetEnabledBaselineResponseContent.Type;

export const ResetEnabledControlInput = GetEnabledControlInput;

export type ResetEnabledControlInput = typeof ResetEnabledControlInput.Type;

export const ResetEnabledControlResponseContent =
  DeleteLandingZoneResponseContent;

export type ResetEnabledControlResponseContent =
  typeof ResetEnabledControlResponseContent.Type;

export const ResetLandingZoneInput = DeleteLandingZoneInput;

export type ResetLandingZoneInput = typeof ResetLandingZoneInput.Type;

export const ResetLandingZoneResponseContent = DeleteLandingZoneResponseContent;

export type ResetLandingZoneResponseContent =
  typeof ResetLandingZoneResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateEnabledBaselineResponseContent =
  DeleteLandingZoneResponseContent;

export type UpdateEnabledBaselineResponseContent =
  typeof UpdateEnabledBaselineResponseContent.Type;

export const UpdateEnabledControlResponseContent =
  DeleteLandingZoneResponseContent;

export type UpdateEnabledControlResponseContent =
  typeof UpdateEnabledControlResponseContent.Type;

export const UpdateLandingZoneResponseContent =
  DeleteLandingZoneResponseContent;

export type UpdateLandingZoneResponseContent =
  typeof UpdateLandingZoneResponseContent.Type;

export const RemediationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RemediationType" }),
);

export type RemediationType = typeof RemediationType.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const EnabledBaselineParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    value: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "EnabledBaselineParameter" }),
);

export type EnabledBaselineParameter = typeof EnabledBaselineParameter.Type;

export const EnabledControlParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    value: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "EnabledControlParameter" }),
);

export type EnabledControlParameter = typeof EnabledControlParameter.Type;

export const BaselineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BaselineSummary" }),
);

export type BaselineSummary = typeof BaselineSummary.Type;

export const LandingZoneSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "LandingZoneSummary" }),
);

export type LandingZoneSummary = typeof LandingZoneSummary.Type;

export const BaselineOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BaselineOperationType" }),
);

export type BaselineOperationType = typeof BaselineOperationType.Type;

export const BaselineOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BaselineOperationStatus" }),
);

export type BaselineOperationStatus = typeof BaselineOperationStatus.Type;

export const ControlOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlOperationType" }),
);

export type ControlOperationType = typeof ControlOperationType.Type;

export const ControlOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlOperationStatus" }),
);

export type ControlOperationStatus = typeof ControlOperationStatus.Type;

export const EnabledBaselineParameterSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      key: Schema_String,
      value: Schema_Json.annotate({ expected: "JSON value" }),
    }).annotate({ identifier: "EnabledBaselineParameterSummary" }),
);

export type EnabledBaselineParameterSummary =
  typeof EnabledBaselineParameterSummary.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const EnabledControlParameterSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      key: Schema_String,
      value: Schema_Json.annotate({ expected: "JSON value" }),
    }).annotate({ identifier: "EnabledControlParameterSummary" }),
);

export type EnabledControlParameterSummary =
  typeof EnabledControlParameterSummary.Type;

export const LandingZoneStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LandingZoneStatus" }),
);

export type LandingZoneStatus = typeof LandingZoneStatus.Type;

export const LandingZoneOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LandingZoneOperationType" }),
);

export type LandingZoneOperationType = typeof LandingZoneOperationType.Type;

export const LandingZoneOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LandingZoneOperationStatus" }),
);

export type LandingZoneOperationStatus = typeof LandingZoneOperationStatus.Type;

export const EnablementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnablementStatus" }),
);

export type EnablementStatus = typeof EnablementStatus.Type;

export const EnabledBaselineDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnabledBaselineDriftStatus" }),
);

export type EnabledBaselineDriftStatus = typeof EnabledBaselineDriftStatus.Type;

export const DriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DriftStatus" }),
);

export type DriftStatus = typeof DriftStatus.Type;

export const LandingZoneDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LandingZoneDriftStatus" }),
);

export type LandingZoneDriftStatus = typeof LandingZoneDriftStatus.Type;

export const UpdateLandingZoneInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    remediationTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RemediationType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    landingZoneIdentifier: Schema_String,
    manifest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }),
);

export type UpdateLandingZoneInput = typeof UpdateLandingZoneInput.Type;

export const CreateLandingZoneInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    remediationTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RemediationType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    manifest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }),
);

export type CreateLandingZoneInput = typeof CreateLandingZoneInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const EnableBaselineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baselineVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EnabledBaselineParameter)),
    ),
    baselineIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    targetIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type EnableBaselineInput = typeof EnableBaselineInput.Type;

export const UpdateEnabledBaselineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baselineVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_4,
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EnabledBaselineParameter)),
    ),
    enabledBaselineIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type UpdateEnabledBaselineInput = typeof UpdateEnabledBaselineInput.Type;

export const EnableControlInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    targetIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EnabledControlParameter)),
    ),
  }),
);

export type EnableControlInput = typeof EnableControlInput.Type;

export const UpdateEnabledControlInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parameters: Schema_Array(EnabledControlParameter),
    enabledControlIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type UpdateEnabledControlInput = typeof UpdateEnabledControlInput.Type;

export const ListBaselinesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      baselines: Schema_Array(BaselineSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListBaselinesResponseContent =
  typeof ListBaselinesResponseContent.Type;

export const ListLandingZonesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      landingZones: Schema_Array(LandingZoneSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListLandingZonesResponseContent =
  typeof ListLandingZonesResponseContent.Type;

export const BaselineOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    operationType: Schema_optionalKey(
      optionalRestJsonMember(BaselineOperationType),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(BaselineOperationStatus)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BaselineOperation" }),
);

export type BaselineOperation = typeof BaselineOperation.Type;

export const ControlOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operationType: Schema_optionalKey(
      optionalRestJsonMember(ControlOperationType),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ControlOperationStatus)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    controlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    targetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    enabledControlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ControlOperation" }),
);

export type ControlOperation = typeof ControlOperation.Type;

export const ControlOperationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    targetIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    enabledControlIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlOperationStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    controlOperationTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlOperationType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ControlOperationFilter" }),
);

export type ControlOperationFilter = typeof ControlOperationFilter.Type;

export const ControlOperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operationType: Schema_optionalKey(
      optionalRestJsonMember(ControlOperationType),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ControlOperationStatus)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    controlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    targetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    enabledControlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ControlOperationSummary" }),
);

export type ControlOperationSummary = typeof ControlOperationSummary.Type;

export const LandingZoneOperationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operationType: Schema_optionalKey(
      optionalRestJsonMember(LandingZoneOperationType),
    ),
    operationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(LandingZoneOperationStatus),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LandingZoneOperationDetail" }),
);

export type LandingZoneOperationDetail = typeof LandingZoneOperationDetail.Type;

export const LandingZoneOperationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    types: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LandingZoneOperationType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LandingZoneOperationStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "LandingZoneOperationFilter" }),
);

export type LandingZoneOperationFilter = typeof LandingZoneOperationFilter.Type;

export const LandingZoneOperationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      operationType: Schema_optionalKey(
        optionalRestJsonMember(LandingZoneOperationType),
      ),
      operationIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(LandingZoneOperationStatus),
      ),
    }).annotate({ identifier: "LandingZoneOperationSummary" }),
);

export type LandingZoneOperationSummary =
  typeof LandingZoneOperationSummary.Type;

export const EnablementStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(EnablementStatus)),
    lastOperationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "EnablementStatusSummary" }),
);

export type EnablementStatusSummary = typeof EnablementStatusSummary.Type;

export const EnabledBaselineFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    baselineIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    parentIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnablementStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    inheritanceDriftStatuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnabledBaselineDriftStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "EnabledBaselineFilter" }),
);

export type EnabledBaselineFilter = typeof EnabledBaselineFilter.Type;

export const EnabledBaselineInheritanceDrift = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(EnabledBaselineDriftStatus),
      ),
    }).annotate({ identifier: "EnabledBaselineInheritanceDrift" }),
);

export type EnabledBaselineInheritanceDrift =
  typeof EnabledBaselineInheritanceDrift.Type;

export const EnabledControlFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    controlIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EnablementStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    driftStatuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DriftStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    parentIdentifiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    inheritanceDriftStatuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DriftStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    resourceDriftStatuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DriftStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "EnabledControlFilter" }),
);

export type EnabledControlFilter = typeof EnabledControlFilter.Type;

export const EnabledControlInheritanceDrift = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(DriftStatus)),
    }).annotate({ identifier: "EnabledControlInheritanceDrift" }),
);

export type EnabledControlInheritanceDrift =
  typeof EnabledControlInheritanceDrift.Type;

export const EnabledControlResourceDrift = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(DriftStatus)),
    }).annotate({ identifier: "EnabledControlResourceDrift" }),
);

export type EnabledControlResourceDrift =
  typeof EnabledControlResourceDrift.Type;

export const LandingZoneDriftStatusSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(LandingZoneDriftStatus),
      ),
    }).annotate({ identifier: "LandingZoneDriftStatusSummary" }),
);

export type LandingZoneDriftStatusSummary =
  typeof LandingZoneDriftStatusSummary.Type;

export const GetBaselineOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      baselineOperation: BaselineOperation,
    }),
  );

export type GetBaselineOperationResponseContent =
  typeof GetBaselineOperationResponseContent.Type;

export const GetControlOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlOperation: ControlOperation,
    }),
  );

export type GetControlOperationResponseContent =
  typeof GetControlOperationResponseContent.Type;

export const ListControlOperationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(optionalRestJsonMember(ControlOperationFilter)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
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

export type ListControlOperationsInput = typeof ListControlOperationsInput.Type;

export const ListControlOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      controlOperations: Schema_Array(ControlOperationSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type ListControlOperationsResponseContent =
  typeof ListControlOperationsResponseContent.Type;

export const GetLandingZoneOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      operationDetails: LandingZoneOperationDetail,
    }),
  );

export type GetLandingZoneOperationResponseContent =
  typeof GetLandingZoneOperationResponseContent.Type;

export const ListLandingZoneOperationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filter: Schema_optionalKey(
        optionalRestJsonMember(LandingZoneOperationFilter),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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

export type ListLandingZoneOperationsInput =
  typeof ListLandingZoneOperationsInput.Type;

export const ListLandingZoneOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      landingZoneOperations: Schema_Array(LandingZoneOperationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLandingZoneOperationsResponseContent =
  typeof ListLandingZoneOperationsResponseContent.Type;

export const ListEnabledBaselinesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filter: Schema_optionalKey(optionalRestJsonMember(EnabledBaselineFilter)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    includeChildren: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListEnabledBaselinesInput = typeof ListEnabledBaselinesInput.Type;

export const EnabledBaselineDriftTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inheritance: Schema_optionalKey(
      optionalRestJsonMember(EnabledBaselineInheritanceDrift),
    ),
  }).annotate({ identifier: "EnabledBaselineDriftTypes" }),
);

export type EnabledBaselineDriftTypes = typeof EnabledBaselineDriftTypes.Type;

export const ListEnabledControlsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(EnabledControlFilter)),
    includeChildren: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListEnabledControlsInput = typeof ListEnabledControlsInput.Type;

export const EnabledControlDriftTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inheritance: Schema_optionalKey(
      optionalRestJsonMember(EnabledControlInheritanceDrift),
    ),
    resource: Schema_optionalKey(
      optionalRestJsonMember(EnabledControlResourceDrift),
    ),
  }).annotate({ identifier: "EnabledControlDriftTypes" }),
);

export type EnabledControlDriftTypes = typeof EnabledControlDriftTypes.Type;

export const LandingZoneDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    remediationTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RemediationType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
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
    status: Schema_optionalKey(optionalRestJsonMember(LandingZoneStatus)),
    latestAvailableVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(10),
          schemaPattern,
        ),
      ),
    ),
    driftStatus: Schema_optionalKey(
      optionalRestJsonMember(LandingZoneDriftStatusSummary),
    ),
    manifest: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "LandingZoneDetail" }),
);

export type LandingZoneDetail = typeof LandingZoneDetail.Type;

export const EnabledBaselineDriftStatusSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      types: Schema_optionalKey(
        optionalRestJsonMember(EnabledBaselineDriftTypes),
      ),
    }).annotate({ identifier: "EnabledBaselineDriftStatusSummary" }),
  );

export type EnabledBaselineDriftStatusSummary =
  typeof EnabledBaselineDriftStatusSummary.Type;

export const DriftStatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    driftStatus: Schema_optionalKey(optionalRestJsonMember(DriftStatus)),
    types: Schema_optionalKey(optionalRestJsonMember(EnabledControlDriftTypes)),
  }).annotate({ identifier: "DriftStatusSummary" }),
);

export type DriftStatusSummary = typeof DriftStatusSummary.Type;

export const GetLandingZoneResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      landingZone: LandingZoneDetail,
    }),
);

export type GetLandingZoneResponseContent =
  typeof GetLandingZoneResponseContent.Type;

export const EnabledBaselineDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    baselineIdentifier: Schema_String,
    baselineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    driftStatusSummary: Schema_optionalKey(
      optionalRestJsonMember(EnabledBaselineDriftStatusSummary),
    ),
    targetIdentifier: Schema_String,
    parentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    statusSummary: EnablementStatusSummary,
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EnabledBaselineParameterSummary)),
    ),
  }).annotate({ identifier: "EnabledBaselineDetails" }),
);

export type EnabledBaselineDetails = typeof EnabledBaselineDetails.Type;

export const EnabledBaselineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    baselineIdentifier: Schema_String,
    baselineVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    driftStatusSummary: Schema_optionalKey(
      optionalRestJsonMember(EnabledBaselineDriftStatusSummary),
    ),
    targetIdentifier: Schema_String,
    parentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    statusSummary: EnablementStatusSummary,
  }).annotate({ identifier: "EnabledBaselineSummary" }),
);

export type EnabledBaselineSummary = typeof EnabledBaselineSummary.Type;

export const EnabledControlDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    controlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    targetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    statusSummary: Schema_optionalKey(
      optionalRestJsonMember(EnablementStatusSummary),
    ),
    driftStatusSummary: Schema_optionalKey(
      optionalRestJsonMember(DriftStatusSummary),
    ),
    parentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    targetRegions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Region)),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EnabledControlParameterSummary)),
    ),
  }).annotate({ identifier: "EnabledControlDetails" }),
);

export type EnabledControlDetails = typeof EnabledControlDetails.Type;

export const EnabledControlSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    controlIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    targetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    statusSummary: Schema_optionalKey(
      optionalRestJsonMember(EnablementStatusSummary),
    ),
    driftStatusSummary: Schema_optionalKey(
      optionalRestJsonMember(DriftStatusSummary),
    ),
    parentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EnabledControlSummary" }),
);

export type EnabledControlSummary = typeof EnabledControlSummary.Type;

export const GetEnabledBaselineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabledBaselineDetails: Schema_optionalKey(
        optionalRestJsonMember(EnabledBaselineDetails),
      ),
    }),
  );

export type GetEnabledBaselineResponseContent =
  typeof GetEnabledBaselineResponseContent.Type;

export const ListEnabledBaselinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabledBaselines: Schema_Array(EnabledBaselineSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type ListEnabledBaselinesResponseContent =
  typeof ListEnabledBaselinesResponseContent.Type;

export const GetEnabledControlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabledControlDetails: EnabledControlDetails,
    }),
  );

export type GetEnabledControlResponseContent =
  typeof GetEnabledControlResponseContent.Type;

export const ListEnabledControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      enabledControls: Schema_Array(EnabledControlSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEnabledControlsResponseContent =
  typeof ListEnabledControlsResponseContent.Type;
