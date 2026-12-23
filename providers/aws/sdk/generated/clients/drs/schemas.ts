// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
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
  isPattern(new globalThis.RegExp("^sn-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:drs:[a-z0-9-]+:[0-9]{12}:[a-zA-Z0-9_/.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:[0-9a-zA-Z_-]+:){3}([0-9]{12,}):source-server\\/(s-[0-9a-zA-Z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.{16,2044}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[0-9]{12,}", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(us(-gov)?|ap|ca|cn|eu|eusc|sa|af|me|mx|il)-([a-z]{2}-)?(central|north|(north(?:east|west))|south|south(?:east|west)|east|west)-[0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^drsjob-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(s-[0-9a-zA-Z]{17}$|lct-[0-9a-zA-Z]{17})$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9]{1,5}.[0-9]{1,5}.[0-9]{1,5}(.[0-9]{4}.[0-9]{3}.[0-9]{4})?$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9-/:])+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 /_-]*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\$DEFAULT|\\$LATEST|[0-9]+)$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z ():/.,'-_#*;\\n]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?Z$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(us(-gov)?|ap|ca|cn|eu|eusc|sa|af|me|mx|il)-([a-z]{2}-)?(central|north|(north(?:east|west))|south|south(?:east|west)|east|west)-[0-9](-[a-z]{3}-[0-9]+)?[a-z]$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pit-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^snap-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9])+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9.-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^vol-([0-9a-fA-F]{8}|[0-9a-fA-F]{17})$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z ():/.,'-_#*;]*$", "u")),
);

export const AssociateSourceNetworkStackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceNetworkID: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(20),
        schemaPattern,
      ),
      cfnStackName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
    }),
  );

export type AssociateSourceNetworkStackRequest =
  typeof AssociateSourceNetworkStackRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    resourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
    Struct({
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      code: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      resourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      resourceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      serviceCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      quotaCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
    serviceCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    quotaCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const UninitializedAccountException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      code: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }),
);

export type UninitializedAccountException =
  typeof UninitializedAccountException.Type;

export const CancelRecoveryPlanExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryPlanExecutionArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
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
    Struct({
      sourceNetworkID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateSourceNetworkResponseContent =
  typeof CreateSourceNetworkResponseContent.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_13,
    ),
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteLaunchActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: Schema_String.check(schemaPattern_14),
    actionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_15,
    ),
  }),
);

export type DeleteLaunchActionRequest = typeof DeleteLaunchActionRequest.Type;

export const DeleteLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_16,
      ),
    }),
  );

export type DeleteLaunchConfigurationTemplateRequest =
  typeof DeleteLaunchConfigurationTemplateRequest.Type;

export const DeleteRecoveryInstanceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryInstanceID: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(19),
        schemaPattern_17,
      ),
    }),
);

export type DeleteRecoveryInstanceRequest =
  typeof DeleteRecoveryInstanceRequest.Type;

export const DeleteRecoveryPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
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
    Struct({
      recoveryPlanStepArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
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
    Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_9,
      ),
    }),
  );

export type DeleteReplicationConfigurationTemplateRequest =
  typeof DeleteReplicationConfigurationTemplateRequest.Type;

export const DeleteSourceNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceNetworkID: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(20),
      schemaPattern,
    ),
  }),
);

export type DeleteSourceNetworkRequest = typeof DeleteSourceNetworkRequest.Type;

export const DeleteSourceServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerID: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(19),
      schemaPattern_18,
    ),
  }),
);

export type DeleteSourceServerRequest = typeof DeleteSourceServerRequest.Type;

export const DescribeJobLogItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_13,
    ),
    maxResults: optionalKey(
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type DescribeJobLogItemsRequest = typeof DescribeJobLogItemsRequest.Type;

export const DescribeLaunchConfigurationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      launchConfigurationTemplateIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(21),
              isMaxCodePoints(21),
              schemaPattern_16,
            ),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeLaunchConfigurationTemplatesRequest =
  typeof DescribeLaunchConfigurationTemplatesRequest.Type;

export const DescribeReplicationConfigurationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationConfigurationTemplateIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(21),
              isMaxCodePoints(21),
              schemaPattern_9,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      maxResults: optionalKey(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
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
    Struct({
      s3DestinationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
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
    Struct({
      recoveryPlanExecutionStepArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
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
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type InitializeServiceRequest = typeof InitializeServiceRequest.Type;

export const ListExtensibleSourceServersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      stagingAccountID: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_11,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListExtensibleSourceServersRequest =
  typeof ListExtensibleSourceServersRequest.Type;

export const ListRecoveryPlanStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryPlanArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListRecoveryPlanStepsRequest =
  typeof ListRecoveryPlanStepsRequest.Type;

export const ListRecoveryPlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListRecoveryPlansRequest = typeof ListRecoveryPlansRequest.Type;

export const ListStagingAccountsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListStagingAccountsRequest = typeof ListStagingAccountsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ReorderRecoveryPlanStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryPlanArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      orderedStepArns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ).check(isMinLength(1), isMaxLength(20)),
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
    Struct({
      reversedDirectionSourceServerArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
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
    Struct({
      recoveryInstanceIDs: Schema_Array(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ).check(isMinLength(1), isMaxLength(200)),
    }),
  );

export type TerminateRecoveryInstancesRequest =
  typeof TerminateRecoveryInstancesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ).annotate({ format: "password" }),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateRecoveryPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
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
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    osByol: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    jobIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_13,
          ),
        ).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
    fromDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    toDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "DescribeJobsRequestFilters" }),
);

export type DescribeJobsRequestFilters = typeof DescribeJobsRequestFilters.Type;

export const DescribeRecoveryInstancesRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryInstanceIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(10),
              isMaxCodePoints(19),
              schemaPattern_17,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      sourceServerIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(19),
              isMaxCodePoints(19),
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
    Struct({
      fromDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      toDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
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
  Struct({
    snapshotID: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_27,
    ),
    sourceServerID: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(19),
      schemaPattern_18,
    ),
    expectedTimestamp: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    ebsSnapshots: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_28)),
      ),
    ),
  }).annotate({ identifier: "RecoverySnapshot" }),
);

export type RecoverySnapshot = typeof RecoverySnapshot.Type;

export const DescribeSourceNetworksRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceNetworkIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(20),
              schemaPattern,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      originAccountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
      originRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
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
    Struct({
      sourceServerIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(19),
              isMaxCodePoints(19),
              schemaPattern_18,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      hardwareId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      stagingAccountIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_11,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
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
  Struct({
    originAccountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    originRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    originAvailabilityZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    sourceOutpostArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(255),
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

export const MultiAzEnabledType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MultiAzEnabledType" }),
);

export type MultiAzEnabledType = typeof MultiAzEnabledType.Type;

export const LaunchIntoInstanceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      launchIntoEC2InstanceID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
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
    Struct({
      actionIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_15,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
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
  Struct({
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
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
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_18,
      ),
      recoverySnapshotID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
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
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_18,
      ),
      recoverySnapshotID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_27,
      ),
    }).annotate({ identifier: "RecoveryPlanExecutionSourceServer" }),
  );

export type RecoveryPlanExecutionSourceServer =
  typeof RecoveryPlanExecutionSourceServer.Type;

export const StartSourceNetworkRecoveryRequestNetworkEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceNetworkID: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(20),
        schemaPattern,
      ),
      cfnStackName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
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
  Struct({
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
  Struct({
    waitDurationMinutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(120).annotate({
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
  Struct({
    fqdn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    hostname: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    vmWareUuid: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    awsInstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "IdentificationHints" }),
);

export type IdentificationHints = typeof IdentificationHints.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    macAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    ips: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    ),
    isPrimary: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const Disk = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    bytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Disk" }),
);

export type Disk = typeof Disk.Type;

export const CPU = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cores: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    modelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "CPU" }),
);

export type CPU = typeof CPU.Type;

export const OS = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fullString: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Union(
    [
      Struct({
        sourceNetworkID: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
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
    Struct({
      deviceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      totalStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      replicatedStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      rescannedStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      backloggedStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
    internalDeviceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    bytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    ebsVolumeID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(21),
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
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
    ).annotate({
      identifier: "VolumeToSizeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VolumeToSizeMap = typeof VolumeToSizeMap.Type;

export const SourceNetworkData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceNetworkID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern,
        ),
      ),
    ),
    sourceVpc: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
    targetVpc: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
    stackName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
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
    isPropertyNames(Schema_String.check(schemaPattern_28)).annotate({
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
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateExtendedSourceServerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateExtendedSourceServerRequest =
  typeof CreateExtendedSourceServerRequest.Type;

export const CreateRecoveryPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateRecoveryPlanRequest = typeof CreateRecoveryPlanRequest.Type;

export const CreateSourceNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcID: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(21),
      schemaPattern_10,
    ),
    originAccountID: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_11,
    ),
    originRegion: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateSourceNetworkRequest = typeof CreateSourceNetworkRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartFailbackLaunchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryInstanceIDs: Schema_Array(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(19),
        schemaPattern_17,
      ),
    ).check(isMinLength(1), isMaxLength(200)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartFailbackLaunchRequest = typeof StartFailbackLaunchRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_5,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StagingSourceServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostname: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "StagingSourceServer" }),
);

export type StagingSourceServer = typeof StagingSourceServer.Type;

export const CreateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      exportBucketArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      postLaunchEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      launchIntoSourceInstance: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      recoveryMode: optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type CreateLaunchConfigurationTemplateRequest =
  typeof CreateLaunchConfigurationTemplateRequest.Type;

export const UpdateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_16,
      ),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      exportBucketArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      postLaunchEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      launchIntoSourceInstance: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      recoveryMode: optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type UpdateLaunchConfigurationTemplateRequest =
  typeof UpdateLaunchConfigurationTemplateRequest.Type;

export const LaunchConfigurationTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      launchConfigurationTemplateID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_16,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      exportBucketArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      postLaunchEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      launchIntoSourceInstance: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      recoveryMode: optionalKey(optionalRestJsonMember(RecoveryMode)),
    }).annotate({ identifier: "LaunchConfigurationTemplate" }),
);

export type LaunchConfigurationTemplate =
  typeof LaunchConfigurationTemplate.Type;

export const GetFailbackReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryInstanceID: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(19),
        schemaPattern_17,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      usePrivateIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
    }),
  );

export type GetFailbackReplicationConfigurationResponseContent =
  typeof GetFailbackReplicationConfigurationResponseContent.Type;

export const UpdateFailbackReplicationConfigurationRequest =
  GetFailbackReplicationConfigurationResponseContent;

export type UpdateFailbackReplicationConfigurationRequest =
  typeof UpdateFailbackReplicationConfigurationRequest.Type;

export const DescribeJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(optionalRestJsonMember(DescribeJobsRequestFilters)),
    maxResults: optionalKey(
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type DescribeJobsRequest = typeof DescribeJobsRequest.Type;

export const DescribeRecoveryInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(DescribeRecoveryInstancesRequestFilters),
      ),
      maxResults: optionalKey(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeRecoveryInstancesRequest =
  typeof DescribeRecoveryInstancesRequest.Type;

export const DescribeRecoverySnapshotsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_18,
      ),
      filters: optionalKey(
        optionalRestJsonMember(DescribeRecoverySnapshotsRequestFilters),
      ),
      order: optionalKey(optionalRestJsonMember(RecoverySnapshotsOrder)),
      maxResults: optionalKey(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeRecoverySnapshotsRequest =
  typeof DescribeRecoverySnapshotsRequest.Type;

export const DescribeRecoverySnapshotsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RecoverySnapshot)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeRecoverySnapshotsResponseContent =
  typeof DescribeRecoverySnapshotsResponseContent.Type;

export const DescribeSourceNetworksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(DescribeSourceNetworksRequestFilters),
      ),
      maxResults: optionalKey(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type DescribeSourceNetworksRequest =
  typeof DescribeSourceNetworksRequest.Type;

export const DescribeSourceServersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(DescribeSourceServersRequestFilters),
      ),
      maxResults: optionalKey(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type DescribeSourceServersRequest =
  typeof DescribeSourceServersRequest.Type;

export const GetLaunchConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_18,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      ec2LaunchTemplateID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      postLaunchEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      launchIntoInstanceProperties: optionalKey(
        optionalRestJsonMember(LaunchIntoInstanceProperties),
      ),
      recoveryMode: optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type GetLaunchConfigurationResponseContent =
  typeof GetLaunchConfigurationResponseContent.Type;

export const UpdateLaunchConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_18,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      postLaunchEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      launchIntoInstanceProperties: optionalKey(
        optionalRestJsonMember(LaunchIntoInstanceProperties),
      ),
      recoveryMode: optionalKey(optionalRestJsonMember(RecoveryMode)),
    }),
  );

export type UpdateLaunchConfigurationRequest =
  typeof UpdateLaunchConfigurationRequest.Type;

export const UpdateLaunchConfigurationResponseContent =
  GetLaunchConfigurationResponseContent;

export type UpdateLaunchConfigurationResponseContent =
  typeof UpdateLaunchConfigurationResponseContent.Type;

export const ListLaunchActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: Schema_String.check(schemaPattern_14),
    filters: optionalKey(optionalRestJsonMember(LaunchActionsRequestFilters)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListLaunchActionsRequest = typeof ListLaunchActionsRequest.Type;

export const ListRecoveryPlanExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryPlanArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(RecoveryPlanExecutionStatus)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionsRequest =
  typeof ListRecoveryPlanExecutionsRequest.Type;

export const ListStagingAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Account).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListStagingAccountsResponseContent =
  typeof ListStagingAccountsResponseContent.Type;

export const StartRecoveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServers: Schema_Array(StartRecoveryRequestSourceServer).check(
      isMinLength(1),
      isMaxLength(200),
    ),
    isDrill: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartRecoveryRequest = typeof StartRecoveryRequest.Type;

export const StartRecoveryPlanExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryPlanArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      mode: RecoveryPlanExecutionMode,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      sourceServers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryPlanExecutionSourceServer).check(
            isMinLength(0),
            isMaxLength(200),
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type StartRecoveryPlanExecutionRequest =
  typeof StartRecoveryPlanExecutionRequest.Type;

export const StartSourceNetworkRecoveryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceNetworks: Schema_Array(
        StartSourceNetworkRecoveryRequestNetworkEntry,
      ).check(isMinLength(1), isMaxLength(100)),
      deployAsNew: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type StartSourceNetworkRecoveryRequest =
  typeof StartSourceNetworkRecoveryRequest.Type;

export const ListRecoveryPlanExecutionStepsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(RecoveryPlanExecutionStepStatus),
      ),
    }).annotate({ identifier: "ListRecoveryPlanExecutionStepsFilter" }),
  );

export type ListRecoveryPlanExecutionStepsFilter =
  typeof ListRecoveryPlanExecutionStepsFilter.Type;

export const RecoveryPlanExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanExecutionArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    recoveryPlanArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    mode: RecoveryPlanExecutionMode,
    status: RecoveryPlanExecutionStatus,
    startedAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    completedAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    errorDetail: optionalKey(optionalRestJsonMember(ErrorDetail)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "RecoveryPlanExecution" }),
);

export type RecoveryPlanExecution = typeof RecoveryPlanExecution.Type;

export const RecoveryPlanExecutionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryPlanExecutionArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      recoveryPlanArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      mode: RecoveryPlanExecutionMode,
      status: RecoveryPlanExecutionStatus,
      startedAt: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(32),
        schemaPattern_24,
      ),
      errorDetail: optionalKey(optionalRestJsonMember(ErrorDetail)),
    }).annotate({ identifier: "RecoveryPlanExecutionSummary" }),
);

export type RecoveryPlanExecutionSummary =
  typeof RecoveryPlanExecutionSummary.Type;

export const RecoveryPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    status: RecoveryPlanStatus,
    createdAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "RecoveryPlan" }),
);

export type RecoveryPlan = typeof RecoveryPlan.Type;

export const RecoveryPlanSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    status: RecoveryPlanStatus,
    createdAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "RecoveryPlanSummary" }),
);

export type RecoveryPlanSummary = typeof RecoveryPlanSummary.Type;

export const PITPolicyRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleID: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    units: PITPolicyRuleUnits,
    interval: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    retentionDuration: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PITPolicyRule" }),
);

export type PITPolicyRule = typeof PITPolicyRule.Type;

export const SourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastUpdatedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    recommendedInstanceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    identificationHints: optionalKey(
      optionalRestJsonMember(IdentificationHints),
    ),
    networkInterfaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NetworkInterface).check(isMinLength(0), isMaxLength(32)),
      ),
    ),
    disks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Disk).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
    cpus: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CPU).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    ramBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    os: optionalKey(optionalRestJsonMember(OS)),
    supportsNitroInstances: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    architecture: optionalKey(optionalRestJsonMember(SourceServerArchitecture)),
  }).annotate({ identifier: "SourceProperties" }),
);

export type SourceProperties = typeof SourceProperties.Type;

export const StagingArea = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ExtensionStatus)),
    stagingAccountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    stagingSourceServerArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
  }).annotate({ identifier: "StagingArea" }),
);

export type StagingArea = typeof StagingArea.Type;

export const ReplicationConfigurationReplicatedDisk =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deviceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      isBootDisk: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationReplicatedDiskStagingDiskType,
        ),
      ),
      iops: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      throughput: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      optimizedStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationReplicatedDiskStagingDiskType,
        ),
      ),
    }).annotate({ identifier: "ReplicationConfigurationReplicatedDisk" }),
  );

export type ReplicationConfigurationReplicatedDisk =
  typeof ReplicationConfigurationReplicatedDisk.Type;

export const RecoveryPlanServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serverArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    impactLevel: optionalKey(
      optionalRestJsonMember(RecoveryPlanServerImpactLevel),
    ),
  }).annotate({ identifier: "RecoveryPlanServer" }),
);

export type RecoveryPlanServer = typeof RecoveryPlanServer.Type;

export const RecoveryPlanExecutionServer = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serverArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      impactLevel: optionalKey(
        optionalRestJsonMember(RecoveryPlanServerImpactLevel),
      ),
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_13,
          ),
        ),
      ),
    }).annotate({ identifier: "RecoveryPlanExecutionServer" }),
);

export type RecoveryPlanExecutionServer =
  typeof RecoveryPlanExecutionServer.Type;

export const ParticipatingResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    participatingResourceID: optionalKey(
      optionalRestJsonMember(ParticipatingResourceID),
    ),
    launchStatus: optionalKey(optionalRestJsonMember(LaunchStatus)),
  }).annotate({ identifier: "ParticipatingResource" }),
);

export type ParticipatingResource = typeof ParticipatingResource.Type;

export const RecoveryInstanceFailback = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failbackClientID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    failbackJobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_13,
        ),
      ),
    ),
    failbackInitiationTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(FailbackState)),
    agentLastSeenByServiceDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    failbackClientLastSeenByServiceDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    failbackToOriginalServer: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    firstByteDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    elapsedReplicationDuration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    failbackLaunchType: optionalKey(optionalRestJsonMember(FailbackLaunchType)),
  }).annotate({ identifier: "RecoveryInstanceFailback" }),
);

export type RecoveryInstanceFailback = typeof RecoveryInstanceFailback.Type;

export const RecoveryInstanceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastUpdatedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    identificationHints: optionalKey(
      optionalRestJsonMember(IdentificationHints),
    ),
    networkInterfaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NetworkInterface).check(isMinLength(0), isMaxLength(32)),
      ),
    ),
    disks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RecoveryInstanceDisk).check(
          isMinLength(0),
          isMaxLength(1000),
        ),
      ),
    ),
    cpus: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CPU).check(isMinLength(0), isMaxLength(256)),
      ),
    ),
    ramBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    os: optionalKey(optionalRestJsonMember(OS)),
  }).annotate({ identifier: "RecoveryInstanceProperties" }),
);

export type RecoveryInstanceProperties = typeof RecoveryInstanceProperties.Type;

export const RecoveryLifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiCallDateTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    jobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_13,
        ),
      ),
    ),
    lastRecoveryResult: optionalKey(optionalRestJsonMember(RecoveryResult)),
  }).annotate({ identifier: "RecoveryLifeCycle" }),
);

export type RecoveryLifeCycle = typeof RecoveryLifeCycle.Type;

export const DataReplicationInfoReplicatedDisk =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deviceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      totalStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      replicatedStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      rescannedStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      backloggedStorageBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      volumeStatus: optionalKey(optionalRestJsonMember(VolumeStatus)),
    }).annotate({ identifier: "DataReplicationInfoReplicatedDisk" }),
  );

export type DataReplicationInfoReplicatedDisk =
  typeof DataReplicationInfoReplicatedDisk.Type;

export const DataReplicationError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    error: optionalKey(optionalRestJsonMember(DataReplicationErrorString)),
    rawError: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
  }).annotate({ identifier: "DataReplicationError" }),
);

export type DataReplicationError = typeof DataReplicationError.Type;

export const LaunchActionParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_30,
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(LaunchActionParameterType)),
  }).annotate({ identifier: "LaunchActionParameter" }),
);

export type LaunchActionParameter = typeof LaunchActionParameter.Type;

export const EventResourceData = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      error: optionalKey(optionalRestJsonMember(FailbackReplicationError)),
      rawError: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "RecoveryInstanceDataReplicationError" }),
  );

export type RecoveryInstanceDataReplicationError =
  typeof RecoveryInstanceDataReplicationError.Type;

export const DataReplicationInitiationStep = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(DataReplicationInitiationStepName),
      ),
      status: optionalKey(
        optionalRestJsonMember(DataReplicationInitiationStepStatus),
      ),
    }).annotate({ identifier: "DataReplicationInitiationStep" }),
);

export type DataReplicationInitiationStep =
  typeof DataReplicationInitiationStep.Type;

export const LifeCycleLastLaunchInitiated = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiCallDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_13,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(LastLaunchType)),
    }).annotate({ identifier: "LifeCycleLastLaunchInitiated" }),
);

export type LifeCycleLastLaunchInitiated =
  typeof LifeCycleLastLaunchInitiated.Type;

export const VolumeToConversionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConversionMap).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
    ).annotate({
      identifier: "VolumeToConversionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VolumeToConversionMap = typeof VolumeToConversionMap.Type;

export const RecoveryInstanceDataReplicationInitiationStep =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          RecoveryInstanceDataReplicationInitiationStepName,
        ),
      ),
      status: optionalKey(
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
  Struct({
    productCodeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(25),
          isMaxCodePoints(25),
          schemaPattern_29,
        ),
      ),
    ),
    productCodeMode: optionalKey(optionalRestJsonMember(ProductCodeMode)),
  }).annotate({ identifier: "ProductCode" }),
);

export type ProductCode = typeof ProductCode.Type;

export const ListExtensibleSourceServersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(StagingSourceServer)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListExtensibleSourceServersResponseContent =
  typeof ListExtensibleSourceServersResponseContent.Type;

export const CreateLaunchConfigurationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      launchConfigurationTemplate: optionalKey(
        optionalRestJsonMember(LaunchConfigurationTemplate),
      ),
    }),
  );

export type CreateLaunchConfigurationTemplateResponseContent =
  typeof CreateLaunchConfigurationTemplateResponseContent.Type;

export const DescribeLaunchConfigurationTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LaunchConfigurationTemplate).check(
            isMinLength(0),
            isMaxLength(200),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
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
    Struct({
      recoveryPlanExecutionArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      filter: optionalKey(
        optionalRestJsonMember(ListRecoveryPlanExecutionStepsFilter),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionStepsRequest =
  typeof ListRecoveryPlanExecutionStepsRequest.Type;

export const CancelRecoveryPlanExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      recoveryPlanExecutions: Schema_Array(RecoveryPlanExecutionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionsResponseContent =
  typeof ListRecoveryPlanExecutionsResponseContent.Type;

export const CreateRecoveryPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      recoveryPlans: Schema_Array(RecoveryPlanSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRecoveryPlansResponseContent =
  typeof ListRecoveryPlansResponseContent.Type;

export const CreateReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      stagingAreaSubnetId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      associateDefaultSecurityGroup: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: Schema_Array(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ).check(isMinLength(0), isMaxLength(32)),
      replicationServerInstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      useDedicatedReplicationServer: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: ReplicationConfigurationEbsEncryption,
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: TagsMap,
      pitPolicy: Schema_Array(PITPolicyRule).check(
        isMinLength(3),
        isMaxLength(3),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      autoReplicateNewDisks: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
    }),
  );

export type CreateReplicationConfigurationTemplateRequest =
  typeof CreateReplicationConfigurationTemplateRequest.Type;

export const CreateReplicationConfigurationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_9,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(isMinLength(0), isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      useDedicatedReplicationServer: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(isMinLength(3), isMaxLength(3)),
        ),
      ),
      autoReplicateNewDisks: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
    }),
  );

export type CreateReplicationConfigurationTemplateResponseContent =
  typeof CreateReplicationConfigurationTemplateResponseContent.Type;

export const UpdateReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_9,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(isMinLength(0), isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      useDedicatedReplicationServer: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(isMinLength(3), isMaxLength(3)),
        ),
      ),
      autoReplicateNewDisks: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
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
    Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_9,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(isMinLength(0), isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      useDedicatedReplicationServer: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      ebsEncryption: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(isMinLength(3), isMaxLength(3)),
        ),
      ),
      autoReplicateNewDisks: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
    }).annotate({ identifier: "ReplicationConfigurationTemplate" }),
  );

export type ReplicationConfigurationTemplate =
  typeof ReplicationConfigurationTemplate.Type;

export const GetReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_18,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(isMinLength(0), isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      useDedicatedReplicationServer: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      replicatedDisks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationConfigurationReplicatedDisk).check(
            isMinLength(0),
            isMaxLength(60),
          ),
        ),
      ),
      ebsEncryption: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(isMinLength(3), isMaxLength(3)),
        ),
      ),
      autoReplicateNewDisks: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
    }),
  );

export type GetReplicationConfigurationResponseContent =
  typeof GetReplicationConfigurationResponseContent.Type;

export const UpdateReplicationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_18,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_7,
          ),
        ),
      ),
      associateDefaultSecurityGroup: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      replicationServersSecurityGroupsIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_8,
            ),
          ).check(isMinLength(0), isMaxLength(32)),
        ),
      ),
      replicationServerInstanceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      useDedicatedReplicationServer: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      defaultLargeStagingDiskType: optionalKey(
        optionalRestJsonMember(
          ReplicationConfigurationDefaultLargeStagingDiskType,
        ),
      ),
      replicatedDisks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationConfigurationReplicatedDisk).check(
            isMinLength(0),
            isMaxLength(60),
          ),
        ),
      ),
      ebsEncryption: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationEbsEncryption),
      ),
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      pitPolicy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PITPolicyRule).check(isMinLength(3), isMaxLength(3)),
        ),
      ),
      autoReplicateNewDisks: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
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
    Struct({
      recoveryPlanExecutionStepArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      status: optionalKey(
        optionalRestJsonMember(RecoveryPlanExecutionStepStatus),
      ),
      servers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryPlanServer).check(
            isMinLength(1),
            isMaxLength(100),
          ),
        ),
      ),
      waitDurationMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(120).annotate({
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
  Struct({
    servers: Schema_Array(RecoveryPlanServer).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "ServerStepConfiguration" }),
);

export type ServerStepConfiguration = typeof ServerStepConfiguration.Type;

export const ExecutionServerStepConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      servers: Schema_Array(RecoveryPlanExecutionServer).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }).annotate({ identifier: "ExecutionServerStepConfiguration" }),
  );

export type ExecutionServerStepConfiguration =
  typeof ExecutionServerStepConfiguration.Type;

export const SourceNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceNetworkID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern,
        ),
      ),
    ),
    sourceVpcID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    replicationStatus: optionalKey(optionalRestJsonMember(ReplicationStatus)),
    replicationStatusDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
    cfnStackName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    sourceRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    sourceAccountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    lastRecovery: optionalKey(optionalRestJsonMember(RecoveryLifeCycle)),
    launchedVpcID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(21),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "SourceNetwork" }),
);

export type SourceNetwork = typeof SourceNetwork.Type;

export const LaunchActionParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LaunchActionParameter).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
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
  Struct({
    startDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    nextAttemptDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    steps: optionalKey(
      optionalRestJsonMember(Schema_Array(DataReplicationInitiationStep)),
    ),
  }).annotate({ identifier: "DataReplicationInitiation" }),
);

export type DataReplicationInitiation = typeof DataReplicationInitiation.Type;

export const LifeCycleLastLaunch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    initiated: optionalKey(
      optionalRestJsonMember(LifeCycleLastLaunchInitiated),
    ),
    status: optionalKey(optionalRestJsonMember(LaunchStatus)),
  }).annotate({ identifier: "LifeCycleLastLaunch" }),
);

export type LifeCycleLastLaunch = typeof LifeCycleLastLaunch.Type;

export const RecoveryInstanceDataReplicationInitiation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      startDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      steps: optionalKey(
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
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
    ).annotate({
      identifier: "VolumeToProductCodes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VolumeToProductCodes = typeof VolumeToProductCodes.Type;

export const DescribeReplicationConfigurationTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ReplicationConfigurationTemplate)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeReplicationConfigurationTemplatesResponseContent =
  typeof DescribeReplicationConfigurationTemplatesResponseContent.Type;

export const RecoveryPlanStepConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          serverStepConfiguration: ServerStepConfiguration,
        }).annotate({ title: "serverStepConfiguration" }),
        Struct({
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
    Union(
      [
        Struct({
          executionServerStepConfiguration: ExecutionServerStepConfiguration,
        }).annotate({ title: "executionServerStepConfiguration" }),
        Struct({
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
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(SourceNetwork))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeSourceNetworksResponseContent =
  typeof DescribeSourceNetworksResponseContent.Type;

export const StartSourceNetworkReplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceNetwork: optionalKey(optionalRestJsonMember(SourceNetwork)),
    }),
  );

export type StartSourceNetworkReplicationResponseContent =
  typeof StartSourceNetworkReplicationResponseContent.Type;

export const StopSourceNetworkReplicationResponseContent =
  StartSourceNetworkReplicationResponseContent;

export type StopSourceNetworkReplicationResponseContent =
  typeof StopSourceNetworkReplicationResponseContent.Type;

export const PutLaunchActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceId: Schema_String.check(schemaPattern_14),
    actionCode: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_20,
    ),
    order: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    actionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_15,
    ),
    optional: Schema_Boolean,
    active: Schema_Boolean,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_21,
    ),
    actionVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_22,
    ),
    category: LaunchActionCategory,
    parameters: optionalKey(optionalRestJsonMember(LaunchActionParameters)),
    description: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
      schemaPattern_23,
    ),
  }),
);

export type PutLaunchActionRequest = typeof PutLaunchActionRequest.Type;

export const PutLaunchActionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      actionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_15,
          ),
        ),
      ),
      actionCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_20,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(LaunchActionType)),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_21,
          ),
        ),
      ),
      active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      order: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      actionVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(10),
            schemaPattern_22,
          ),
        ),
      ),
      optional: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      parameters: optionalKey(optionalRestJsonMember(LaunchActionParameters)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_23,
          ),
        ),
      ),
      category: optionalKey(optionalRestJsonMember(LaunchActionCategory)),
    }),
);

export type PutLaunchActionResponseContent =
  typeof PutLaunchActionResponseContent.Type;

export const LaunchAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    actionCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_20,
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(LaunchActionType)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_21,
        ),
      ),
    ),
    active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    order: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    actionVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(10),
          schemaPattern_22,
        ),
      ),
    ),
    optional: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parameters: optionalKey(optionalRestJsonMember(LaunchActionParameters)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_23,
        ),
      ),
    ),
    category: optionalKey(optionalRestJsonMember(LaunchActionCategory)),
  }).annotate({ identifier: "LaunchAction" }),
);

export type LaunchAction = typeof LaunchAction.Type;

export const DataReplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lagDuration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    etaDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    replicatedDisks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DataReplicationInfoReplicatedDisk).check(
          isMinLength(0),
          isMaxLength(60),
        ),
      ),
    ),
    dataReplicationState: optionalKey(
      optionalRestJsonMember(DataReplicationState),
    ),
    dataReplicationInitiation: optionalKey(
      optionalRestJsonMember(DataReplicationInitiation),
    ),
    dataReplicationError: optionalKey(
      optionalRestJsonMember(DataReplicationError),
    ),
    stagingAvailabilityZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    stagingOutpostArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "DataReplicationInfo" }),
);

export type DataReplicationInfo = typeof DataReplicationInfo.Type;

export const LifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addedToServiceDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    firstByteDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    elapsedReplicationDuration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    lastSeenByServiceDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    lastLaunch: optionalKey(optionalRestJsonMember(LifeCycleLastLaunch)),
  }).annotate({ identifier: "LifeCycle" }),
);

export type LifeCycle = typeof LifeCycle.Type;

export const RecoveryInstanceDataReplicationInfo =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lagDuration: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      etaDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_24,
          ),
        ),
      ),
      replicatedDisks: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecoveryInstanceDataReplicationInfoReplicatedDisk).check(
            isMinLength(0),
            isMaxLength(60),
          ),
        ),
      ),
      dataReplicationState: optionalKey(
        optionalRestJsonMember(RecoveryInstanceDataReplicationState),
      ),
      dataReplicationInitiation: optionalKey(
        optionalRestJsonMember(RecoveryInstanceDataReplicationInitiation),
      ),
      dataReplicationError: optionalKey(
        optionalRestJsonMember(RecoveryInstanceDataReplicationError),
      ),
      stagingAvailabilityZone: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_25,
          ),
        ),
      ),
      stagingOutpostArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(255),
            schemaPattern_26,
          ),
        ),
      ),
    }).annotate({ identifier: "RecoveryInstanceDataReplicationInfo" }),
  );

export type RecoveryInstanceDataReplicationInfo =
  typeof RecoveryInstanceDataReplicationInfo.Type;

export const ConversionProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    volumeToConversionMap: optionalKey(
      optionalRestJsonMember(VolumeToConversionMap),
    ),
    rootVolumeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    forceUefi: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dataTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    volumeToVolumeSize: optionalKey(optionalRestJsonMember(VolumeToSizeMap)),
    volumeToProductCodes: optionalKey(
      optionalRestJsonMember(VolumeToProductCodes),
    ),
  }).annotate({ identifier: "ConversionProperties" }),
);

export type ConversionProperties = typeof ConversionProperties.Type;

export const CreateRecoveryPlanStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryPlanArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      stepName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      stepOrder: optionalKey(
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
      configuration: RecoveryPlanStepConfiguration,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
    }),
);

export type CreateRecoveryPlanStepRequest =
  typeof CreateRecoveryPlanStepRequest.Type;

export const UpdateRecoveryPlanStepRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recoveryPlanStepArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      stepName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(RecoveryPlanStepConfiguration),
      ),
    }),
);

export type UpdateRecoveryPlanStepRequest =
  typeof UpdateRecoveryPlanStepRequest.Type;

export const RecoveryPlanStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanStepArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    stepOrder: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
    stepName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    configuration: RecoveryPlanStepConfiguration,
    createdAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "RecoveryPlanStep" }),
);

export type RecoveryPlanStep = typeof RecoveryPlanStep.Type;

export const RecoveryPlanExecutionStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recoveryPlanExecutionStepArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    stepIndex: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
    status: RecoveryPlanExecutionStepStatus,
    stepName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    configuration: RecoveryPlanExecutionStepConfiguration,
    errorDetail: optionalKey(optionalRestJsonMember(ErrorDetail)),
    attempt: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    createdAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
    updatedAt: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(32),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "RecoveryPlanExecutionStep" }),
);

export type RecoveryPlanExecutionStep = typeof RecoveryPlanExecutionStep.Type;

export const RecoveryPlanExecutionStepSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recoveryPlanExecutionStepArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      stepName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_6,
      ),
      stepIndex: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
      status: RecoveryPlanExecutionStepStatus,
      configuration: RecoveryPlanExecutionStepConfiguration,
      errorDetail: optionalKey(optionalRestJsonMember(ErrorDetail)),
    }).annotate({ identifier: "RecoveryPlanExecutionStepSummary" }),
  );

export type RecoveryPlanExecutionStepSummary =
  typeof RecoveryPlanExecutionStepSummary.Type;

export const ListLaunchActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LaunchAction).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListLaunchActionsResponseContent =
  typeof ListLaunchActionsResponseContent.Type;

export const LaunchActionRun = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: optionalKey(optionalRestJsonMember(LaunchAction)),
    runId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(LaunchActionRunStatus)),
    failureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "LaunchActionRun" }),
);

export type LaunchActionRun = typeof LaunchActionRun.Type;

export const DisconnectSourceServerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_18,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      recoveryInstanceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(19),
            schemaPattern_17,
          ),
        ),
      ),
      lastLaunchResult: optionalKey(optionalRestJsonMember(LastLaunchResult)),
      dataReplicationInfo: optionalKey(
        optionalRestJsonMember(DataReplicationInfo),
      ),
      lifeCycle: optionalKey(optionalRestJsonMember(LifeCycle)),
      sourceProperties: optionalKey(optionalRestJsonMember(SourceProperties)),
      stagingArea: optionalKey(optionalRestJsonMember(StagingArea)),
      sourceCloudProperties: optionalKey(
        optionalRestJsonMember(SourceCloudProperties),
      ),
      replicationDirection: optionalKey(
        optionalRestJsonMember(ReplicationDirection),
      ),
      reversedDirectionSourceServerArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      sourceNetworkID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern,
          ),
        ),
      ),
      agentVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      multiAzEnabledType: optionalKey(
        optionalRestJsonMember(MultiAzEnabledType),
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
  Struct({
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    recoveryInstanceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ),
    ),
    lastLaunchResult: optionalKey(optionalRestJsonMember(LastLaunchResult)),
    dataReplicationInfo: optionalKey(
      optionalRestJsonMember(DataReplicationInfo),
    ),
    lifeCycle: optionalKey(optionalRestJsonMember(LifeCycle)),
    sourceProperties: optionalKey(optionalRestJsonMember(SourceProperties)),
    stagingArea: optionalKey(optionalRestJsonMember(StagingArea)),
    sourceCloudProperties: optionalKey(
      optionalRestJsonMember(SourceCloudProperties),
    ),
    replicationDirection: optionalKey(
      optionalRestJsonMember(ReplicationDirection),
    ),
    reversedDirectionSourceServerArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    sourceNetworkID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern,
        ),
      ),
    ),
    agentVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    multiAzEnabledType: optionalKey(optionalRestJsonMember(MultiAzEnabledType)),
  }).annotate({ identifier: "SourceServer" }),
);

export type SourceServer = typeof SourceServer.Type;

export const RecoveryInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    ec2InstanceState: optionalKey(optionalRestJsonMember(EC2InstanceState)),
    jobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_13,
        ),
      ),
    ),
    recoveryInstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ),
    ),
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    failback: optionalKey(optionalRestJsonMember(RecoveryInstanceFailback)),
    dataReplicationInfo: optionalKey(
      optionalRestJsonMember(RecoveryInstanceDataReplicationInfo),
    ),
    recoveryInstanceProperties: optionalKey(
      optionalRestJsonMember(RecoveryInstanceProperties),
    ),
    pointInTimeSnapshotDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    isDrill: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    originEnvironment: optionalKey(optionalRestJsonMember(OriginEnvironment)),
    originAvailabilityZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    agentVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    sourceOutpostArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "RecoveryInstance" }),
);

export type RecoveryInstance = typeof RecoveryInstance.Type;

export const JobLogEventData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    conversionServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    targetInstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    rawError: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    conversionProperties: optionalKey(
      optionalRestJsonMember(ConversionProperties),
    ),
    eventResourceData: optionalKey(optionalRestJsonMember(EventResourceData)),
    attemptCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(9).annotate({
            expected: "a value less than or equal to 9",
          }),
        ),
      ),
    ),
    maxAttemptsCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(9).annotate({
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
    Struct({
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
    Struct({
      recoveryPlanSteps: Schema_Array(RecoveryPlanStep),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRecoveryPlanStepsResponseContent =
  typeof ListRecoveryPlanStepsResponseContent.Type;

export const ReorderRecoveryPlanStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
    Struct({
      recoveryPlanExecutionSteps: Schema_Array(
        RecoveryPlanExecutionStepSummary,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRecoveryPlanExecutionStepsResponseContent =
  typeof ListRecoveryPlanExecutionStepsResponseContent.Type;

export const LaunchActionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ssmAgentDiscoveryDatetime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    runs: optionalKey(optionalRestJsonMember(Schema_Array(LaunchActionRun))),
  }).annotate({ identifier: "LaunchActionsStatus" }),
);

export type LaunchActionsStatus = typeof LaunchActionsStatus.Type;

export const CreateExtendedSourceServerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServer: optionalKey(optionalRestJsonMember(SourceServer)),
    }),
  );

export type CreateExtendedSourceServerResponseContent =
  typeof CreateExtendedSourceServerResponseContent.Type;

export const DescribeSourceServersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(SourceServer))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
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
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RecoveryInstance)),
      ),
    }),
  );

export type DescribeRecoveryInstancesResponseContent =
  typeof DescribeRecoveryInstancesResponseContent.Type;

export const JobLog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    event: optionalKey(optionalRestJsonMember(JobLogEvent)),
    eventData: optionalKey(optionalRestJsonMember(JobLogEventData)),
  }).annotate({ identifier: "JobLog" }),
);

export type JobLog = typeof JobLog.Type;

export const ParticipatingServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_18,
        ),
      ),
    ),
    recoveryInstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(19),
          schemaPattern_17,
        ),
      ),
    ),
    launchStatus: optionalKey(optionalRestJsonMember(LaunchStatus)),
    launchActionsStatus: optionalKey(
      optionalRestJsonMember(LaunchActionsStatus),
    ),
  }).annotate({ identifier: "ParticipatingServer" }),
);

export type ParticipatingServer = typeof ParticipatingServer.Type;

export const DescribeJobLogItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(JobLog))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeJobLogItemsResponseContent =
  typeof DescribeJobLogItemsResponseContent.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_13,
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(JobType)),
    initiatedBy: optionalKey(optionalRestJsonMember(InitiatedBy)),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    endDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_24,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(JobStatus)),
    participatingServers: optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipatingServer)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    participatingResources: optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipatingResource)),
    ),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const AssociateSourceNetworkStackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      job: optionalKey(optionalRestJsonMember(Job)),
    }),
  );

export type AssociateSourceNetworkStackResponseContent =
  typeof AssociateSourceNetworkStackResponseContent.Type;

export const DescribeJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(Job))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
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
