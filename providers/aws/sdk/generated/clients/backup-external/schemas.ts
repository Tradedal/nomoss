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
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:appliance:[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:appliance-node:[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:secretsmanager:[a-z0-9-]{1,30}:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]{1,512}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:resource-provider:[a-z0-9-]{1,30}\\/[a-z0-9]{1,36}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:resource-target:[a-z0-9-]{1,30}\\/[a-z0-9]{1,36}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]{0,30}:backup-external:[a-z0-9-]{1,30}:[0-9]{12}:[a-zA-Z0-9-]{1,32}[:/][a-zA-Z0-9_.:/-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._:-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cron\\([^()]+\\)$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateApplianceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Image: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      AwsOvaImageRootCertificateDownloadUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      ActivationToken: Schema_String.annotate({ format: "password" }),
      ActivationTokenExpiresAt: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
);

export type CreateApplianceResponseContent =
  typeof CreateApplianceResponseContent.Type;

export const CreateResourceProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
    }),
  );

export type CreateResourceProviderResponseContent =
  typeof CreateResourceProviderResponseContent.Type;

export const DeleteApplianceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    Force: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteApplianceInput = typeof DeleteApplianceInput.Type;

export const DeleteNodeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
  }),
);

export type DeleteNodeInput = typeof DeleteNodeInput.Type;

export const DeleteResourceProviderInput =
  CreateResourceProviderResponseContent;

export type DeleteResourceProviderInput =
  typeof DeleteResourceProviderInput.Type;

export const DeleteResourceTargetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
  }),
);

export type DeleteResourceTargetInput = typeof DeleteResourceTargetInput.Type;

export const GetActivationCredentialsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    }),
);

export type GetActivationCredentialsInput =
  typeof GetActivationCredentialsInput.Type;

export const GetActivationCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Image: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      AwsOvaImageRootCertificateDownloadUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      ActivationTokenExpiresAt: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      ActivationToken: Schema_String.annotate({ format: "password" }),
    }),
  );

export type GetActivationCredentialsResponseContent =
  typeof GetActivationCredentialsResponseContent.Type;

export const GetAgentDownloadResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AgentDownloadUrl: Schema_String.annotate({ format: "password" }),
      AgentVersion: Schema_String,
      SigningCertificateDownloadUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      AgentCertificateBundleDownloadUrl: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
);

export type GetAgentDownloadResponseContent =
  typeof GetAgentDownloadResponseContent.Type;

export const GetAgentUpgradeSettingsInput = GetActivationCredentialsInput;

export type GetAgentUpgradeSettingsInput =
  typeof GetAgentUpgradeSettingsInput.Type;

export const GetAgentUpgradeSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableAutoUpgrade: Schema_Boolean,
      StartHourUtc: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(23).annotate({
              expected: "a value less than or equal to 23",
            }),
          ),
        ),
      ),
      EndHourUtc: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(23).annotate({
              expected: "a value less than or equal to 23",
            }),
          ),
        ),
      ),
    }),
  );

export type GetAgentUpgradeSettingsResponseContent =
  typeof GetAgentUpgradeSettingsResponseContent.Type;

export const GetApplianceInput = GetActivationCredentialsInput;

export type GetApplianceInput = typeof GetApplianceInput.Type;

export const GetNodeInput = DeleteNodeInput;

export type GetNodeInput = typeof GetNodeInput.Type;

export const GetResourceProviderInput = CreateResourceProviderResponseContent;

export type GetResourceProviderInput = typeof GetResourceProviderInput.Type;

export const GetResourceTargetInput = DeleteResourceTargetInput;

export type GetResourceTargetInput = typeof GetResourceTargetInput.Type;

export const ListAppliancesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5000),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListAppliancesInput = typeof ListAppliancesInput.Type;

export const ListDisksInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
    MaxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5000),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListDisksInput = typeof ListDisksInput.Type;

export const ListNodesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5000),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type ListNodesInput = typeof ListNodesInput.Type;

export const ListTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_9),
  }),
);

export type ListTagsInput = typeof ListTagsInput.Type;

export const PutAgentUpgradeSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      EnableAutoUpgrade: Schema_Boolean,
      StartHourUtc: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(23).annotate({
              expected: "a value less than or equal to 23",
            }),
          ),
        ),
      ),
      EndHourUtc: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(23).annotate({
              expected: "a value less than or equal to 23",
            }),
          ),
        ),
      ),
    }),
);

export type PutAgentUpgradeSettingsInput =
  typeof PutAgentUpgradeSettingsInput.Type;

export const StartResourceProviderAgentUpgradeInput =
  CreateResourceProviderResponseContent;

export type StartResourceProviderAgentUpgradeInput =
  typeof StartResourceProviderAgentUpgradeInput.Type;

export const StartResourceProviderAgentUpgradeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UpgradeStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartResourceProviderAgentUpgradeResponseContent =
  typeof StartResourceProviderAgentUpgradeResponseContent.Type;

export const StartResourceProviderMigrationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
      DestinationApplianceArn: Schema_String.check(
        isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type StartResourceProviderMigrationInput =
  typeof StartResourceProviderMigrationInput.Type;

export const StartResourceProviderMigrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MigrationStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartResourceProviderMigrationResponseContent =
  typeof StartResourceProviderMigrationResponseContent.Type;

export const StartResourceProviderSyncInput =
  CreateResourceProviderResponseContent;

export type StartResourceProviderSyncInput =
  typeof StartResourceProviderSyncInput.Type;

export const StartResourceProviderSyncResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SyncStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartResourceProviderSyncResponseContent =
  typeof StartResourceProviderSyncResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_9),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(
      isMaxLength(200),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const VerifyNodesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArns: Schema_Array(
      Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
    ),
  }),
);

export type VerifyNodesInput = typeof VerifyNodesInput.Type;

export const DiskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiskType" }),
);

export type DiskType = typeof DiskType.Type;

export const ApplianceEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplianceEnvironmentType" }),
);

export type ApplianceEnvironmentType = typeof ApplianceEnvironmentType.Type;

export const ApplianceNetworkConfigurationForCreate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubnetGateway: Schema_String,
      SubnetMask: Schema_String,
      DnsServers: Schema_Array(Schema_String),
      NtpServers: Schema_Array(Schema_String),
      DomainName: optionalKey(optionalRestJsonMember(Schema_String)),
      SearchDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ApplianceNetworkConfigurationForCreate" }),
  );

export type ApplianceNetworkConfigurationForCreate =
  typeof ApplianceNetworkConfigurationForCreate.Type;

export const AwsTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
  ).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "AwsTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AwsTagMap = typeof AwsTagMap.Type;

export const ServiceQuotaResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceQuotaResourceType" }),
);

export type ServiceQuotaResourceType = typeof ServiceQuotaResourceType.Type;

export const ResourceProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceProviderType" }),
);

export type ResourceProviderType = typeof ResourceProviderType.Type;

export const ResourceTargetTagsOnCreate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
  ).check(
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ResourceTargetTagsOnCreate",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTargetTagsOnCreate = typeof ResourceTargetTagsOnCreate.Type;

export const ApplianceManagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplianceManagementStatus" }),
);

export type ApplianceManagementStatus = typeof ApplianceManagementStatus.Type;

export const NodeManagementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeManagementStatus" }),
);

export type NodeManagementStatus = typeof NodeManagementStatus.Type;

export const AgentPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentPlatform" }),
);

export type AgentPlatform = typeof AgentPlatform.Type;

export const ApplianceNetworkConfigurationForGetAppliance =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: optionalKey(optionalRestJsonMember(Schema_String)),
      SearchDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      DnsServers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NtpServers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      SubnetGateway: Schema_String,
      SubnetMask: Schema_String,
    }).annotate({ identifier: "ApplianceNetworkConfigurationForGetAppliance" }),
  );

export type ApplianceNetworkConfigurationForGetAppliance =
  typeof ApplianceNetworkConfigurationForGetAppliance.Type;

export const ApplianceOperationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplianceOperationMode" }),
);

export type ApplianceOperationMode = typeof ApplianceOperationMode.Type;

export const ApplianceHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplianceHealthStatus" }),
);

export type ApplianceHealthStatus = typeof ApplianceHealthStatus.Type;

export const Notification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "Notification" }),
);

export type Notification = typeof Notification.Type;

export const SizingNodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SizingNodeType" }),
);

export type SizingNodeType = typeof SizingNodeType.Type;

export const SizingProjection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Year: Schema_Number.check(Schema_isFinite()),
    RequiredNodeCount: Schema_Number.check(Schema_isFinite()),
    DataStorageSizeTiBPerNode: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    MetadataStorageSizeTiBPerNode: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
  }).annotate({ identifier: "SizingProjection" }),
);

export type SizingProjection = typeof SizingProjection.Type;

export const NodeHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NodeHealthStatus" }),
);

export type NodeHealthStatus = typeof NodeHealthStatus.Type;

export const ResourceProviderAgentComplianceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ResourceProviderAgentComplianceStatus",
    }),
  );

export type ResourceProviderAgentComplianceStatus =
  typeof ResourceProviderAgentComplianceStatus.Type;

export const ResourceProviderAgentUpgradeStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ResourceProviderAgentUpgradeStatus",
    }),
  );

export type ResourceProviderAgentUpgradeStatus =
  typeof ResourceProviderAgentUpgradeStatus.Type;

export const ResourceProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceProviderStatus" }),
);

export type ResourceProviderStatus = typeof ResourceProviderStatus.Type;

export const ResourceTargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceTargetStatus" }),
);

export type ResourceTargetStatus = typeof ResourceTargetStatus.Type;

export const ResourceTargetConfigurationSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResourceTargetConfigurationSource" }),
  );

export type ResourceTargetConfigurationSource =
  typeof ResourceTargetConfigurationSource.Type;

export const ResourceTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceTargetType" }),
);

export type ResourceTargetType = typeof ResourceTargetType.Type;

export const ApplianceNetworkConfigurationForUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainName: optionalKey(optionalRestJsonMember(Schema_String)),
      SearchDomains: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      DnsServers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      NtpServers: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ApplianceNetworkConfigurationForUpdate" }),
  );

export type ApplianceNetworkConfigurationForUpdate =
  typeof ApplianceNetworkConfigurationForUpdate.Type;

export const ApplianceOperationModeForUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ApplianceOperationModeForUpdate" }),
);

export type ApplianceOperationModeForUpdate =
  typeof ApplianceOperationModeForUpdate.Type;

export const ResourceProviderConfigurationForMssqlServer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(253),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "ResourceProviderConfigurationForMssqlServer" }),
  );

export type ResourceProviderConfigurationForMssqlServer =
  typeof ResourceProviderConfigurationForMssqlServer.Type;

export const ResourceProviderConfigurationForOracledbServer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(253),
        schemaPattern_10,
      ),
    }).annotate({
      identifier: "ResourceProviderConfigurationForOracledbServer",
    }),
  );

export type ResourceProviderConfigurationForOracledbServer =
  typeof ResourceProviderConfigurationForOracledbServer.Type;

export const ResourceProviderConfigurationForOracledbCluster =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AlternativeEndpoint: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_10,
          ),
        ),
      ),
      Endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(253),
        schemaPattern_10,
      ),
    }).annotate({
      identifier: "ResourceProviderConfigurationForOracledbCluster",
    }),
  );

export type ResourceProviderConfigurationForOracledbCluster =
  typeof ResourceProviderConfigurationForOracledbCluster.Type;

export const ResourceProviderConfigurationForServerHost =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(253),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "ResourceProviderConfigurationForServerHost" }),
  );

export type ResourceProviderConfigurationForServerHost =
  typeof ResourceProviderConfigurationForServerHost.Type;

export const ResourceProviderConfigurationForVmwareEsxi =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(253),
        schemaPattern_10,
      ),
      MaxConcurrentStreamsPerDatastore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      MinFreeDatastoreSpaceForBackupPercentage: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      MinFreeDatastoreSpaceForBackupGB: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ResourceProviderConfigurationForVmwareEsxi" }),
  );

export type ResourceProviderConfigurationForVmwareEsxi =
  typeof ResourceProviderConfigurationForVmwareEsxi.Type;

export const ResourceProviderConfigurationForVmwareVcenter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(253),
        schemaPattern_10,
      ),
      MaxConcurrentStreamsPerDatastore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      MinFreeDatastoreSpaceForBackupPercentage: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      MinFreeDatastoreSpaceForBackupGB: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      MaxConcurrentVmBackups: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "ResourceProviderConfigurationForVmwareVcenter",
    }),
  );

export type ResourceProviderConfigurationForVmwareVcenter =
  typeof ResourceProviderConfigurationForVmwareVcenter.Type;

export const ResourceTargetConfigurationForMssqlDatabase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FullBackupAfterDays: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
      FullBackupAfterScheduleExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_11,
          ),
        ),
      ),
      BackupStreamCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(8).annotate({
              expected: "a value less than or equal to 8",
            }),
          ),
        ),
      ),
      IsCopyOnlyFull: Schema_Boolean,
      LogBackupFrequencyInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ResourceTargetConfigurationForMssqlDatabase" }),
  );

export type ResourceTargetConfigurationForMssqlDatabase =
  typeof ResourceTargetConfigurationForMssqlDatabase.Type;

export const ResourceTargetConfigurationForNasFilesystem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AllowUnencryptedDataTransfer: Schema_Boolean,
    }).annotate({ identifier: "ResourceTargetConfigurationForNasFilesystem" }),
  );

export type ResourceTargetConfigurationForNasFilesystem =
  typeof ResourceTargetConfigurationForNasFilesystem.Type;

export const ResourceTargetConfigurationForOracledbDatabase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FullBackupAfterDays: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
      FullBackupAfterScheduleExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_11,
          ),
        ),
      ),
      BackupChannelCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(255).annotate({
              expected: "a value less than or equal to 255",
            }),
          ),
        ),
      ),
      BackupNodeHostName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_12,
          ),
        ),
      ),
      LogBackupFrequencyInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      LogRetentionOnHostInHours: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "ResourceTargetConfigurationForOracledbDatabase",
    }),
  );

export type ResourceTargetConfigurationForOracledbDatabase =
  typeof ResourceTargetConfigurationForOracledbDatabase.Type;

export const ResourceProviderMetadataForMssqlServer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InstanceCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      OsName: optionalKey(optionalRestJsonMember(Schema_String)),
      OsType: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ResourceProviderMetadataForMssqlServer" }),
  );

export type ResourceProviderMetadataForMssqlServer =
  typeof ResourceProviderMetadataForMssqlServer.Type;

export const ResourceProviderMetadataForNasShare =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ResourceProviderMetadataForNasShare" }),
  );

export type ResourceProviderMetadataForNasShare =
  typeof ResourceProviderMetadataForNasShare.Type;

export const ResourceProviderMetadataForOracledbServer =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      OsName: optionalKey(optionalRestJsonMember(Schema_String)),
      SoftwareVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ResourceProviderMetadataForOracledbServer" }),
  );

export type ResourceProviderMetadataForOracledbServer =
  typeof ResourceProviderMetadataForOracledbServer.Type;

export const ResourceProviderMetadataForOracledbCluster =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterNodeCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DatabaseCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ResourceProviderMetadataForOracledbCluster" }),
  );

export type ResourceProviderMetadataForOracledbCluster =
  typeof ResourceProviderMetadataForOracledbCluster.Type;

export const ResourceProviderMetadataForServerHost =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogicalSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      OsName: optionalKey(optionalRestJsonMember(Schema_String)),
      OsType: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ResourceProviderMetadataForServerHost" }),
  );

export type ResourceProviderMetadataForServerHost =
  typeof ResourceProviderMetadataForServerHost.Type;

export const ResourceProviderMetadataForVmwareEsxi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ResourceProviderMetadataForVmwareEsxi" }),
  );

export type ResourceProviderMetadataForVmwareEsxi =
  typeof ResourceProviderMetadataForVmwareEsxi.Type;

export const ResourceProviderMetadataForVmwareVcenter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ResourceProviderMetadataForVmwareVcenter" }),
  );

export type ResourceProviderMetadataForVmwareVcenter =
  typeof ResourceProviderMetadataForVmwareVcenter.Type;

export const ResourceTargetMetadataForNasFilesystem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ResourceTargetMetadataForNasFilesystem" }),
  );

export type ResourceTargetMetadataForNasFilesystem =
  typeof ResourceTargetMetadataForNasFilesystem.Type;

export const ResourceTargetMetadataForOracledbDatabase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DatabaseName: optionalKey(optionalRestJsonMember(Schema_String)),
      DatabaseIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      LogicalSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SoftwareVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      TransparentDataEncryptionEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ResourceTargetMetadataForOracledbDatabase" }),
  );

export type ResourceTargetMetadataForOracledbDatabase =
  typeof ResourceTargetMetadataForOracledbDatabase.Type;

export const ResourceTargetMetadataForServerFilesystem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ResourceTargetMetadataForServerFilesystem" }),
  );

export type ResourceTargetMetadataForServerFilesystem =
  typeof ResourceTargetMetadataForServerFilesystem.Type;

export const ResourceTargetMetadataForVmwareVm =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GuestOsType: optionalKey(optionalRestJsonMember(Schema_String)),
      IpAddress: optionalKey(optionalRestJsonMember(Schema_String)),
      LogicalSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ResourcePoolPath: optionalKey(optionalRestJsonMember(Schema_String)),
      VirtualHardwareVersion: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      VmFolderPath: optionalKey(optionalRestJsonMember(Schema_String)),
      VmName: optionalKey(optionalRestJsonMember(Schema_String)),
      VmMoId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(32),
            schemaPattern_13,
          ),
        ),
      ),
      VmwareToolsStatus: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ResourceTargetMetadataForVmwareVm" }),
  );

export type ResourceTargetMetadataForVmwareVm =
  typeof ResourceTargetMetadataForVmwareVm.Type;

export const DiskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiskStatus" }),
);

export type DiskStatus = typeof DiskStatus.Type;

export const NasProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NasProtocol" }),
);

export type NasProtocol = typeof NasProtocol.Type;

export const ServerFilesystemBackupConsistency =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ServerFilesystemBackupConsistency" }),
  );

export type ServerFilesystemBackupConsistency =
  typeof ServerFilesystemBackupConsistency.Type;

export const ServerFilesystemPostBackupScript =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScriptParams: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      ScriptPath: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      TimeoutInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "ServerFilesystemPostBackupScript",
      format: "password",
    }),
  );

export type ServerFilesystemPostBackupScript =
  typeof ServerFilesystemPostBackupScript.Type;

export const ServerFilesystemPreBackupScript = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContinueBackupOnScriptFailure: Schema_Boolean,
      ScriptParams: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      ScriptPath: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      TimeoutInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "ServerFilesystemPreBackupScript",
      format: "password",
    }),
);

export type ServerFilesystemPreBackupScript =
  typeof ServerFilesystemPreBackupScript.Type;

export const VmwareVmBackupConsistency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VmwareVmBackupConsistency" }),
);

export type VmwareVmBackupConsistency = typeof VmwareVmBackupConsistency.Type;

export const MssqlDatabaseRecoveryModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MssqlDatabaseRecoveryModel" }),
);

export type MssqlDatabaseRecoveryModel = typeof MssqlDatabaseRecoveryModel.Type;

export const SizingNasDataProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SizingNasDataProfile" }),
);

export type SizingNasDataProfile = typeof SizingNasDataProfile.Type;

export const SizingIntervalUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SizingIntervalUnit" }),
);

export type SizingIntervalUnit = typeof SizingIntervalUnit.Type;

export const AssociateDiskInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
    DiskIdentifier: Schema_String,
    DiskType: DiskType,
  }),
);

export type AssociateDiskInput = typeof AssociateDiskInput.Type;

export const CreateApplianceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceName: Schema_String,
    EnvironmentType: ApplianceEnvironmentType,
    ApplianceIamRoleArn: Schema_String.check(
      isMaxCodePoints(256),
      schemaPattern_3,
    ),
    NodeFaultTolerance: Schema_Number.check(Schema_isFinite()),
    NetworkConfiguration: ApplianceNetworkConfigurationForCreate,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(AwsTagMap)),
  }),
);

export type CreateApplianceInput = typeof CreateApplianceInput.Type;

export const ListTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: AwsTagMap,
  }),
);

export type ListTagsResponseContent = typeof ListTagsResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_9),
    Tags: AwsTagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      ResourceType: optionalKey(
        optionalRestJsonMember(ServiceQuotaResourceType),
      ),
      ResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      ServiceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ListResourceProvidersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5000),
          schemaPattern_4,
        ),
      ),
    ),
    ResourceProviderType: optionalKey(
      optionalRestJsonMember(ResourceProviderType),
    ),
  }),
);

export type ListResourceProvidersInput = typeof ListResourceProvidersInput.Type;

export const DeleteApplianceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      ApplianceManagementStatus: ApplianceManagementStatus,
    }),
);

export type DeleteApplianceResponseContent =
  typeof DeleteApplianceResponseContent.Type;

export const DeleteNodeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
    NodeManagementStatus: NodeManagementStatus,
  }),
);

export type DeleteNodeResponseContent = typeof DeleteNodeResponseContent.Type;

export const VerifiedApplianceNodeListMember = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
      NodeManagementStatus: NodeManagementStatus,
    }).annotate({ identifier: "VerifiedApplianceNodeListMember" }),
);

export type VerifiedApplianceNodeListMember =
  typeof VerifiedApplianceNodeListMember.Type;

export const GetAgentDownloadInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    Platform: AgentPlatform,
  }),
);

export type GetAgentDownloadInput = typeof GetAgentDownloadInput.Type;

export const UpdateApplianceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      ApplianceName: optionalKey(optionalRestJsonMember(Schema_String)),
      ApplianceOperationMode: optionalKey(
        optionalRestJsonMember(ApplianceOperationMode),
      ),
    }),
);

export type UpdateApplianceResponseContent =
  typeof UpdateApplianceResponseContent.Type;

export const GetApplianceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      ApplianceName: Schema_String,
      EnvironmentType: ApplianceEnvironmentType,
      ApplianceIamRoleArn: Schema_String.check(
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      NodeFaultTolerance: Schema_Number.check(Schema_isFinite()),
      NetworkConfiguration: ApplianceNetworkConfigurationForGetAppliance,
      ApplianceManagementStatus: ApplianceManagementStatus,
      ApplianceOperationMode: ApplianceOperationMode,
      HealthStatus: optionalKey(optionalRestJsonMember(ApplianceHealthStatus)),
      Notifications: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Notification).check(isMaxLength(50)),
        ),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      DeletedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      PatchedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SoftwareVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: optionalKey(optionalRestJsonMember(AwsTagMap)),
    }),
);

export type GetApplianceResponseContent =
  typeof GetApplianceResponseContent.Type;

export const ApplianceListMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    ApplianceName: Schema_String,
    EnvironmentType: ApplianceEnvironmentType,
    ApplianceManagementStatus: ApplianceManagementStatus,
    ApplianceOperationMode: ApplianceOperationMode,
    HealthStatus: optionalKey(optionalRestJsonMember(ApplianceHealthStatus)),
    Notifications: optionalKey(
      optionalRestJsonMember(Schema_Array(Notification).check(isMaxLength(50))),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PatchedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ApplianceListMember" }),
);

export type ApplianceListMember = typeof ApplianceListMember.Type;

export const GetApplianceSizingRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Projections: Schema_Array(SizingProjection).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }),
  );

export type GetApplianceSizingRecommendationResponseContent =
  typeof GetApplianceSizingRecommendationResponseContent.Type;

export const GetNodeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
    IpAddress: Schema_String,
    EnvironmentType: ApplianceEnvironmentType,
    NodeManagementStatus: NodeManagementStatus,
    HealthStatus: optionalKey(optionalRestJsonMember(NodeHealthStatus)),
    Notifications: optionalKey(
      optionalRestJsonMember(Schema_Array(Notification).check(isMaxLength(50))),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SoftwareVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: optionalKey(optionalRestJsonMember(AwsTagMap)),
  }),
);

export type GetNodeResponseContent = typeof GetNodeResponseContent.Type;

export const ApplianceNodeListMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    NodeArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_2),
    IpAddress: Schema_String,
    EnvironmentType: ApplianceEnvironmentType,
    NodeManagementStatus: NodeManagementStatus,
    HealthStatus: optionalKey(optionalRestJsonMember(NodeHealthStatus)),
    Notifications: optionalKey(
      optionalRestJsonMember(Schema_Array(Notification).check(isMaxLength(50))),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SoftwareVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApplianceNodeListMember" }),
);

export type ApplianceNodeListMember = typeof ApplianceNodeListMember.Type;

export const ResourceProviderListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AgentComplianceStatus: optionalKey(
      optionalRestJsonMember(ResourceProviderAgentComplianceStatus),
    ),
    AgentUpgradeStatus: optionalKey(
      optionalRestJsonMember(ResourceProviderAgentUpgradeStatus),
    ),
    AgentUpgradeStatusMessage: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AgentVersionCurrent: optionalKey(optionalRestJsonMember(Schema_String)),
    AgentVersionLatest: optionalKey(optionalRestJsonMember(Schema_String)),
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastSyncStartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastSyncCompletedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    ProviderType: ResourceProviderType,
    SecretConfigurationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    Status: ResourceProviderStatus,
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ResourceProviderListItem" }),
);

export type ResourceProviderListItem = typeof ResourceProviderListItem.Type;

export const ListResourceTargetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5000),
          schemaPattern_4,
        ),
      ),
    ),
    ResourceProviderArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
      ),
    ),
    ResourceTargetType: optionalKey(optionalRestJsonMember(ResourceTargetType)),
  }),
);

export type ListResourceTargetsInput = typeof ListResourceTargetsInput.Type;

export const ResourceTargetListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ExternalIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
    ExternalName: optionalKey(optionalRestJsonMember(Schema_String)),
    LastSyncedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    ProviderArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
    ProviderType: ResourceProviderType,
    Status: ResourceTargetStatus,
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    TargetType: ResourceTargetType,
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ResourceTargetListItem" }),
);

export type ResourceTargetListItem = typeof ResourceTargetListItem.Type;

export const UpdateApplianceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
    ApplianceName: optionalKey(optionalRestJsonMember(Schema_String)),
    ApplianceIamRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_3),
      ),
    ),
    NodeFaultTolerance: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NetworkConfiguration: optionalKey(
      optionalRestJsonMember(ApplianceNetworkConfigurationForUpdate),
    ),
    ApplianceOperationMode: optionalKey(
      optionalRestJsonMember(ApplianceOperationModeForUpdate),
    ),
  }),
);

export type UpdateApplianceInput = typeof UpdateApplianceInput.Type;

export const ResourceProviderMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        MssqlServer: ResourceProviderMetadataForMssqlServer,
      }).annotate({ title: "MssqlServer" }),
      Struct({
        NasShare: ResourceProviderMetadataForNasShare,
      }).annotate({ title: "NasShare" }),
      Struct({
        OracledbServer: ResourceProviderMetadataForOracledbServer,
      }).annotate({ title: "OracledbServer" }),
      Struct({
        OracledbCluster: ResourceProviderMetadataForOracledbCluster,
      }).annotate({ title: "OracledbCluster" }),
      Struct({
        ServerHost: ResourceProviderMetadataForServerHost,
      }).annotate({ title: "ServerHost" }),
      Struct({
        VmwareEsxi: ResourceProviderMetadataForVmwareEsxi,
      }).annotate({ title: "VmwareEsxi" }),
      Struct({
        VmwareVcenter: ResourceProviderMetadataForVmwareVcenter,
      }).annotate({ title: "VmwareVcenter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceProviderMetadata" }),
);

export type ResourceProviderMetadata = typeof ResourceProviderMetadata.Type;

export const ListDisksDiskSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DiskIdentifier: Schema_String,
    DevicePath: Schema_String,
    SizeInBytes: Schema_Number.check(Schema_isFinite()),
    Status: DiskStatus,
    AssociatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DiskType: optionalKey(optionalRestJsonMember(DiskType)),
  }).annotate({ identifier: "ListDisksDiskSummary" }),
);

export type ListDisksDiskSummary = typeof ListDisksDiskSummary.Type;

export const ResourceProviderConfigurationForNasShare =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SharePath: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      Protocol: NasProtocol,
    }).annotate({ identifier: "ResourceProviderConfigurationForNasShare" }),
  );

export type ResourceProviderConfigurationForNasShare =
  typeof ResourceProviderConfigurationForNasShare.Type;

export const ResourceTargetConfigurationForServerFilesystem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupConsistency: optionalKey(
        optionalRestJsonMember(ServerFilesystemBackupConsistency),
      ),
      PostBackupScript: optionalKey(
        optionalRestJsonMember(ServerFilesystemPostBackupScript),
      ),
      PreBackupScript: optionalKey(
        optionalRestJsonMember(ServerFilesystemPreBackupScript),
      ),
    }).annotate({
      identifier: "ResourceTargetConfigurationForServerFilesystem",
    }),
  );

export type ResourceTargetConfigurationForServerFilesystem =
  typeof ResourceTargetConfigurationForServerFilesystem.Type;

export const ResourceTargetConfigurationForVmwareVm =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupConsistency: optionalKey(
        optionalRestJsonMember(VmwareVmBackupConsistency),
      ),
    }).annotate({ identifier: "ResourceTargetConfigurationForVmwareVm" }),
  );

export type ResourceTargetConfigurationForVmwareVm =
  typeof ResourceTargetConfigurationForVmwareVm.Type;

export const ResourceTargetMetadataForMssqlDatabase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CompatibilityLevel: optionalKey(optionalRestJsonMember(Schema_String)),
      DatabaseName: optionalKey(optionalRestJsonMember(Schema_String)),
      DatabaseIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      FilestreamStatus: optionalKey(optionalRestJsonMember(Schema_String)),
      InstanceName: optionalKey(optionalRestJsonMember(Schema_String)),
      IsSystemDb: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      LogicalSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RecoveryModel: optionalKey(
        optionalRestJsonMember(MssqlDatabaseRecoveryModel),
      ),
      SoftwareVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      TransparentDataEncryptionEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ResourceTargetMetadataForMssqlDatabase" }),
  );

export type ResourceTargetMetadataForMssqlDatabase =
  typeof ResourceTargetMetadataForMssqlDatabase.Type;

export const SizingBackupRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Frequency: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    FrequencyUnit: optionalKey(optionalRestJsonMember(SizingIntervalUnit)),
    DeleteAfterDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(36500).annotate({
            expected: "a value less than or equal to 36500",
          }),
        ),
      ),
    ),
    EnableContinuousBackup: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LogBackupFrequencyInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SizingBackupRule" }),
);

export type SizingBackupRule = typeof SizingBackupRule.Type;

export const VerifyNodesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VerifiedNodes: Schema_Array(VerifiedApplianceNodeListMember),
  }),
);

export type VerifyNodesResponseContent = typeof VerifyNodesResponseContent.Type;

export const ListAppliancesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Appliances: Schema_Array(ApplianceListMember),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAppliancesResponseContent =
  typeof ListAppliancesResponseContent.Type;

export const ListNodesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Nodes: Schema_Array(ApplianceNodeListMember),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListNodesResponseContent = typeof ListNodesResponseContent.Type;

export const ListResourceProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_Array(ResourceProviderListItem),
    }),
  );

export type ListResourceProvidersResponseContent =
  typeof ListResourceProvidersResponseContent.Type;

export const ListResourceTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(ResourceTargetListItem),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourceTargetsResponseContent =
  typeof ListResourceTargetsResponseContent.Type;

export const ListDisksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Disks: Schema_Array(ListDisksDiskSummary),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDisksResponseContent = typeof ListDisksResponseContent.Type;

export const ResourceProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          MssqlServer: ResourceProviderConfigurationForMssqlServer,
        }).annotate({ title: "MssqlServer" }),
        Struct({
          NasShare: ResourceProviderConfigurationForNasShare,
        }).annotate({ title: "NasShare" }),
        Struct({
          OracledbServer: ResourceProviderConfigurationForOracledbServer,
        }).annotate({ title: "OracledbServer" }),
        Struct({
          OracledbCluster: ResourceProviderConfigurationForOracledbCluster,
        }).annotate({ title: "OracledbCluster" }),
        Struct({
          ServerHost: ResourceProviderConfigurationForServerHost,
        }).annotate({ title: "ServerHost" }),
        Struct({
          VmwareEsxi: ResourceProviderConfigurationForVmwareEsxi,
        }).annotate({ title: "VmwareEsxi" }),
        Struct({
          VmwareVcenter: ResourceProviderConfigurationForVmwareVcenter,
        }).annotate({ title: "VmwareVcenter" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ResourceProviderConfiguration" }),
);

export type ResourceProviderConfiguration =
  typeof ResourceProviderConfiguration.Type;

export const ResourceTargetConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MssqlDatabase: optionalKey(
        optionalRestJsonMember(ResourceTargetConfigurationForMssqlDatabase),
      ),
      NasFilesystem: optionalKey(
        optionalRestJsonMember(ResourceTargetConfigurationForNasFilesystem),
      ),
      OracledbDatabase: optionalKey(
        optionalRestJsonMember(ResourceTargetConfigurationForOracledbDatabase),
      ),
      ServerFilesystem: optionalKey(
        optionalRestJsonMember(ResourceTargetConfigurationForServerFilesystem),
      ),
      VmwareVm: optionalKey(
        optionalRestJsonMember(ResourceTargetConfigurationForVmwareVm),
      ),
    }).annotate({ identifier: "ResourceTargetConfigurations" }),
);

export type ResourceTargetConfigurations =
  typeof ResourceTargetConfigurations.Type;

export const ResourceTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          MssqlDatabase: ResourceTargetConfigurationForMssqlDatabase,
        }).annotate({ title: "MssqlDatabase" }),
        Struct({
          NasFilesystem: ResourceTargetConfigurationForNasFilesystem,
        }).annotate({ title: "NasFilesystem" }),
        Struct({
          OracledbDatabase: ResourceTargetConfigurationForOracledbDatabase,
        }).annotate({ title: "OracledbDatabase" }),
        Struct({
          ServerFilesystem: ResourceTargetConfigurationForServerFilesystem,
        }).annotate({ title: "ServerFilesystem" }),
        Struct({
          VmwareVm: ResourceTargetConfigurationForVmwareVm,
        }).annotate({ title: "VmwareVm" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ResourceTargetConfiguration" }),
);

export type ResourceTargetConfiguration =
  typeof ResourceTargetConfiguration.Type;

export const ResourceTargetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        MssqlDatabase: ResourceTargetMetadataForMssqlDatabase,
      }).annotate({ title: "MssqlDatabase" }),
      Struct({
        NasFilesystem: ResourceTargetMetadataForNasFilesystem,
      }).annotate({ title: "NasFilesystem" }),
      Struct({
        OracledbDatabase: ResourceTargetMetadataForOracledbDatabase,
      }).annotate({ title: "OracledbDatabase" }),
      Struct({
        ServerFilesystem: ResourceTargetMetadataForServerFilesystem,
      }).annotate({ title: "ServerFilesystem" }),
      Struct({
        VmwareVm: ResourceTargetMetadataForVmwareVm,
      }).annotate({ title: "VmwareVm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceTargetMetadata" }),
);

export type ResourceTargetMetadata = typeof ResourceTargetMetadata.Type;

export const SizingStandardBackupConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupRules: Schema_Array(SizingBackupRule).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "SizingStandardBackupConfiguration" }),
  );

export type SizingStandardBackupConfiguration =
  typeof SizingStandardBackupConfiguration.Type;

export const SizingDatabaseBackupConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackupRules: Schema_Array(SizingBackupRule).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      FullBackupAfterDays: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
      LogChangeRatePercent: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "SizingDatabaseBackupConfiguration" }),
  );

export type SizingDatabaseBackupConfiguration =
  typeof SizingDatabaseBackupConfiguration.Type;

export const SizingNasBackupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataProfile: SizingNasDataProfile,
      InitialFileCountInMillions: Schema_Number.annotate({
        format: "double",
      }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
      BackupRules: Schema_Array(SizingBackupRule).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "SizingNasBackupConfiguration" }),
);

export type SizingNasBackupConfiguration =
  typeof SizingNasBackupConfiguration.Type;

export const CreateResourceProviderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      ProviderConfiguration: ResourceProviderConfiguration,
      ProviderType: ResourceProviderType,
      SecretConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(AwsTagMap)),
      TargetConfiguration: ResourceTargetConfigurations,
      TargetTagsOnCreate: optionalKey(
        optionalRestJsonMember(ResourceTargetTagsOnCreate),
      ),
      TargetTagKeysToSync: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(100),
              schemaPattern_5,
            ),
          ).check(isMaxLength(10)),
        ),
      ),
      AutoDeleteNotFoundTargetsAfterDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
);

export type CreateResourceProviderInput =
  typeof CreateResourceProviderInput.Type;

export const GetResourceProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AgentComplianceStatus: optionalKey(
        optionalRestJsonMember(ResourceProviderAgentComplianceStatus),
      ),
      AgentUpgradeStatus: optionalKey(
        optionalRestJsonMember(ResourceProviderAgentUpgradeStatus),
      ),
      AgentUpgradeStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      AgentVersionCurrent: optionalKey(optionalRestJsonMember(Schema_String)),
      AgentVersionLatest: optionalKey(optionalRestJsonMember(Schema_String)),
      ApplianceArn: Schema_String.check(isMaxCodePoints(256), schemaPattern),
      Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      LastSyncStartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastSyncCompletedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      ProviderConfiguration: ResourceProviderConfiguration,
      ProviderMetadata: optionalKey(
        optionalRestJsonMember(ResourceProviderMetadata),
      ),
      ProviderType: ResourceProviderType,
      SecretConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      Status: ResourceProviderStatus,
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      TargetConfiguration: ResourceTargetConfigurations,
      TargetTagsOnCreate: optionalKey(
        optionalRestJsonMember(ResourceTargetTagsOnCreate),
      ),
      TargetTagKeysToSync: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(100),
              schemaPattern_5,
            ),
          ).check(isMaxLength(10)),
        ),
      ),
      AutoDeleteNotFoundTargetsAfterDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetResourceProviderResponseContent =
  typeof GetResourceProviderResponseContent.Type;

export const UpdateResourceProviderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      ProviderConfiguration: optionalKey(
        optionalRestJsonMember(ResourceProviderConfiguration),
      ),
      SecretConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      TargetConfiguration: optionalKey(
        optionalRestJsonMember(ResourceTargetConfigurations),
      ),
      TargetTagsOnCreate: optionalKey(
        optionalRestJsonMember(ResourceTargetTagsOnCreate),
      ),
      TargetTagKeysToSync: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(100),
              schemaPattern_5,
            ),
          ).check(isMaxLength(10)),
        ),
      ),
      AutoDeleteNotFoundTargetsAfterDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
          ),
        ),
      ),
    }),
);

export type UpdateResourceProviderInput =
  typeof UpdateResourceProviderInput.Type;

export const UpdateResourceTargetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    TargetConfiguration: optionalKey(
      optionalRestJsonMember(ResourceTargetConfiguration),
    ),
    TargetConfigurationSource: optionalKey(
      optionalRestJsonMember(ResourceTargetConfigurationSource),
    ),
  }),
);

export type UpdateResourceTargetInput = typeof UpdateResourceTargetInput.Type;

export const GetResourceTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String.check(isMaxCodePoints(256), schemaPattern_8),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ExternalIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      ExternalName: optionalKey(optionalRestJsonMember(Schema_String)),
      LastSyncedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      ProviderArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_7),
      ProviderType: ResourceProviderType,
      Status: ResourceTargetStatus,
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      TargetConfiguration: optionalKey(
        optionalRestJsonMember(ResourceTargetConfiguration),
      ),
      TargetConfigurationSource: ResourceTargetConfigurationSource,
      TargetMetadata: optionalKey(
        optionalRestJsonMember(ResourceTargetMetadata),
      ),
      TargetType: ResourceTargetType,
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetResourceTargetResponseContent =
  typeof GetResourceTargetResponseContent.Type;

export const SizingBackupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        VmwareVm: SizingStandardBackupConfiguration,
      }).annotate({ title: "VmwareVm" }),
      Struct({
        MssqlDatabase: SizingDatabaseBackupConfiguration,
      }).annotate({ title: "MssqlDatabase" }),
      Struct({
        OracleDatabase: SizingDatabaseBackupConfiguration,
      }).annotate({ title: "OracleDatabase" }),
      Struct({
        Nas: SizingNasBackupConfiguration,
      }).annotate({ title: "Nas" }),
      Struct({
        PhysicalServer: SizingStandardBackupConfiguration,
      }).annotate({ title: "PhysicalServer" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SizingBackupConfiguration" }),
);

export type SizingBackupConfiguration = typeof SizingBackupConfiguration.Type;

export const SizingWorkload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InitialSizeTiB: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
    ChangeRatePercent: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    AnnualGrowthRatePercent: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(500).annotate({
        expected: "a value less than or equal to 500",
      }),
    ),
    CompletionWindowMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(120).annotate({
            expected: "a value greater than or equal to 120",
          }),
          isLessThanOrEqualTo(52560000).annotate({
            expected: "a value less than or equal to 52560000",
          }),
        ),
      ),
    ),
    EnableCopyToCloud: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    BackupConfiguration: SizingBackupConfiguration,
  }).annotate({ identifier: "SizingWorkload" }),
);

export type SizingWorkload = typeof SizingWorkload.Type;

export const GetApplianceSizingRecommendationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Workloads: Schema_Array(SizingWorkload).check(
        isMinLength(1),
        isMaxLength(500),
      ),
      ProjectionYears: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
      NodeFaultTolerance: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      NodeType: SizingNodeType,
    }),
  );

export type GetApplianceSizingRecommendationInput =
  typeof GetApplianceSizingRecommendationInput.Type;
