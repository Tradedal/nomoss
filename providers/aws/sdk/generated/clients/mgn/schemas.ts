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
  isUnique as Schema_isUnique,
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
  Schema_isPattern(new globalThis.RegExp("^app-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[0-9]{12,}", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\s\\x00]( *[^\\s\\x00])*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?Z$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^wave-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vcc-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("(^i-[0-9a-zA-Z]{17}$)|(^mi-[0-9a-zA-Z]{17}$)", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^connector-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((arn:[\\w-]+:kms:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:((alias|key)\\/[a-zA-Z0-9:/_-]{1,256}))|())$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^lct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^lt-[0-9a-z]{17}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^nmd-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^mgnjob-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^export-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^import-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[0-9a-zA-Z]$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\$DEFAULT|\\$LATEST|[0-9]+)$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z ():/.,'-_#*;\\n]*$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(linux|windows)$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.\\-_]{1,255}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]{1,1020}\\.csv$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_\\-]{0,61}[a-zA-Z0-9_])?\\.)+[a-zA-Z]{2,63}$|^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)\\.?\\b){4}$|^(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:secretsmanager:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:secret:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:mgn:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:connector\\/(connector-[0-9a-zA-Z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((25[0-4]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\\/(1[6-9]|2[0-8])$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+\\-=._:/@]*$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9\\s+\\-=._:/@]*$", "u"),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^AWS::([A-Z\\d]){2,10}::[a-zA-Z\\d]{2,30}$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$", "u"),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:cloudformation:[a-z0-9-]+:[0-9]{12}:stack\\/[a-zA-Z0-9-]+\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9])+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]{1,1024}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]{32}$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9/:_\\.-])+$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9_\\.-])+$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_]+(\\.[a-zA-Z0-9_\\[\\]]+)*$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}\\/[0-9]{1,2}$", "u"),
  ),
);

export const ArchiveApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationID: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern,
    ),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ArchiveApplicationRequest = typeof ArchiveApplicationRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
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
      quotaValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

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

export const ArchiveWaveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waveID: Schema_String.check(
      Schema_isMinCodePoints(22),
      Schema_isMaxCodePoints(22),
      schemaPattern_6,
    ),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ArchiveWaveRequest = typeof ArchiveWaveRequest.Type;

export const AssociateApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      waveID: Schema_String.check(
        Schema_isMinCodePoints(22),
        Schema_isMaxCodePoints(22),
        schemaPattern_6,
      ),
      applicationIDs: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type AssociateApplicationsRequest =
  typeof AssociateApplicationsRequest.Type;

export const AssociateSourceServersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern,
      ),
      sourceServerIDs: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type AssociateSourceServersRequest =
  typeof AssociateSourceServersRequest.Type;

export const AccessDeniedException = UninitializedAccountException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DeleteApplicationRequest = ArchiveApplicationRequest;

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorID: Schema_String.check(
      Schema_isMinCodePoints(27),
      Schema_isMaxCodePoints(27),
      schemaPattern_11,
    ),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_19,
    ),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
    }),
  );

export type DeleteLaunchConfigurationTemplateRequest =
  typeof DeleteLaunchConfigurationTemplateRequest.Type;

export const DeleteNetworkMigrationDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
    }),
  );

export type DeleteNetworkMigrationDefinitionRequest =
  typeof DeleteNetworkMigrationDefinitionRequest.Type;

export const DeleteReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_18,
      ),
    }),
  );

export type DeleteReplicationConfigurationTemplateRequest =
  typeof DeleteReplicationConfigurationTemplateRequest.Type;

export const DeleteSourceServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(19),
      schemaPattern_7,
    ),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteSourceServerRequest = typeof DeleteSourceServerRequest.Type;

export const DeleteVcenterClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vcenterClientID: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_8,
    ),
  }),
);

export type DeleteVcenterClientRequest = typeof DeleteVcenterClientRequest.Type;

export const DeleteWaveRequest = ArchiveWaveRequest;

export type DeleteWaveRequest = typeof DeleteWaveRequest.Type;

export const DescribeJobLogItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_19,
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
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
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
              schemaPattern_13,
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
              schemaPattern_18,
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

export type DescribeReplicationConfigurationTemplatesRequest =
  typeof DescribeReplicationConfigurationTemplatesRequest.Type;

export const DescribeVcenterClientsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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

export type DescribeVcenterClientsRequest =
  typeof DescribeVcenterClientsRequest.Type;

export const DisassociateApplicationsRequest = AssociateApplicationsRequest;

export type DisassociateApplicationsRequest =
  typeof DisassociateApplicationsRequest.Type;

export const DisassociateSourceServersRequest = AssociateSourceServersRequest;

export type DisassociateSourceServersRequest =
  typeof DisassociateSourceServersRequest.Type;

export const DisconnectFromServiceRequest = DeleteSourceServerRequest;

export type DisconnectFromServiceRequest =
  typeof DisconnectFromServiceRequest.Type;

export const FinalizeCutoverRequest = DeleteSourceServerRequest;

export type FinalizeCutoverRequest = typeof FinalizeCutoverRequest.Type;

export const GetLaunchConfigurationRequest = DeleteSourceServerRequest;

export type GetLaunchConfigurationRequest =
  typeof GetLaunchConfigurationRequest.Type;

export const GetNetworkMigrationDefinitionRequest =
  DeleteNetworkMigrationDefinitionRequest;

export type GetNetworkMigrationDefinitionRequest =
  typeof GetNetworkMigrationDefinitionRequest.Type;

export const GetNetworkMigrationMapperSegmentConstructRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      segmentID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      constructID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
    }),
  );

export type GetNetworkMigrationMapperSegmentConstructRequest =
  typeof GetNetworkMigrationMapperSegmentConstructRequest.Type;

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

export const ListExportErrorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_21,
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

export type ListExportErrorsRequest = typeof ListExportErrorsRequest.Type;

export const ListImportErrorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_22,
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

export type ListImportErrorsRequest = typeof ListImportErrorsRequest.Type;

export const ListManagedAccountsRequest = DescribeVcenterClientsRequest;

export type ListManagedAccountsRequest = typeof ListManagedAccountsRequest.Type;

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

export const ListNetworkMigrationDeployedStacksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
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

export type ListNetworkMigrationDeployedStacksRequest =
  typeof ListNetworkMigrationDeployedStacksRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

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

export const MarkAsArchivedRequest = DeleteSourceServerRequest;

export type MarkAsArchivedRequest = typeof MarkAsArchivedRequest.Type;

export const PauseReplicationRequest = DeleteSourceServerRequest;

export type PauseReplicationRequest = typeof PauseReplicationRequest.Type;

export const RemoveSourceServerActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_7,
      ),
      actionID: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_23,
      ),
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type RemoveSourceServerActionRequest =
  typeof RemoveSourceServerActionRequest.Type;

export const RemoveTemplateActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
      actionID: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_23,
      ),
    }),
);

export type RemoveTemplateActionRequest =
  typeof RemoveTemplateActionRequest.Type;

export const ResumeReplicationRequest = DeleteSourceServerRequest;

export type ResumeReplicationRequest = typeof ResumeReplicationRequest.Type;

export const RetryDataReplicationRequest = DeleteSourceServerRequest;

export type RetryDataReplicationRequest =
  typeof RetryDataReplicationRequest.Type;

export const StartImportFileEnrichmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
    }),
  );

export type StartImportFileEnrichmentResponseContent =
  typeof StartImportFileEnrichmentResponseContent.Type;

export const StartNetworkMigrationAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
    }),
  );

export type StartNetworkMigrationAnalysisRequest =
  typeof StartNetworkMigrationAnalysisRequest.Type;

export const StartNetworkMigrationAnalysisResponseContent =
  StartImportFileEnrichmentResponseContent;

export type StartNetworkMigrationAnalysisResponseContent =
  typeof StartNetworkMigrationAnalysisResponseContent.Type;

export const StartNetworkMigrationCodeGenerationResponseContent =
  StartImportFileEnrichmentResponseContent;

export type StartNetworkMigrationCodeGenerationResponseContent =
  typeof StartNetworkMigrationCodeGenerationResponseContent.Type;

export const StartNetworkMigrationDeploymentRequest =
  StartNetworkMigrationAnalysisRequest;

export type StartNetworkMigrationDeploymentRequest =
  typeof StartNetworkMigrationDeploymentRequest.Type;

export const StartNetworkMigrationDeploymentResponseContent =
  StartImportFileEnrichmentResponseContent;

export type StartNetworkMigrationDeploymentResponseContent =
  typeof StartNetworkMigrationDeploymentResponseContent.Type;

export const StartNetworkMigrationMappingResponseContent =
  StartImportFileEnrichmentResponseContent;

export type StartNetworkMigrationMappingResponseContent =
  typeof StartNetworkMigrationMappingResponseContent.Type;

export const StartNetworkMigrationMappingUpdateResponseContent =
  StartImportFileEnrichmentResponseContent;

export type StartNetworkMigrationMappingUpdateResponseContent =
  typeof StartNetworkMigrationMappingUpdateResponseContent.Type;

export const StartReplicationRequest = DeleteSourceServerRequest;

export type StartReplicationRequest = typeof StartReplicationRequest.Type;

export const StopReplicationRequest = DeleteSourceServerRequest;

export type StopReplicationRequest = typeof StopReplicationRequest.Type;

export const UnarchiveApplicationRequest = ArchiveApplicationRequest;

export type UnarchiveApplicationRequest =
  typeof UnarchiveApplicationRequest.Type;

export const UnarchiveWaveRequest = ArchiveWaveRequest;

export type UnarchiveWaveRequest = typeof UnarchiveWaveRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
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

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationID: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateWaveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waveID: Schema_String.check(
      Schema_isMinCodePoints(22),
      Schema_isMaxCodePoints(22),
      schemaPattern_6,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateWaveRequest = typeof UpdateWaveRequest.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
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

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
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
          Schema_isMaxCodePoints(256),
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
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const ReplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationType" }),
);

export type ReplicationType = typeof ReplicationType.Type;

export const SourceServerConnectorAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      credentialsSecretArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(256),
            schemaPattern_33,
          ),
        ),
      ),
      connectorArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(27),
            Schema_isMaxCodePoints(100),
            schemaPattern_34,
          ),
        ),
      ),
    }).annotate({ identifier: "SourceServerConnectorAction" }),
);

export type SourceServerConnectorAction =
  typeof SourceServerConnectorAction.Type;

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

export const ConnectorSsmCommandConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3OutputEnabled: Schema_Boolean,
    outputS3BucketName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    cloudWatchOutputEnabled: Schema_Boolean,
    cloudWatchLogGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_35,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectorSsmCommandConfig" }),
);

export type ConnectorSsmCommandConfig = typeof ConnectorSsmCommandConfig.Type;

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

export const BootMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BootMode" }),
);

export type BootMode = typeof BootMode.Type;

export const TargetS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_String.check(schemaPattern_27),
    s3BucketOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "TargetS3Configuration" }),
);

export type TargetS3Configuration = typeof TargetS3Configuration.Type;

export const TargetDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetDeployment" }),
);

export type TargetDeployment = typeof TargetDeployment.Type;

export const VpcProvisioningStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcProvisioningStrategy" }),
);

export type VpcProvisioningStrategy = typeof VpcProvisioningStrategy.Type;

export const CidrMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    originalCidr: Schema_String.check(
      Schema_isMinCodePoints(9),
      Schema_isMaxCodePoints(18),
      schemaPattern_36,
    ),
    updatedCidr: Schema_String.check(
      Schema_isMinCodePoints(9),
      Schema_isMaxCodePoints(18),
      schemaPattern_36,
    ),
  }).annotate({ identifier: "CidrMapping" }),
);

export type CidrMapping = typeof CidrMapping.Type;

export const ScopeTagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_37,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(40).annotate({
        expected: "a value with at most 40 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_38,
        ),
      ).annotate({
        identifier: "ScopeTagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ScopeTagsMap = typeof ScopeTagsMap.Type;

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
            schemaPattern_19,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
      ),
    ),
    fromDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    toDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "DescribeJobsRequestFilters" }),
);

export type DescribeJobsRequestFilters = typeof DescribeJobsRequestFilters.Type;

export const ListApplicationsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(21),
              Schema_isMaxCodePoints(21),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
      isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      waveIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(22),
              Schema_isMaxCodePoints(22),
              schemaPattern_6,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "ListApplicationsRequestFilters" }),
);

export type ListApplicationsRequestFilters =
  typeof ListApplicationsRequestFilters.Type;

export const ListConnectorsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(27),
              Schema_isMaxCodePoints(27),
              schemaPattern_11,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
        ),
      ),
    }).annotate({ identifier: "ListConnectorsRequestFilters" }),
);

export type ListConnectorsRequestFilters =
  typeof ListConnectorsRequestFilters.Type;

export const ListExportsRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportIDs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_21,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ListExportsRequestFilters" }),
);

export type ListExportsRequestFilters = typeof ListExportsRequestFilters.Type;

export const ListImportFileEnrichmentsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListImportFileEnrichmentsFilters" }),
  );

export type ListImportFileEnrichmentsFilters =
  typeof ListImportFileEnrichmentsFilters.Type;

export const ListImportsRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importIDs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_22,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ListImportsRequestFilters" }),
);

export type ListImportsRequestFilters = typeof ListImportsRequestFilters.Type;

export const ManagedAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ManagedAccount" }),
);

export type ManagedAccount = typeof ManagedAccount.Type;

export const ListNetworkMigrationAnalysesFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationAnalysesFilters" }),
  );

export type ListNetworkMigrationAnalysesFilters =
  typeof ListNetworkMigrationAnalysesFilters.Type;

export const ListNetworkMigrationAnalysisResultsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_40)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationAnalysisResultsFilters" }),
  );

export type ListNetworkMigrationAnalysisResultsFilters =
  typeof ListNetworkMigrationAnalysisResultsFilters.Type;

export const ListNetworkMigrationCodeGenerationSegmentsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      segmentIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "ListNetworkMigrationCodeGenerationSegmentsFilters",
    }),
  );

export type ListNetworkMigrationCodeGenerationSegmentsFilters =
  typeof ListNetworkMigrationCodeGenerationSegmentsFilters.Type;

export const ListNetworkMigrationCodeGenerationsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationCodeGenerationsFilters" }),
  );

export type ListNetworkMigrationCodeGenerationsFilters =
  typeof ListNetworkMigrationCodeGenerationsFilters.Type;

export const ListNetworkMigrationDefinitionsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(21),
              Schema_isMaxCodePoints(21),
              schemaPattern_15,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
        ),
      ),
    }).annotate({
      identifier: "ListNetworkMigrationDefinitionsRequestFilters",
    }),
  );

export type ListNetworkMigrationDefinitionsRequestFilters =
  typeof ListNetworkMigrationDefinitionsRequestFilters.Type;

export const ListNetworkMigrationDeployerJobFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationDeployerJobFilters" }),
  );

export type ListNetworkMigrationDeployerJobFilters =
  typeof ListNetworkMigrationDeployerJobFilters.Type;

export const ListNetworkMigrationMapperSegmentConstructsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      constructIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
      constructTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(24),
              schemaPattern_39,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "ListNetworkMigrationMapperSegmentConstructsFilters",
    }),
  );

export type ListNetworkMigrationMapperSegmentConstructsFilters =
  typeof ListNetworkMigrationMapperSegmentConstructsFilters.Type;

export const ListNetworkMigrationMapperSegmentsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      segmentIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationMapperSegmentsFilters" }),
  );

export type ListNetworkMigrationMapperSegmentsFilters =
  typeof ListNetworkMigrationMapperSegmentsFilters.Type;

export const ListNetworkMigrationMappingUpdatesFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationMappingUpdatesFilters" }),
  );

export type ListNetworkMigrationMappingUpdatesFilters =
  typeof ListNetworkMigrationMappingUpdatesFilters.Type;

export const ListNetworkMigrationMappingsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationMappingsFilters" }),
  );

export type ListNetworkMigrationMappingsFilters =
  typeof ListNetworkMigrationMappingsFilters.Type;

export const SourceServerActionsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_23,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "SourceServerActionsRequestFilters" }),
  );

export type SourceServerActionsRequestFilters =
  typeof SourceServerActionsRequestFilters.Type;

export const TemplateActionsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_23,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "TemplateActionsRequestFilters" }),
);

export type TemplateActionsRequestFilters =
  typeof TemplateActionsRequestFilters.Type;

export const ListWavesRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waveIDs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(22),
            Schema_isMaxCodePoints(22),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ListWavesRequestFilters" }),
);

export type ListWavesRequestFilters = typeof ListWavesRequestFilters.Type;

export const ActionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionCategory" }),
);

export type ActionCategory = typeof ActionCategory.Type;

export const S3BucketSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_String.check(schemaPattern_27),
    s3Key: Schema_String.check(schemaPattern_28),
    s3BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "S3BucketSource" }),
);

export type S3BucketSource = typeof S3BucketSource.Type;

export const EnrichmentSourceS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Bucket: Schema_String.check(schemaPattern_27),
      s3BucketOwner: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_2,
      ),
      s3Key: Schema_String.check(schemaPattern_43),
    }).annotate({ identifier: "EnrichmentSourceS3Configuration" }),
);

export type EnrichmentSourceS3Configuration =
  typeof EnrichmentSourceS3Configuration.Type;

export const EnrichmentTargetS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Bucket: Schema_String.check(schemaPattern_27),
      s3BucketOwner: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_2,
      ),
      s3Key: Schema_String.check(schemaPattern_43),
    }).annotate({ identifier: "EnrichmentTargetS3Configuration" }),
);

export type EnrichmentTargetS3Configuration =
  typeof EnrichmentTargetS3Configuration.Type;

export const IpAssignmentStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAssignmentStrategy" }),
);

export type IpAssignmentStrategy = typeof IpAssignmentStrategy.Type;

export const CodeGenerationOutputFormatType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CodeGenerationOutputFormatType" }),
);

export type CodeGenerationOutputFormatType =
  typeof CodeGenerationOutputFormatType.Type;

export const SecurityGroupMappingStrategy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SecurityGroupMappingStrategy" }),
);

export type SecurityGroupMappingStrategy =
  typeof SecurityGroupMappingStrategy.Type;

export const TargetS3ConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      s3Bucket: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      s3BucketOwner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "TargetS3ConfigurationUpdate" }),
);

export type TargetS3ConfigurationUpdate =
  typeof TargetS3ConfigurationUpdate.Type;

export const NetworkMigrationMapperSegmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NetworkMigrationMapperSegmentType" }),
  );

export type NetworkMigrationMapperSegmentType =
  typeof NetworkMigrationMapperSegmentType.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    s3BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    s3Key: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_43)),
    ),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const ApplicationHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationHealthStatus" }),
);

export type ApplicationHealthStatus = typeof ApplicationHealthStatus.Type;

export const ApplicationProgressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationProgressStatus" }),
);

export type ApplicationProgressStatus = typeof ApplicationProgressStatus.Type;

export const WaveHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WaveHealthStatus" }),
);

export type WaveHealthStatus = typeof WaveHealthStatus.Type;

export const WaveProgressStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WaveProgressStatus" }),
);

export type WaveProgressStatus = typeof WaveProgressStatus.Type;

export const ChangeServerLifeCycleStateSourceServerLifecycleState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ChangeServerLifeCycleStateSourceServerLifecycleState",
    }),
  );

export type ChangeServerLifeCycleStateSourceServerLifecycleState =
  typeof ChangeServerLifeCycleStateSourceServerLifecycleState.Type;

export const FirstBoot = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FirstBoot" }),
);

export type FirstBoot = typeof FirstBoot.Type;

export const LastKnownCheckStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastKnownCheckStatus" }),
);

export type LastKnownCheckStatus = typeof LastKnownCheckStatus.Type;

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
    }).annotate({ identifier: "DataReplicationInfoReplicatedDisk" }),
  );

export type DataReplicationInfoReplicatedDisk =
  typeof DataReplicationInfoReplicatedDisk.Type;

export const DataReplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataReplicationState" }),
);

export type DataReplicationState = typeof DataReplicationState.Type;

export const LifeCycleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifeCycleState" }),
);

export type LifeCycleState = typeof LifeCycleState.Type;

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
          schemaPattern_31,
        ),
      ),
    ),
    vmPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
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

export const PostLaunchActionsDeploymentType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PostLaunchActionsDeploymentType" }),
);

export type PostLaunchActionsDeploymentType =
  typeof PostLaunchActionsDeploymentType.Type;

export const VolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VolumeType" }),
);

export type VolumeType = typeof VolumeType.Type;

export const SourceEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceEnvironment" }),
);

export type SourceEnvironment = typeof SourceEnvironment.Type;

export const SourceS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_String.check(schemaPattern_27),
    s3BucketOwner: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_2,
    ),
    s3Key: Schema_String.check(schemaPattern_43),
  }).annotate({ identifier: "SourceS3Configuration" }),
);

export type SourceS3Configuration = typeof SourceS3Configuration.Type;

export const TargetNetworkTopology = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetNetworkTopology" }),
);

export type TargetNetworkTopology = typeof TargetNetworkTopology.Type;

export const StorageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageType" }),
);

export type StorageType = typeof StorageType.Type;

export const FsxOntapConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storageVirtualMachineId: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_46,
    ),
    credentialsSecretArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(256),
      schemaPattern_33,
    ),
  }).annotate({ identifier: "FsxOntapConfiguration" }),
);

export type FsxOntapConfiguration = typeof FsxOntapConfiguration.Type;

export const JobLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobLogEvent" }),
);

export type JobLogEvent = typeof JobLogEvent.Type;

export const JobLogEventData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    conversionServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_31,
        ),
      ),
    ),
    targetInstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_31,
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
    attemptCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxAttemptsCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "JobLogEventData" }),
);

export type JobLogEventData = typeof JobLogEventData.Type;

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

export const ConstructProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(65536),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(24),
      ),
    ).annotate({
      identifier: "ConstructProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConstructProperties = typeof ConstructProperties.Type;

export const ReplicationConfigurationReplicatedDiskStagingDiskType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationConfigurationReplicatedDiskStagingDiskType",
    }),
  );

export type ReplicationConfigurationReplicatedDiskStagingDiskType =
  typeof ReplicationConfigurationReplicatedDiskStagingDiskType.Type;

export const ExportErrorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rawError: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
  }).annotate({ identifier: "ExportErrorData" }),
);

export type ExportErrorData = typeof ExportErrorData.Type;

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = typeof ExportStatus.Type;

export const ExportTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serversCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    applicationsCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    wavesCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ExportTaskSummary" }),
);

export type ExportTaskSummary = typeof ExportTaskSummary.Type;

export const ImportErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportErrorType" }),
);

export type ImportErrorType = typeof ImportErrorType.Type;

export const ImportErrorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    applicationID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    waveID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(22),
          Schema_isMaxCodePoints(22),
          schemaPattern_6,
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
    rowNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ImportErrorData" }),
);

export type ImportErrorData = typeof ImportErrorData.Type;

export const ImportFileEnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportFileEnrichmentStatus" }),
);

export type ImportFileEnrichmentStatus = typeof ImportFileEnrichmentStatus.Type;

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus = typeof ImportStatus.Type;

export const NetworkMigrationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkMigrationJobStatus" }),
);

export type NetworkMigrationJobStatus = typeof NetworkMigrationJobStatus.Type;

export const AnalyzerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalyzerType" }),
);

export type AnalyzerType = typeof AnalyzerType.Type;

export const NetworkMigrationAnalysisResultSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcID: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_40)),
      ),
      subnetID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationAnalysisResultSource" }),
  );

export type NetworkMigrationAnalysisResultSource =
  typeof NetworkMigrationAnalysisResultSource.Type;

export const NetworkMigrationAnalysisResultTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcID: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_40)),
      ),
      subnetID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationAnalysisResultTarget" }),
  );

export type NetworkMigrationAnalysisResultTarget =
  typeof NetworkMigrationAnalysisResultTarget.Type;

export const NetworkMigrationAnalysisResultStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkMigrationAnalysisResultStatus",
    }),
  );

export type NetworkMigrationAnalysisResultStatus =
  typeof NetworkMigrationAnalysisResultStatus.Type;

export const NetworkMigrationCodeGenerationSegmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkMigrationCodeGenerationSegmentType",
    }),
  );

export type NetworkMigrationCodeGenerationSegmentType =
  typeof NetworkMigrationCodeGenerationSegmentType.Type;

export const NetworkMigrationDeployedStackStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkMigrationDeployedStackStatus",
    }),
  );

export type NetworkMigrationDeployedStackStatus =
  typeof NetworkMigrationDeployedStackStatus.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ExecutionStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStage" }),
);

export type ExecutionStage = typeof ExecutionStage.Type;

export const ExecutionStageActivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStageActivity" }),
);

export type ExecutionStageActivity = typeof ExecutionStageActivity.Type;

export const SsmExternalParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        dynamicPath: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_48,
        ),
      }).annotate({ title: "dynamicPath" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SsmExternalParameter" }),
);

export type SsmExternalParameter = typeof SsmExternalParameter.Type;

export const EncryptionAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionAlgorithm" }),
);

export type EncryptionAlgorithm = typeof EncryptionAlgorithm.Type;

export const LastKnownCheckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LastKnownCheckType" }),
);

export type LastKnownCheckType = typeof LastKnownCheckType.Type;

export const DataReplicationErrorString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataReplicationErrorString" }),
);

export type DataReplicationErrorString = typeof DataReplicationErrorString.Type;

export const LifeCycleLastTestInitiated = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiCallDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    jobID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "LifeCycleLastTestInitiated" }),
);

export type LifeCycleLastTestInitiated = typeof LifeCycleLastTestInitiated.Type;

export const LifeCycleLastTestReverted = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiCallDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "LifeCycleLastTestReverted" }),
);

export type LifeCycleLastTestReverted = typeof LifeCycleLastTestReverted.Type;

export const LifeCycleLastTestFinalized = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiCallDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "LifeCycleLastTestFinalized" }),
);

export type LifeCycleLastTestFinalized = typeof LifeCycleLastTestFinalized.Type;

export const LifeCycleLastCutoverInitiated = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      apiCallDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(24),
            Schema_isMaxCodePoints(24),
            schemaPattern_19,
          ),
        ),
      ),
    }).annotate({ identifier: "LifeCycleLastCutoverInitiated" }),
);

export type LifeCycleLastCutoverInitiated =
  typeof LifeCycleLastCutoverInitiated.Type;

export const LifeCycleLastCutoverReverted = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      apiCallDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
    }).annotate({ identifier: "LifeCycleLastCutoverReverted" }),
);

export type LifeCycleLastCutoverReverted =
  typeof LifeCycleLastCutoverReverted.Type;

export const LifeCycleLastCutoverFinalized = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      apiCallDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
    }).annotate({ identifier: "LifeCycleLastCutoverFinalized" }),
);

export type LifeCycleLastCutoverFinalized =
  typeof LifeCycleLastCutoverFinalized.Type;

export const LaunchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchStatus" }),
);

export type LaunchStatus = typeof LaunchStatus.Type;

export const ImportTaskSummaryWaves = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    modifiedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImportTaskSummaryWaves" }),
);

export type ImportTaskSummaryWaves = typeof ImportTaskSummaryWaves.Type;

export const ImportTaskSummaryApplications = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createdCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      modifiedCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ImportTaskSummaryApplications" }),
);

export type ImportTaskSummaryApplications =
  typeof ImportTaskSummaryApplications.Type;

export const ImportTaskSummaryServers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    modifiedCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImportTaskSummaryServers" }),
);

export type ImportTaskSummaryServers = typeof ImportTaskSummaryServers.Type;

export const NetworkMigrationCodeGenerationArtifactType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkMigrationCodeGenerationArtifactType",
    }),
  );

export type NetworkMigrationCodeGenerationArtifactType =
  typeof NetworkMigrationCodeGenerationArtifactType.Type;

export const NetworkMigrationCodeGenerationArtifactSubType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkMigrationCodeGenerationArtifactSubType",
    }),
  );

export type NetworkMigrationCodeGenerationArtifactSubType =
  typeof NetworkMigrationCodeGenerationArtifactSubType.Type;

export const NetworkMigrationFailedResourceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkMigrationFailedResourceStatus",
    }),
  );

export type NetworkMigrationFailedResourceStatus =
  typeof NetworkMigrationFailedResourceStatus.Type;

export const SsmParameterStoreParameterType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SsmParameterStoreParameterType" }),
);

export type SsmParameterStoreParameterType =
  typeof SsmParameterStoreParameterType.Type;

export const DeleteOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DeleteOperation" }),
);

export type DeleteOperation = typeof DeleteOperation.Type;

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

export const CodeGenerationOutputFormatStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CodeGenerationOutputFormatStatus" }),
  );

export type CodeGenerationOutputFormatStatus =
  typeof CodeGenerationOutputFormatStatus.Type;

export const MergeConstruct = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    segmentID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_20,
        ),
      ),
    ),
    constructID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "MergeConstruct" }),
);

export type MergeConstruct = typeof MergeConstruct.Type;

export const SplitConstruct = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cidrBlock: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
    ),
  }).annotate({ identifier: "SplitConstruct" }),
);

export type SplitConstruct = typeof SplitConstruct.Type;

export const SsmDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SsmDocumentType" }),
);

export type SsmDocumentType = typeof SsmDocumentType.Type;

export const PostLaunchActionExecutionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PostLaunchActionExecutionStatus" }),
);

export type PostLaunchActionExecutionStatus =
  typeof PostLaunchActionExecutionStatus.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateWaveRequest = CreateApplicationRequest;

export type CreateWaveRequest = typeof CreateWaveRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartCutoverRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerIDs: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_7,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type StartCutoverRequest = typeof StartCutoverRequest.Type;

export const StartExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Bucket: Schema_String.check(schemaPattern_27),
    s3Key: Schema_String.check(schemaPattern_28),
    s3BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartExportRequest = typeof StartExportRequest.Type;

export const StartTestRequest = StartCutoverRequest;

export type StartTestRequest = typeof StartTestRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TerminateTargetInstancesRequest = StartCutoverRequest;

export type TerminateTargetInstancesRequest =
  typeof TerminateTargetInstancesRequest.Type;

export const VcenterClient = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vcenterClientID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern_8,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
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
    vcenterUUID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    datacenterName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    lastSeenDatetime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    sourceServerTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "VcenterClient" }),
);

export type VcenterClient = typeof VcenterClient.Type;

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
    errors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetails)),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const UpdateSourceServerReplicationTypeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_7,
      ),
      replicationType: ReplicationType,
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateSourceServerReplicationTypeRequest =
  typeof UpdateSourceServerReplicationTypeRequest.Type;

export const UpdateSourceServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    sourceServerID: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(19),
      schemaPattern_7,
    ),
    connectorAction: Schema_optionalKey(
      optionalRestJsonMember(SourceServerConnectorAction),
    ),
    userProvidedID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    fqdnForActionFramework: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_30,
        ),
      ),
    ),
    platform: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
  }),
);

export type UpdateSourceServerRequest = typeof UpdateSourceServerRequest.Type;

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

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    ssmInstanceID: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(20),
      schemaPattern_10,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    ssmCommandConfig: Schema_optionalKey(
      optionalRestJsonMember(ConnectorSsmCommandConfig),
    ),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(27),
            Schema_isMaxCodePoints(27),
            schemaPattern_11,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      ssmInstanceID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(20),
            schemaPattern_10,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      ssmCommandConfig: Schema_optionalKey(
        optionalRestJsonMember(ConnectorSsmCommandConfig),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorID: Schema_String.check(
      Schema_isMinCodePoints(27),
      Schema_isMaxCodePoints(27),
      schemaPattern_11,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    ssmCommandConfig: Schema_optionalKey(
      optionalRestJsonMember(ConnectorSsmCommandConfig),
    ),
  }),
);

export type UpdateConnectorRequest = typeof UpdateConnectorRequest.Type;

export const UpdateConnectorResponseContent = CreateConnectorResponseContent;

export type UpdateConnectorResponseContent =
  typeof UpdateConnectorResponseContent.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(27),
          Schema_isMaxCodePoints(27),
          schemaPattern_11,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    ssmInstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(20),
          schemaPattern_10,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    ssmCommandConfig: Schema_optionalKey(
      optionalRestJsonMember(ConnectorSsmCommandConfig),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const UpdateNetworkMigrationMapperSegmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      segmentID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }),
  );

export type UpdateNetworkMigrationMapperSegmentRequest =
  typeof UpdateNetworkMigrationMapperSegmentRequest.Type;

export const StartNetworkMigrationMappingUpdateSegment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      segmentID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      targetAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }).annotate({ identifier: "StartNetworkMigrationMappingUpdateSegment" }),
  );

export type StartNetworkMigrationMappingUpdateSegment =
  typeof StartNetworkMigrationMappingUpdateSegment.Type;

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
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DescribeJobsRequest = typeof DescribeJobsRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(ListApplicationsRequestFilters),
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
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(ListConnectorsRequestFilters),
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

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListExportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(ListExportsRequestFilters),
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

export type ListExportsRequest = typeof ListExportsRequest.Type;

export const ListImportFileEnrichmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListImportFileEnrichmentsFilters),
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

export type ListImportFileEnrichmentsRequest =
  typeof ListImportFileEnrichmentsRequest.Type;

export const ListImportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(ListImportsRequestFilters),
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

export type ListImportsRequest = typeof ListImportsRequest.Type;

export const ListManagedAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(ManagedAccount).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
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

export type ListManagedAccountsResponseContent =
  typeof ListManagedAccountsResponseContent.Type;

export const ListNetworkMigrationAnalysesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationAnalysesFilters),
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

export type ListNetworkMigrationAnalysesRequest =
  typeof ListNetworkMigrationAnalysesRequest.Type;

export const ListNetworkMigrationAnalysisResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationAnalysisResultsFilters),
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

export type ListNetworkMigrationAnalysisResultsRequest =
  typeof ListNetworkMigrationAnalysisResultsRequest.Type;

export const ListNetworkMigrationCodeGenerationSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          ListNetworkMigrationCodeGenerationSegmentsFilters,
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

export type ListNetworkMigrationCodeGenerationSegmentsRequest =
  typeof ListNetworkMigrationCodeGenerationSegmentsRequest.Type;

export const ListNetworkMigrationCodeGenerationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationCodeGenerationsFilters),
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

export type ListNetworkMigrationCodeGenerationsRequest =
  typeof ListNetworkMigrationCodeGenerationsRequest.Type;

export const ListNetworkMigrationDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationDefinitionsRequestFilters),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListNetworkMigrationDefinitionsRequest =
  typeof ListNetworkMigrationDefinitionsRequest.Type;

export const ListNetworkMigrationDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationDeployerJobFilters),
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

export type ListNetworkMigrationDeploymentsRequest =
  typeof ListNetworkMigrationDeploymentsRequest.Type;

export const ListNetworkMigrationMapperSegmentConstructsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      segmentID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          ListNetworkMigrationMapperSegmentConstructsFilters,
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

export type ListNetworkMigrationMapperSegmentConstructsRequest =
  typeof ListNetworkMigrationMapperSegmentConstructsRequest.Type;

export const ListNetworkMigrationMapperSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationMapperSegmentsFilters),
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

export type ListNetworkMigrationMapperSegmentsRequest =
  typeof ListNetworkMigrationMapperSegmentsRequest.Type;

export const ListNetworkMigrationMappingUpdatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationMappingUpdatesFilters),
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

export type ListNetworkMigrationMappingUpdatesRequest =
  typeof ListNetworkMigrationMappingUpdatesRequest.Type;

export const ListNetworkMigrationMappingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationMappingsFilters),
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

export type ListNetworkMigrationMappingsRequest =
  typeof ListNetworkMigrationMappingsRequest.Type;

export const ListSourceServerActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_7,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(SourceServerActionsRequestFilters),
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
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListSourceServerActionsRequest =
  typeof ListSourceServerActionsRequest.Type;

export const ListTemplateActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    launchConfigurationTemplateID: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_13,
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(TemplateActionsRequestFilters),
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

export type ListTemplateActionsRequest = typeof ListTemplateActionsRequest.Type;

export const ListWavesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(
      optionalRestJsonMember(ListWavesRequestFilters),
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
    accountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListWavesRequest = typeof ListWavesRequest.Type;

export const StartImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    s3BucketSource: S3BucketSource,
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartImportRequest = typeof StartImportRequest.Type;

export const StartImportFileEnrichmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      s3BucketSource: EnrichmentSourceS3Configuration,
      s3BucketTarget: EnrichmentTargetS3Configuration,
      ipAssignmentStrategy: Schema_optionalKey(
        optionalRestJsonMember(IpAssignmentStrategy),
      ),
    }),
  );

export type StartImportFileEnrichmentRequest =
  typeof StartImportFileEnrichmentRequest.Type;

export const StartNetworkMigrationCodeGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      codeGenerationOutputFormatTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CodeGenerationOutputFormatType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }),
  );

export type StartNetworkMigrationCodeGenerationRequest =
  typeof StartNetworkMigrationCodeGenerationRequest.Type;

export const StartNetworkMigrationMappingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      securityGroupMappingStrategy: Schema_optionalKey(
        optionalRestJsonMember(SecurityGroupMappingStrategy),
      ),
    }),
  );

export type StartNetworkMigrationMappingRequest =
  typeof StartNetworkMigrationMappingRequest.Type;

export const ApplicationAggregatedStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lastUpdateDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      healthStatus: Schema_optionalKey(
        optionalRestJsonMember(ApplicationHealthStatus),
      ),
      progressStatus: Schema_optionalKey(
        optionalRestJsonMember(ApplicationProgressStatus),
      ),
      totalSourceServers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ApplicationAggregatedStatus" }),
);

export type ApplicationAggregatedStatus =
  typeof ApplicationAggregatedStatus.Type;

export const WaveAggregatedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastUpdateDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    replicationStartedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    healthStatus: Schema_optionalKey(optionalRestJsonMember(WaveHealthStatus)),
    progressStatus: Schema_optionalKey(
      optionalRestJsonMember(WaveProgressStatus),
    ),
    totalApplications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WaveAggregatedStatus" }),
);

export type WaveAggregatedStatus = typeof WaveAggregatedStatus.Type;

export const ChangeServerLifeCycleStateSourceServerLifecycle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      state: ChangeServerLifeCycleStateSourceServerLifecycleState,
    }).annotate({
      identifier: "ChangeServerLifeCycleStateSourceServerLifecycle",
    }),
  );

export type ChangeServerLifeCycleStateSourceServerLifecycle =
  typeof ChangeServerLifeCycleStateSourceServerLifecycle.Type;

export const DescribeSourceServersRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_7,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
      isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      replicationTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      lifeCycleStates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LifeCycleState).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      applicationIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(21),
              Schema_isMaxCodePoints(21),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "DescribeSourceServersRequestFilters" }),
  );

export type DescribeSourceServersRequestFilters =
  typeof DescribeSourceServersRequestFilters.Type;

export const SourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lastUpdatedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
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
  }).annotate({ identifier: "SourceProperties" }),
);

export type SourceProperties = typeof SourceProperties.Type;

export const LaunchTemplateDiskConf = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeType: Schema_optionalKey(optionalRestJsonMember(VolumeType)),
    iops: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(64000).annotate({
            expected: "a value less than or equal to 64000",
          }),
        ),
      ),
    ),
    throughput: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    volumeInitializationRate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    deleteOnTermination: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "LaunchTemplateDiskConf" }),
);

export type LaunchTemplateDiskConf = typeof LaunchTemplateDiskConf.Type;

export const NetworkMigrationDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      sourceEnvironment: Schema_optionalKey(
        optionalRestJsonMember(SourceEnvironment),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }).annotate({ identifier: "NetworkMigrationDefinitionSummary" }),
  );

export type NetworkMigrationDefinitionSummary =
  typeof NetworkMigrationDefinitionSummary.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceEnvironment: SourceEnvironment,
    sourceS3Configuration: SourceS3Configuration,
  }).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const TargetNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topology: TargetNetworkTopology,
    inboundCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_36,
        ),
      ),
    ),
    outboundCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_36,
        ),
      ),
    ),
    inspectionCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetNetwork" }),
);

export type TargetNetwork = typeof TargetNetwork.Type;

export const TargetNetworkUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topology: Schema_optionalKey(optionalRestJsonMember(TargetNetworkTopology)),
    inboundCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_36,
        ),
      ),
    ),
    outboundCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_36,
        ),
      ),
    ),
    inspectionCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(9),
          Schema_isMaxCodePoints(18),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetNetworkUpdate" }),
);

export type TargetNetworkUpdate = typeof TargetNetworkUpdate.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    storageType: StorageType,
    fsxOntapConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FsxOntapConfiguration),
    ),
  }).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = typeof StorageConfiguration.Type;

export const JobLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    event: Schema_optionalKey(optionalRestJsonMember(JobLogEvent)),
    eventData: Schema_optionalKey(optionalRestJsonMember(JobLogEventData)),
  }).annotate({ identifier: "JobLog" }),
);

export type JobLog = typeof JobLog.Type;

export const NetworkMigrationMapperSegmentConstruct =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      constructID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      constructType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(24),
            schemaPattern_39,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      logicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
      properties: Schema_optionalKey(
        optionalRestJsonMember(ConstructProperties),
      ),
    }).annotate({ identifier: "NetworkMigrationMapperSegmentConstruct" }),
  );

export type NetworkMigrationMapperSegmentConstruct =
  typeof NetworkMigrationMapperSegmentConstruct.Type;

export const UpdateOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    properties: Schema_optionalKey(optionalRestJsonMember(ConstructProperties)),
  }).annotate({ identifier: "UpdateOperation" }),
);

export type UpdateOperation = typeof UpdateOperation.Type;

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
    }).annotate({ identifier: "ReplicationConfigurationReplicatedDisk" }),
  );

export type ReplicationConfigurationReplicatedDisk =
  typeof ReplicationConfigurationReplicatedDisk.Type;

export const ExportTaskError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    errorData: Schema_optionalKey(optionalRestJsonMember(ExportErrorData)),
  }).annotate({ identifier: "ExportTaskError" }),
);

export type ExportTaskError = typeof ExportTaskError.Type;

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_21,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    s3Bucket: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    s3Key: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
    ),
    s3BucketOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    endDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ExportStatus)),
    progressPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    summary: Schema_optionalKey(optionalRestJsonMember(ExportTaskSummary)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "ExportTask" }),
);

export type ExportTask = typeof ExportTask.Type;

export const ImportTaskError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    errorType: Schema_optionalKey(optionalRestJsonMember(ImportErrorType)),
    errorData: Schema_optionalKey(optionalRestJsonMember(ImportErrorData)),
  }).annotate({ identifier: "ImportTaskError" }),
);

export type ImportTaskError = typeof ImportTaskError.Type;

export const NetworkMigrationAnalysisJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationJobStatus),
      ),
      statusDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationAnalysisJobDetails" }),
  );

export type NetworkMigrationAnalysisJobDetails =
  typeof NetworkMigrationAnalysisJobDetails.Type;

export const NetworkMigrationDeployerJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationJobStatus),
      ),
      statusDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationDeployerJobDetails" }),
  );

export type NetworkMigrationDeployerJobDetails =
  typeof NetworkMigrationDeployerJobDetails.Type;

export const NetworkMigrationMappingUpdateJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationJobStatus),
      ),
      statusDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationMappingUpdateJobDetails" }),
  );

export type NetworkMigrationMappingUpdateJobDetails =
  typeof NetworkMigrationMappingUpdateJobDetails.Type;

export const NetworkMigrationMappingJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationJobStatus),
      ),
      statusDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationMappingJobDetails" }),
  );

export type NetworkMigrationMappingJobDetails =
  typeof NetworkMigrationMappingJobDetails.Type;

export const NetworkMigrationAnalysisResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      analyzerType: Schema_optionalKey(optionalRestJsonMember(AnalyzerType)),
      source: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationAnalysisResultSource),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationAnalysisResultTarget),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationAnalysisResultStatus),
      ),
      analysisResult: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "NetworkMigrationAnalysisResult" }),
);

export type NetworkMigrationAnalysisResult =
  typeof NetworkMigrationAnalysisResult.Type;

export const ListNetworkMigrationExecutionRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionIDs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
        ),
      ),
      networkMigrationExecutionStatuses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExecutionStatus).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationExecutionRequestFilters" }),
  );

export type ListNetworkMigrationExecutionRequestFilters =
  typeof ListNetworkMigrationExecutionRequestFilters.Type;

export const NetworkMigrationExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkMigrationDefinitionID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern_15,
        ),
      ),
    ),
    networkMigrationExecutionID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_20,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ExecutionStatus)),
    stage: Schema_optionalKey(optionalRestJsonMember(ExecutionStage)),
    activity: Schema_optionalKey(
      optionalRestJsonMember(ExecutionStageActivity),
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
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "NetworkMigrationExecution" }),
);

export type NetworkMigrationExecution = typeof NetworkMigrationExecution.Type;

export const SsmDocumentExternalParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, SsmExternalParameter).check(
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
          schemaPattern_42,
        ),
      ).annotate({
        identifier: "SsmDocumentExternalParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SsmDocumentExternalParameters =
  typeof SsmDocumentExternalParameters.Type;

export const Checksum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionAlgorithm: Schema_optionalKey(
      optionalRestJsonMember(EncryptionAlgorithm),
    ),
    hash: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(32),
          schemaPattern_44,
        ),
      ),
    ),
  }).annotate({ identifier: "Checksum" }),
);

export type Checksum = typeof Checksum.Type;

export const LastKnownCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(LastKnownCheckType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(LastKnownCheckStatus)),
    error: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    checkedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LastKnownCheck" }),
);

export type LastKnownCheck = typeof LastKnownCheck.Type;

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

export const LifeCycleLastTest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    initiated: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastTestInitiated),
    ),
    reverted: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastTestReverted),
    ),
    finalized: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastTestFinalized),
    ),
  }).annotate({ identifier: "LifeCycleLastTest" }),
);

export type LifeCycleLastTest = typeof LifeCycleLastTest.Type;

export const LifeCycleLastCutover = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    initiated: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastCutoverInitiated),
    ),
    reverted: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastCutoverReverted),
    ),
    finalized: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastCutoverFinalized),
    ),
  }).annotate({ identifier: "LifeCycleLastCutover" }),
);

export type LifeCycleLastCutover = typeof LifeCycleLastCutover.Type;

export const ImportTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waves: Schema_optionalKey(optionalRestJsonMember(ImportTaskSummaryWaves)),
    applications: Schema_optionalKey(
      optionalRestJsonMember(ImportTaskSummaryApplications),
    ),
    servers: Schema_optionalKey(
      optionalRestJsonMember(ImportTaskSummaryServers),
    ),
  }).annotate({ identifier: "ImportTaskSummary" }),
);

export type ImportTaskSummary = typeof ImportTaskSummary.Type;

export const NetworkMigrationFailedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationFailedResourceStatus),
      ),
      statusReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationFailedResourceDetails" }),
  );

export type NetworkMigrationFailedResourceDetails =
  typeof NetworkMigrationFailedResourceDetails.Type;

export const SsmParameterStoreParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parameterType: SsmParameterStoreParameterType,
    parameterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_47,
    ),
  }).annotate({ identifier: "SsmParameterStoreParameter" }),
);

export type SsmParameterStoreParameter = typeof SsmParameterStoreParameter.Type;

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

export const CodeGenerationOutputFormatStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(CodeGenerationOutputFormatStatus),
      ),
      statusDetailList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
    }).annotate({ identifier: "CodeGenerationOutputFormatStatusDetails" }),
  );

export type CodeGenerationOutputFormatStatusDetails =
  typeof CodeGenerationOutputFormatStatusDetails.Type;

export const MergeOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mergeConstructs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MergeConstruct).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "MergeOperation" }),
);

export type MergeOperation = typeof MergeOperation.Type;

export const SplitOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    splitConstructs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SplitConstruct).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "SplitOperation" }),
);

export type SplitOperation = typeof SplitOperation.Type;

export const DescribeVcenterClientsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VcenterClient)),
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

export type DescribeVcenterClientsResponseContent =
  typeof DescribeVcenterClientsResponseContent.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Connector)),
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

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const ArchiveApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      applicationAggregatedStatus: Schema_optionalKey(
        optionalRestJsonMember(ApplicationAggregatedStatus),
      ),
      creationDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      lastModifiedDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      waveID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(22),
            Schema_isMaxCodePoints(22),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ArchiveApplicationResponseContent =
  typeof ArchiveApplicationResponseContent.Type;

export const CreateApplicationResponseContent =
  ArchiveApplicationResponseContent;

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const UnarchiveApplicationResponseContent =
  ArchiveApplicationResponseContent;

export type UnarchiveApplicationResponseContent =
  typeof UnarchiveApplicationResponseContent.Type;

export const UpdateApplicationResponseContent =
  ArchiveApplicationResponseContent;

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    applicationAggregatedStatus: Schema_optionalKey(
      optionalRestJsonMember(ApplicationAggregatedStatus),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    lastModifiedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    waveID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(22),
          Schema_isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = typeof Application.Type;

export const ArchiveWaveResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waveID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(22),
          Schema_isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    waveAggregatedStatus: Schema_optionalKey(
      optionalRestJsonMember(WaveAggregatedStatus),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    lastModifiedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type ArchiveWaveResponseContent = typeof ArchiveWaveResponseContent.Type;

export const CreateWaveResponseContent = ArchiveWaveResponseContent;

export type CreateWaveResponseContent = typeof CreateWaveResponseContent.Type;

export const UnarchiveWaveResponseContent = ArchiveWaveResponseContent;

export type UnarchiveWaveResponseContent =
  typeof UnarchiveWaveResponseContent.Type;

export const UpdateWaveResponseContent = ArchiveWaveResponseContent;

export type UpdateWaveResponseContent = typeof UpdateWaveResponseContent.Type;

export const Wave = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    waveID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(22),
          Schema_isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    waveAggregatedStatus: Schema_optionalKey(
      optionalRestJsonMember(WaveAggregatedStatus),
    ),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    lastModifiedDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "Wave" }),
);

export type Wave = typeof Wave.Type;

export const ChangeServerLifeCycleStateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_7,
      ),
      lifeCycle: ChangeServerLifeCycleStateSourceServerLifecycle,
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ChangeServerLifeCycleStateRequest =
  typeof ChangeServerLifeCycleStateRequest.Type;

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
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DescribeSourceServersRequest =
  typeof DescribeSourceServersRequest.Type;

export const ListNetworkMigrationDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkMigrationDefinitionSummary)),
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

export type ListNetworkMigrationDefinitionsResponseContent =
  typeof ListNetworkMigrationDefinitionsResponseContent.Type;

export const CreateNetworkMigrationDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      sourceConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      targetS3Configuration: TargetS3Configuration,
      targetNetwork: TargetNetwork,
      targetDeployment: Schema_optionalKey(
        optionalRestJsonMember(TargetDeployment),
      ),
      vpcProvisioningStrategy: Schema_optionalKey(
        optionalRestJsonMember(VpcProvisioningStrategy),
      ),
      cidrMappings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CidrMapping).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }),
  );

export type CreateNetworkMigrationDefinitionRequest =
  typeof CreateNetworkMigrationDefinitionRequest.Type;

export const CreateNetworkMigrationDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      sourceConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      targetS3Configuration: Schema_optionalKey(
        optionalRestJsonMember(TargetS3Configuration),
      ),
      targetNetwork: Schema_optionalKey(optionalRestJsonMember(TargetNetwork)),
      targetDeployment: Schema_optionalKey(
        optionalRestJsonMember(TargetDeployment),
      ),
      vpcProvisioningStrategy: Schema_optionalKey(
        optionalRestJsonMember(VpcProvisioningStrategy),
      ),
      cidrMappings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CidrMapping).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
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
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }),
  );

export type CreateNetworkMigrationDefinitionResponseContent =
  typeof CreateNetworkMigrationDefinitionResponseContent.Type;

export const GetNetworkMigrationDefinitionResponseContent =
  CreateNetworkMigrationDefinitionResponseContent;

export type GetNetworkMigrationDefinitionResponseContent =
  typeof GetNetworkMigrationDefinitionResponseContent.Type;

export const UpdateNetworkMigrationDefinitionResponseContent =
  CreateNetworkMigrationDefinitionResponseContent;

export type UpdateNetworkMigrationDefinitionResponseContent =
  typeof UpdateNetworkMigrationDefinitionResponseContent.Type;

export const UpdateNetworkMigrationDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      sourceConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      targetS3Configuration: Schema_optionalKey(
        optionalRestJsonMember(TargetS3ConfigurationUpdate),
      ),
      targetNetwork: Schema_optionalKey(
        optionalRestJsonMember(TargetNetworkUpdate),
      ),
      targetDeployment: Schema_optionalKey(
        optionalRestJsonMember(TargetDeployment),
      ),
      vpcProvisioningStrategy: Schema_optionalKey(
        optionalRestJsonMember(VpcProvisioningStrategy),
      ),
      cidrMappings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CidrMapping).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }),
  );

export type UpdateNetworkMigrationDefinitionRequest =
  typeof UpdateNetworkMigrationDefinitionRequest.Type;

export const CreateReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stagingAreaSubnetId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_16,
      ),
      associateDefaultSecurityGroup: Schema_Boolean,
      replicationServersSecurityGroupsIDs: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
      replicationServerInstanceType: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
      useDedicatedReplicationServer: Schema_Boolean,
      defaultLargeStagingDiskType:
        ReplicationConfigurationDefaultLargeStagingDiskType,
      ebsEncryption: ReplicationConfigurationEbsEncryption,
      ebsEncryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      bandwidthThrottling: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      dataPlaneRouting: ReplicationConfigurationDataPlaneRouting,
      createPublicIP: Schema_Boolean,
      stagingAreaTags: TagsMap,
      useFipsEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
      storeSnapshotOnLocalZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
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
        schemaPattern_18,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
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
              schemaPattern_17,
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
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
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
      useFipsEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
      storeSnapshotOnLocalZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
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
        schemaPattern_18,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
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
              schemaPattern_17,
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
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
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
      useFipsEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
      storeSnapshotOnLocalZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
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
        schemaPattern_18,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      stagingAreaSubnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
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
              schemaPattern_17,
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
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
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
      useFipsEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
      storeSnapshotOnLocalZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
    }).annotate({ identifier: "ReplicationConfigurationTemplate" }),
  );

export type ReplicationConfigurationTemplate =
  typeof ReplicationConfigurationTemplate.Type;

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

export const GetNetworkMigrationMapperSegmentConstructResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      construct: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationMapperSegmentConstruct),
      ),
    }),
  );

export type GetNetworkMigrationMapperSegmentConstructResponseContent =
  typeof GetNetworkMigrationMapperSegmentConstructResponseContent.Type;

export const ListNetworkMigrationMapperSegmentConstructsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMapperSegmentConstruct).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationMapperSegmentConstructsResponseContent =
  typeof ListNetworkMigrationMapperSegmentConstructsResponseContent.Type;

export const GetReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_7,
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
            schemaPattern_16,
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
              schemaPattern_17,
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
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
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
      useFipsEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
      storeSnapshotOnLocalZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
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
        schemaPattern_7,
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
            schemaPattern_16,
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
              schemaPattern_17,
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
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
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
      useFipsEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      internetProtocol: Schema_optionalKey(
        optionalRestJsonMember(InternetProtocol),
      ),
      storeSnapshotOnLocalZone: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      storageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
    }),
  );

export type UpdateReplicationConfigurationRequest =
  typeof UpdateReplicationConfigurationRequest.Type;

export const UpdateReplicationConfigurationResponseContent =
  GetReplicationConfigurationResponseContent;

export type UpdateReplicationConfigurationResponseContent =
  typeof UpdateReplicationConfigurationResponseContent.Type;

export const ListExportErrorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExportTaskError)),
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

export type ListExportErrorsResponseContent =
  typeof ListExportErrorsResponseContent.Type;

export const ListExportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(ExportTask))),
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

export type ListExportsResponseContent = typeof ListExportsResponseContent.Type;

export const StartExportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exportTask: Schema_optionalKey(optionalRestJsonMember(ExportTask)),
  }),
);

export type StartExportResponseContent = typeof StartExportResponseContent.Type;

export const ListImportErrorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportTaskError)),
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

export type ListImportErrorsResponseContent =
  typeof ListImportErrorsResponseContent.Type;

export const ListNetworkMigrationAnalysesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationAnalysisJobDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationAnalysesResponseContent =
  typeof ListNetworkMigrationAnalysesResponseContent.Type;

export const ListNetworkMigrationDeploymentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationDeployerJobDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationDeploymentsResponseContent =
  typeof ListNetworkMigrationDeploymentsResponseContent.Type;

export const ListNetworkMigrationMappingUpdatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMappingUpdateJobDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationMappingUpdatesResponseContent =
  typeof ListNetworkMigrationMappingUpdatesResponseContent.Type;

export const ListNetworkMigrationMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMappingJobDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationMappingsResponseContent =
  typeof ListNetworkMigrationMappingsResponseContent.Type;

export const ListNetworkMigrationAnalysisResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationAnalysisResult).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationAnalysisResultsResponseContent =
  typeof ListNetworkMigrationAnalysisResultsResponseContent.Type;

export const ListNetworkMigrationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(ListNetworkMigrationExecutionRequestFilters),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListNetworkMigrationExecutionsRequest =
  typeof ListNetworkMigrationExecutionsRequest.Type;

export const ListNetworkMigrationExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkMigrationExecution)),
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

export type ListNetworkMigrationExecutionsResponseContent =
  typeof ListNetworkMigrationExecutionsResponseContent.Type;

export const UpdateNetworkMigrationMapperSegmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      segmentID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      segmentType: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationMapperSegmentType),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      logicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      checksum: Schema_optionalKey(optionalRestJsonMember(Checksum)),
      outputS3Configuration: Schema_optionalKey(
        optionalRestJsonMember(S3Configuration),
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
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
      targetAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      referencedSegments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ),
        ),
      ),
    }),
  );

export type UpdateNetworkMigrationMapperSegmentResponseContent =
  typeof UpdateNetworkMigrationMapperSegmentResponseContent.Type;

export const ImportFileEnrichment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_20,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(ImportFileEnrichmentStatus),
    ),
    statusDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    checksum: Schema_optionalKey(optionalRestJsonMember(Checksum)),
    s3BucketTarget: Schema_optionalKey(
      optionalRestJsonMember(EnrichmentTargetS3Configuration),
    ),
  }).annotate({ identifier: "ImportFileEnrichment" }),
);

export type ImportFileEnrichment = typeof ImportFileEnrichment.Type;

export const NetworkMigrationMapperSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      segmentID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      segmentType: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationMapperSegmentType),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      logicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      checksum: Schema_optionalKey(optionalRestJsonMember(Checksum)),
      outputS3Configuration: Schema_optionalKey(
        optionalRestJsonMember(S3Configuration),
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
      scopeTags: Schema_optionalKey(optionalRestJsonMember(ScopeTagsMap)),
      targetAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      referencedSegments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationMapperSegment" }),
);

export type NetworkMigrationMapperSegment =
  typeof NetworkMigrationMapperSegment.Type;

export const NetworkMigrationCodeGenerationArtifact =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      artifactID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      artifactType: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationCodeGenerationArtifactType),
      ),
      artifactSubType: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationCodeGenerationArtifactSubType),
      ),
      logicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      outputS3Configuration: Schema_optionalKey(
        optionalRestJsonMember(S3Configuration),
      ),
      checksum: Schema_optionalKey(optionalRestJsonMember(Checksum)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationCodeGenerationArtifact" }),
  );

export type NetworkMigrationCodeGenerationArtifact =
  typeof NetworkMigrationCodeGenerationArtifact.Type;

export const LaunchedInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ec2InstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_31,
        ),
      ),
    ),
    jobID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_19,
        ),
      ),
    ),
    firstBoot: Schema_optionalKey(optionalRestJsonMember(FirstBoot)),
    lastKnownChecks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LastKnownCheck).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    lastKnownFsxChecksStatus: Schema_optionalKey(
      optionalRestJsonMember(LastKnownCheckStatus),
    ),
  }).annotate({ identifier: "LaunchedInstance" }),
);

export type LaunchedInstance = typeof LaunchedInstance.Type;

export const LifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addedToServiceDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    firstByteDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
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
          schemaPattern_5,
        ),
      ),
    ),
    lastTest: Schema_optionalKey(optionalRestJsonMember(LifeCycleLastTest)),
    lastCutover: Schema_optionalKey(
      optionalRestJsonMember(LifeCycleLastCutover),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(LifeCycleState)),
  }).annotate({ identifier: "LifeCycle" }),
);

export type LifeCycle = typeof LifeCycle.Type;

export const ImportTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(24),
          Schema_isMaxCodePoints(24),
          schemaPattern_22,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    s3BucketSource: Schema_optionalKey(optionalRestJsonMember(S3BucketSource)),
    creationDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    endDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ImportStatus)),
    progressPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    summary: Schema_optionalKey(optionalRestJsonMember(ImportTaskSummary)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "ImportTask" }),
);

export type ImportTask = typeof ImportTask.Type;

export const NetworkMigrationDeployedStackDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationDeployedStackStatus),
      ),
      stackPhysicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(86),
            Schema_isMaxCodePoints(128),
            schemaPattern_41,
          ),
        ),
      ),
      stackLogicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      segmentID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      targetAccount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      failedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationFailedResourceDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationDeployedStackDetails" }),
  );

export type NetworkMigrationDeployedStackDetails =
  typeof NetworkMigrationDeployedStackDetails.Type;

export const SsmDocumentParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(SsmParameterStoreParameter).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  ).check(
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
        schemaPattern_42,
      ),
    ).annotate({
      identifier: "SsmDocumentParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SsmDocumentParameters = typeof SsmDocumentParameters.Type;

export const DataReplicationInitiation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    nextAttemptDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    steps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataReplicationInitiationStep)),
    ),
  }).annotate({ identifier: "DataReplicationInitiation" }),
);

export type DataReplicationInitiation = typeof DataReplicationInitiation.Type;

export const CodeGenerationOutputFormatStatusDetailsMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CodeGenerationOutputFormatStatusDetails).check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "CodeGenerationOutputFormatStatusDetailsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CodeGenerationOutputFormatStatusDetailsMap =
  typeof CodeGenerationOutputFormatStatusDetailsMap.Type;

export const OperationUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        merge: MergeOperation,
      }).annotate({ title: "merge" }),
      Schema_Struct({
        split: SplitOperation,
      }).annotate({ title: "split" }),
      Schema_Struct({
        delete: DeleteOperation,
      }).annotate({ title: "delete" }),
      Schema_Struct({
        update: UpdateOperation,
      }).annotate({ title: "update" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OperationUnion" }),
);

export type OperationUnion = typeof OperationUnion.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Application)),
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

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListWavesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Wave))),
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

export type ListWavesResponseContent = typeof ListWavesResponseContent.Type;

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

export const ListImportFileEnrichmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImportFileEnrichment)),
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

export type ListImportFileEnrichmentsResponseContent =
  typeof ListImportFileEnrichmentsResponseContent.Type;

export const ListNetworkMigrationMapperSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMapperSegment).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationMapperSegmentsResponseContent =
  typeof ListNetworkMigrationMapperSegmentsResponseContent.Type;

export const NetworkMigrationCodeGenerationSegment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      segmentID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      segmentType: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationCodeGenerationSegmentType),
      ),
      logicalID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_29,
          ),
        ),
      ),
      mapperSegmentID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      artifacts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationCodeGenerationArtifact),
        ),
      ),
      referencedSegments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(36),
              Schema_isMaxCodePoints(36),
              schemaPattern_20,
            ),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationCodeGenerationSegment" }),
  );

export type NetworkMigrationCodeGenerationSegment =
  typeof NetworkMigrationCodeGenerationSegment.Type;

export const ListImportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(ImportTask))),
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

export type ListImportsResponseContent = typeof ListImportsResponseContent.Type;

export const StartImportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    importTask: Schema_optionalKey(optionalRestJsonMember(ImportTask)),
  }),
);

export type StartImportResponseContent = typeof StartImportResponseContent.Type;

export const ListNetworkMigrationDeployedStacksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationDeployedStackDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationDeployedStacksResponseContent =
  typeof ListNetworkMigrationDeployedStacksResponseContent.Type;

export const PutSourceServerActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sourceServerID: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(19),
        schemaPattern_7,
      ),
      actionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      documentIdentifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      order: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1001).annotate({
          expected: "a value greater than or equal to 1001",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      actionID: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_23,
      ),
      documentVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      mustSucceedForCutover: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentParameters),
      ),
      externalParameters: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentExternalParameters),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      category: Schema_optionalKey(optionalRestJsonMember(ActionCategory)),
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type PutSourceServerActionRequest =
  typeof PutSourceServerActionRequest.Type;

export const PutSourceServerActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_23,
          ),
        ),
      ),
      actionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      documentIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      order: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1001).annotate({
              expected: "a value greater than or equal to 1001",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      documentVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      mustSucceedForCutover: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentParameters),
      ),
      externalParameters: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentExternalParameters),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      category: Schema_optionalKey(optionalRestJsonMember(ActionCategory)),
    }),
  );

export type PutSourceServerActionResponseContent =
  typeof PutSourceServerActionResponseContent.Type;

export const PutTemplateActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    launchConfigurationTemplateID: Schema_String.check(
      Schema_isMinCodePoints(21),
      Schema_isMaxCodePoints(21),
      schemaPattern_13,
    ),
    actionName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    documentIdentifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    order: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1001).annotate({
        expected: "a value greater than or equal to 1001",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    actionID: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_23,
    ),
    documentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentParameters),
    ),
    operatingSystem: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    externalParameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_25,
        ),
      ),
    ),
    category: Schema_optionalKey(optionalRestJsonMember(ActionCategory)),
  }),
);

export type PutTemplateActionRequest = typeof PutTemplateActionRequest.Type;

export const PutTemplateActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_23,
          ),
        ),
      ),
      actionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      documentIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      order: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1001).annotate({
              expected: "a value greater than or equal to 1001",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      documentVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      mustSucceedForCutover: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentParameters),
      ),
      operatingSystem: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
      ),
      externalParameters: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentExternalParameters),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      category: Schema_optionalKey(optionalRestJsonMember(ActionCategory)),
    }),
  );

export type PutTemplateActionResponseContent =
  typeof PutTemplateActionResponseContent.Type;

export const SourceServerActionDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_23,
        ),
      ),
    ),
    actionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    documentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    order: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1001).annotate({
            expected: "a value greater than or equal to 1001",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    documentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentParameters),
    ),
    externalParameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_25,
        ),
      ),
    ),
    category: Schema_optionalKey(optionalRestJsonMember(ActionCategory)),
  }).annotate({ identifier: "SourceServerActionDocument" }),
);

export type SourceServerActionDocument = typeof SourceServerActionDocument.Type;

export const TemplateActionDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_23,
        ),
      ),
    ),
    actionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    documentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    order: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1001).annotate({
            expected: "a value greater than or equal to 1001",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    documentVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    active: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentParameters),
    ),
    operatingSystem: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    externalParameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_25,
        ),
      ),
    ),
    category: Schema_optionalKey(optionalRestJsonMember(ActionCategory)),
  }).annotate({ identifier: "TemplateActionDocument" }),
);

export type TemplateActionDocument = typeof TemplateActionDocument.Type;

export const SsmDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
    ssmDocumentName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(172),
      schemaPattern_45,
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentParameters),
    ),
    externalParameters: Schema_optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
  }).annotate({ identifier: "SsmDocument" }),
);

export type SsmDocument = typeof SsmDocument.Type;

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
          schemaPattern_5,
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
    lastSnapshotDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    replicatorId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_32,
        ),
      ),
    ),
  }).annotate({ identifier: "DataReplicationInfo" }),
);

export type DataReplicationInfo = typeof DataReplicationInfo.Type;

export const NetworkMigrationCodeGenerationJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationExecutionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      networkMigrationDefinitionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(NetworkMigrationJobStatus),
      ),
      statusDetails: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      codeGenerationOutputFormatStatusDetailsMap: Schema_optionalKey(
        optionalRestJsonMember(CodeGenerationOutputFormatStatusDetailsMap),
      ),
    }).annotate({ identifier: "NetworkMigrationCodeGenerationJobDetails" }),
  );

export type NetworkMigrationCodeGenerationJobDetails =
  typeof NetworkMigrationCodeGenerationJobDetails.Type;

export const StartNetworkMigrationMappingUpdateConstruct =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      segmentID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      constructID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      constructType: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(24),
        schemaPattern_39,
      ),
      operation: Schema_optionalKey(optionalRestJsonMember(OperationUnion)),
    }).annotate({ identifier: "StartNetworkMigrationMappingUpdateConstruct" }),
  );

export type StartNetworkMigrationMappingUpdateConstruct =
  typeof StartNetworkMigrationMappingUpdateConstruct.Type;

export const ListNetworkMigrationCodeGenerationSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationCodeGenerationSegment).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationCodeGenerationSegmentsResponseContent =
  typeof ListNetworkMigrationCodeGenerationSegmentsResponseContent.Type;

export const ListSourceServerActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceServerActionDocument).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListSourceServerActionsResponseContent =
  typeof ListSourceServerActionsResponseContent.Type;

export const ListTemplateActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateActionDocument).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListTemplateActionsResponseContent =
  typeof ListTemplateActionsResponseContent.Type;

export const PostLaunchActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deployment: Schema_optionalKey(
      optionalRestJsonMember(PostLaunchActionsDeploymentType),
    ),
    s3LogBucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
        ),
      ),
    ),
    s3OutputKeyPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    cloudWatchLogGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_35,
        ),
      ),
    ),
    ssmDocuments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SsmDocument).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "PostLaunchActions" }),
);

export type PostLaunchActions = typeof PostLaunchActions.Type;

export const JobPostLaunchActionsLaunchStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ssmDocument: Schema_optionalKey(optionalRestJsonMember(SsmDocument)),
      ssmDocumentType: Schema_optionalKey(
        optionalRestJsonMember(SsmDocumentType),
      ),
      executionID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      executionStatus: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActionExecutionStatus),
      ),
      failureReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "JobPostLaunchActionsLaunchStatus" }),
  );

export type JobPostLaunchActionsLaunchStatus =
  typeof JobPostLaunchActionsLaunchStatus.Type;

export const ChangeServerLifeCycleStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_7,
          ),
        ),
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      launchedInstance: Schema_optionalKey(
        optionalRestJsonMember(LaunchedInstance),
      ),
      dataReplicationInfo: Schema_optionalKey(
        optionalRestJsonMember(DataReplicationInfo),
      ),
      lifeCycle: Schema_optionalKey(optionalRestJsonMember(LifeCycle)),
      sourceProperties: Schema_optionalKey(
        optionalRestJsonMember(SourceProperties),
      ),
      replicationType: Schema_optionalKey(
        optionalRestJsonMember(ReplicationType),
      ),
      vcenterClientID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern_8,
          ),
        ),
      ),
      applicationID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(21),
            Schema_isMaxCodePoints(21),
            schemaPattern,
          ),
        ),
      ),
      userProvidedID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      fqdnForActionFramework: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      connectorAction: Schema_optionalKey(
        optionalRestJsonMember(SourceServerConnectorAction),
      ),
    }),
  );

export type ChangeServerLifeCycleStateResponseContent =
  typeof ChangeServerLifeCycleStateResponseContent.Type;

export const DisconnectFromServiceResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type DisconnectFromServiceResponseContent =
  typeof DisconnectFromServiceResponseContent.Type;

export const FinalizeCutoverResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type FinalizeCutoverResponseContent =
  typeof FinalizeCutoverResponseContent.Type;

export const MarkAsArchivedResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type MarkAsArchivedResponseContent =
  typeof MarkAsArchivedResponseContent.Type;

export const PauseReplicationResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type PauseReplicationResponseContent =
  typeof PauseReplicationResponseContent.Type;

export const ResumeReplicationResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type ResumeReplicationResponseContent =
  typeof ResumeReplicationResponseContent.Type;

export const RetryDataReplicationResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type RetryDataReplicationResponseContent =
  typeof RetryDataReplicationResponseContent.Type;

export const StartReplicationResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type StartReplicationResponseContent =
  typeof StartReplicationResponseContent.Type;

export const StopReplicationResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type StopReplicationResponseContent =
  typeof StopReplicationResponseContent.Type;

export const UpdateSourceServerResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type UpdateSourceServerResponseContent =
  typeof UpdateSourceServerResponseContent.Type;

export const UpdateSourceServerReplicationTypeResponseContent =
  ChangeServerLifeCycleStateResponseContent;

export type UpdateSourceServerReplicationTypeResponseContent =
  typeof UpdateSourceServerReplicationTypeResponseContent.Type;

export const SourceServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    isArchived: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    launchedInstance: Schema_optionalKey(
      optionalRestJsonMember(LaunchedInstance),
    ),
    dataReplicationInfo: Schema_optionalKey(
      optionalRestJsonMember(DataReplicationInfo),
    ),
    lifeCycle: Schema_optionalKey(optionalRestJsonMember(LifeCycle)),
    sourceProperties: Schema_optionalKey(
      optionalRestJsonMember(SourceProperties),
    ),
    replicationType: Schema_optionalKey(
      optionalRestJsonMember(ReplicationType),
    ),
    vcenterClientID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern_8,
        ),
      ),
    ),
    applicationID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(21),
          Schema_isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    userProvidedID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    fqdnForActionFramework: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    connectorAction: Schema_optionalKey(
      optionalRestJsonMember(SourceServerConnectorAction),
    ),
  }).annotate({ identifier: "SourceServer" }),
);

export type SourceServer = typeof SourceServer.Type;

export const ListNetworkMigrationCodeGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationCodeGenerationJobDetails).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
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

export type ListNetworkMigrationCodeGenerationsResponseContent =
  typeof ListNetworkMigrationCodeGenerationsResponseContent.Type;

export const StartNetworkMigrationMappingUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMigrationExecutionID: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_15,
      ),
      constructs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(StartNetworkMigrationMappingUpdateConstruct).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      segments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(StartNetworkMigrationMappingUpdateSegment).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type StartNetworkMigrationMappingUpdateRequest =
  typeof StartNetworkMigrationMappingUpdateRequest.Type;

export const CreateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      postLaunchActions: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActions),
      ),
      enableMapAutoTagging: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      mapAutoTaggingMpeID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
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
      associatePublicIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: Schema_optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(276),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type CreateLaunchConfigurationTemplateRequest =
  typeof CreateLaunchConfigurationTemplateRequest.Type;

export const CreateLaunchConfigurationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      postLaunchActions: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActions),
      ),
      enableMapAutoTagging: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      mapAutoTaggingMpeID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      ec2LaunchTemplateID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_14,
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
      associatePublicIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: Schema_optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type CreateLaunchConfigurationTemplateResponseContent =
  typeof CreateLaunchConfigurationTemplateResponseContent.Type;

export const GetLaunchConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceServerID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_7,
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
      bootMode: Schema_optionalKey(optionalRestJsonMember(BootMode)),
      postLaunchActions: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActions),
      ),
      enableMapAutoTagging: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      mapAutoTaggingMpeID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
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
        schemaPattern_7,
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
      bootMode: Schema_optionalKey(optionalRestJsonMember(BootMode)),
      postLaunchActions: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActions),
      ),
      enableMapAutoTagging: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      mapAutoTaggingMpeID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      accountID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateLaunchConfigurationRequest =
  typeof UpdateLaunchConfigurationRequest.Type;

export const UpdateLaunchConfigurationResponseContent =
  GetLaunchConfigurationResponseContent;

export type UpdateLaunchConfigurationResponseContent =
  typeof UpdateLaunchConfigurationResponseContent.Type;

export const UpdateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
      postLaunchActions: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActions),
      ),
      enableMapAutoTagging: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      mapAutoTaggingMpeID: Schema_optionalKey(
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
      associatePublicIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: Schema_optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type UpdateLaunchConfigurationTemplateRequest =
  typeof UpdateLaunchConfigurationTemplateRequest.Type;

export const UpdateLaunchConfigurationTemplateResponseContent =
  CreateLaunchConfigurationTemplateResponseContent;

export type UpdateLaunchConfigurationTemplateResponseContent =
  typeof UpdateLaunchConfigurationTemplateResponseContent.Type;

export const LaunchConfigurationTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      launchConfigurationTemplateID: Schema_String.check(
        Schema_isMinCodePoints(21),
        Schema_isMaxCodePoints(21),
        schemaPattern_13,
      ),
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      postLaunchActions: Schema_optionalKey(
        optionalRestJsonMember(PostLaunchActions),
      ),
      enableMapAutoTagging: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      mapAutoTaggingMpeID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      ec2LaunchTemplateID: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_14,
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
      associatePublicIpAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: Schema_optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: Schema_optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: Schema_optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({ identifier: "LaunchConfigurationTemplate" }),
);

export type LaunchConfigurationTemplate =
  typeof LaunchConfigurationTemplate.Type;

export const PostLaunchActionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ssmAgentDiscoveryDatetime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    postLaunchActionsLaunchStatusList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(JobPostLaunchActionsLaunchStatus)),
    ),
  }).annotate({ identifier: "PostLaunchActionsStatus" }),
);

export type PostLaunchActionsStatus = typeof PostLaunchActionsStatus.Type;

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

export const ParticipatingServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceServerID: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(19),
      schemaPattern_7,
    ),
    launchStatus: Schema_optionalKey(optionalRestJsonMember(LaunchStatus)),
    launchedEc2InstanceID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_31,
        ),
      ),
    ),
    postLaunchActionsStatus: Schema_optionalKey(
      optionalRestJsonMember(PostLaunchActionsStatus),
    ),
  }).annotate({ identifier: "ParticipatingServer" }),
);

export type ParticipatingServer = typeof ParticipatingServer.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobID: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
      schemaPattern_19,
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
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
          schemaPattern_5,
        ),
      ),
    ),
    endDateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(19),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    participatingServers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipatingServer)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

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

export const StartCutoverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      job: Schema_optionalKey(optionalRestJsonMember(Job)),
    }),
);

export type StartCutoverResponseContent =
  typeof StartCutoverResponseContent.Type;

export const StartTestResponseContent = StartCutoverResponseContent;

export type StartTestResponseContent = typeof StartTestResponseContent.Type;

export const TerminateTargetInstancesResponseContent =
  StartCutoverResponseContent;

export type TerminateTargetInstancesResponseContent =
  typeof TerminateTargetInstancesResponseContent.Type;
