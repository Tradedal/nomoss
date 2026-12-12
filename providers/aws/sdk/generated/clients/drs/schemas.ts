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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sn-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:drs:[a-z0-9-]+:[0-9]{12}:[a-zA-Z0-9_/.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:[0-9a-zA-Z_-]+:){3}([0-9]{12,}):source-server\\/(s-[0-9a-zA-Z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.{16,2044}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[0-9]{12,}", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(us(-gov)?|ap|ca|cn|eu|eusc|sa|af|me|mx|il)-([a-z]{2}-)?(central|north|(north(?:east|west))|south|south(?:east|west)|east|west)-[0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^drsjob-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(s-[0-9a-zA-Z]{17}$|lct-[0-9a-zA-Z]{17})$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^lct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9]{1,5}.[0-9]{1,5}.[0-9]{1,5}(.[0-9]{4}.[0-9]{3}.[0-9]{4})?$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9-/:])+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 /_-]*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\$DEFAULT|\\$LATEST|[0-9]+)$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z ():/.,'-_#*;\\n]*$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?Z$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(us(-gov)?|ap|ca|cn|eu|eusc|sa|af|me|mx|il)-([a-z]{2}-)?(central|north|(north(?:east|west))|south|south(?:east|west)|east|west)-[0-9][a-z]$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pit-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^snap-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9])+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9.-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vol-([0-9a-fA-F]{8}|[0-9a-fA-F]{17})$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z ():/.,'-_#*;]*$", "u")),
);

export const AssociateSourceNetworkStackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceNetworkID: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(20),
        schemaPattern,
      ),
      cfnStackName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    }),
  );

export type AssociateSourceNetworkStackRequest =
  typeof AssociateSourceNetworkStackRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(65536),
    ),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      code: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      resourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      resourceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      serviceCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      quotaCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(65536),
    ),
    serviceCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    quotaCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const UninitializedAccountException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      code: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }),
);

export type UninitializedAccountException =
  typeof UninitializedAccountException.Type;

export const CancelRecoveryPlanExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type CancelRecoveryPlanExecutionRequest =
  typeof CancelRecoveryPlanExecutionRequest.Type;

export const AccessDeniedException = UninitializedAccountException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const CreateSourceNetworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceNetworkID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateSourceNetworkResponseContent =
  typeof CreateSourceNetworkResponseContent.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_13,
    ),
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteLaunchActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String.check(schemaPattern_14),
    actionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_15,
    ),
  }),
);

export type DeleteLaunchActionRequest = typeof DeleteLaunchActionRequest.Type;

export const DeleteLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_16,
      ),
    }),
  );

export type DeleteLaunchConfigurationTemplateRequest =
  typeof DeleteLaunchConfigurationTemplateRequest.Type;

export const DeleteRecoveryInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryInstanceID: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(19),
        schemaPattern_17,
      ),
    }),
);

export type DeleteRecoveryInstanceRequest =
  typeof DeleteRecoveryInstanceRequest.Type;

export const DeleteRecoveryPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
  }),
);

export type DeleteRecoveryPlanRequest = typeof DeleteRecoveryPlanRequest.Type;

export const DeleteRecoveryPlanResponseContent = DeleteRecoveryPlanRequest;

export type DeleteRecoveryPlanResponseContent =
  typeof DeleteRecoveryPlanResponseContent.Type;

export const DeleteRecoveryPlanExecutionRequest =
  CancelRecoveryPlanExecutionRequest;

export type DeleteRecoveryPlanExecutionRequest =
  typeof DeleteRecoveryPlanExecutionRequest.Type;

export const DeleteRecoveryPlanExecutionResponseContent =
  CancelRecoveryPlanExecutionRequest;

export type DeleteRecoveryPlanExecutionResponseContent =
  typeof DeleteRecoveryPlanExecutionResponseContent.Type;

export const DeleteRecoveryPlanStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPlanStepArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
);

export type DeleteRecoveryPlanStepRequest =
  typeof DeleteRecoveryPlanStepRequest.Type;

export const DeleteRecoveryPlanStepResponseContent =
  DeleteRecoveryPlanStepRequest;

export type DeleteRecoveryPlanStepResponseContent =
  typeof DeleteRecoveryPlanStepResponseContent.Type;

export const DeleteReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_9,
      ),
    }),
  );

export type DeleteReplicationConfigurationTemplateRequest =
  typeof DeleteReplicationConfigurationTemplateRequest.Type;

export const DeleteSourceNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceNetworkID: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(20),
      schemaPattern,
    ),
  }),
);

export type DeleteSourceNetworkRequest = typeof DeleteSourceNetworkRequest.Type;

export const DeleteSourceServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(19),
      schemaPattern_18,
    ),
  }),
);

export type DeleteSourceServerRequest = typeof DeleteSourceServerRequest.Type;

export const DescribeJobLogItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_13,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type DescribeJobLogItemsRequest = typeof DescribeJobLogItemsRequest.Type;

export const DescribeLaunchConfigurationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplateIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(21),
              Schema_isMaxCodePoints(21),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeLaunchConfigurationTemplatesRequest =
  typeof DescribeLaunchConfigurationTemplatesRequest.Type;

export const DescribeReplicationConfigurationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationConfigurationTemplateIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(21),
              Schema_isMaxCodePoints(21),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeReplicationConfigurationTemplatesRequest =
  typeof DescribeReplicationConfigurationTemplatesRequest.Type;

export const DisconnectRecoveryInstanceRequest = DeleteRecoveryInstanceRequest;

export type DisconnectRecoveryInstanceRequest =
  typeof DisconnectRecoveryInstanceRequest.Type;

export const DisconnectSourceServerRequest = DeleteSourceServerRequest;

export type DisconnectSourceServerRequest =
  typeof DisconnectSourceServerRequest.Type;

export const ExportSourceNetworkCfnTemplateRequest = DeleteSourceNetworkRequest;

export type ExportSourceNetworkCfnTemplateRequest =
  typeof ExportSourceNetworkCfnTemplateRequest.Type;

export const ExportSourceNetworkCfnTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3DestinationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }),
  );

export type ExportSourceNetworkCfnTemplateResponseContent =
  typeof ExportSourceNetworkCfnTemplateResponseContent.Type;

export const GetFailbackReplicationConfigurationRequest =
  DeleteRecoveryInstanceRequest;

export type GetFailbackReplicationConfigurationRequest =
  typeof GetFailbackReplicationConfigurationRequest.Type;

export const GetLaunchConfigurationRequest = DeleteSourceServerRequest;

export type GetLaunchConfigurationRequest =
  typeof GetLaunchConfigurationRequest.Type;

export const GetRecoveryPlanRequest = DeleteRecoveryPlanRequest;

export type GetRecoveryPlanRequest = typeof GetRecoveryPlanRequest.Type;

export const GetRecoveryPlanExecutionRequest =
  CancelRecoveryPlanExecutionRequest;

export type GetRecoveryPlanExecutionRequest =
  typeof GetRecoveryPlanExecutionRequest.Type;

export const GetRecoveryPlanExecutionStepRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionStepArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type GetRecoveryPlanExecutionStepRequest =
  typeof GetRecoveryPlanExecutionStepRequest.Type;

export const GetRecoveryPlanStepRequest = DeleteRecoveryPlanStepRequest;

export type GetRecoveryPlanStepRequest = typeof GetRecoveryPlanStepRequest.Type;

export const GetReplicationConfigurationRequest = DeleteSourceServerRequest;

export type GetReplicationConfigurationRequest =
  typeof GetReplicationConfigurationRequest.Type;

export const InitializeServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type InitializeServiceRequest = typeof InitializeServiceRequest.Type;

export const ListExtensibleSourceServersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stagingAccountID: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_11,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExtensibleSourceServersRequest =
  typeof ListExtensibleSourceServersRequest.Type;

export const ListRecoveryPlanStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPlanArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListRecoveryPlanStepsRequest =
  typeof ListRecoveryPlanStepsRequest.Type;

export const ListRecoveryPlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListRecoveryPlansRequest = typeof ListRecoveryPlansRequest.Type;

export const ListStagingAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListStagingAccountsRequest = typeof ListStagingAccountsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ReorderRecoveryPlanStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPlanArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      orderedStepArns: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    }),
);

export type ReorderRecoveryPlanStepsRequest =
  typeof ReorderRecoveryPlanStepsRequest.Type;

export const RetryDataReplicationRequest = DeleteSourceServerRequest;

export type RetryDataReplicationRequest =
  typeof RetryDataReplicationRequest.Type;

export const RetryRecoveryPlanExecutionStepRequest =
  GetRecoveryPlanExecutionStepRequest;

export type RetryRecoveryPlanExecutionStepRequest =
  typeof RetryRecoveryPlanExecutionStepRequest.Type;

export const ReverseReplicationRequest = DeleteRecoveryInstanceRequest;

export type ReverseReplicationRequest = typeof ReverseReplicationRequest.Type;

export const ReverseReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      reversedDirectionSourceServerArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type ReverseReplicationResponseContent =
  typeof ReverseReplicationResponseContent.Type;

export const StartReplicationRequest = DeleteSourceServerRequest;

export type StartReplicationRequest = typeof StartReplicationRequest.Type;

export const StartSourceNetworkReplicationRequest = DeleteSourceNetworkRequest;

export type StartSourceNetworkReplicationRequest =
  typeof StartSourceNetworkReplicationRequest.Type;

export const StopFailbackRequest = DeleteRecoveryInstanceRequest;

export type StopFailbackRequest = typeof StopFailbackRequest.Type;

export const StopReplicationRequest = DeleteSourceServerRequest;

export type StopReplicationRequest = typeof StopReplicationRequest.Type;

export const StopSourceNetworkReplicationRequest = DeleteSourceNetworkRequest;

export type StopSourceNetworkReplicationRequest =
  typeof StopSourceNetworkReplicationRequest.Type;

export const TerminateRecoveryInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryInstanceIDs: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    }),
  );

export type TerminateRecoveryInstancesRequest =
  typeof TerminateRecoveryInstancesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({ format: "password" }),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateRecoveryPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type UpdateRecoveryPlanRequest = typeof UpdateRecoveryPlanRequest.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = typeof TagsMap.Type;

export const LaunchDisposition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchDisposition" }),
);

export type LaunchDisposition = typeof LaunchDisposition.Type;

export const TargetInstanceTypeRightSizingMethod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TargetInstanceTypeRightSizingMethod",
    }),
  );

export type TargetInstanceTypeRightSizingMethod =
  typeof TargetInstanceTypeRightSizingMethod.Type;

export const Licensing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    osByol: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Licensing" }),
);

export type Licensing = typeof Licensing.Type;

export const RecoveryMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecoveryMode" }),
);

export type RecoveryMode = typeof RecoveryMode.Type;

export const ReplicationConfigurationDefaultLargeStagingDiskType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationConfigurationDefaultLargeStagingDiskType",
    }),
  );

export type ReplicationConfigurationDefaultLargeStagingDiskType =
  typeof ReplicationConfigurationDefaultLargeStagingDiskType.Type;

export const ReplicationConfigurationEbsEncryption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationConfigurationEbsEncryption",
    }),
  );

export type ReplicationConfigurationEbsEncryption =
  typeof ReplicationConfigurationEbsEncryption.Type;

export const ReplicationConfigurationDataPlaneRouting =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationConfigurationDataPlaneRouting",
    }),
  );

export type ReplicationConfigurationDataPlaneRouting =
  typeof ReplicationConfigurationDataPlaneRouting.Type;

export const InternetProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InternetProtocol" }),
);

export type InternetProtocol = typeof InternetProtocol.Type;

export const DescribeJobsRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobIDs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_13,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
      ),
    ),
    fromDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    toDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "DescribeJobsRequestFilters" }),
);

export type DescribeJobsRequestFilters = typeof DescribeJobsRequestFilters.Type;

export const DescribeRecoveryInstancesRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryInstanceIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(10),
              Schema_isMaxCodePoints(19),
              schemaPattern_17,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
      sourceServerIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_18,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "DescribeRecoveryInstancesRequestFilters" }),
  );

export type DescribeRecoveryInstancesRequestFilters =
  typeof DescribeRecoveryInstancesRequestFilters.Type;

export const DescribeRecoverySnapshotsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fromDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      toDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "DescribeRecoverySnapshotsRequestFilters" }),
  );

export type DescribeRecoverySnapshotsRequestFilters =
  typeof DescribeRecoverySnapshotsRequestFilters.Type;

export const RecoverySnapshotsOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecoverySnapshotsOrder" }),
);

export type RecoverySnapshotsOrder = typeof RecoverySnapshotsOrder.Type;

export const RecoverySnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    snapshotID: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_27,
    ),
    sourceServerID: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(19),
      schemaPattern_18,
    ),
    expectedTimestamp: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    ebsSnapshots: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_28)),
      ),
    ),
  }).annotate({ identifier: "RecoverySnapshot" }),
);

export type RecoverySnapshot = typeof RecoverySnapshot.Type;

export const DescribeSourceNetworksRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceNetworkIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(20),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
      originAccountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
      originRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "DescribeSourceNetworksRequestFilters" }),
  );

export type DescribeSourceNetworksRequestFilters =
  typeof DescribeSourceNetworksRequestFilters.Type;

export const DescribeSourceServersRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_18,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
      hardwareId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      stagingAccountIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "DescribeSourceServersRequestFilters" }),
  );

export type DescribeSourceServersRequestFilters =
  typeof DescribeSourceServersRequestFilters.Type;

export const LastLaunchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastLaunchResult" }),
);

export type LastLaunchResult = typeof LastLaunchResult.Type;

export const SourceCloudProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    originAccountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    originRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    originAvailabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    sourceOutpostArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceCloudProperties" }),
);

export type SourceCloudProperties = typeof SourceCloudProperties.Type;

export const ReplicationDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationDirection" }),
);

export type ReplicationDirection = typeof ReplicationDirection.Type;

export const LaunchIntoInstanceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      launchIntoEC2InstanceID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ),
      ),
    }).annotate({ identifier: "LaunchIntoInstanceProperties" }),
);

export type LaunchIntoInstanceProperties =
  typeof LaunchIntoInstanceProperties.Type;

export const LaunchActionsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_15,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "LaunchActionsRequestFilters" }),
);

export type LaunchActionsRequestFilters =
  typeof LaunchActionsRequestFilters.Type;

export const RecoveryPlanExecutionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecoveryPlanExecutionStatus" }),
);

export type RecoveryPlanExecutionStatus =
  typeof RecoveryPlanExecutionStatus.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "Account" }),
);

export type Account = typeof Account.Type;

export const LaunchActionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchActionCategory" }),
);

export type LaunchActionCategory = typeof LaunchActionCategory.Type;

export const LaunchActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchActionType" }),
);

export type LaunchActionType = typeof LaunchActionType.Type;

export const StartRecoveryRequestSourceServer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_18,
      ),
      recoverySnapshotID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_27,
          ),
        ),
      ),
    }).annotate({ identifier: "StartRecoveryRequestSourceServer" }),
  );

export type StartRecoveryRequestSourceServer =
  typeof StartRecoveryRequestSourceServer.Type;

export const RecoveryPlanExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecoveryPlanExecutionMode" }),
);

export type RecoveryPlanExecutionMode = typeof RecoveryPlanExecutionMode.Type;

export const RecoveryPlanExecutionSourceServer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_18,
      ),
      recoverySnapshotID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_27,
      ),
    }).annotate({ identifier: "RecoveryPlanExecutionSourceServer" }),
  );

export type RecoveryPlanExecutionSourceServer =
  typeof RecoveryPlanExecutionSourceServer.Type;

export const StartSourceNetworkRecoveryRequestNetworkEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceNetworkID: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(20),
        schemaPattern,
      ),
      cfnStackName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({
      identifier: "StartSourceNetworkRecoveryRequestNetworkEntry",
    }),
  );

export type StartSourceNetworkRecoveryRequestNetworkEntry =
  typeof StartSourceNetworkRecoveryRequestNetworkEntry.Type;

export const RecoveryPlanExecutionStepStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RecoveryPlanExecutionStepStatus" }),
);

export type RecoveryPlanExecutionStepStatus =
  typeof RecoveryPlanExecutionStepStatus.Type;

export const JobType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobType" }),
);

export type JobType = typeof JobType.Type;

export const InitiatedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InitiatedBy" }),
);

export type InitiatedBy = typeof InitiatedBy.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    code: Schema_String,
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const RecoveryPlanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecoveryPlanStatus" }),
);

export type RecoveryPlanStatus = typeof RecoveryPlanStatus.Type;

export const WaitStepConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waitDurationMinutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(120).annotate({
        expected: "a value less than or equal to 120",
      }),
    ),
  }).annotate({ identifier: "WaitStepConfiguration" }),
);

export type WaitStepConfiguration = typeof WaitStepConfiguration.Type;

export const PITPolicyRuleUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PITPolicyRuleUnits" }),
);

export type PITPolicyRuleUnits = typeof PITPolicyRuleUnits.Type;

export const JobLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobLogEvent" }),
);

export type JobLogEvent = typeof JobLogEvent.Type;

export const EC2InstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EC2InstanceState" }),
);

export type EC2InstanceState = typeof EC2InstanceState.Type;

export const OriginEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OriginEnvironment" }),
);

export type OriginEnvironment = typeof OriginEnvironment.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const DataReplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataReplicationState" }),
);

export type DataReplicationState = typeof DataReplicationState.Type;

export const IdentificationHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fqdn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    hostname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    vmWareUuid: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    awsInstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "IdentificationHints" }),
);

export type IdentificationHints = typeof IdentificationHints.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    macAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    ips: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
    isPrimary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const Disk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    bytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Disk" }),
);

export type Disk = typeof Disk.Type;

export const CPU = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    modelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "CPU" }),
);

export type CPU = typeof CPU.Type;

export const OS = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fullString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "OS" }),
);

export type OS = typeof OS.Type;

export const SourceServerArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceServerArchitecture" }),
);

export type SourceServerArchitecture = typeof SourceServerArchitecture.Type;

export const ExtensionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExtensionStatus" }),
);

export type ExtensionStatus = typeof ExtensionStatus.Type;

export const ReplicationConfigurationReplicatedDiskStagingDiskType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationConfigurationReplicatedDiskStagingDiskType",
    }),
  );

export type ReplicationConfigurationReplicatedDiskStagingDiskType =
  typeof ReplicationConfigurationReplicatedDiskStagingDiskType.Type;

export const RecoveryPlanServerImpactLevel = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecoveryPlanServerImpactLevel" }),
);

export type RecoveryPlanServerImpactLevel =
  typeof RecoveryPlanServerImpactLevel.Type;

export const LaunchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchStatus" }),
);

export type LaunchStatus = typeof LaunchStatus.Type;

export const ParticipatingResourceID = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sourceNetworkID: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern,
        ),
      }).annotate({ title: "sourceNetworkID" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ParticipatingResourceID" }),
);

export type ParticipatingResourceID = typeof ParticipatingResourceID.Type;

export const FailbackState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailbackState" }),
);

export type FailbackState = typeof FailbackState.Type;

export const FailbackLaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailbackLaunchType" }),
);

export type FailbackLaunchType = typeof FailbackLaunchType.Type;

export const RecoveryInstanceDataReplicationInfoReplicatedDisk =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deviceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      totalStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      replicatedStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      rescannedStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      backloggedStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "RecoveryInstanceDataReplicationInfoReplicatedDisk",
    }),
  );

export type RecoveryInstanceDataReplicationInfoReplicatedDisk =
  typeof RecoveryInstanceDataReplicationInfoReplicatedDisk.Type;

export const RecoveryInstanceDataReplicationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RecoveryInstanceDataReplicationState",
    }),
  );

export type RecoveryInstanceDataReplicationState =
  typeof RecoveryInstanceDataReplicationState.Type;

export const RecoveryInstanceDisk = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    internalDeviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    bytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ebsVolumeID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(19),
          schemaPattern_31,
        ),
      ),
    ),
  }).annotate({ identifier: "RecoveryInstanceDisk" }),
);

export type RecoveryInstanceDisk = typeof RecoveryInstanceDisk.Type;

export const RecoveryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecoveryResult" }),
);

export type RecoveryResult = typeof RecoveryResult.Type;

export const VolumeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VolumeStatus" }),
);

export type VolumeStatus = typeof VolumeStatus.Type;

export const DataReplicationErrorString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataReplicationErrorString" }),
);

export type DataReplicationErrorString = typeof DataReplicationErrorString.Type;

export const LaunchActionParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchActionParameterType" }),
);

export type LaunchActionParameterType = typeof LaunchActionParameterType.Type;

export const VolumeToSizeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(65536),
      ),
    ).annotate({
      identifier: "VolumeToSizeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VolumeToSizeMap = typeof VolumeToSizeMap.Type;

export const SourceNetworkData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceNetworkID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern,
        ),
      ),
    ),
    sourceVpc: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
    targetVpc: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
    stackName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }).annotate({ identifier: "SourceNetworkData" }),
);

export type SourceNetworkData = typeof SourceNetworkData.Type;

export const FailbackReplicationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailbackReplicationError" }),
);

export type FailbackReplicationError = typeof FailbackReplicationError.Type;

export const DataReplicationInitiationStepName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DataReplicationInitiationStepName" }),
  );

export type DataReplicationInitiationStepName =
  typeof DataReplicationInitiationStepName.Type;

export const DataReplicationInitiationStepStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataReplicationInitiationStepStatus",
    }),
  );

export type DataReplicationInitiationStepStatus =
  typeof DataReplicationInitiationStepStatus.Type;

export const LastLaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastLaunchType" }),
);

export type LastLaunchType = typeof LastLaunchType.Type;

export const LaunchActionRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchActionRunStatus" }),
);

export type LaunchActionRunStatus = typeof LaunchActionRunStatus.Type;

export const ConversionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern_28)).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_28)).annotate({
      identifier: "ConversionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConversionMap = typeof ConversionMap.Type;

export const RecoveryInstanceDataReplicationInitiationStepName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RecoveryInstanceDataReplicationInitiationStepName",
    }),
  );

export type RecoveryInstanceDataReplicationInitiationStepName =
  typeof RecoveryInstanceDataReplicationInitiationStepName.Type;

export const RecoveryInstanceDataReplicationInitiationStepStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RecoveryInstanceDataReplicationInitiationStepStatus",
    }),
  );

export type RecoveryInstanceDataReplicationInitiationStepStatus =
  typeof RecoveryInstanceDataReplicationInitiationStepStatus.Type;

export const ProductCodeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProductCodeMode" }),
);

export type ProductCodeMode = typeof ProductCodeMode.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateExtendedSourceServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateExtendedSourceServerRequest =
  typeof CreateExtendedSourceServerRequest.Type;

export const CreateRecoveryPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateRecoveryPlanRequest = typeof CreateRecoveryPlanRequest.Type;

export const CreateSourceNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcID: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(21),
      schemaPattern_10,
    ),
    originAccountID: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_11,
    ),
    originRegion: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateSourceNetworkRequest = typeof CreateSourceNetworkRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartFailbackLaunchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryInstanceIDs: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(19),
        schemaPattern_17,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartFailbackLaunchRequest = typeof StartFailbackLaunchRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StagingSourceServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostname: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "StagingSourceServer" }),
);

export type StagingSourceServer = typeof StagingSourceServer.Type;

export const CreateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      launchDisposition: Schema_optionalKey(
        optionalRestJsonMember(LaunchDisposition),
      ),
      targetInstanceTypeRightSizingMethod: Schema_optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      exportBucketArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      postLaunchEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      launchIntoSourceInstance: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      recoveryMode: Schema_optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type CreateLaunchConfigurationTemplateRequest =
  typeof CreateLaunchConfigurationTemplateRequest.Type;

export const UpdateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_16,
      ),
      launchDisposition: Schema_optionalKey(
        optionalRestJsonMember(LaunchDisposition),
      ),
      targetInstanceTypeRightSizingMethod: Schema_optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      exportBucketArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      postLaunchEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      launchIntoSourceInstance: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      recoveryMode: Schema_optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type UpdateLaunchConfigurationTemplateRequest =
  typeof UpdateLaunchConfigurationTemplateRequest.Type;

export const LaunchConfigurationTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_16,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      launchDisposition: Schema_optionalKey(
        optionalRestJsonMember(LaunchDisposition),
      ),
      targetInstanceTypeRightSizingMethod: Schema_optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      exportBucketArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      postLaunchEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      launchIntoSourceInstance: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      recoveryMode: Schema_optionalKey(optionalRestJsonMember(RecoveryMode)),
    }).annotate({ identifier: "LaunchConfigurationTemplate" }),
);

export type LaunchConfigurationTemplate =
  typeof LaunchConfigurationTemplate.Type;

export const GetFailbackReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryInstanceID: Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(19),
        schemaPattern_17,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      bandwidthThrottling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      usePrivateIP: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }),
  );

export type GetFailbackReplicationConfigurationResponseContent =
  typeof GetFailbackReplicationConfigurationResponseContent.Type;

export const UpdateFailbackReplicationConfigurationRequest =
  GetFailbackReplicationConfigurationResponseContent;

export type UpdateFailbackReplicationConfigurationRequest =
  typeof UpdateFailbackReplicationConfigurationRequest.Type;

export const DescribeJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(DescribeJobsRequestFilters),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type DescribeJobsRequest = typeof DescribeJobsRequest.Type;

export const DescribeRecoveryInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(DescribeRecoveryInstancesRequestFilters),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeRecoveryInstancesRequest =
  typeof DescribeRecoveryInstancesRequest.Type;

export const DescribeRecoverySnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_18,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(DescribeRecoverySnapshotsRequestFilters),
      ),
      order: Schema_optionalKey(optionalRestJsonMember(RecoverySnapshotsOrder)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeRecoverySnapshotsRequest =
  typeof DescribeRecoverySnapshotsRequest.Type;

export const DescribeRecoverySnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecoverySnapshot)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeRecoverySnapshotsResponseContent =
  typeof DescribeRecoverySnapshotsResponseContent.Type;

export const DescribeSourceNetworksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(DescribeSourceNetworksRequestFilters),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type DescribeSourceNetworksRequest =
  typeof DescribeSourceNetworksRequest.Type;

export const DescribeSourceServersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(DescribeSourceServersRequestFilters),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type DescribeSourceServersRequest =
  typeof DescribeSourceServersRequest.Type;

export const GetLaunchConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_18,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      ec2LaunchTemplateID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      launchDisposition: Schema_optionalKey(
        optionalRestJsonMember(LaunchDisposition),
      ),
      targetInstanceTypeRightSizingMethod: Schema_optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      postLaunchEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      launchIntoInstanceProperties: Schema_optionalKey(
        optionalRestJsonMember(LaunchIntoInstanceProperties),
      ),
      recoveryMode: Schema_optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type GetLaunchConfigurationResponseContent =
  typeof GetLaunchConfigurationResponseContent.Type;

export const UpdateLaunchConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_18,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      launchDisposition: Schema_optionalKey(
        optionalRestJsonMember(LaunchDisposition),
      ),
      targetInstanceTypeRightSizingMethod: Schema_optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      postLaunchEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      launchIntoInstanceProperties: Schema_optionalKey(
        optionalRestJsonMember(LaunchIntoInstanceProperties),
      ),
      recoveryMode: Schema_optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type UpdateLaunchConfigurationRequest =
  typeof UpdateLaunchConfigurationRequest.Type;

export const UpdateLaunchConfigurationResponseContent =
  GetLaunchConfigurationResponseContent;

export type UpdateLaunchConfigurationResponseContent =
  typeof UpdateLaunchConfigurationResponseContent.Type;

export const ListLaunchActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String.check(schemaPattern_14),
    filters: Schema_optionalKey(
      optionalRestJsonMember(LaunchActionsRequestFilters),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListLaunchActionsRequest = typeof ListLaunchActionsRequest.Type;

export const ListRecoveryPlanExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(RecoveryPlanExecutionStatus),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionsRequest =
  typeof ListRecoveryPlanExecutionsRequest.Type;

export const ListStagingAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Account).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListStagingAccountsResponseContent =
  typeof ListStagingAccountsResponseContent.Type;

export const StartRecoveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServers: Schema_Array(StartRecoveryRequestSourceServer).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
    isDrill: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartRecoveryRequest = typeof StartRecoveryRequest.Type;

export const StartRecoveryPlanExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      mode: RecoveryPlanExecutionMode,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      sourceServers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryPlanExecutionSourceServer).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type StartRecoveryPlanExecutionRequest =
  typeof StartRecoveryPlanExecutionRequest.Type;

export const StartSourceNetworkRecoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceNetworks: Schema_Array(
        StartSourceNetworkRecoveryRequestNetworkEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      deployAsNew: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type StartSourceNetworkRecoveryRequest =
  typeof StartSourceNetworkRecoveryRequest.Type;

export const ListRecoveryPlanExecutionStepsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(RecoveryPlanExecutionStepStatus),
      ),
    }).annotate({ identifier: "ListRecoveryPlanExecutionStepsFilter" }),
  );

export type ListRecoveryPlanExecutionStepsFilter =
  typeof ListRecoveryPlanExecutionStepsFilter.Type;

export const RecoveryPlanExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanExecutionArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    recoveryPlanArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    mode: RecoveryPlanExecutionMode,
    status: RecoveryPlanExecutionStatus,
    startedAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    errorDetail: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "RecoveryPlanExecution" }),
);

export type RecoveryPlanExecution = typeof RecoveryPlanExecution.Type;

export const RecoveryPlanExecutionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPlanExecutionArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      recoveryPlanArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      mode: RecoveryPlanExecutionMode,
      status: RecoveryPlanExecutionStatus,
      startedAt: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(32),
        schemaPattern_24,
      ),
      errorDetail: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    }).annotate({ identifier: "RecoveryPlanExecutionSummary" }),
);

export type RecoveryPlanExecutionSummary =
  typeof RecoveryPlanExecutionSummary.Type;

export const RecoveryPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    status: RecoveryPlanStatus,
    createdAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "RecoveryPlan" }),
);

export type RecoveryPlan = typeof RecoveryPlan.Type;

export const RecoveryPlanSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    status: RecoveryPlanStatus,
    createdAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "RecoveryPlanSummary" }),
);

export type RecoveryPlanSummary = typeof RecoveryPlanSummary.Type;

export const PITPolicyRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    units: PITPolicyRuleUnits,
    interval: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    retentionDuration: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PITPolicyRule" }),
);

export type PITPolicyRule = typeof PITPolicyRule.Type;

export const SourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    recommendedInstanceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    identificationHints: Schema_optionalKey(
      optionalRestJsonMember(IdentificationHints),
    ),
    networkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NetworkInterface).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    disks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Disk).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    ),
    cpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CPU).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    ramBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    os: Schema_optionalKey(optionalRestJsonMember(OS)),
    supportsNitroInstances: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    architecture: Schema_optionalKey(
      optionalRestJsonMember(SourceServerArchitecture),
    ),
  }).annotate({ identifier: "SourceProperties" }),
);

export type SourceProperties = typeof SourceProperties.Type;

export const StagingArea = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ExtensionStatus)),
    stagingAccountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    stagingSourceServerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }).annotate({ identifier: "StagingArea" }),
);

export type StagingArea = typeof StagingArea.Type;

export const ReplicationConfigurationReplicatedDisk =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deviceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      isBootDisk: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationReplicatedDiskStagingDiskType,
        ),
      ),
      iops: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      throughput: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      optimizedStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationReplicatedDiskStagingDiskType,
        ),
      ),
    }).annotate({ identifier: "ReplicationConfigurationReplicatedDisk" }),
  );

export type ReplicationConfigurationReplicatedDisk =
  typeof ReplicationConfigurationReplicatedDisk.Type;

export const RecoveryPlanServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    impactLevel: Schema_optionalKey(
      optionalRestJsonMember(RecoveryPlanServerImpactLevel),
    ),
  }).annotate({ identifier: "RecoveryPlanServer" }),
);

export type RecoveryPlanServer = typeof RecoveryPlanServer.Type;

export const RecoveryPlanExecutionServer = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serverArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      impactLevel: Schema_optionalKey(
        optionalRestJsonMember(RecoveryPlanServerImpactLevel),
      ),
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_13,
          ),
        ),
      ),
    }).annotate({ identifier: "RecoveryPlanExecutionServer" }),
);

export type RecoveryPlanExecutionServer =
  typeof RecoveryPlanExecutionServer.Type;

export const ParticipatingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    participatingResourceID: Schema_optionalKey(
      optionalRestJsonMember(ParticipatingResourceID),
    ),
    launchStatus: Schema_optionalKey(optionalRestJsonMember(LaunchStatus)),
  }).annotate({ identifier: "ParticipatingResource" }),
);

export type ParticipatingResource = typeof ParticipatingResource.Type;

export const RecoveryInstanceFailback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failbackClientID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    failbackJobID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_13,
        ),
      ),
    ),
    failbackInitiationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(FailbackState)),
    agentLastSeenByServiceDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    failbackClientLastSeenByServiceDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    failbackToOriginalServer: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    firstByteDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    elapsedReplicationDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    failbackLaunchType: Schema_optionalKey(
      optionalRestJsonMember(FailbackLaunchType),
    ),
  }).annotate({ identifier: "RecoveryInstanceFailback" }),
);

export type RecoveryInstanceFailback = typeof RecoveryInstanceFailback.Type;

export const RecoveryInstanceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    identificationHints: Schema_optionalKey(
      optionalRestJsonMember(IdentificationHints),
    ),
    networkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NetworkInterface).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(32),
        ),
      ),
    ),
    disks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RecoveryInstanceDisk).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    ),
    cpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CPU).check(Schema_isMinLength(0), Schema_isMaxLength(256)),
      ),
    ),
    ramBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    os: Schema_optionalKey(optionalRestJsonMember(OS)),
  }).annotate({ identifier: "RecoveryInstanceProperties" }),
);

export type RecoveryInstanceProperties = typeof RecoveryInstanceProperties.Type;

export const RecoveryLifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiCallDateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_13,
        ),
      ),
    ),
    lastRecoveryResult: Schema_optionalKey(
      optionalRestJsonMember(RecoveryResult),
    ),
  }).annotate({ identifier: "RecoveryLifeCycle" }),
);

export type RecoveryLifeCycle = typeof RecoveryLifeCycle.Type;

export const DataReplicationInfoReplicatedDisk =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deviceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      totalStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      replicatedStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      rescannedStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      backloggedStorageBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      volumeStatus: Schema_optionalKey(optionalRestJsonMember(VolumeStatus)),
    }).annotate({ identifier: "DataReplicationInfoReplicatedDisk" }),
  );

export type DataReplicationInfoReplicatedDisk =
  typeof DataReplicationInfoReplicatedDisk.Type;

export const DataReplicationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    error: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationErrorString),
    ),
    rawError: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }).annotate({ identifier: "DataReplicationError" }),
);

export type DataReplicationError = typeof DataReplicationError.Type;

export const LaunchActionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_30,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(LaunchActionParameterType)),
  }).annotate({ identifier: "LaunchActionParameter" }),
);

export type LaunchActionParameter = typeof LaunchActionParameter.Type;

export const EventResourceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sourceNetworkData: SourceNetworkData,
      }).annotate({ title: "sourceNetworkData" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventResourceData" }),
);

export type EventResourceData = typeof EventResourceData.Type;

export const RecoveryInstanceDataReplicationError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      error: Schema_optionalKey(
        optionalRestJsonMember(FailbackReplicationError),
      ),
      rawError: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "RecoveryInstanceDataReplicationError" }),
  );

export type RecoveryInstanceDataReplicationError =
  typeof RecoveryInstanceDataReplicationError.Type;

export const DataReplicationInitiationStep = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationInitiationStepName),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationInitiationStepStatus),
      ),
    }).annotate({ identifier: "DataReplicationInitiationStep" }),
);

export type DataReplicationInitiationStep =
  typeof DataReplicationInitiationStep.Type;

export const LifeCycleLastLaunchInitiated = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      apiCallDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_13,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(LastLaunchType)),
    }).annotate({ identifier: "LifeCycleLastLaunchInitiated" }),
);

export type LifeCycleLastLaunchInitiated =
  typeof LifeCycleLastLaunchInitiated.Type;

export const VolumeToConversionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConversionMap).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(65536),
      ),
    ).annotate({
      identifier: "VolumeToConversionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VolumeToConversionMap = typeof VolumeToConversionMap.Type;

export const RecoveryInstanceDataReplicationInitiationStep =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          RecoveryInstanceDataReplicationInitiationStepName,
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(
          RecoveryInstanceDataReplicationInitiationStepStatus,
        ),
      ),
    }).annotate({
      identifier: "RecoveryInstanceDataReplicationInitiationStep",
    }),
  );

export type RecoveryInstanceDataReplicationInitiationStep =
  typeof RecoveryInstanceDataReplicationInitiationStep.Type;

export const ProductCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    productCodeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(25),
          Schema_isMaxCodePoints(25),
          schemaPattern_29,
        ),
      ),
    ),
    productCodeMode: Schema_optionalKey(
      optionalRestJsonMember(ProductCodeMode),
    ),
  }).annotate({ identifier: "ProductCode" }),
);

export type ProductCode = typeof ProductCode.Type;

export const ListExtensibleSourceServersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StagingSourceServer)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExtensibleSourceServersResponseContent =
  typeof ListExtensibleSourceServersResponseContent.Type;

export const CreateLaunchConfigurationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplate: Schema_optionalKey(
        optionalRestJsonMember(LaunchConfigurationTemplate),
      ),
    }),
  );

export type CreateLaunchConfigurationTemplateResponseContent =
  typeof CreateLaunchConfigurationTemplateResponseContent.Type;

export const DescribeLaunchConfigurationTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LaunchConfigurationTemplate).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeLaunchConfigurationTemplatesResponseContent =
  typeof DescribeLaunchConfigurationTemplatesResponseContent.Type;

export const UpdateLaunchConfigurationTemplateResponseContent =
  CreateLaunchConfigurationTemplateResponseContent;

export type UpdateLaunchConfigurationTemplateResponseContent =
  typeof UpdateLaunchConfigurationTemplateResponseContent.Type;

export const ListRecoveryPlanExecutionStepsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      filter: Schema_optionalKey(
        optionalRestJsonMember(ListRecoveryPlanExecutionStepsFilter),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionStepsRequest =
  typeof ListRecoveryPlanExecutionStepsRequest.Type;

export const CancelRecoveryPlanExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecution: RecoveryPlanExecution,
    }),
  );

export type CancelRecoveryPlanExecutionResponseContent =
  typeof CancelRecoveryPlanExecutionResponseContent.Type;

export const GetRecoveryPlanExecutionResponseContent =
  CancelRecoveryPlanExecutionResponseContent;

export type GetRecoveryPlanExecutionResponseContent =
  typeof GetRecoveryPlanExecutionResponseContent.Type;

export const StartRecoveryPlanExecutionResponseContent =
  CancelRecoveryPlanExecutionResponseContent;

export type StartRecoveryPlanExecutionResponseContent =
  typeof StartRecoveryPlanExecutionResponseContent.Type;

export const ListRecoveryPlanExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutions: Schema_Array(RecoveryPlanExecutionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionsResponseContent =
  typeof ListRecoveryPlanExecutionsResponseContent.Type;

export const CreateRecoveryPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlan: RecoveryPlan,
    }),
  );

export type CreateRecoveryPlanResponseContent =
  typeof CreateRecoveryPlanResponseContent.Type;

export const GetRecoveryPlanResponseContent = CreateRecoveryPlanResponseContent;

export type GetRecoveryPlanResponseContent =
  typeof GetRecoveryPlanResponseContent.Type;

export const UpdateRecoveryPlanResponseContent =
  CreateRecoveryPlanResponseContent;

export type UpdateRecoveryPlanResponseContent =
  typeof UpdateRecoveryPlanResponseContent.Type;

export const ListRecoveryPlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlans: Schema_Array(RecoveryPlanSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPlansResponseContent =
  typeof ListRecoveryPlansResponseContent.Type;

export const CreateReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stagingAreaSubnetId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      associateDefaultSecurityGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
      replicationServerInstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      useDedicatedReplicationServer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: ReplicationConfigurationEbsEncryption,
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      dataPlaneRouting: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      stagingAreaTags: TagsMap,
      pitPolicy: Schema_Array(PITPolicyRule).check(
        Schema_isMinLength(3),
        Schema_isMaxLength(3),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      autoReplicateNewDisks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }),
  );

export type CreateReplicationConfigurationTemplateRequest =
  typeof CreateReplicationConfigurationTemplateRequest.Type;

export const CreateReplicationConfigurationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_9,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      useDedicatedReplicationServer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      stagingAreaTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(
            Schema_isMinLength(3),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      autoReplicateNewDisks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }),
  );

export type CreateReplicationConfigurationTemplateResponseContent =
  typeof CreateReplicationConfigurationTemplateResponseContent.Type;

export const UpdateReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_9,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      useDedicatedReplicationServer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      stagingAreaTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(
            Schema_isMinLength(3),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      autoReplicateNewDisks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }),
  );

export type UpdateReplicationConfigurationTemplateRequest =
  typeof UpdateReplicationConfigurationTemplateRequest.Type;

export const UpdateReplicationConfigurationTemplateResponseContent =
  CreateReplicationConfigurationTemplateResponseContent;

export type UpdateReplicationConfigurationTemplateResponseContent =
  typeof UpdateReplicationConfigurationTemplateResponseContent.Type;

export const ReplicationConfigurationTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_9,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      useDedicatedReplicationServer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      stagingAreaTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(
            Schema_isMinLength(3),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      autoReplicateNewDisks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }).annotate({ identifier: "ReplicationConfigurationTemplate" }),
  );

export type ReplicationConfigurationTemplate =
  typeof ReplicationConfigurationTemplate.Type;

export const GetReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_18,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      useDedicatedReplicationServer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      replicatedDisks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationConfigurationReplicatedDisk).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(60),
          ),
        ),
      ),
      ebsEncryption: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      stagingAreaTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(
            Schema_isMinLength(3),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      autoReplicateNewDisks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }),
  );

export type GetReplicationConfigurationResponseContent =
  typeof GetReplicationConfigurationResponseContent.Type;

export const UpdateReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_18,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      useDedicatedReplicationServer: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: Schema_optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      replicatedDisks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationConfigurationReplicatedDisk).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(60),
          ),
        ),
      ),
      ebsEncryption: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: Schema_optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      stagingAreaTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(
            Schema_isMinLength(3),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      autoReplicateNewDisks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
    }),
  );

export type UpdateReplicationConfigurationRequest =
  typeof UpdateReplicationConfigurationRequest.Type;

export const UpdateReplicationConfigurationResponseContent =
  GetReplicationConfigurationResponseContent;

export type UpdateReplicationConfigurationResponseContent =
  typeof UpdateReplicationConfigurationResponseContent.Type;

export const UpdateRecoveryPlanExecutionStepRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionStepArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(RecoveryPlanExecutionStepStatus),
      ),
      servers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryPlanServer).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      waitDurationMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(120).annotate({
              expected: "a value less than or equal to 120",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateRecoveryPlanExecutionStepRequest =
  typeof UpdateRecoveryPlanExecutionStepRequest.Type;

export const ServerStepConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    servers: Schema_Array(RecoveryPlanServer).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "ServerStepConfiguration" }),
);

export type ServerStepConfiguration = typeof ServerStepConfiguration.Type;

export const ExecutionServerStepConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      servers: Schema_Array(RecoveryPlanExecutionServer).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }).annotate({ identifier: "ExecutionServerStepConfiguration" }),
  );

export type ExecutionServerStepConfiguration =
  typeof ExecutionServerStepConfiguration.Type;

export const SourceNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceNetworkID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern,
        ),
      ),
    ),
    sourceVpcID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    replicationStatus: Schema_optionalKey(
      optionalRestJsonMember(ReplicationStatus),
    ),
    replicationStatusDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    cfnStackName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    sourceRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    sourceAccountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    lastRecovery: Schema_optionalKey(optionalRestJsonMember(RecoveryLifeCycle)),
    launchedVpcID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceNetwork" }),
);

export type SourceNetwork = typeof SourceNetwork.Type;

export const LaunchActionParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LaunchActionParameter).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_29,
      ),
    ).annotate({
      identifier: "LaunchActionParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LaunchActionParameters = typeof LaunchActionParameters.Type;

export const DataReplicationInitiation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    nextAttemptDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    steps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataReplicationInitiationStep)),
    ),
  }).annotate({ identifier: "DataReplicationInitiation" }),
);

export type DataReplicationInitiation = typeof DataReplicationInitiation.Type;

export const LifeCycleLastLaunch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    initiated: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastLaunchInitiated),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(LaunchStatus)),
  }).annotate({ identifier: "LifeCycleLastLaunch" }),
);

export type LifeCycleLastLaunch = typeof LifeCycleLastLaunch.Type;

export const RecoveryInstanceDataReplicationInitiation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      startDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      steps: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryInstanceDataReplicationInitiationStep),
        ),
      ),
    }).annotate({ identifier: "RecoveryInstanceDataReplicationInitiation" }),
  );

export type RecoveryInstanceDataReplicationInitiation =
  typeof RecoveryInstanceDataReplicationInitiation.Type;

export const VolumeToProductCodes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ProductCode)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(65536),
      ),
    ).annotate({
      identifier: "VolumeToProductCodes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VolumeToProductCodes = typeof VolumeToProductCodes.Type;

export const DescribeReplicationConfigurationTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicationConfigurationTemplate)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeReplicationConfigurationTemplatesResponseContent =
  typeof DescribeReplicationConfigurationTemplatesResponseContent.Type;

export const RecoveryPlanStepConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          serverStepConfiguration: ServerStepConfiguration,
        }).annotate({ title: "serverStepConfiguration" }),
        Schema_Struct({
          waitStepConfiguration: WaitStepConfiguration,
        }).annotate({ title: "waitStepConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RecoveryPlanStepConfiguration" }),
);

export type RecoveryPlanStepConfiguration =
  typeof RecoveryPlanStepConfiguration.Type;

export const RecoveryPlanExecutionStepConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          executionServerStepConfiguration: ExecutionServerStepConfiguration,
        }).annotate({ title: "executionServerStepConfiguration" }),
        Schema_Struct({
          waitStepConfiguration: WaitStepConfiguration,
        }).annotate({ title: "waitStepConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RecoveryPlanExecutionStepConfiguration" }),
  );

export type RecoveryPlanExecutionStepConfiguration =
  typeof RecoveryPlanExecutionStepConfiguration.Type;

export const DescribeSourceNetworksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SourceNetwork)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeSourceNetworksResponseContent =
  typeof DescribeSourceNetworksResponseContent.Type;

export const StartSourceNetworkReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceNetwork: Schema_optionalKey(optionalRestJsonMember(SourceNetwork)),
    }),
  );

export type StartSourceNetworkReplicationResponseContent =
  typeof StartSourceNetworkReplicationResponseContent.Type;

export const StopSourceNetworkReplicationResponseContent =
  StartSourceNetworkReplicationResponseContent;

export type StopSourceNetworkReplicationResponseContent =
  typeof StopSourceNetworkReplicationResponseContent.Type;

export const PutLaunchActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String.check(schemaPattern_14),
    actionCode: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_20,
    ),
    order: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    actionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_15,
    ),
    optional: Schema_Boolean,
    active: Schema_Boolean,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_21,
    ),
    actionVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_22,
    ),
    category: LaunchActionCategory,
    parameters: Schema_optionalKey(
      optionalRestJsonMember(LaunchActionParameters),
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_23,
    ),
  }),
);

export type PutLaunchActionRequest = typeof PutLaunchActionRequest.Type;

export const PutLaunchActionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      actionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_15,
          ),
        ),
      ),
      actionCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1011),
            schemaPattern_20,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(LaunchActionType)),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_21,
          ),
        ),
      ),
      active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      order: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      actionVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_22,
          ),
        ),
      ),
      optional: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(LaunchActionParameters),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_23,
          ),
        ),
      ),
      category: Schema_optionalKey(
        optionalRestJsonMember(LaunchActionCategory),
      ),
    }),
);

export type PutLaunchActionResponseContent =
  typeof PutLaunchActionResponseContent.Type;

export const LaunchAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    actionCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_20,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(LaunchActionType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_21,
        ),
      ),
    ),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    order: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    actionVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10),
          schemaPattern_22,
        ),
      ),
    ),
    optional: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(LaunchActionParameters),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_23,
        ),
      ),
    ),
    category: Schema_optionalKey(optionalRestJsonMember(LaunchActionCategory)),
  }).annotate({ identifier: "LaunchAction" }),
);

export type LaunchAction = typeof LaunchAction.Type;

export const DataReplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lagDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    etaDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    replicatedDisks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataReplicationInfoReplicatedDisk).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(60),
        ),
      ),
    ),
    dataReplicationState: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationState),
    ),
    dataReplicationInitiation: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationInitiation),
    ),
    dataReplicationError: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationError),
    ),
    stagingAvailabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    stagingOutpostArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "DataReplicationInfo" }),
);

export type DataReplicationInfo = typeof DataReplicationInfo.Type;

export const LifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addedToServiceDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    firstByteDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    elapsedReplicationDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    lastSeenByServiceDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    lastLaunch: Schema_optionalKey(optionalRestJsonMember(LifeCycleLastLaunch)),
  }).annotate({ identifier: "LifeCycle" }),
);

export type LifeCycle = typeof LifeCycle.Type;

export const RecoveryInstanceDataReplicationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lagDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      etaDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      replicatedDisks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryInstanceDataReplicationInfoReplicatedDisk).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(60),
          ),
        ),
      ),
      dataReplicationState: Schema_optionalKey(
        optionalRestJsonMember(RecoveryInstanceDataReplicationState),
      ),
      dataReplicationInitiation: Schema_optionalKey(
        optionalRestJsonMember(RecoveryInstanceDataReplicationInitiation),
      ),
      dataReplicationError: Schema_optionalKey(
        optionalRestJsonMember(RecoveryInstanceDataReplicationError),
      ),
      stagingAvailabilityZone: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_25,
          ),
        ),
      ),
      stagingOutpostArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(255),
            schemaPattern_26,
          ),
        ),
      ),
    }).annotate({ identifier: "RecoveryInstanceDataReplicationInfo" }),
  );

export type RecoveryInstanceDataReplicationInfo =
  typeof RecoveryInstanceDataReplicationInfo.Type;

export const ConversionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeToConversionMap: Schema_optionalKey(
      optionalRestJsonMember(VolumeToConversionMap),
    ),
    rootVolumeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    forceUefi: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dataTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    volumeToVolumeSize: Schema_optionalKey(
      optionalRestJsonMember(VolumeToSizeMap),
    ),
    volumeToProductCodes: Schema_optionalKey(
      optionalRestJsonMember(VolumeToProductCodes),
    ),
  }).annotate({ identifier: "ConversionProperties" }),
);

export type ConversionProperties = typeof ConversionProperties.Type;

export const CreateRecoveryPlanStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPlanArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      stepName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      stepOrder: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      configuration: RecoveryPlanStepConfiguration,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
);

export type CreateRecoveryPlanStepRequest =
  typeof CreateRecoveryPlanStepRequest.Type;

export const UpdateRecoveryPlanStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recoveryPlanStepArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      stepName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      configuration: Schema_optionalKey(
        optionalRestJsonMember(RecoveryPlanStepConfiguration),
      ),
    }),
);

export type UpdateRecoveryPlanStepRequest =
  typeof UpdateRecoveryPlanStepRequest.Type;

export const RecoveryPlanStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanStepArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    stepOrder: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
    stepName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    configuration: RecoveryPlanStepConfiguration,
    createdAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "RecoveryPlanStep" }),
);

export type RecoveryPlanStep = typeof RecoveryPlanStep.Type;

export const RecoveryPlanExecutionStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recoveryPlanExecutionStepArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    stepIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
    status: RecoveryPlanExecutionStepStatus,
    stepName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    configuration: RecoveryPlanExecutionStepConfiguration,
    errorDetail: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    attempt: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    createdAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(32),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "RecoveryPlanExecutionStep" }),
);

export type RecoveryPlanExecutionStep = typeof RecoveryPlanExecutionStep.Type;

export const RecoveryPlanExecutionStepSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionStepArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      stepName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      stepIndex: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      status: RecoveryPlanExecutionStepStatus,
      configuration: RecoveryPlanExecutionStepConfiguration,
      errorDetail: Schema_optionalKey(optionalRestJsonMember(ErrorDetail)),
    }).annotate({ identifier: "RecoveryPlanExecutionStepSummary" }),
  );

export type RecoveryPlanExecutionStepSummary =
  typeof RecoveryPlanExecutionStepSummary.Type;

export const ListLaunchActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LaunchAction).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListLaunchActionsResponseContent =
  typeof ListLaunchActionsResponseContent.Type;

export const LaunchActionRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(LaunchAction)),
    runId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(LaunchActionRunStatus)),
    failureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "LaunchActionRun" }),
);

export type LaunchActionRun = typeof LaunchActionRun.Type;

export const DisconnectSourceServerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_18,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      recoveryInstanceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(19),
            schemaPattern_17,
          ),
        ),
      ),
      lastLaunchResult: Schema_optionalKey(
        optionalRestJsonMember(LastLaunchResult),
      ),
      dataReplicationInfo: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationInfo),
      ),
      lifeCycle: Schema_optionalKey(optionalRestJsonMember(LifeCycle)),
      sourceProperties: Schema_optionalKey(
        optionalRestJsonMember(SourceProperties),
      ),
      stagingArea: Schema_optionalKey(optionalRestJsonMember(StagingArea)),
      sourceCloudProperties: Schema_optionalKey(
        optionalRestJsonMember(SourceCloudProperties),
      ),
      replicationDirection: Schema_optionalKey(
        optionalRestJsonMember(ReplicationDirection),
      ),
      reversedDirectionSourceServerArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      sourceNetworkID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern,
          ),
        ),
      ),
      agentVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
    }),
  );

export type DisconnectSourceServerResponseContent =
  typeof DisconnectSourceServerResponseContent.Type;

export const RetryDataReplicationResponseContent =
  DisconnectSourceServerResponseContent;

export type RetryDataReplicationResponseContent =
  typeof RetryDataReplicationResponseContent.Type;

export const SourceServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    recoveryInstanceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ),
    ),
    lastLaunchResult: Schema_optionalKey(
      optionalRestJsonMember(LastLaunchResult),
    ),
    dataReplicationInfo: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationInfo),
    ),
    lifeCycle: Schema_optionalKey(optionalRestJsonMember(LifeCycle)),
    sourceProperties: Schema_optionalKey(
      optionalRestJsonMember(SourceProperties),
    ),
    stagingArea: Schema_optionalKey(optionalRestJsonMember(StagingArea)),
    sourceCloudProperties: Schema_optionalKey(
      optionalRestJsonMember(SourceCloudProperties),
    ),
    replicationDirection: Schema_optionalKey(
      optionalRestJsonMember(ReplicationDirection),
    ),
    reversedDirectionSourceServerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    sourceNetworkID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern,
        ),
      ),
    ),
    agentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
  }).annotate({ identifier: "SourceServer" }),
);

export type SourceServer = typeof SourceServer.Type;

export const RecoveryInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    ec2InstanceState: Schema_optionalKey(
      optionalRestJsonMember(EC2InstanceState),
    ),
    jobID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_13,
        ),
      ),
    ),
    recoveryInstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ),
    ),
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    failback: Schema_optionalKey(
      optionalRestJsonMember(RecoveryInstanceFailback),
    ),
    dataReplicationInfo: Schema_optionalKey(
      optionalRestJsonMember(RecoveryInstanceDataReplicationInfo),
    ),
    recoveryInstanceProperties: Schema_optionalKey(
      optionalRestJsonMember(RecoveryInstanceProperties),
    ),
    pointInTimeSnapshotDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    isDrill: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    originEnvironment: Schema_optionalKey(
      optionalRestJsonMember(OriginEnvironment),
    ),
    originAvailabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    agentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    sourceOutpostArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "RecoveryInstance" }),
);

export type RecoveryInstance = typeof RecoveryInstance.Type;

export const JobLogEventData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    conversionServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    targetInstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    rawError: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    conversionProperties: Schema_optionalKey(
      optionalRestJsonMember(ConversionProperties),
    ),
    eventResourceData: Schema_optionalKey(
      optionalRestJsonMember(EventResourceData),
    ),
    attemptCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(9).annotate({
            expected: "a value less than or equal to 9",
          }),
        ),
      ),
    ),
    maxAttemptsCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(9).annotate({
            expected: "a value less than or equal to 9",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "JobLogEventData" }),
);

export type JobLogEventData = typeof JobLogEventData.Type;

export const CreateRecoveryPlanStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanStep: RecoveryPlanStep,
    }),
  );

export type CreateRecoveryPlanStepResponseContent =
  typeof CreateRecoveryPlanStepResponseContent.Type;

export const GetRecoveryPlanStepResponseContent =
  CreateRecoveryPlanStepResponseContent;

export type GetRecoveryPlanStepResponseContent =
  typeof GetRecoveryPlanStepResponseContent.Type;

export const ListRecoveryPlanStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanSteps: Schema_Array(RecoveryPlanStep),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPlanStepsResponseContent =
  typeof ListRecoveryPlanStepsResponseContent.Type;

export const ReorderRecoveryPlanStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanSteps: Schema_Array(RecoveryPlanStep),
    }),
  );

export type ReorderRecoveryPlanStepsResponseContent =
  typeof ReorderRecoveryPlanStepsResponseContent.Type;

export const UpdateRecoveryPlanStepResponseContent =
  CreateRecoveryPlanStepResponseContent;

export type UpdateRecoveryPlanStepResponseContent =
  typeof UpdateRecoveryPlanStepResponseContent.Type;

export const GetRecoveryPlanExecutionStepResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionStep: RecoveryPlanExecutionStep,
    }),
  );

export type GetRecoveryPlanExecutionStepResponseContent =
  typeof GetRecoveryPlanExecutionStepResponseContent.Type;

export const RetryRecoveryPlanExecutionStepResponseContent =
  GetRecoveryPlanExecutionStepResponseContent;

export type RetryRecoveryPlanExecutionStepResponseContent =
  typeof RetryRecoveryPlanExecutionStepResponseContent.Type;

export const UpdateRecoveryPlanExecutionStepResponseContent =
  GetRecoveryPlanExecutionStepResponseContent;

export type UpdateRecoveryPlanExecutionStepResponseContent =
  typeof UpdateRecoveryPlanExecutionStepResponseContent.Type;

export const ListRecoveryPlanExecutionStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recoveryPlanExecutionSteps: Schema_Array(
        RecoveryPlanExecutionStepSummary,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionStepsResponseContent =
  typeof ListRecoveryPlanExecutionStepsResponseContent.Type;

export const LaunchActionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ssmAgentDiscoveryDatetime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    runs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LaunchActionRun)),
    ),
  }).annotate({ identifier: "LaunchActionsStatus" }),
);

export type LaunchActionsStatus = typeof LaunchActionsStatus.Type;

export const CreateExtendedSourceServerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServer: Schema_optionalKey(optionalRestJsonMember(SourceServer)),
    }),
  );

export type CreateExtendedSourceServerResponseContent =
  typeof CreateExtendedSourceServerResponseContent.Type;

export const DescribeSourceServersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SourceServer)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeSourceServersResponseContent =
  typeof DescribeSourceServersResponseContent.Type;

export const StartReplicationResponseContent =
  CreateExtendedSourceServerResponseContent;

export type StartReplicationResponseContent =
  typeof StartReplicationResponseContent.Type;

export const StopReplicationResponseContent =
  CreateExtendedSourceServerResponseContent;

export type StopReplicationResponseContent =
  typeof StopReplicationResponseContent.Type;

export const DescribeRecoveryInstancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecoveryInstance)),
      ),
    }),
  );

export type DescribeRecoveryInstancesResponseContent =
  typeof DescribeRecoveryInstancesResponseContent.Type;

export const JobLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    event: Schema_optionalKey(optionalRestJsonMember(JobLogEvent)),
    eventData: Schema_optionalKey(optionalRestJsonMember(JobLogEventData)),
  }).annotate({ identifier: "JobLog" }),
);

export type JobLog = typeof JobLog.Type;

export const ParticipatingServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    recoveryInstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ),
    ),
    launchStatus: Schema_optionalKey(optionalRestJsonMember(LaunchStatus)),
    launchActionsStatus: Schema_optionalKey(
      optionalRestJsonMember(LaunchActionsStatus),
    ),
  }).annotate({ identifier: "ParticipatingServer" }),
);

export type ParticipatingServer = typeof ParticipatingServer.Type;

export const DescribeJobLogItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobLog))),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type DescribeJobLogItemsResponseContent =
  typeof DescribeJobLogItemsResponseContent.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_13,
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(JobType)),
    initiatedBy: Schema_optionalKey(optionalRestJsonMember(InitiatedBy)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    endDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    participatingServers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipatingServer)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    participatingResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipatingResource)),
    ),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const AssociateSourceNetworkStackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      job: Schema_optionalKey(optionalRestJsonMember(Job)),
    }),
  );

export type AssociateSourceNetworkStackResponseContent =
  typeof AssociateSourceNetworkStackResponseContent.Type;

export const DescribeJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Job))),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type DescribeJobsResponseContent =
  typeof DescribeJobsResponseContent.Type;

export const StartFailbackLaunchResponseContent =
  AssociateSourceNetworkStackResponseContent;

export type StartFailbackLaunchResponseContent =
  typeof StartFailbackLaunchResponseContent.Type;

export const StartRecoveryResponseContent =
  AssociateSourceNetworkStackResponseContent;

export type StartRecoveryResponseContent =
  typeof StartRecoveryResponseContent.Type;

export const StartSourceNetworkRecoveryResponseContent =
  AssociateSourceNetworkStackResponseContent;

export type StartSourceNetworkRecoveryResponseContent =
  typeof StartSourceNetworkRecoveryResponseContent.Type;

export const TerminateRecoveryInstancesResponseContent =
  AssociateSourceNetworkStackResponseContent;

export type TerminateRecoveryInstancesResponseContent =
  typeof TerminateRecoveryInstancesResponseContent.Type;
