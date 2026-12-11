// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):backup-gateway(:[a-zA-Z-0-9]+){3}\\/[a-zA-Z-0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role\\/(\\S+)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)\\/(\\S+)$)|(^alias\\/(\\S+)$)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^arn:(aws|aws-cn|aws-us-gov):logs:([a-zA-Z0-9-]+):([0-9]+):log-group:[a-zA-Z0-9_\\-\\/\\.]+:\\*$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_String,
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ConflictException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const AccessDeniedException = ConflictException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const GatewayArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(50),
    Schema_isMaxCodePoints(180),
    schemaPattern.annotate({ identifier: "GatewayArn" }),
  ),
);

export type GatewayArn = typeof GatewayArn.Type;

export const ServerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(50),
    Schema_isMaxCodePoints(500),
    schemaPattern.annotate({ identifier: "ServerArn" }),
  ),
);

export type ServerArn = typeof ServerArn.Type;

export const ActivationKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "ActivationKey" }),
  ),
);

export type ActivationKey = typeof ActivationKey.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("BACKUP_VM").annotate({ identifier: "GatewayType" }),
);

export type GatewayType = typeof GatewayType.Type;

export const BandwidthRateLimitInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AverageUploadRateLimitInBitsPerSec: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(51200).annotate({
          expected: "a value greater than or equal to 51200",
        }),
        Schema_isLessThanOrEqualTo(8000000000000).annotate({
          expected: "a value less than or equal to 8000000000000",
        }),
      ),
    ),
    StartHourOfDay: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    EndHourOfDay: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    StartMinuteOfHour: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
    EndMinuteOfHour: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
    DaysOfWeek: Schema_Array(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(7)),
  }).annotate({ identifier: "BandwidthRateLimitInterval" }),
);

export type BandwidthRateLimitInterval = typeof BandwidthRateLimitInterval.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(50),
    Schema_isMaxCodePoints(500),
    schemaPattern.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "Host" }),
  ),
);

export type Host = typeof Host.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_6.annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_7.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(50),
    Schema_isMaxCodePoints(500),
    schemaPattern_8.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern_5.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const LogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "LogGroupArn" }),
  ),
);

export type LogGroupArn = typeof LogGroupArn.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const HypervisorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "HypervisorId" }),
  ),
);

export type HypervisorId = typeof HypervisorId.Type;

export const MaintenanceStartTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DayOfMonth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
    ),
    DayOfWeek: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(6).annotate({
          expected: "a value less than or equal to 6",
        }),
      ),
    ),
    HourOfDay: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(23).annotate({
        expected: "a value less than or equal to 23",
      }),
    ),
    MinuteOfHour: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(59).annotate({
        expected: "a value less than or equal to 59",
      }),
    ),
  }).annotate({ identifier: "MaintenanceStartTime" }),
);

export type MaintenanceStartTime = typeof MaintenanceStartTime.Type;

export const VpcEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "VpcEndpoint" }),
  ),
);

export type VpcEndpoint = typeof VpcEndpoint.Type;

export const HypervisorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ONLINE"),
    Schema_Literal("OFFLINE"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "HypervisorState" }),
);

export type HypervisorState = typeof HypervisorState.Type;

export const SyncMetadataStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("FAILED"),
    Schema_Literal("PARTIALLY_FAILED"),
    Schema_Literal("SUCCEEDED"),
  ]).annotate({ identifier: "SyncMetadataStatus" }),
);

export type SyncMetadataStatus = typeof SyncMetadataStatus.Type;

export const VmwareCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80).annotate({ identifier: "VmwareCategory" }),
  ),
);

export type VmwareCategory = typeof VmwareCategory.Type;

export const VmwareTagName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80).annotate({ identifier: "VmwareTagName" }),
  ),
);

export type VmwareTagName = typeof VmwareTagName.Type;

export const Path = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_12.annotate({ identifier: "Path" }),
  ),
);

export type Path = typeof Path.Type;

export const AssociateGatewayToServerOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GatewayArn: Schema_optionalKey(GatewayArn),
    }),
);

export type AssociateGatewayToServerOutput =
  typeof AssociateGatewayToServerOutput.Type;

export const CreateGatewayOutput = AssociateGatewayToServerOutput;

export type CreateGatewayOutput = typeof CreateGatewayOutput.Type;

export const DeleteGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayArn: GatewayArn,
  }),
);

export type DeleteGatewayInput = typeof DeleteGatewayInput.Type;

export const DeleteGatewayOutput = AssociateGatewayToServerOutput;

export type DeleteGatewayOutput = typeof DeleteGatewayOutput.Type;

export const DisassociateGatewayFromServerInput = DeleteGatewayInput;

export type DisassociateGatewayFromServerInput =
  typeof DisassociateGatewayFromServerInput.Type;

export const DisassociateGatewayFromServerOutput =
  AssociateGatewayToServerOutput;

export type DisassociateGatewayFromServerOutput =
  typeof DisassociateGatewayFromServerOutput.Type;

export const GetBandwidthRateLimitScheduleInput = DeleteGatewayInput;

export type GetBandwidthRateLimitScheduleInput =
  typeof GetBandwidthRateLimitScheduleInput.Type;

export const GetGatewayInput = DeleteGatewayInput;

export type GetGatewayInput = typeof GetGatewayInput.Type;

export const PutBandwidthRateLimitScheduleOutput =
  AssociateGatewayToServerOutput;

export type PutBandwidthRateLimitScheduleOutput =
  typeof PutBandwidthRateLimitScheduleOutput.Type;

export const PutMaintenanceStartTimeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GatewayArn: GatewayArn,
      HourOfDay: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
      MinuteOfHour: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(59).annotate({
          expected: "a value less than or equal to 59",
        }),
      ),
      DayOfWeek: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
      DayOfMonth: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(31).annotate({
            expected: "a value less than or equal to 31",
          }),
        ),
      ),
    }),
);

export type PutMaintenanceStartTimeInput =
  typeof PutMaintenanceStartTimeInput.Type;

export const PutMaintenanceStartTimeOutput = AssociateGatewayToServerOutput;

export type PutMaintenanceStartTimeOutput =
  typeof PutMaintenanceStartTimeOutput.Type;

export const UpdateGatewayInformationOutput = AssociateGatewayToServerOutput;

export type UpdateGatewayInformationOutput =
  typeof UpdateGatewayInformationOutput.Type;

export const UpdateGatewaySoftwareNowInput = DeleteGatewayInput;

export type UpdateGatewaySoftwareNowInput =
  typeof UpdateGatewaySoftwareNowInput.Type;

export const UpdateGatewaySoftwareNowOutput = AssociateGatewayToServerOutput;

export type UpdateGatewaySoftwareNowOutput =
  typeof UpdateGatewaySoftwareNowOutput.Type;

export const AssociateGatewayToServerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GatewayArn: GatewayArn,
      ServerArn: ServerArn,
    }),
);

export type AssociateGatewayToServerInput =
  typeof AssociateGatewayToServerInput.Type;

export const DeleteHypervisorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HypervisorArn: ServerArn,
  }),
);

export type DeleteHypervisorInput = typeof DeleteHypervisorInput.Type;

export const DeleteHypervisorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HypervisorArn: Schema_optionalKey(ServerArn),
  }),
);

export type DeleteHypervisorOutput = typeof DeleteHypervisorOutput.Type;

export const GetHypervisorInput = DeleteHypervisorInput;

export type GetHypervisorInput = typeof GetHypervisorInput.Type;

export const GetHypervisorPropertyMappingsInput = DeleteHypervisorInput;

export type GetHypervisorPropertyMappingsInput =
  typeof GetHypervisorPropertyMappingsInput.Type;

export const ImportHypervisorConfigurationOutput = DeleteHypervisorOutput;

export type ImportHypervisorConfigurationOutput =
  typeof ImportHypervisorConfigurationOutput.Type;

export const PutHypervisorPropertyMappingsOutput = DeleteHypervisorOutput;

export type PutHypervisorPropertyMappingsOutput =
  typeof PutHypervisorPropertyMappingsOutput.Type;

export const StartVirtualMachinesMetadataSyncInput = DeleteHypervisorInput;

export type StartVirtualMachinesMetadataSyncInput =
  typeof StartVirtualMachinesMetadataSyncInput.Type;

export const StartVirtualMachinesMetadataSyncOutput = DeleteHypervisorOutput;

export type StartVirtualMachinesMetadataSyncOutput =
  typeof StartVirtualMachinesMetadataSyncOutput.Type;

export const UpdateHypervisorOutput = DeleteHypervisorOutput;

export type UpdateHypervisorOutput = typeof UpdateHypervisorOutput.Type;

export const UpdateGatewayInformationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GatewayArn: GatewayArn,
      GatewayDisplayName: Schema_optionalKey(Name),
    }),
);

export type UpdateGatewayInformationInput =
  typeof UpdateGatewayInformationInput.Type;

export const GetBandwidthRateLimitScheduleOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GatewayArn: Schema_optionalKey(GatewayArn),
      BandwidthRateLimitIntervals: Schema_optionalKey(
        Schema_Array(BandwidthRateLimitInterval).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    }),
  );

export type GetBandwidthRateLimitScheduleOutput =
  typeof GetBandwidthRateLimitScheduleOutput.Type;

export const PutBandwidthRateLimitScheduleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GatewayArn: GatewayArn,
      BandwidthRateLimitIntervals: Schema_Array(
        BandwidthRateLimitInterval,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
    }),
  );

export type PutBandwidthRateLimitScheduleInput =
  typeof PutBandwidthRateLimitScheduleInput.Type;

export const GetVirtualMachineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
  }),
);

export type GetVirtualMachineInput = typeof GetVirtualMachineInput.Type;

export const ListTagsForResourceInput = GetVirtualMachineInput;

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const TagResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_optionalKey(ResourceArn),
  }),
);

export type TagResourceOutput = typeof TagResourceOutput.Type;

export const UntagResourceOutput = TagResourceOutput;

export type UntagResourceOutput = typeof UntagResourceOutput.Type;

export const TestHypervisorConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GatewayArn: GatewayArn,
      Host: Host,
      Username: Schema_optionalKey(Username),
      Password: Schema_optionalKey(Password),
    }),
  );

export type TestHypervisorConfigurationInput =
  typeof TestHypervisorConfigurationInput.Type;

export const ListGatewaysInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListGatewaysInput = typeof ListGatewaysInput.Type;

export const ListHypervisorsInput = ListGatewaysInput;

export type ListHypervisorsInput = typeof ListHypervisorsInput.Type;

export const ListVirtualMachinesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HypervisorArn: Schema_optionalKey(ServerArn),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListVirtualMachinesInput = typeof ListVirtualMachinesInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceArn,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateHypervisorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HypervisorArn: ServerArn,
    Host: Schema_optionalKey(Host),
    Username: Schema_optionalKey(Username),
    Password: Schema_optionalKey(Password),
    Name: Schema_optionalKey(Name),
    LogGroupArn: Schema_optionalKey(LogGroupArn),
  }),
);

export type UpdateHypervisorInput = typeof UpdateHypervisorInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Gateway = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayArn: Schema_optionalKey(GatewayArn),
    GatewayDisplayName: Schema_optionalKey(Name),
    GatewayType: Schema_optionalKey(GatewayType),
    HypervisorId: Schema_optionalKey(HypervisorId),
    LastSeenTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Gateway" }),
);

export type Gateway = typeof Gateway.Type;

export const GatewayDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GatewayArn: Schema_optionalKey(GatewayArn),
    GatewayDisplayName: Schema_optionalKey(Name),
    GatewayType: Schema_optionalKey(GatewayType),
    HypervisorId: Schema_optionalKey(HypervisorId),
    LastSeenTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaintenanceStartTime: Schema_optionalKey(MaintenanceStartTime),
    NextUpdateAvailabilityTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VpcEndpoint: Schema_optionalKey(VpcEndpoint),
    DeprecationDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SoftwareVersion: Schema_optionalKey(Name),
  }).annotate({ identifier: "GatewayDetails" }),
);

export type GatewayDetails = typeof GatewayDetails.Type;

export const Hypervisor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_optionalKey(Host),
    HypervisorArn: Schema_optionalKey(ServerArn),
    KmsKeyArn: Schema_optionalKey(KmsKeyArn),
    Name: Schema_optionalKey(Name),
    State: Schema_optionalKey(HypervisorState),
  }).annotate({ identifier: "Hypervisor" }),
);

export type Hypervisor = typeof Hypervisor.Type;

export const HypervisorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_optionalKey(Host),
    HypervisorArn: Schema_optionalKey(ServerArn),
    KmsKeyArn: Schema_optionalKey(KmsKeyArn),
    Name: Schema_optionalKey(Name),
    LogGroupArn: Schema_optionalKey(LogGroupArn),
    State: Schema_optionalKey(HypervisorState),
    LastSuccessfulMetadataSyncTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestMetadataSyncStatusMessage: Schema_optionalKey(Schema_String),
    LatestMetadataSyncStatus: Schema_optionalKey(SyncMetadataStatus),
  }).annotate({ identifier: "HypervisorDetails" }),
);

export type HypervisorDetails = typeof HypervisorDetails.Type;

export const VmwareToAwsTagMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VmwareCategory: VmwareCategory,
    VmwareTagName: VmwareTagName,
    AwsTagKey: TagKey,
    AwsTagValue: TagValue,
  }).annotate({ identifier: "VmwareToAwsTagMapping" }),
);

export type VmwareToAwsTagMapping = typeof VmwareToAwsTagMapping.Type;

export const VmwareTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VmwareCategory: Schema_optionalKey(VmwareCategory),
    VmwareTagName: Schema_optionalKey(VmwareTagName),
    VmwareTagDescription: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "VmwareTag" }),
);

export type VmwareTag = typeof VmwareTag.Type;

export const VirtualMachine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostName: Schema_optionalKey(Name),
    HypervisorId: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Name),
    Path: Schema_optionalKey(Path),
    ResourceArn: Schema_optionalKey(ResourceArn),
    LastBackupDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VirtualMachine" }),
);

export type VirtualMachine = typeof VirtualMachine.Type;

export const CreateGatewayInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActivationKey: ActivationKey,
    GatewayDisplayName: Name,
    GatewayType: GatewayType,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateGatewayInput = typeof CreateGatewayInput.Type;

export const ImportHypervisorConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Name,
      Host: Host,
      Username: Schema_optionalKey(Username),
      Password: Schema_optionalKey(Password),
      KmsKeyArn: Schema_optionalKey(KmsKeyArn),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type ImportHypervisorConfigurationInput =
  typeof ImportHypervisorConfigurationInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(ResourceArn),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceArn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListGatewaysOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Gateways: Schema_optionalKey(Schema_Array(Gateway)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListGatewaysOutput = typeof ListGatewaysOutput.Type;

export const GetGatewayOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Gateway: Schema_optionalKey(GatewayDetails),
  }),
);

export type GetGatewayOutput = typeof GetGatewayOutput.Type;

export const ListHypervisorsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hypervisors: Schema_optionalKey(Schema_Array(Hypervisor)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListHypervisorsOutput = typeof ListHypervisorsOutput.Type;

export const GetHypervisorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hypervisor: Schema_optionalKey(HypervisorDetails),
  }),
);

export type GetHypervisorOutput = typeof GetHypervisorOutput.Type;

export const GetHypervisorPropertyMappingsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HypervisorArn: Schema_optionalKey(ServerArn),
      VmwareToAwsTagMappings: Schema_optionalKey(
        Schema_Array(VmwareToAwsTagMapping),
      ),
      IamRoleArn: Schema_optionalKey(IamRoleArn),
    }),
  );

export type GetHypervisorPropertyMappingsOutput =
  typeof GetHypervisorPropertyMappingsOutput.Type;

export const PutHypervisorPropertyMappingsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HypervisorArn: ServerArn,
      VmwareToAwsTagMappings: Schema_Array(VmwareToAwsTagMapping),
      IamRoleArn: IamRoleArn,
    }),
  );

export type PutHypervisorPropertyMappingsInput =
  typeof PutHypervisorPropertyMappingsInput.Type;

export const VirtualMachineDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostName: Schema_optionalKey(Name),
    HypervisorId: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Name),
    Path: Schema_optionalKey(Path),
    ResourceArn: Schema_optionalKey(ResourceArn),
    LastBackupDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VmwareTags: Schema_optionalKey(Schema_Array(VmwareTag)),
  }).annotate({ identifier: "VirtualMachineDetails" }),
);

export type VirtualMachineDetails = typeof VirtualMachineDetails.Type;

export const ListVirtualMachinesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VirtualMachines: Schema_optionalKey(Schema_Array(VirtualMachine)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListVirtualMachinesOutput = typeof ListVirtualMachinesOutput.Type;

export const GetVirtualMachineOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VirtualMachine: Schema_optionalKey(VirtualMachineDetails),
  }),
);

export type GetVirtualMachineOutput = typeof GetVirtualMachineOutput.Type;
