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
  isUnique,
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
  isPattern(new globalThis.RegExp("^app-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[0-9]{12,}", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\s\\x00]( *[^\\s\\x00])*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?Z$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^wave-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vcc-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("(^i-[0-9a-zA-Z]{17}$)|(^mi-[0-9a-zA-Z]{17}$)", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^connector-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:[\\w-]+:kms:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:((alias|key)\\/[a-zA-Z0-9:/_-]{1,256}))|())$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lt-[0-9a-z]{17}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^nmd-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9_\\.-])+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(linux|windows|all)$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rsa-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(linux|windows)$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rct-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^mgnjob-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^export-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^import-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rsajob-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[0-9a-zA-Z]$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\$DEFAULT|\\$LATEST|[0-9]+)$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z ():/.,'-_#*;\\n]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.\\-_]{1,255}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]{1,1020}\\.csv$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:mgn:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:remote-source-action\\/(rsa-[0-9a-zA-Z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:mgn:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:connector\\/(connector-[0-9a-zA-Z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:mgn:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:source-server\\/(s-[0-9a-zA-Z]{17})$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9_](([a-zA-Z0-9_\\-]{0,61}[a-zA-Z0-9_])?\\.)+[a-zA-Z]{2,63}$|^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)\\.?\\b){4}$|^(?:[A-Fa-f0-9]{1,4}:){7}[A-Fa-f0-9]{1,4}$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[0-9a-fA-F]{8,}$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[0-9a-zA-Z]{17}$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:secretsmanager:([a-z]{2}-(gov-)?[a-z]+-\\d{1})?:(\\d{12})?:secret:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((25[0-4]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\\/(1[6-9]|2[0-8])$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+\\-=._:/@]*$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9\\s+\\-=._:/@]*$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^AWS::([A-Z\\d]){2,10}::[a-zA-Z\\d]{2,47}$", "u"),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-([0-9a-f]){8}(([0-9a-f]){9})?$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:cloudformation:[a-z0-9-]+:[0-9]{12}:stack\\/[a-zA-Z0-9-]+\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9])+$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]{1,1024}$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]*$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^nmd[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=]{32}$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([A-Za-z0-9/:_\\.-])+$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(svm-[0-9a-f]{17,})$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9]*$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9_]+(\\.[a-zA-Z0-9_\\[\\]]+)*$", "u"),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([0-9]{1,3}\\.){3}[0-9]{1,3}\\/[0-9]{1,2}$", "u"),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const ArchiveApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationID: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern,
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ArchiveApplicationRequest = typeof ArchiveApplicationRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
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
      quotaValue: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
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

export const ArchiveWaveRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    waveID: Schema_String.check(
      isMinCodePoints(22),
      isMaxCodePoints(22),
      schemaPattern_6,
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ArchiveWaveRequest = typeof ArchiveWaveRequest.Type;

export const AssociateApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      waveID: Schema_String.check(
        isMinCodePoints(22),
        isMaxCodePoints(22),
        schemaPattern_6,
      ),
      applicationIDs: Schema_Array(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
    Struct({
      applicationID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern,
      ),
      sourceServerIDs: Schema_Array(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
  Struct({
    connectorID: Schema_String.check(
      isMinCodePoints(27),
      isMaxCodePoints(27),
      schemaPattern_11,
    ),
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_23,
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_13,
      ),
    }),
  );

export type DeleteLaunchConfigurationTemplateRequest =
  typeof DeleteLaunchConfigurationTemplateRequest.Type;

export const DeleteNetworkMigrationDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
    }),
  );

export type DeleteNetworkMigrationDefinitionRequest =
  typeof DeleteNetworkMigrationDefinitionRequest.Type;

export const DeleteRemoteSourceActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      remoteSourceActionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_18,
      ),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteRemoteSourceActionRequest =
  typeof DeleteRemoteSourceActionRequest.Type;

export const DeleteReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_22,
      ),
    }),
  );

export type DeleteReplicationConfigurationTemplateRequest =
  typeof DeleteReplicationConfigurationTemplateRequest.Type;

export const DeleteSourceServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerID: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteSourceServerRequest = typeof DeleteSourceServerRequest.Type;

export const DeleteVcenterClientRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vcenterClientID: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_8,
    ),
  }),
);

export type DeleteVcenterClientRequest = typeof DeleteVcenterClientRequest.Type;

export const DeleteWaveRequest = ArchiveWaveRequest;

export type DeleteWaveRequest = typeof DeleteWaveRequest.Type;

export const DescribeJobLogItemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_23,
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
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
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
              schemaPattern_13,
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
              schemaPattern_22,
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

export type DescribeReplicationConfigurationTemplatesRequest =
  typeof DescribeReplicationConfigurationTemplatesRequest.Type;

export const DescribeVcenterClientsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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

export const GetLaunchConfigurationDefaultsRequest = DeleteSourceServerRequest;

export type GetLaunchConfigurationDefaultsRequest =
  typeof GetLaunchConfigurationDefaultsRequest.Type;

export const GetNetworkMigrationDefinitionRequest =
  DeleteNetworkMigrationDefinitionRequest;

export type GetNetworkMigrationDefinitionRequest =
  typeof GetNetworkMigrationDefinitionRequest.Type;

export const GetNetworkMigrationMapperSegmentConstructRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      segmentID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      constructID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
    }),
  );

export type GetNetworkMigrationMapperSegmentConstructRequest =
  typeof GetNetworkMigrationMapperSegmentConstructRequest.Type;

export const GetReplicationConfigurationRequest = DeleteSourceServerRequest;

export type GetReplicationConfigurationRequest =
  typeof GetReplicationConfigurationRequest.Type;

export const InitializeServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type InitializeServiceRequest = typeof InitializeServiceRequest.Type;

export const ListExportErrorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exportID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_25,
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

export type ListExportErrorsRequest = typeof ListExportErrorsRequest.Type;

export const ListImportErrorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_26,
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

export type ListImportErrorsRequest = typeof ListImportErrorsRequest.Type;

export const ListManagedAccountsRequest = DescribeVcenterClientsRequest;

export type ListManagedAccountsRequest = typeof ListManagedAccountsRequest.Type;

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

export const ListNetworkMigrationDeployedStacksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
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

export type ListNetworkMigrationDeployedStacksRequest =
  typeof ListNetworkMigrationDeployedStacksRequest.Type;

export const ListRemoteSourceActionInvocationResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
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
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionInvocationResultsRequest =
  typeof ListRemoteSourceActionInvocationResultsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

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

export const MarkAsArchivedRequest = DeleteSourceServerRequest;

export type MarkAsArchivedRequest = typeof MarkAsArchivedRequest.Type;

export const PauseReplicationRequest = DeleteSourceServerRequest;

export type PauseReplicationRequest = typeof PauseReplicationRequest.Type;

export const RemoveSourceServerActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
      actionID: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_29,
      ),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_13,
      ),
      actionID: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_29,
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
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
    }),
  );

export type StartImportFileEnrichmentResponseContent =
  typeof StartImportFileEnrichmentResponseContent.Type;

export const StartNetworkMigrationAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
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
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ).annotate({ format: "password" }),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationID: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateRemoteSourceActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      remoteSourceActionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_18,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      ssmParameterName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_16,
          ),
        ),
      ),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      operatingSystem: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdateRemoteSourceActionRequest =
  typeof UpdateRemoteSourceActionRequest.Type;

export const UpdateWaveRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    waveID: Schema_String.check(
      isMinCodePoints(22),
      isMaxCodePoints(22),
      schemaPattern_6,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = typeof TagsMap.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const ReplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationType" }),
);

export type ReplicationType = typeof ReplicationType.Type;

export const SourceServerConnectorAction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      credentialsSecretArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(256),
            schemaPattern_42,
          ),
        ),
      ),
      connectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(27),
            isMaxCodePoints(100),
            schemaPattern_35,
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

export const ConnectorSsmCommandConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3OutputEnabled: Schema_Boolean,
    outputS3BucketName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
    cloudWatchOutputEnabled: Schema_Boolean,
    cloudWatchLogGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_43,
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
  Struct({
    osByol: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Licensing" }),
);

export type Licensing = typeof Licensing.Type;

export const BootMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BootMode" }),
);

export type BootMode = typeof BootMode.Type;

export const DefinitionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefinitionType" }),
);

export type DefinitionType = typeof DefinitionType.Type;

export const TargetS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Bucket: Schema_String.check(schemaPattern_32),
    s3BucketOwner: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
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
  Struct({
    originalCidr: Schema_String.check(
      isMinCodePoints(9),
      isMaxCodePoints(18),
      schemaPattern_44,
    ),
    updatedCidr: Schema_String.check(
      isMinCodePoints(9),
      isMaxCodePoints(18),
      schemaPattern_44,
    ),
  }).annotate({ identifier: "CidrMapping" }),
);

export type CidrMapping = typeof CidrMapping.Type;

export const ScopeTagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_45,
    ),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(40).annotate({
        expected: "a value with at most 40 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_46,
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

export const OutpostSnapshotLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutpostSnapshotLocation" }),
);

export type OutpostSnapshotLocation = typeof OutpostSnapshotLocation.Type;

export const DescribeJobsRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_23,
          ),
        ).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
    fromDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    toDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "DescribeJobsRequestFilters" }),
);

export type DescribeJobsRequestFilters = typeof DescribeJobsRequestFilters.Type;

export const ListApplicationsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      applicationIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(21),
              isMaxCodePoints(21),
              schemaPattern,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      waveIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(22),
              isMaxCodePoints(22),
              schemaPattern_6,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "ListApplicationsRequestFilters" }),
);

export type ListApplicationsRequestFilters =
  typeof ListApplicationsRequestFilters.Type;

export const ListConnectorsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectorIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(27),
              isMaxCodePoints(27),
              schemaPattern_11,
            ),
          ).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
    }).annotate({ identifier: "ListConnectorsRequestFilters" }),
);

export type ListConnectorsRequestFilters =
  typeof ListConnectorsRequestFilters.Type;

export const ListExportsRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exportIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_25,
          ),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ListExportsRequestFilters" }),
);

export type ListExportsRequestFilters = typeof ListExportsRequestFilters.Type;

export const ListImportFileEnrichmentsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListImportFileEnrichmentsFilters" }),
  );

export type ListImportFileEnrichmentsFilters =
  typeof ListImportFileEnrichmentsFilters.Type;

export const ListImportsRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_26,
          ),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ListImportsRequestFilters" }),
);

export type ListImportsRequestFilters = typeof ListImportsRequestFilters.Type;

export const ManagedAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ManagedAccount" }),
);

export type ManagedAccount = typeof ManagedAccount.Type;

export const ListNetworkMigrationAnalysesFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationAnalysesFilters" }),
  );

export type ListNetworkMigrationAnalysesFilters =
  typeof ListNetworkMigrationAnalysesFilters.Type;

export const ListNetworkMigrationAnalysisResultsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_48)).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationAnalysisResultsFilters" }),
  );

export type ListNetworkMigrationAnalysisResultsFilters =
  typeof ListNetworkMigrationAnalysisResultsFilters.Type;

export const ListNetworkMigrationCodeGenerationSegmentsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      segmentIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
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
    Struct({
      jobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationCodeGenerationsFilters" }),
  );

export type ListNetworkMigrationCodeGenerationsFilters =
  typeof ListNetworkMigrationCodeGenerationsFilters.Type;

export const ListNetworkMigrationDefinitionsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(21),
              isMaxCodePoints(21),
              schemaPattern_15,
            ),
          ).check(isMinLength(0), isMaxLength(20)),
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
    Struct({
      jobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationDeployerJobFilters" }),
  );

export type ListNetworkMigrationDeployerJobFilters =
  typeof ListNetworkMigrationDeployerJobFilters.Type;

export const ListNetworkMigrationMapperSegmentConstructsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      constructIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      constructTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(64),
              schemaPattern_47,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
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
    Struct({
      segmentIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationMapperSegmentsFilters" }),
  );

export type ListNetworkMigrationMapperSegmentsFilters =
  typeof ListNetworkMigrationMapperSegmentsFilters.Type;

export const ListNetworkMigrationMappingUpdatesFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationMappingUpdatesFilters" }),
  );

export type ListNetworkMigrationMappingUpdatesFilters =
  typeof ListNetworkMigrationMappingUpdatesFilters.Type;

export const ListNetworkMigrationMappingsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationMappingsFilters" }),
  );

export type ListNetworkMigrationMappingsFilters =
  typeof ListNetworkMigrationMappingsFilters.Type;

export const ListRemoteSourceActionJobsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionJobIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(24),
              isMaxCodePoints(24),
              schemaPattern_28,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "ListRemoteSourceActionJobsRequestFilters" }),
  );

export type ListRemoteSourceActionJobsRequestFilters =
  typeof ListRemoteSourceActionJobsRequestFilters.Type;

export const ListRemoteSourceActionsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(21),
              isMaxCodePoints(21),
              schemaPattern_18,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "ListRemoteSourceActionsRequestFilters" }),
  );

export type ListRemoteSourceActionsRequestFilters =
  typeof ListRemoteSourceActionsRequestFilters.Type;

export const SourceServerActionsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actionIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_29,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "SourceServerActionsRequestFilters" }),
  );

export type SourceServerActionsRequestFilters =
  typeof SourceServerActionsRequestFilters.Type;

export const TemplateActionsRequestFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      actionIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_29,
            ),
          ).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "TemplateActionsRequestFilters" }),
);

export type TemplateActionsRequestFilters =
  typeof TemplateActionsRequestFilters.Type;

export const ListWavesRequestFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    waveIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_6,
          ),
        ).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ListWavesRequestFilters" }),
);

export type ListWavesRequestFilters = typeof ListWavesRequestFilters.Type;

export const ActionCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionCategory" }),
);

export type ActionCategory = typeof ActionCategory.Type;

export const S3BucketSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Bucket: Schema_String.check(schemaPattern_32),
    s3Key: Schema_String.check(schemaPattern_33),
    s3BucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "S3BucketSource" }),
);

export type S3BucketSource = typeof S3BucketSource.Type;

export const EnrichmentSourceS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3Bucket: Schema_String.check(schemaPattern_32),
      s3BucketOwner: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
      s3Key: Schema_String.check(schemaPattern_52),
    }).annotate({ identifier: "EnrichmentSourceS3Configuration" }),
);

export type EnrichmentSourceS3Configuration =
  typeof EnrichmentSourceS3Configuration.Type;

export const EnrichmentTargetS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      s3Bucket: Schema_String.check(schemaPattern_32),
      s3BucketOwner: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_2,
      ),
      s3Key: Schema_String.check(schemaPattern_52),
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
    Struct({
      s3Bucket: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
      ),
      s3BucketOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
  Struct({
    s3Bucket: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
    s3BucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    s3Key: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_52)),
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
          schemaPattern_39,
        ),
      ),
    ),
    vmPath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    s3Bucket: Schema_String.check(schemaPattern_32),
    s3BucketOwner: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_2,
    ),
    s3Key: Schema_String.check(schemaPattern_52),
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
  Struct({
    storageVirtualMachineId: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_57,
    ),
    credentialsSecretArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(256),
      schemaPattern_42,
    ),
  }).annotate({ identifier: "FsxOntapConfiguration" }),
);

export type FsxOntapConfiguration = typeof FsxOntapConfiguration.Type;

export const JobLogEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobLogEvent" }),
);

export type JobLogEvent = typeof JobLogEvent.Type;

export const JobLogEventData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    conversionServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_39,
        ),
      ),
    ),
    targetInstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_39,
        ),
      ),
    ),
    rawError: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    attemptCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxAttemptsCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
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

export const DeleteOnTermination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeleteOnTermination" }),
);

export type DeleteOnTermination = typeof DeleteOnTermination.Type;

export const ConstructProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
    ).annotate({
      identifier: "ConstructProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConstructProperties = typeof ConstructProperties.Type;

export const EnrichedProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_58,
      ),
    ).annotate({
      identifier: "EnrichedProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnrichedProperties = typeof EnrichedProperties.Type;

export const ReplicationConfigurationReplicatedDiskStagingDiskType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReplicationConfigurationReplicatedDiskStagingDiskType",
    }),
  );

export type ReplicationConfigurationReplicatedDiskStagingDiskType =
  typeof ReplicationConfigurationReplicatedDiskStagingDiskType.Type;

export const ExportErrorData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rawError: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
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
  Struct({
    serversCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    applicationsCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    wavesCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    applicationID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    waveID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(22),
          isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
    ec2LaunchTemplateID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    rowNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    rawError: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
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
    Struct({
      vpcID: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
      ),
      subnetID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_20,
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationAnalysisResultSource" }),
  );

export type NetworkMigrationAnalysisResultSource =
  typeof NetworkMigrationAnalysisResultSource.Type;

export const NetworkMigrationAnalysisResultTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcID: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
      ),
      subnetID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_20,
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

export const InsightType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightType" }),
);

export type InsightType = typeof InsightType.Type;

export const InsightProducerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightProducerType" }),
);

export type InsightProducerType = typeof InsightProducerType.Type;

export const InsightProducerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightProducerName" }),
);

export type InsightProducerName = typeof InsightProducerName.Type;

export const InsightLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightLevel" }),
);

export type InsightLevel = typeof InsightLevel.Type;

export const InsightMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    topic: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "InsightMessage" }),
);

export type InsightMessage = typeof InsightMessage.Type;

export const RemoteSourceActionInvocationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RemoteSourceActionInvocationStatus",
    }),
  );

export type RemoteSourceActionInvocationStatus =
  typeof RemoteSourceActionInvocationStatus.Type;

export const RemoteSourceActionJobStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RemoteSourceActionJobStatus" }),
);

export type RemoteSourceActionJobStatus =
  typeof RemoteSourceActionJobStatus.Type;

export const SsmExternalParameter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        dynamicPath: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_59,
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
  Struct({
    apiCallDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    jobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "LifeCycleLastTestInitiated" }),
);

export type LifeCycleLastTestInitiated = typeof LifeCycleLastTestInitiated.Type;

export const LifeCycleLastTestReverted = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiCallDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "LifeCycleLastTestReverted" }),
);

export type LifeCycleLastTestReverted = typeof LifeCycleLastTestReverted.Type;

export const LifeCycleLastTestFinalized = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiCallDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "LifeCycleLastTestFinalized" }),
);

export type LifeCycleLastTestFinalized = typeof LifeCycleLastTestFinalized.Type;

export const LifeCycleLastCutoverInitiated = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiCallDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(24),
            isMaxCodePoints(24),
            schemaPattern_23,
          ),
        ),
      ),
    }).annotate({ identifier: "LifeCycleLastCutoverInitiated" }),
);

export type LifeCycleLastCutoverInitiated =
  typeof LifeCycleLastCutoverInitiated.Type;

export const LifeCycleLastCutoverReverted = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      apiCallDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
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
    Struct({
      apiCallDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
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

export const SecurityGroupRuleConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      enableReferencing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "SecurityGroupRuleConfiguration" }),
);

export type SecurityGroupRuleConfiguration =
  typeof SecurityGroupRuleConfiguration.Type;

export const ImportTaskSummaryWaves = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    createdCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    modifiedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
    Struct({
      createdCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      modifiedCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
    createdCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    modifiedCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DeleteOperation" }),
);

export type DeleteOperation = typeof DeleteOperation.Type;

export const SegmentDeleteOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SegmentDeleteOperation" }),
);

export type SegmentDeleteOperation = typeof SegmentDeleteOperation.Type;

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

export const SecurityGroupAssociations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_60)).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    vmUUIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_61,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    userProvidedIDs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ).check(
          isMinLength(0),
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "SecurityGroupAssociations" }),
);

export type SecurityGroupAssociations = typeof SecurityGroupAssociations.Type;

export const CodeGenerationOutputFormatStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CodeGenerationOutputFormatStatus" }),
  );

export type CodeGenerationOutputFormatStatus =
  typeof CodeGenerationOutputFormatStatus.Type;

export const MergeConstruct = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    segmentID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    constructID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "MergeConstruct" }),
);

export type MergeConstruct = typeof MergeConstruct.Type;

export const SplitConstruct = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrBlock: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_60)),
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
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const CreateRemoteSourceActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      ssmParameterName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_16,
      ),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      operatingSystem: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateRemoteSourceActionRequest =
  typeof CreateRemoteSourceActionRequest.Type;

export const CreateRemoteSourceActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_18,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      ssmParameterName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_16,
          ),
        ),
      ),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(5400).annotate({
              expected: "a value less than or equal to 5400",
            }),
          ),
        ),
      ),
      operatingSystem: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateRemoteSourceActionResponseContent =
  typeof CreateRemoteSourceActionResponseContent.Type;

export const CreateWaveRequest = CreateApplicationRequest;

export type CreateWaveRequest = typeof CreateWaveRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartCutoverRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerIDs: Schema_Array(
      Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
    ).check(isMinLength(1), isMaxLength(200)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type StartCutoverRequest = typeof StartCutoverRequest.Type;

export const StartExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Bucket: Schema_String.check(schemaPattern_32),
    s3Key: Schema_String.check(schemaPattern_33),
    s3BucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartExportRequest = typeof StartExportRequest.Type;

export const StartRemoteSourceActionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionArns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(100),
          schemaPattern_34,
        ),
      ).check(isMinLength(1), isMaxLength(1)),
      connectorArn: Schema_String.check(
        isMinCodePoints(27),
        isMaxCodePoints(100),
        schemaPattern_35,
      ),
      sourceServerArns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(100),
          schemaPattern_36,
        ),
      ).check(isMinLength(1), isMaxLength(100)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type StartRemoteSourceActionJobRequest =
  typeof StartRemoteSourceActionJobRequest.Type;

export const StartTestRequest = StartCutoverRequest;

export type StartTestRequest = typeof StartTestRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TerminateTargetInstancesRequest = StartCutoverRequest;

export type TerminateTargetInstancesRequest =
  typeof TerminateTargetInstancesRequest.Type;

export const UpdateRemoteSourceActionResponseContent =
  CreateRemoteSourceActionResponseContent;

export type UpdateRemoteSourceActionResponseContent =
  typeof UpdateRemoteSourceActionResponseContent.Type;

export const VcenterClient = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vcenterClientID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_8,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    hostname: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    vcenterUUID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    datacenterName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    lastSeenDatetime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    sourceServerTags: optionalKey(optionalRestJsonMember(TagsMap)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "VcenterClient" }),
);

export type VcenterClient = typeof VcenterClient.Type;

export const RemoteSourceAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    remoteSourceActionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_18,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    ssmParameterName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_16,
        ),
      ),
    ),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(5400).annotate({
            expected: "a value less than or equal to 5400",
          }),
        ),
      ),
    ),
    operatingSystem: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "RemoteSourceAction" }),
);

export type RemoteSourceAction = typeof RemoteSourceAction.Type;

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
    errors: optionalKey(optionalRestJsonMember(Schema_Array(ErrorDetails))),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const UpdateSourceServerReplicationTypeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
      replicationType: ReplicationType,
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateSourceServerReplicationTypeRequest =
  typeof UpdateSourceServerReplicationTypeRequest.Type;

export const UpdateSourceServerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    sourceServerID: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    connectorAction: optionalKey(
      optionalRestJsonMember(SourceServerConnectorAction),
    ),
    userProvidedID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    fqdnForActionFramework: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_38,
        ),
      ),
    ),
    platform: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
  }),
);

export type UpdateSourceServerRequest = typeof UpdateSourceServerRequest.Type;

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

export const CreateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    ssmInstanceID: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(20),
      schemaPattern_10,
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    ssmCommandConfig: optionalKey(
      optionalRestJsonMember(ConnectorSsmCommandConfig),
    ),
  }),
);

export type CreateConnectorRequest = typeof CreateConnectorRequest.Type;

export const CreateConnectorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      connectorID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(27),
            isMaxCodePoints(27),
            schemaPattern_11,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      ssmInstanceID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(20),
            schemaPattern_10,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      ssmCommandConfig: optionalKey(
        optionalRestJsonMember(ConnectorSsmCommandConfig),
      ),
    }),
);

export type CreateConnectorResponseContent =
  typeof CreateConnectorResponseContent.Type;

export const UpdateConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorID: Schema_String.check(
      isMinCodePoints(27),
      isMaxCodePoints(27),
      schemaPattern_11,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    ssmCommandConfig: optionalKey(
      optionalRestJsonMember(ConnectorSsmCommandConfig),
    ),
  }),
);

export type UpdateConnectorRequest = typeof UpdateConnectorRequest.Type;

export const UpdateConnectorResponseContent = CreateConnectorResponseContent;

export type UpdateConnectorResponseContent =
  typeof UpdateConnectorResponseContent.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(27),
          isMaxCodePoints(27),
          schemaPattern_11,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_9,
        ),
      ),
    ),
    ssmInstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(20),
          schemaPattern_10,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    ssmCommandConfig: optionalKey(
      optionalRestJsonMember(ConnectorSsmCommandConfig),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const UpdateNetworkMigrationMapperSegmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      segmentID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }),
  );

export type UpdateNetworkMigrationMapperSegmentRequest =
  typeof UpdateNetworkMigrationMapperSegmentRequest.Type;

export const SegmentCreateOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    targetAccount: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
  }).annotate({ identifier: "SegmentCreateOperation" }),
);

export type SegmentCreateOperation = typeof SegmentCreateOperation.Type;

export const SegmentUpdateOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    targetAccount: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
  }).annotate({ identifier: "SegmentUpdateOperation" }),
);

export type SegmentUpdateOperation = typeof SegmentUpdateOperation.Type;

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
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DescribeJobsRequest = typeof DescribeJobsRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(
      optionalRestJsonMember(ListApplicationsRequestFilters),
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
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(optionalRestJsonMember(ListConnectorsRequestFilters)),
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

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListExportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(optionalRestJsonMember(ListExportsRequestFilters)),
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

export type ListExportsRequest = typeof ListExportsRequest.Type;

export const ListImportFileEnrichmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(ListImportFileEnrichmentsFilters),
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

export type ListImportFileEnrichmentsRequest =
  typeof ListImportFileEnrichmentsRequest.Type;

export const ListImportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(optionalRestJsonMember(ListImportsRequestFilters)),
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

export type ListImportsRequest = typeof ListImportsRequest.Type;

export const ListManagedAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ManagedAccount).check(
        isMinLength(0),
        isMaxLength(1000),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListManagedAccountsResponseContent =
  typeof ListManagedAccountsResponseContent.Type;

export const ListNetworkMigrationAnalysesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationAnalysesFilters),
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

export type ListNetworkMigrationAnalysesRequest =
  typeof ListNetworkMigrationAnalysesRequest.Type;

export const ListNetworkMigrationAnalysisResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationAnalysisResultsFilters),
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

export type ListNetworkMigrationAnalysisResultsRequest =
  typeof ListNetworkMigrationAnalysisResultsRequest.Type;

export const ListNetworkMigrationCodeGenerationSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          ListNetworkMigrationCodeGenerationSegmentsFilters,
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

export type ListNetworkMigrationCodeGenerationSegmentsRequest =
  typeof ListNetworkMigrationCodeGenerationSegmentsRequest.Type;

export const ListNetworkMigrationCodeGenerationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationCodeGenerationsFilters),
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

export type ListNetworkMigrationCodeGenerationsRequest =
  typeof ListNetworkMigrationCodeGenerationsRequest.Type;

export const ListNetworkMigrationDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationDefinitionsRequestFilters),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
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
    }),
  );

export type ListNetworkMigrationDefinitionsRequest =
  typeof ListNetworkMigrationDefinitionsRequest.Type;

export const ListNetworkMigrationDeploymentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationDeployerJobFilters),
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

export type ListNetworkMigrationDeploymentsRequest =
  typeof ListNetworkMigrationDeploymentsRequest.Type;

export const ListNetworkMigrationMapperSegmentConstructsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      segmentID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          ListNetworkMigrationMapperSegmentConstructsFilters,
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
      includeEnrichedProperties: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      includeConfiguration: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type ListNetworkMigrationMapperSegmentConstructsRequest =
  typeof ListNetworkMigrationMapperSegmentConstructsRequest.Type;

export const ListNetworkMigrationMapperSegmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationMapperSegmentsFilters),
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

export type ListNetworkMigrationMapperSegmentsRequest =
  typeof ListNetworkMigrationMapperSegmentsRequest.Type;

export const ListNetworkMigrationMappingUpdatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationMappingUpdatesFilters),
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

export type ListNetworkMigrationMappingUpdatesRequest =
  typeof ListNetworkMigrationMappingUpdatesRequest.Type;

export const ListNetworkMigrationMappingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationMappingsFilters),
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

export type ListNetworkMigrationMappingsRequest =
  typeof ListNetworkMigrationMappingsRequest.Type;

export const ListRemoteSourceActionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(ListRemoteSourceActionJobsRequestFilters),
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
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionJobsRequest =
  typeof ListRemoteSourceActionJobsRequest.Type;

export const ListRemoteSourceActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(ListRemoteSourceActionsRequestFilters),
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
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListRemoteSourceActionsRequest =
  typeof ListRemoteSourceActionsRequest.Type;

export const ListSourceServerActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
      filters: optionalKey(
        optionalRestJsonMember(SourceServerActionsRequestFilters),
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
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListSourceServerActionsRequest =
  typeof ListSourceServerActionsRequest.Type;

export const ListTemplateActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    launchConfigurationTemplateID: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_13,
    ),
    filters: optionalKey(optionalRestJsonMember(TemplateActionsRequestFilters)),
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

export type ListTemplateActionsRequest = typeof ListTemplateActionsRequest.Type;

export const ListWavesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(optionalRestJsonMember(ListWavesRequestFilters)),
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
    accountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListWavesRequest = typeof ListWavesRequest.Type;

export const StartImportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    ),
    s3BucketSource: S3BucketSource,
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartImportRequest = typeof StartImportRequest.Type;

export const StartImportFileEnrichmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      s3BucketSource: EnrichmentSourceS3Configuration,
      s3BucketTarget: EnrichmentTargetS3Configuration,
      ipAssignmentStrategy: optionalKey(
        optionalRestJsonMember(IpAssignmentStrategy),
      ),
    }),
  );

export type StartImportFileEnrichmentRequest =
  typeof StartImportFileEnrichmentRequest.Type;

export const StartNetworkMigrationCodeGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      codeGenerationOutputFormatTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CodeGenerationOutputFormatType).check(
            isMinLength(0),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }),
  );

export type StartNetworkMigrationCodeGenerationRequest =
  typeof StartNetworkMigrationCodeGenerationRequest.Type;

export const StartNetworkMigrationMappingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      securityGroupMappingStrategy: optionalKey(
        optionalRestJsonMember(SecurityGroupMappingStrategy),
      ),
    }),
  );

export type StartNetworkMigrationMappingRequest =
  typeof StartNetworkMigrationMappingRequest.Type;

export const ApplicationAggregatedStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lastUpdateDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      healthStatus: optionalKey(
        optionalRestJsonMember(ApplicationHealthStatus),
      ),
      progressStatus: optionalKey(
        optionalRestJsonMember(ApplicationProgressStatus),
      ),
      totalSourceServers: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
    lastUpdateDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    replicationStartedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    healthStatus: optionalKey(optionalRestJsonMember(WaveHealthStatus)),
    progressStatus: optionalKey(optionalRestJsonMember(WaveProgressStatus)),
    totalApplications: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
    Struct({
      state: ChangeServerLifeCycleStateSourceServerLifecycleState,
    }).annotate({
      identifier: "ChangeServerLifeCycleStateSourceServerLifecycle",
    }),
  );

export type ChangeServerLifeCycleStateSourceServerLifecycle =
  typeof ChangeServerLifeCycleStateSourceServerLifecycle.Type;

export const DescribeSourceServersRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(19),
              isMaxCodePoints(19),
              schemaPattern_7,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      replicationTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReplicationType).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      lifeCycleStates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LifeCycleState).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      applicationIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(21),
              isMaxCodePoints(21),
              schemaPattern,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "DescribeSourceServersRequestFilters" }),
  );

export type DescribeSourceServersRequestFilters =
  typeof DescribeSourceServersRequestFilters.Type;

export const SourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastUpdatedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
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
  }).annotate({ identifier: "SourceProperties" }),
);

export type SourceProperties = typeof SourceProperties.Type;

export const LaunchTemplateDiskConf = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    volumeType: optionalKey(optionalRestJsonMember(VolumeType)),
    iops: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(80000).annotate({
            expected: "a value less than or equal to 80000",
          }),
        ),
      ),
    ),
    throughput: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    volumeInitializationRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    deleteOnTermination: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LaunchTemplateDiskConf" }),
);

export type LaunchTemplateDiskConf = typeof LaunchTemplateDiskConf.Type;

export const NetworkMigrationDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      sourceEnvironment: optionalKey(optionalRestJsonMember(SourceEnvironment)),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
      definitionType: optionalKey(optionalRestJsonMember(DefinitionType)),
    }).annotate({ identifier: "NetworkMigrationDefinitionSummary" }),
  );

export type NetworkMigrationDefinitionSummary =
  typeof NetworkMigrationDefinitionSummary.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceEnvironment: SourceEnvironment,
    sourceS3Configuration: SourceS3Configuration,
  }).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const TargetNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topology: TargetNetworkTopology,
    inboundCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(18),
          schemaPattern_44,
        ),
      ),
    ),
    outboundCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(18),
          schemaPattern_44,
        ),
      ),
    ),
    inspectionCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(18),
          schemaPattern_44,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetNetwork" }),
);

export type TargetNetwork = typeof TargetNetwork.Type;

export const TargetNetworkUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topology: optionalKey(optionalRestJsonMember(TargetNetworkTopology)),
    inboundCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(18),
          schemaPattern_44,
        ),
      ),
    ),
    outboundCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(18),
          schemaPattern_44,
        ),
      ),
    ),
    inspectionCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(18),
          schemaPattern_44,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetNetworkUpdate" }),
);

export type TargetNetworkUpdate = typeof TargetNetworkUpdate.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    storageType: StorageType,
    fsxOntapConfiguration: optionalKey(
      optionalRestJsonMember(FsxOntapConfiguration),
    ),
  }).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = typeof StorageConfiguration.Type;

export const JobLog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    event: optionalKey(optionalRestJsonMember(JobLogEvent)),
    eventData: optionalKey(optionalRestJsonMember(JobLogEventData)),
  }).annotate({ identifier: "JobLog" }),
);

export type JobLog = typeof JobLog.Type;

export const SourceServerVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      volumeType: optionalKey(optionalRestJsonMember(VolumeType)),
      iops: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            isLessThanOrEqualTo(80000).annotate({
              expected: "a value less than or equal to 80000",
            }),
          ),
        ),
      ),
      throughput: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(125).annotate({
              expected: "a value greater than or equal to 125",
            }),
            isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      volumeInitializationRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      deleteOnTermination: optionalKey(
        optionalRestJsonMember(DeleteOnTermination),
      ),
    }).annotate({ identifier: "SourceServerVolumeConfiguration" }),
);

export type SourceServerVolumeConfiguration =
  typeof SourceServerVolumeConfiguration.Type;

export const UpdateOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    excluded: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    properties: optionalKey(optionalRestJsonMember(ConstructProperties)),
  }).annotate({ identifier: "UpdateOperation" }),
);

export type UpdateOperation = typeof UpdateOperation.Type;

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
    }).annotate({ identifier: "ReplicationConfigurationReplicatedDisk" }),
  );

export type ReplicationConfigurationReplicatedDisk =
  typeof ReplicationConfigurationReplicatedDisk.Type;

export const ExportTaskError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    errorData: optionalKey(optionalRestJsonMember(ExportErrorData)),
  }).annotate({ identifier: "ExportTaskError" }),
);

export type ExportTaskError = typeof ExportTaskError.Type;

export const ExportTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exportID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_25,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    s3Bucket: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
    s3Key: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
    s3BucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    endDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ExportStatus)),
    progressPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    summary: optionalKey(optionalRestJsonMember(ExportTaskSummary)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "ExportTask" }),
);

export type ExportTask = typeof ExportTask.Type;

export const ImportTaskError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    errorType: optionalKey(optionalRestJsonMember(ImportErrorType)),
    errorData: optionalKey(optionalRestJsonMember(ImportErrorData)),
  }).annotate({ identifier: "ImportTaskError" }),
);

export type ImportTaskError = typeof ImportTaskError.Type;

export const NetworkMigrationAnalysisJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(NetworkMigrationJobStatus)),
      statusDetails: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationAnalysisJobDetails" }),
  );

export type NetworkMigrationAnalysisJobDetails =
  typeof NetworkMigrationAnalysisJobDetails.Type;

export const NetworkMigrationDeployerJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(NetworkMigrationJobStatus)),
      statusDetails: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationDeployerJobDetails" }),
  );

export type NetworkMigrationDeployerJobDetails =
  typeof NetworkMigrationDeployerJobDetails.Type;

export const NetworkMigrationMappingUpdateJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(NetworkMigrationJobStatus)),
      statusDetails: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationMappingUpdateJobDetails" }),
  );

export type NetworkMigrationMappingUpdateJobDetails =
  typeof NetworkMigrationMappingUpdateJobDetails.Type;

export const NetworkMigrationMappingJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(NetworkMigrationJobStatus)),
      statusDetails: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationMappingJobDetails" }),
  );

export type NetworkMigrationMappingJobDetails =
  typeof NetworkMigrationMappingJobDetails.Type;

export const NetworkMigrationAnalysisResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      analyzerType: optionalKey(optionalRestJsonMember(AnalyzerType)),
      source: optionalKey(
        optionalRestJsonMember(NetworkMigrationAnalysisResultSource),
      ),
      target: optionalKey(
        optionalRestJsonMember(NetworkMigrationAnalysisResultTarget),
      ),
      status: optionalKey(
        optionalRestJsonMember(NetworkMigrationAnalysisResultStatus),
      ),
      analysisResult: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "NetworkMigrationAnalysisResult" }),
);

export type NetworkMigrationAnalysisResult =
  typeof NetworkMigrationAnalysisResult.Type;

export const ListNetworkMigrationExecutionRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionIDs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
      networkMigrationExecutionStatuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExecutionStatus).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationExecutionRequestFilters" }),
  );

export type ListNetworkMigrationExecutionRequestFilters =
  typeof ListNetworkMigrationExecutionRequestFilters.Type;

export const NetworkMigrationExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkMigrationDefinitionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_15,
        ),
      ),
    ),
    networkMigrationExecutionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ExecutionStatus)),
    stage: optionalKey(optionalRestJsonMember(ExecutionStage)),
    activity: optionalKey(optionalRestJsonMember(ExecutionStageActivity)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "NetworkMigrationExecution" }),
);

export type NetworkMigrationExecution = typeof NetworkMigrationExecution.Type;

export const ListNetworkMigrationInsightsFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      insightTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InsightType).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ListNetworkMigrationInsightsFilters" }),
  );

export type ListNetworkMigrationInsightsFilters =
  typeof ListNetworkMigrationInsightsFilters.Type;

export const NetworkMigrationInsight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkMigrationDefinitionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_15,
        ),
      ),
    ),
    networkMigrationExecutionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    producerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_27,
        ),
      ),
    ),
    producerType: optionalKey(optionalRestJsonMember(InsightProducerType)),
    producerName: optionalKey(optionalRestJsonMember(InsightProducerName)),
    segmentID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    constructID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    insightID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    insightLevel: optionalKey(optionalRestJsonMember(InsightLevel)),
    insightType: optionalKey(optionalRestJsonMember(InsightType)),
    insightMessage: optionalKey(optionalRestJsonMember(InsightMessage)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NetworkMigrationInsight" }),
);

export type NetworkMigrationInsight = typeof NetworkMigrationInsight.Type;

export const RemoteSourceActionInvocationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_18,
          ),
        ),
      ),
      connectorOwnerAccountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(RemoteSourceActionInvocationStatus),
      ),
      startedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RemoteSourceActionInvocationResult" }),
  );

export type RemoteSourceActionInvocationResult =
  typeof RemoteSourceActionInvocationResult.Type;

export const ListRemoteSourceActionInvocationsRequestFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(100),
              schemaPattern_36,
            ),
          ).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      remoteSourceActionArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(100),
              schemaPattern_34,
            ),
          ).check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      statuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RemoteSourceActionInvocationStatus).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({
      identifier: "ListRemoteSourceActionInvocationsRequestFilters",
    }),
  );

export type ListRemoteSourceActionInvocationsRequestFilters =
  typeof ListRemoteSourceActionInvocationsRequestFilters.Type;

export const RemoteSourceActionInvocation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceServerArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(100),
            schemaPattern_36,
          ),
        ),
      ),
      remoteSourceActionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(100),
            schemaPattern_34,
          ),
        ),
      ),
      ssmCommandInvocationID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_50,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(RemoteSourceActionInvocationStatus),
      ),
      startedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RemoteSourceActionInvocation" }),
);

export type RemoteSourceActionInvocation =
  typeof RemoteSourceActionInvocation.Type;

export const RemoteSourceActionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    remoteSourceActionJobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_28,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RemoteSourceActionJobStatus)),
    sourceServerArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(100),
            schemaPattern_36,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    remoteSourceActionArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(100),
            schemaPattern_34,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    connectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(27),
          isMaxCodePoints(100),
          schemaPattern_35,
        ),
      ),
    ),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    statusReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "RemoteSourceActionJob" }),
);

export type RemoteSourceActionJob = typeof RemoteSourceActionJob.Type;

export const SsmDocumentExternalParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, SsmExternalParameter).check(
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
          schemaPattern_51,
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
  Struct({
    encryptionAlgorithm: optionalKey(
      optionalRestJsonMember(EncryptionAlgorithm),
    ),
    hash: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_55,
        ),
      ),
    ),
  }).annotate({ identifier: "Checksum" }),
);

export type Checksum = typeof Checksum.Type;

export const LastKnownCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(LastKnownCheckType)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(LastKnownCheckStatus)),
    error: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    checkedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LastKnownCheck" }),
);

export type LastKnownCheck = typeof LastKnownCheck.Type;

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

export const LifeCycleLastTest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    initiated: optionalKey(optionalRestJsonMember(LifeCycleLastTestInitiated)),
    reverted: optionalKey(optionalRestJsonMember(LifeCycleLastTestReverted)),
    finalized: optionalKey(optionalRestJsonMember(LifeCycleLastTestFinalized)),
  }).annotate({ identifier: "LifeCycleLastTest" }),
);

export type LifeCycleLastTest = typeof LifeCycleLastTest.Type;

export const LifeCycleLastCutover = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    initiated: optionalKey(
      optionalRestJsonMember(LifeCycleLastCutoverInitiated),
    ),
    reverted: optionalKey(optionalRestJsonMember(LifeCycleLastCutoverReverted)),
    finalized: optionalKey(
      optionalRestJsonMember(LifeCycleLastCutoverFinalized),
    ),
  }).annotate({ identifier: "LifeCycleLastCutover" }),
);

export type LifeCycleLastCutover = typeof LifeCycleLastCutover.Type;

export const ImportTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    waves: optionalKey(optionalRestJsonMember(ImportTaskSummaryWaves)),
    applications: optionalKey(
      optionalRestJsonMember(ImportTaskSummaryApplications),
    ),
    servers: optionalKey(optionalRestJsonMember(ImportTaskSummaryServers)),
  }).annotate({ identifier: "ImportTaskSummary" }),
);

export type ImportTaskSummary = typeof ImportTaskSummary.Type;

export const NetworkMigrationFailedResourceDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      logicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(NetworkMigrationFailedResourceStatus),
      ),
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationFailedResourceDetails" }),
  );

export type NetworkMigrationFailedResourceDetails =
  typeof NetworkMigrationFailedResourceDetails.Type;

export const SsmParameterStoreParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parameterType: SsmParameterStoreParameterType,
    parameterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "SsmParameterStoreParameter" }),
);

export type SsmParameterStoreParameter = typeof SsmParameterStoreParameter.Type;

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

export const SecurityGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    associations: optionalKey(
      optionalRestJsonMember(SecurityGroupAssociations),
    ),
  }).annotate({ identifier: "SecurityGroupConfiguration" }),
);

export type SecurityGroupConfiguration = typeof SecurityGroupConfiguration.Type;

export const CodeGenerationOutputFormatStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(CodeGenerationOutputFormatStatus),
      ),
      statusDetailList: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
    }).annotate({ identifier: "CodeGenerationOutputFormatStatusDetails" }),
  );

export type CodeGenerationOutputFormatStatusDetails =
  typeof CodeGenerationOutputFormatStatusDetails.Type;

export const MergeOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mergeConstructs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MergeConstruct).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "MergeOperation" }),
);

export type MergeOperation = typeof MergeOperation.Type;

export const SplitOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    splitConstructs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SplitConstruct).check(isMinLength(2), isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "SplitOperation" }),
);

export type SplitOperation = typeof SplitOperation.Type;

export const DescribeVcenterClientsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(VcenterClient))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type DescribeVcenterClientsResponseContent =
  typeof DescribeVcenterClientsResponseContent.Type;

export const ListRemoteSourceActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RemoteSourceAction)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionsResponseContent =
  typeof ListRemoteSourceActionsResponseContent.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(Connector))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const SegmentOperation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        create: SegmentCreateOperation,
      }).annotate({ title: "create" }),
      Struct({
        update: SegmentUpdateOperation,
      }).annotate({ title: "update" }),
      Struct({
        delete: SegmentDeleteOperation,
      }).annotate({ title: "delete" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SegmentOperation" }),
);

export type SegmentOperation = typeof SegmentOperation.Type;

export const ArchiveApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      applicationID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      applicationAggregatedStatus: optionalKey(
        optionalRestJsonMember(ApplicationAggregatedStatus),
      ),
      creationDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      lastModifiedDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      waveID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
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
  Struct({
    applicationID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    applicationAggregatedStatus: optionalKey(
      optionalRestJsonMember(ApplicationAggregatedStatus),
    ),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    lastModifiedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    waveID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(22),
          isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = typeof Application.Type;

export const ArchiveWaveResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    waveID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(22),
          isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    waveAggregatedStatus: optionalKey(
      optionalRestJsonMember(WaveAggregatedStatus),
    ),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    lastModifiedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
  Struct({
    waveID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(22),
          isMaxCodePoints(22),
          schemaPattern_6,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(600),
          schemaPattern_4,
        ),
      ),
    ),
    isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    waveAggregatedStatus: optionalKey(
      optionalRestJsonMember(WaveAggregatedStatus),
    ),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    lastModifiedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "Wave" }),
);

export type Wave = typeof Wave.Type;

export const ChangeServerLifeCycleStateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
      lifeCycle: ChangeServerLifeCycleStateSourceServerLifecycle,
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkMigrationDefinitionSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListNetworkMigrationDefinitionsResponseContent =
  typeof ListNetworkMigrationDefinitionsResponseContent.Type;

export const CreateNetworkMigrationDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      sourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceConfiguration).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
      definitionType: optionalKey(optionalRestJsonMember(DefinitionType)),
      targetS3Configuration: TargetS3Configuration,
      targetNetwork: TargetNetwork,
      targetDeployment: optionalKey(optionalRestJsonMember(TargetDeployment)),
      vpcProvisioningStrategy: optionalKey(
        optionalRestJsonMember(VpcProvisioningStrategy),
      ),
      cidrMappings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CidrMapping).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }),
  );

export type CreateNetworkMigrationDefinitionRequest =
  typeof CreateNetworkMigrationDefinitionRequest.Type;

export const CreateNetworkMigrationDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      sourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceConfiguration).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
      definitionType: optionalKey(optionalRestJsonMember(DefinitionType)),
      targetS3Configuration: optionalKey(
        optionalRestJsonMember(TargetS3Configuration),
      ),
      targetNetwork: optionalKey(optionalRestJsonMember(TargetNetwork)),
      targetDeployment: optionalKey(optionalRestJsonMember(TargetDeployment)),
      vpcProvisioningStrategy: optionalKey(
        optionalRestJsonMember(VpcProvisioningStrategy),
      ),
      cidrMappings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CidrMapping).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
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
    Struct({
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      sourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceConfiguration).check(
            isMinLength(0),
            isMaxLength(3),
          ),
        ),
      ),
      targetS3Configuration: optionalKey(
        optionalRestJsonMember(TargetS3ConfigurationUpdate),
      ),
      targetNetwork: optionalKey(optionalRestJsonMember(TargetNetworkUpdate)),
      targetDeployment: optionalKey(optionalRestJsonMember(TargetDeployment)),
      vpcProvisioningStrategy: optionalKey(
        optionalRestJsonMember(VpcProvisioningStrategy),
      ),
      cidrMappings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CidrMapping).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
      definitionType: optionalKey(optionalRestJsonMember(DefinitionType)),
    }),
  );

export type UpdateNetworkMigrationDefinitionRequest =
  typeof UpdateNetworkMigrationDefinitionRequest.Type;

export const CreateReplicationConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      stagingAreaSubnetId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_20,
      ),
      associateDefaultSecurityGroup: Schema_Boolean,
      replicationServersSecurityGroupsIDs: Schema_Array(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_21,
        ),
      ).check(isMinLength(0), isMaxLength(32)),
      replicationServerInstanceType: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
      ),
      useDedicatedReplicationServer: Schema_Boolean,
      defaultLargeStagingDiskType:
        ReplicationConfigurationDefaultLargeStagingDiskType,
      ebsEncryption: ReplicationConfigurationEbsEncryption,
      ebsEncryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      bandwidthThrottling: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      dataPlaneRouting: ReplicationConfigurationDataPlaneRouting,
      createPublicIP: Schema_Boolean,
      stagingAreaTags: TagsMap,
      useFipsEndpoint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
      storeSnapshotOnLocalZone: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      outpostSnapshotLocation: optionalKey(
        optionalRestJsonMember(OutpostSnapshotLocation),
      ),
      storageConfiguration: optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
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
        schemaPattern_22,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_20,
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
              schemaPattern_21,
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
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      useFipsEndpoint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
      storeSnapshotOnLocalZone: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      outpostSnapshotLocation: optionalKey(
        optionalRestJsonMember(OutpostSnapshotLocation),
      ),
      storageConfiguration: optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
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
        schemaPattern_22,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_20,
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
              schemaPattern_21,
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
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      useFipsEndpoint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
      storeSnapshotOnLocalZone: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      outpostSnapshotLocation: optionalKey(
        optionalRestJsonMember(OutpostSnapshotLocation),
      ),
      storageConfiguration: optionalKey(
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
    Struct({
      replicationConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_22,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      stagingAreaSubnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_20,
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
              schemaPattern_21,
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
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      useFipsEndpoint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
      storeSnapshotOnLocalZone: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      outpostSnapshotLocation: optionalKey(
        optionalRestJsonMember(OutpostSnapshotLocation),
      ),
      storageConfiguration: optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
    }).annotate({ identifier: "ReplicationConfigurationTemplate" }),
  );

export type ReplicationConfigurationTemplate =
  typeof ReplicationConfigurationTemplate.Type;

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

export const GetLaunchConfigurationDefaultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_7,
          ),
        ),
      ),
      smallVolumeMaxSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConfiguration: optionalKey(
        optionalRestJsonMember(SourceServerVolumeConfiguration),
      ),
      largeVolumeConfiguration: optionalKey(
        optionalRestJsonMember(SourceServerVolumeConfiguration),
      ),
    }),
  );

export type GetLaunchConfigurationDefaultsResponseContent =
  typeof GetLaunchConfigurationDefaultsResponseContent.Type;

export const UpdateLaunchConfigurationDefaultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      smallVolumeMaxSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConfiguration: optionalKey(
        optionalRestJsonMember(SourceServerVolumeConfiguration),
      ),
      largeVolumeConfiguration: optionalKey(
        optionalRestJsonMember(SourceServerVolumeConfiguration),
      ),
    }),
  );

export type UpdateLaunchConfigurationDefaultsRequest =
  typeof UpdateLaunchConfigurationDefaultsRequest.Type;

export const UpdateLaunchConfigurationDefaultsResponseContent =
  GetLaunchConfigurationDefaultsResponseContent;

export type UpdateLaunchConfigurationDefaultsResponseContent =
  typeof UpdateLaunchConfigurationDefaultsResponseContent.Type;

export const GetReplicationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_7,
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
            schemaPattern_20,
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
              schemaPattern_21,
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
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      useFipsEndpoint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
      storeSnapshotOnLocalZone: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      outpostSnapshotLocation: optionalKey(
        optionalRestJsonMember(OutpostSnapshotLocation),
      ),
      storageConfiguration: optionalKey(
        optionalRestJsonMember(StorageConfiguration),
      ),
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
        schemaPattern_7,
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
            schemaPattern_20,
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
              schemaPattern_21,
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
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      bandwidthThrottling: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dataPlaneRouting: optionalKey(
        optionalRestJsonMember(ReplicationConfigurationDataPlaneRouting),
      ),
      createPublicIP: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      stagingAreaTags: optionalKey(optionalRestJsonMember(TagsMap)),
      useFipsEndpoint: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      internetProtocol: optionalKey(optionalRestJsonMember(InternetProtocol)),
      storeSnapshotOnLocalZone: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      outpostSnapshotLocation: optionalKey(
        optionalRestJsonMember(OutpostSnapshotLocation),
      ),
      storageConfiguration: optionalKey(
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
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(ExportTaskError))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListExportErrorsResponseContent =
  typeof ListExportErrorsResponseContent.Type;

export const ListExportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(ExportTask))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListExportsResponseContent = typeof ListExportsResponseContent.Type;

export const StartExportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exportTask: optionalKey(optionalRestJsonMember(ExportTask)),
  }),
);

export type StartExportResponseContent = typeof StartExportResponseContent.Type;

export const ListImportErrorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(ImportTaskError))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListImportErrorsResponseContent =
  typeof ListImportErrorsResponseContent.Type;

export const ListNetworkMigrationAnalysesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationAnalysisJobDetails).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationAnalysesResponseContent =
  typeof ListNetworkMigrationAnalysesResponseContent.Type;

export const ListNetworkMigrationDeploymentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationDeployerJobDetails).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationDeploymentsResponseContent =
  typeof ListNetworkMigrationDeploymentsResponseContent.Type;

export const ListNetworkMigrationMappingUpdatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMappingUpdateJobDetails).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationMappingUpdatesResponseContent =
  typeof ListNetworkMigrationMappingUpdatesResponseContent.Type;

export const ListNetworkMigrationMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMappingJobDetails).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationMappingsResponseContent =
  typeof ListNetworkMigrationMappingsResponseContent.Type;

export const ListNetworkMigrationAnalysisResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationAnalysisResult).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationAnalysisResultsResponseContent =
  typeof ListNetworkMigrationAnalysisResultsResponseContent.Type;

export const ListNetworkMigrationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationExecutionRequestFilters),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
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
    }),
  );

export type ListNetworkMigrationExecutionsRequest =
  typeof ListNetworkMigrationExecutionsRequest.Type;

export const ListNetworkMigrationExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkMigrationExecution)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListNetworkMigrationExecutionsResponseContent =
  typeof ListNetworkMigrationExecutionsResponseContent.Type;

export const ListNetworkMigrationInsightsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      producerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_27,
          ),
        ),
      ),
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      constructID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListNetworkMigrationInsightsFilters),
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

export type ListNetworkMigrationInsightsRequest =
  typeof ListNetworkMigrationInsightsRequest.Type;

export const ListNetworkMigrationInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationInsight).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationInsightsResponseContent =
  typeof ListNetworkMigrationInsightsResponseContent.Type;

export const ListRemoteSourceActionInvocationResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RemoteSourceActionInvocationResult),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionInvocationResultsResponseContent =
  typeof ListRemoteSourceActionInvocationResultsResponseContent.Type;

export const ListRemoteSourceActionInvocationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionJobID: Schema_String.check(
        isMinCodePoints(24),
        isMaxCodePoints(24),
        schemaPattern_28,
      ),
      filters: optionalKey(
        optionalRestJsonMember(ListRemoteSourceActionInvocationsRequestFilters),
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
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionInvocationsRequest =
  typeof ListRemoteSourceActionInvocationsRequest.Type;

export const ListRemoteSourceActionInvocationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RemoteSourceActionInvocation)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionInvocationsResponseContent =
  typeof ListRemoteSourceActionInvocationsResponseContent.Type;

export const ListRemoteSourceActionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(RemoteSourceActionJob)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListRemoteSourceActionJobsResponseContent =
  typeof ListRemoteSourceActionJobsResponseContent.Type;

export const StartRemoteSourceActionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      remoteSourceActionJob: optionalKey(
        optionalRestJsonMember(RemoteSourceActionJob),
      ),
    }),
  );

export type StartRemoteSourceActionJobResponseContent =
  typeof StartRemoteSourceActionJobResponseContent.Type;

export const UpdateNetworkMigrationMapperSegmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      segmentType: optionalKey(
        optionalRestJsonMember(NetworkMigrationMapperSegmentType),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      logicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      checksum: optionalKey(optionalRestJsonMember(Checksum)),
      outputS3Configuration: optionalKey(
        optionalRestJsonMember(S3Configuration),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
      targetAccount: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      referencedSegments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ),
        ),
      ),
    }),
  );

export type UpdateNetworkMigrationMapperSegmentResponseContent =
  typeof UpdateNetworkMigrationMapperSegmentResponseContent.Type;

export const ImportFileEnrichment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_24,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ImportFileEnrichmentStatus)),
    statusDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
      ),
    ),
    checksum: optionalKey(optionalRestJsonMember(Checksum)),
    s3BucketTarget: optionalKey(
      optionalRestJsonMember(EnrichmentTargetS3Configuration),
    ),
  }).annotate({ identifier: "ImportFileEnrichment" }),
);

export type ImportFileEnrichment = typeof ImportFileEnrichment.Type;

export const NetworkMigrationMapperSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      segmentType: optionalKey(
        optionalRestJsonMember(NetworkMigrationMapperSegmentType),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      logicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      checksum: optionalKey(optionalRestJsonMember(Checksum)),
      outputS3Configuration: optionalKey(
        optionalRestJsonMember(S3Configuration),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
      targetAccount: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      referencedSegments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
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
    Struct({
      artifactID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      artifactType: optionalKey(
        optionalRestJsonMember(NetworkMigrationCodeGenerationArtifactType),
      ),
      artifactSubType: optionalKey(
        optionalRestJsonMember(NetworkMigrationCodeGenerationArtifactSubType),
      ),
      logicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      outputS3Configuration: optionalKey(
        optionalRestJsonMember(S3Configuration),
      ),
      checksum: optionalKey(optionalRestJsonMember(Checksum)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationCodeGenerationArtifact" }),
  );

export type NetworkMigrationCodeGenerationArtifact =
  typeof NetworkMigrationCodeGenerationArtifact.Type;

export const LaunchedInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ec2InstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_39,
        ),
      ),
    ),
    jobID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_23,
        ),
      ),
    ),
    firstBoot: optionalKey(optionalRestJsonMember(FirstBoot)),
    lastKnownChecks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LastKnownCheck).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    lastKnownFsxChecksStatus: optionalKey(
      optionalRestJsonMember(LastKnownCheckStatus),
    ),
  }).annotate({ identifier: "LaunchedInstance" }),
);

export type LaunchedInstance = typeof LaunchedInstance.Type;

export const LifeCycle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    addedToServiceDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    firstByteDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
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
          schemaPattern_5,
        ),
      ),
    ),
    lastTest: optionalKey(optionalRestJsonMember(LifeCycleLastTest)),
    lastCutover: optionalKey(optionalRestJsonMember(LifeCycleLastCutover)),
    state: optionalKey(optionalRestJsonMember(LifeCycleState)),
  }).annotate({ identifier: "LifeCycle" }),
);

export type LifeCycle = typeof LifeCycle.Type;

export const ImportTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(24),
          schemaPattern_26,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    s3BucketSource: optionalKey(optionalRestJsonMember(S3BucketSource)),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    endDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ImportStatus)),
    progressPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    summary: optionalKey(optionalRestJsonMember(ImportTaskSummary)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "ImportTask" }),
);

export type ImportTask = typeof ImportTask.Type;

export const NetworkMigrationDeployedStackDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(NetworkMigrationDeployedStackStatus),
      ),
      stackPhysicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(86),
            isMaxCodePoints(128),
            schemaPattern_49,
          ),
        ),
      ),
      stackLogicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      targetAccount: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      failedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationFailedResourceDetails).check(
            isMinLength(0),
            isMaxLength(5),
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
      isMinLength(0),
      isMaxLength(10),
    ),
  ).check(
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
        schemaPattern_51,
      ),
    ).annotate({
      identifier: "SsmDocumentParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SsmDocumentParameters = typeof SsmDocumentParameters.Type;

export const DataReplicationInitiation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    nextAttemptDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    steps: optionalKey(
      optionalRestJsonMember(Schema_Array(DataReplicationInitiationStep)),
    ),
  }).annotate({ identifier: "DataReplicationInitiation" }),
);

export type DataReplicationInitiation = typeof DataReplicationInitiation.Type;

export const OperationConfigurationUnion = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          securityGroup: SecurityGroupConfiguration,
        }).annotate({ title: "securityGroup" }),
        Struct({
          securityGroupRule: SecurityGroupRuleConfiguration,
        }).annotate({ title: "securityGroupRule" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OperationConfigurationUnion" }),
);

export type OperationConfigurationUnion =
  typeof OperationConfigurationUnion.Type;

export const CodeGenerationOutputFormatStatusDetailsMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CodeGenerationOutputFormatStatusDetails).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(Schema_String).annotate({
        identifier: "CodeGenerationOutputFormatStatusDetailsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CodeGenerationOutputFormatStatusDetailsMap =
  typeof CodeGenerationOutputFormatStatusDetailsMap.Type;

export const StartNetworkMigrationMappingUpdateSegment =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      segmentLogicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(64), schemaPattern_54),
        ),
      ),
      operation: optionalKey(optionalRestJsonMember(SegmentOperation)),
      targetAccount: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      scopeTags: optionalKey(optionalRestJsonMember(ScopeTagsMap)),
    }).annotate({ identifier: "StartNetworkMigrationMappingUpdateSegment" }),
  );

export type StartNetworkMigrationMappingUpdateSegment =
  typeof StartNetworkMigrationMappingUpdateSegment.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(Application))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListWavesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(Wave))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListWavesResponseContent = typeof ListWavesResponseContent.Type;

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

export const ListImportFileEnrichmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ImportFileEnrichment)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListImportFileEnrichmentsResponseContent =
  typeof ListImportFileEnrichmentsResponseContent.Type;

export const ListNetworkMigrationMapperSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMapperSegment).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationMapperSegmentsResponseContent =
  typeof ListNetworkMigrationMapperSegmentsResponseContent.Type;

export const NetworkMigrationCodeGenerationSegment =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      segmentType: optionalKey(
        optionalRestJsonMember(NetworkMigrationCodeGenerationSegmentType),
      ),
      logicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      mapperSegmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      artifacts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationCodeGenerationArtifact),
        ),
      ),
      referencedSegments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(36),
              isMaxCodePoints(36),
              schemaPattern_24,
            ),
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "NetworkMigrationCodeGenerationSegment" }),
  );

export type NetworkMigrationCodeGenerationSegment =
  typeof NetworkMigrationCodeGenerationSegment.Type;

export const ListImportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(ImportTask))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListImportsResponseContent = typeof ListImportsResponseContent.Type;

export const StartImportResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    importTask: optionalKey(optionalRestJsonMember(ImportTask)),
  }),
);

export type StartImportResponseContent = typeof StartImportResponseContent.Type;

export const ListNetworkMigrationDeployedStacksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationDeployedStackDetails).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationDeployedStacksResponseContent =
  typeof ListNetworkMigrationDeployedStacksResponseContent.Type;

export const PutSourceServerActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sourceServerID: Schema_String.check(
        isMinCodePoints(19),
        isMaxCodePoints(19),
        schemaPattern_7,
      ),
      actionName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      documentIdentifier: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
      order: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1001).annotate({
          expected: "a value greater than or equal to 1001",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      actionID: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_29,
      ),
      documentVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
      ),
      active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      mustSucceedForCutover: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
      externalParameters: optionalKey(
        optionalRestJsonMember(SsmDocumentExternalParameters),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_31,
          ),
        ),
      ),
      category: optionalKey(optionalRestJsonMember(ActionCategory)),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
    Struct({
      actionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_29,
          ),
        ),
      ),
      actionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      documentIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      order: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1001).annotate({
              expected: "a value greater than or equal to 1001",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      documentVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
      ),
      active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      mustSucceedForCutover: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
      externalParameters: optionalKey(
        optionalRestJsonMember(SsmDocumentExternalParameters),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_31,
          ),
        ),
      ),
      category: optionalKey(optionalRestJsonMember(ActionCategory)),
    }),
  );

export type PutSourceServerActionResponseContent =
  typeof PutSourceServerActionResponseContent.Type;

export const PutTemplateActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    launchConfigurationTemplateID: Schema_String.check(
      isMinCodePoints(21),
      isMaxCodePoints(21),
      schemaPattern_13,
    ),
    actionName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    documentIdentifier: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
    order: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1001).annotate({
        expected: "a value greater than or equal to 1001",
      }),
      isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    actionID: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_29,
    ),
    documentVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
    operatingSystem: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    externalParameters: optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_31,
        ),
      ),
    ),
    category: optionalKey(optionalRestJsonMember(ActionCategory)),
  }),
);

export type PutTemplateActionRequest = typeof PutTemplateActionRequest.Type;

export const PutTemplateActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_29,
          ),
        ),
      ),
      actionName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      documentIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      order: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1001).annotate({
              expected: "a value greater than or equal to 1001",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      documentVersion: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
      ),
      active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      mustSucceedForCutover: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
      operatingSystem: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      externalParameters: optionalKey(
        optionalRestJsonMember(SsmDocumentExternalParameters),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_31,
          ),
        ),
      ),
      category: optionalKey(optionalRestJsonMember(ActionCategory)),
    }),
  );

export type PutTemplateActionResponseContent =
  typeof PutTemplateActionResponseContent.Type;

export const SourceServerActionDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_29,
        ),
      ),
    ),
    actionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    documentIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    order: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1001).annotate({
            expected: "a value greater than or equal to 1001",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    documentVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
    externalParameters: optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_31,
        ),
      ),
    ),
    category: optionalKey(optionalRestJsonMember(ActionCategory)),
  }).annotate({ identifier: "SourceServerActionDocument" }),
);

export type SourceServerActionDocument = typeof SourceServerActionDocument.Type;

export const TemplateActionDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_29,
        ),
      ),
    ),
    actionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    documentIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    order: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1001).annotate({
            expected: "a value greater than or equal to 1001",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    documentVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    active: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
    operatingSystem: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    externalParameters: optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_31,
        ),
      ),
    ),
    category: optionalKey(optionalRestJsonMember(ActionCategory)),
  }).annotate({ identifier: "TemplateActionDocument" }),
);

export type TemplateActionDocument = typeof TemplateActionDocument.Type;

export const SsmDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ssmDocumentName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(172),
      schemaPattern_56,
    ),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    mustSucceedForCutover: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parameters: optionalKey(optionalRestJsonMember(SsmDocumentParameters)),
    externalParameters: optionalKey(
      optionalRestJsonMember(SsmDocumentExternalParameters),
    ),
  }).annotate({ identifier: "SsmDocument" }),
);

export type SsmDocument = typeof SsmDocument.Type;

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
          schemaPattern_5,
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
    lastSnapshotDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    replicatorId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_40,
        ),
      ),
    ),
    stagingOutpostArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(255),
          schemaPattern_41,
        ),
      ),
    ),
  }).annotate({ identifier: "DataReplicationInfo" }),
);

export type DataReplicationInfo = typeof DataReplicationInfo.Type;

export const NetworkMigrationMapperSegmentConstruct =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      constructID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      constructType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_47,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(600),
            schemaPattern_4,
          ),
        ),
      ),
      logicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      excluded: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      properties: optionalKey(optionalRestJsonMember(ConstructProperties)),
      enrichedProperties: optionalKey(
        optionalRestJsonMember(EnrichedProperties),
      ),
      configuration: optionalKey(
        optionalRestJsonMember(OperationConfigurationUnion),
      ),
    }).annotate({ identifier: "NetworkMigrationMapperSegmentConstruct" }),
  );

export type NetworkMigrationMapperSegmentConstruct =
  typeof NetworkMigrationMapperSegmentConstruct.Type;

export const UpdateOperationV2 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    excluded: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    properties: optionalKey(optionalRestJsonMember(EnrichedProperties)),
    propertiesToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_58,
          ),
        ).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(OperationConfigurationUnion),
    ),
  }).annotate({ identifier: "UpdateOperationV2" }),
);

export type UpdateOperationV2 = typeof UpdateOperationV2.Type;

export const CreateOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    excluded: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    properties: optionalKey(optionalRestJsonMember(EnrichedProperties)),
    configuration: optionalKey(
      optionalRestJsonMember(OperationConfigurationUnion),
    ),
  }).annotate({ identifier: "CreateOperation" }),
);

export type CreateOperation = typeof CreateOperation.Type;

export const NetworkMigrationCodeGenerationJobDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationExecutionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      networkMigrationDefinitionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_15,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(NetworkMigrationJobStatus)),
      statusDetails: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65536)),
        ),
      ),
      codeGenerationOutputFormatStatusDetailsMap: optionalKey(
        optionalRestJsonMember(CodeGenerationOutputFormatStatusDetailsMap),
      ),
    }).annotate({ identifier: "NetworkMigrationCodeGenerationJobDetails" }),
  );

export type NetworkMigrationCodeGenerationJobDetails =
  typeof NetworkMigrationCodeGenerationJobDetails.Type;

export const ListNetworkMigrationCodeGenerationSegmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationCodeGenerationSegment).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationCodeGenerationSegmentsResponseContent =
  typeof ListNetworkMigrationCodeGenerationSegmentsResponseContent.Type;

export const ListSourceServerActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SourceServerActionDocument).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListSourceServerActionsResponseContent =
  typeof ListSourceServerActionsResponseContent.Type;

export const ListTemplateActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateActionDocument).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListTemplateActionsResponseContent =
  typeof ListTemplateActionsResponseContent.Type;

export const PostLaunchActions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deployment: optionalKey(
      optionalRestJsonMember(PostLaunchActionsDeploymentType),
    ),
    s3LogBucket: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
      ),
    ),
    s3OutputKeyPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    cloudWatchLogGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_43,
        ),
      ),
    ),
    ssmDocuments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SsmDocument).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "PostLaunchActions" }),
);

export type PostLaunchActions = typeof PostLaunchActions.Type;

export const JobPostLaunchActionsLaunchStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ssmDocument: optionalKey(optionalRestJsonMember(SsmDocument)),
      ssmDocumentType: optionalKey(optionalRestJsonMember(SsmDocumentType)),
      executionID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      executionStatus: optionalKey(
        optionalRestJsonMember(PostLaunchActionExecutionStatus),
      ),
      failureReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "JobPostLaunchActionsLaunchStatus" }),
  );

export type JobPostLaunchActionsLaunchStatus =
  typeof JobPostLaunchActionsLaunchStatus.Type;

export const ChangeServerLifeCycleStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_7,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      launchedInstance: optionalKey(optionalRestJsonMember(LaunchedInstance)),
      dataReplicationInfo: optionalKey(
        optionalRestJsonMember(DataReplicationInfo),
      ),
      lifeCycle: optionalKey(optionalRestJsonMember(LifeCycle)),
      sourceProperties: optionalKey(optionalRestJsonMember(SourceProperties)),
      replicationType: optionalKey(optionalRestJsonMember(ReplicationType)),
      vcenterClientID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_8,
          ),
        ),
      ),
      applicationID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern,
          ),
        ),
      ),
      userProvidedID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      fqdnForActionFramework: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      connectorAction: optionalKey(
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
  Struct({
    sourceServerID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(19),
          schemaPattern_7,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    isArchived: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    launchedInstance: optionalKey(optionalRestJsonMember(LaunchedInstance)),
    dataReplicationInfo: optionalKey(
      optionalRestJsonMember(DataReplicationInfo),
    ),
    lifeCycle: optionalKey(optionalRestJsonMember(LifeCycle)),
    sourceProperties: optionalKey(optionalRestJsonMember(SourceProperties)),
    replicationType: optionalKey(optionalRestJsonMember(ReplicationType)),
    vcenterClientID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_8,
        ),
      ),
    ),
    applicationID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern,
        ),
      ),
    ),
    userProvidedID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    fqdnForActionFramework: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    connectorAction: optionalKey(
      optionalRestJsonMember(SourceServerConnectorAction),
    ),
  }).annotate({ identifier: "SourceServer" }),
);

export type SourceServer = typeof SourceServer.Type;

export const GetNetworkMigrationMapperSegmentConstructResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      construct: optionalKey(
        optionalRestJsonMember(NetworkMigrationMapperSegmentConstruct),
      ),
    }),
  );

export type GetNetworkMigrationMapperSegmentConstructResponseContent =
  typeof GetNetworkMigrationMapperSegmentConstructResponseContent.Type;

export const ListNetworkMigrationMapperSegmentConstructsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationMapperSegmentConstruct).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationMapperSegmentConstructsResponseContent =
  typeof ListNetworkMigrationMapperSegmentConstructsResponseContent.Type;

export const OperationUnion = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        merge: MergeOperation,
      }).annotate({ title: "merge" }),
      Struct({
        split: SplitOperation,
      }).annotate({ title: "split" }),
      Struct({
        delete: DeleteOperation,
      }).annotate({ title: "delete" }),
      Struct({
        update: UpdateOperation,
      }).annotate({ title: "update" }),
      Struct({
        updateV2: UpdateOperationV2,
      }).annotate({ title: "updateV2" }),
      Struct({
        create: CreateOperation,
      }).annotate({ title: "create" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OperationUnion" }),
);

export type OperationUnion = typeof OperationUnion.Type;

export const ListNetworkMigrationCodeGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NetworkMigrationCodeGenerationJobDetails).check(
            isMinLength(0),
            isMaxLength(100),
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

export type ListNetworkMigrationCodeGenerationsResponseContent =
  typeof ListNetworkMigrationCodeGenerationsResponseContent.Type;

export const CreateLaunchConfigurationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      postLaunchActions: optionalKey(optionalRestJsonMember(PostLaunchActions)),
      enableMapAutoTagging: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      mapAutoTaggingMpeID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      mapAutoTaggingKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      associatePublicIpAddress: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(276),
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
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_13,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      postLaunchActions: optionalKey(optionalRestJsonMember(PostLaunchActions)),
      enableMapAutoTagging: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      mapAutoTaggingMpeID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      mapAutoTaggingKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      ec2LaunchTemplateID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_14,
          ),
        ),
      ),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      associatePublicIpAddress: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type CreateLaunchConfigurationTemplateResponseContent =
  typeof CreateLaunchConfigurationTemplateResponseContent.Type;

export const GetLaunchConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceServerID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(19),
            isMaxCodePoints(19),
            schemaPattern_7,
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
      bootMode: optionalKey(optionalRestJsonMember(BootMode)),
      postLaunchActions: optionalKey(optionalRestJsonMember(PostLaunchActions)),
      enableMapAutoTagging: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      mapAutoTaggingMpeID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      mapAutoTaggingKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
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
        schemaPattern_7,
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
      bootMode: optionalKey(optionalRestJsonMember(BootMode)),
      postLaunchActions: optionalKey(optionalRestJsonMember(PostLaunchActions)),
      enableMapAutoTagging: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      mapAutoTaggingMpeID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      mapAutoTaggingKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      accountID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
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
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_13,
      ),
      postLaunchActions: optionalKey(optionalRestJsonMember(PostLaunchActions)),
      enableMapAutoTagging: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      mapAutoTaggingMpeID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      mapAutoTaggingKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      associatePublicIpAddress: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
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
    Struct({
      launchConfigurationTemplateID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_13,
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
      postLaunchActions: optionalKey(optionalRestJsonMember(PostLaunchActions)),
      enableMapAutoTagging: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      mapAutoTaggingMpeID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      mapAutoTaggingKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      ec2LaunchTemplateID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_14,
          ),
        ),
      ),
      launchDisposition: optionalKey(optionalRestJsonMember(LaunchDisposition)),
      targetInstanceTypeRightSizingMethod: optionalKey(
        optionalRestJsonMember(TargetInstanceTypeRightSizingMethod),
      ),
      copyPrivateIp: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      associatePublicIpAddress: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      copyTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      licensing: optionalKey(optionalRestJsonMember(Licensing)),
      bootMode: optionalKey(optionalRestJsonMember(BootMode)),
      smallVolumeMaxSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      smallVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      largeVolumeConf: optionalKey(
        optionalRestJsonMember(LaunchTemplateDiskConf),
      ),
      enableParametersEncryption: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parametersEncryptionKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "LaunchConfigurationTemplate" }),
);

export type LaunchConfigurationTemplate =
  typeof LaunchConfigurationTemplate.Type;

export const PostLaunchActionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ssmAgentDiscoveryDatetime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    postLaunchActionsLaunchStatusList: optionalKey(
      optionalRestJsonMember(Schema_Array(JobPostLaunchActionsLaunchStatus)),
    ),
  }).annotate({ identifier: "PostLaunchActionsStatus" }),
);

export type PostLaunchActionsStatus = typeof PostLaunchActionsStatus.Type;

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

export const StartNetworkMigrationMappingUpdateConstruct =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      segmentID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      segmentLogicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_37,
          ),
        ),
      ),
      constructID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_24,
          ),
        ),
      ),
      constructType: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern_47,
      ),
      constructLogicalID: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_53,
          ),
        ),
      ),
      operation: optionalKey(optionalRestJsonMember(OperationUnion)),
    }).annotate({ identifier: "StartNetworkMigrationMappingUpdateConstruct" }),
  );

export type StartNetworkMigrationMappingUpdateConstruct =
  typeof StartNetworkMigrationMappingUpdateConstruct.Type;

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

export const ParticipatingServer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceServerID: Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(19),
      schemaPattern_7,
    ),
    launchStatus: optionalKey(optionalRestJsonMember(LaunchStatus)),
    launchedEc2InstanceID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_39,
        ),
      ),
    ),
    postLaunchActionsStatus: optionalKey(
      optionalRestJsonMember(PostLaunchActionsStatus),
    ),
  }).annotate({ identifier: "ParticipatingServer" }),
);

export type ParticipatingServer = typeof ParticipatingServer.Type;

export const StartNetworkMigrationMappingUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMigrationExecutionID: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_24,
      ),
      networkMigrationDefinitionID: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_15,
      ),
      constructs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StartNetworkMigrationMappingUpdateConstruct).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      segments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StartNetworkMigrationMappingUpdateSegment).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type StartNetworkMigrationMappingUpdateRequest =
  typeof StartNetworkMigrationMappingUpdateRequest.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String.check(
      isMinCodePoints(24),
      isMaxCodePoints(24),
      schemaPattern_23,
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(JobType)),
    initiatedBy: optionalKey(optionalRestJsonMember(InitiatedBy)),
    creationDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    endDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(19),
          isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(JobStatus)),
    participatingServers: optionalKey(
      optionalRestJsonMember(Schema_Array(ParticipatingServer)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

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

export const StartCutoverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      job: optionalKey(optionalRestJsonMember(Job)),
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
