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
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-f]{40}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-]*[a-z0-9]$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):amplifygen3:[a-z0-9-]+:[0-9]{12}:app\\/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?\\/environment\\/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?\\/branch\\/[a-z0-9]([a-z0-9-]*[a-z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{10}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.){1,31}[a-z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[a-z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s\\p{C}]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):amplifygen3:[a-z0-9-]+:[0-9]{12}:network-connector\\/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _\\.:\\/=+\\-@]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws(-[\\w-]+)?:wafv2:.*", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:amplifygen3:[a-z0-9-]+:[0-9]{12}:integration-configuration\\/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov):amplifygen3:[a-z0-9-]+:[0-9]{12}:network-connector\\/[a-zA-Z0-9]([a-zA-Z0-9_-]*[a-zA-Z0-9])?)?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-\\d$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):logs:[a-z0-9-]+:[0-9]{12}:log-group:.+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):s3:::[a-z0-9][a-z0-9.-]*$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:logs:[a-z0-9-]+:[0-9]{12}:log-group:.+$",
      "u",
    ),
  ),
);

export const AcceptForkPullRequestDeploymentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      CommitSha: Schema_String.check(
        isMinCodePoints(40),
        isMaxCodePoints(40),
        schemaPattern,
      ),
      PullRequestNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(16),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type AcceptForkPullRequestDeploymentRequest =
  typeof AcceptForkPullRequestDeploymentRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CancelGradualRolloutRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      AliasName: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    }),
);

export type CancelGradualRolloutRequest =
  typeof CancelGradualRolloutRequest.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const CreateAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
  }),
);

export type CreateAppResponseContent = typeof CreateAppResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const RoleNotAssumableException = AccessDeniedException;

export type RoleNotAssumableException = typeof RoleNotAssumableException.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const CreateIntegrationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    }),
  );

export type CreateIntegrationConfigurationResponseContent =
  typeof CreateIntegrationConfigurationResponseContent.Type;

export const CreateIntegrationConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    }),
  );

export type CreateIntegrationConnectionRequest =
  typeof CreateIntegrationConnectionRequest.Type;

export const CreateIntegrationConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectionId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
    }),
  );

export type CreateIntegrationConnectionResponseContent =
  typeof CreateIntegrationConnectionResponseContent.Type;

export const DeleteAliasRequest = CancelGradualRolloutRequest;

export type DeleteAliasRequest = typeof DeleteAliasRequest.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DeleteBackendFromAppRequest = DeleteAppRequest;

export type DeleteBackendFromAppRequest =
  typeof DeleteBackendFromAppRequest.Type;

export const DeleteBranchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    BranchName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12,
    ),
  }),
);

export type DeleteBranchRequest = typeof DeleteBranchRequest.Type;

export const DeleteDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    DeploymentId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_5,
    ),
  }),
);

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequest.Type;

export const DeleteDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      DomainName: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
    }),
);

export type DeleteDomainAssociationRequest =
  typeof DeleteDomainAssociationRequest.Type;

export const DeleteEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
  }),
);

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const DeleteEnvironmentVariablesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      Keys: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ).check(isMinLength(1)),
    }),
  );

export type DeleteEnvironmentVariablesRequest =
  typeof DeleteEnvironmentVariablesRequest.Type;

export const DeleteIdentityProviderConfigRequest = DeleteAppRequest;

export type DeleteIdentityProviderConfigRequest =
  typeof DeleteIdentityProviderConfigRequest.Type;

export const DeleteIntegrationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
    }),
  );

export type DeleteIntegrationConfigurationRequest =
  typeof DeleteIntegrationConfigurationRequest.Type;

export const DeleteIntegrationConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectionId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type DeleteIntegrationConnectionRequest =
  typeof DeleteIntegrationConnectionRequest.Type;

export const DeleteNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NetworkConnectorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_7,
      ),
    }),
);

export type DeleteNetworkConnectorRequest =
  typeof DeleteNetworkConnectorRequest.Type;

export const DeleteSourceUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceUploadId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_11,
    ),
  }),
);

export type DeleteSourceUploadRequest = typeof DeleteSourceUploadRequest.Type;

export const DisableAccessControlRequest = DeleteEnvironmentRequest;

export type DisableAccessControlRequest =
  typeof DisableAccessControlRequest.Type;

export const GetAccessControlRequest = DeleteEnvironmentRequest;

export type GetAccessControlRequest = typeof GetAccessControlRequest.Type;

export const GetAliasRequest = CancelGradualRolloutRequest;

export type GetAliasRequest = typeof GetAliasRequest.Type;

export const GetApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    ApiKeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type GetApiKeyRequest = typeof GetApiKeyRequest.Type;

export const GetAppRequest = DeleteAppRequest;

export type GetAppRequest = typeof GetAppRequest.Type;

export const GetBranchRequest = DeleteBranchRequest;

export type GetBranchRequest = typeof GetBranchRequest.Type;

export const GetDeploymentRequest = DeleteDeploymentRequest;

export type GetDeploymentRequest = typeof GetDeploymentRequest.Type;

export const GetDomainAssociationRequest = DeleteDomainAssociationRequest;

export type GetDomainAssociationRequest =
  typeof GetDomainAssociationRequest.Type;

export const GetDomainConnectUrlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    DomainName: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    CallbackUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_14,
        ),
      ),
    ),
  }),
);

export type GetDomainConnectUrlRequest = typeof GetDomainConnectUrlRequest.Type;

export const GetEnvironmentRequest = DeleteEnvironmentRequest;

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const GetEnvironmentsForNetworkConnectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkConnectorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_7,
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type GetEnvironmentsForNetworkConnectorRequest =
  typeof GetEnvironmentsForNetworkConnectorRequest.Type;

export const GetFileResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilePath: Schema_String,
    Content: Schema_String,
    Sha: Schema_String,
    Size: Schema_Number.check(Schema_isFinite()),
  }),
);

export type GetFileResponseContent = typeof GetFileResponseContent.Type;

export const GitConnectionDisconnectedException = AccessDeniedException;

export type GitConnectionDisconnectedException =
  typeof GitConnectionDisconnectedException.Type;

export const GetIdentityProviderConfigRequest = DeleteAppRequest;

export type GetIdentityProviderConfigRequest =
  typeof GetIdentityProviderConfigRequest.Type;

export const GetIntegrationConfigurationRequest =
  DeleteIntegrationConfigurationRequest;

export type GetIntegrationConfigurationRequest =
  typeof GetIntegrationConfigurationRequest.Type;

export const GetIntegrationConnectionRequest =
  DeleteIntegrationConnectionRequest;

export type GetIntegrationConnectionRequest =
  typeof GetIntegrationConnectionRequest.Type;

export const GetIntegrationConnectionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectionId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
      IntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetIntegrationConnectionResponseContent =
  typeof GetIntegrationConnectionResponseContent.Type;

export const GetNetworkConnectorRequest = DeleteNetworkConnectorRequest;

export type GetNetworkConnectorRequest = typeof GetNetworkConnectorRequest.Type;

export const GetRestoreWindowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
  }),
);

export type GetRestoreWindowRequest = typeof GetRestoreWindowRequest.Type;

export const GetRestoreWindowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EarliestRestorableTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LatestRestorableTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetRestoreWindowResponseContent =
  typeof GetRestoreWindowResponseContent.Type;

export const GetSourceUploadRequest = DeleteSourceUploadRequest;

export type GetSourceUploadRequest = typeof GetSourceUploadRequest.Type;

export const ListAccessControlsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListAccessControlsRequest = typeof ListAccessControlsRequest.Type;

export const ListAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListAliasesRequest = typeof ListAliasesRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListAppsRequest = typeof ListAppsRequest.Type;

export const ListBranchesRequest = ListAliasesRequest;

export type ListBranchesRequest = typeof ListBranchesRequest.Type;

export const ListDeploymentsForAppRequest = ListAccessControlsRequest;

export type ListDeploymentsForAppRequest =
  typeof ListDeploymentsForAppRequest.Type;

export const ListDeploymentsForEnvironmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListDeploymentsForEnvironmentRequest =
  typeof ListDeploymentsForEnvironmentRequest.Type;

export const ListDomainAssociationsForAccountRequest = ListAppsRequest;

export type ListDomainAssociationsForAccountRequest =
  typeof ListDomainAssociationsForAccountRequest.Type;

export const ListDomainAssociationsForAppRequest = ListAccessControlsRequest;

export type ListDomainAssociationsForAppRequest =
  typeof ListDomainAssociationsForAppRequest.Type;

export const ListEnvironmentVariablesRequest =
  ListDeploymentsForEnvironmentRequest;

export type ListEnvironmentVariablesRequest =
  typeof ListEnvironmentVariablesRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
    MaxResults: optionalKey(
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
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const ListGitConnectionsRequest = ListAppsRequest;

export type ListGitConnectionsRequest = typeof ListGitConnectionsRequest.Type;

export const ListIntegrationConfigurationsRequest = ListAppsRequest;

export type ListIntegrationConfigurationsRequest =
  typeof ListIntegrationConfigurationsRequest.Type;

export const ListIntegrationConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      EnvironmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListIntegrationConnectionsRequest =
  typeof ListIntegrationConnectionsRequest.Type;

export const ListIntegrationTypesRequest = ListAppsRequest;

export type ListIntegrationTypesRequest =
  typeof ListIntegrationTypesRequest.Type;

export const ListSourceUploadsRequest = ListAppsRequest;

export type ListSourceUploadsRequest = typeof ListSourceUploadsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(512)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ResetCacheInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    DeploymentId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_5,
    ),
    CacheTags: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(128)),
  }),
);

export type ResetCacheInput = typeof ResetCacheInput.Type;

export const RestoreBranchRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    RestoreToTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type RestoreBranchRequest = typeof RestoreBranchRequest.Type;

export const RestoreBranchResponseContent = GetRestoreWindowRequest;

export type RestoreBranchResponseContent =
  typeof RestoreBranchResponseContent.Type;

export const ResumeBackendRequest = DeleteAppRequest;

export type ResumeBackendRequest = typeof ResumeBackendRequest.Type;

export const RevokeApiKeyRequest = GetApiKeyRequest;

export type RevokeApiKeyRequest = typeof RevokeApiKeyRequest.Type;

export const RotateIdentityProviderSecretRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
    }),
  );

export type RotateIdentityProviderSecretRequest =
  typeof RotateIdentityProviderSecretRequest.Type;

export const StartAuthorizationFlowResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GitProviderAuthorizationUrl: Schema_String,
    }),
  );

export type StartAuthorizationFlowResponseContent =
  typeof StartAuthorizationFlowResponseContent.Type;

export const StartCacheRevalidationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      DeploymentId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_5,
      ),
      CacheTags: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMinLength(1), isMaxLength(128)),
      ExpirationPeriodSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(31536000).annotate({
              expected: "a value less than or equal to 31536000",
            }),
          ),
        ),
      ),
    }),
);

export type StartCacheRevalidationInput =
  typeof StartCacheRevalidationInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(512)),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_17,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NetworkConnectorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_7,
      ),
      SubnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(15),
              isMaxCodePoints(24),
              schemaPattern_8,
            ),
          ).check(isMinLength(1), isMaxLength(16)),
        ),
      ),
      SecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(11),
              isMaxCodePoints(20),
              schemaPattern_9,
            ),
          ).check(isMinLength(1), isMaxLength(5)),
        ),
      ),
      NetworkConnectorRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type UpdateNetworkConnectorRequest =
  typeof UpdateNetworkConnectorRequest.Type;

export const ForkPullRequestAcceptanceOutcome =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ForkPullRequestAcceptanceOutcome" }),
  );

export type ForkPullRequestAcceptanceOutcome =
  typeof ForkPullRequestAcceptanceOutcome.Type;

export const AppBackendRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MigrationsDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "AppBackendRequest" }),
);

export type AppBackendRequest = typeof AppBackendRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_18,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const PublishableKeyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PublishableKeyAction" }),
);

export type PublishableKeyAction = typeof PublishableKeyAction.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const DnsManagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsManagementType" }),
);

export type DnsManagementType = typeof DnsManagementType.Type;

export const DomainAssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainAssociationStatus" }),
);

export type DomainAssociationStatus = typeof DomainAssociationStatus.Type;

export const EnvironmentRolePermissionMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EnvironmentRolePermissionMode" }),
);

export type EnvironmentRolePermissionMode =
  typeof EnvironmentRolePermissionMode.Type;

export const EnvironmentNetworkConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BuildNetworkConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_16,
          ),
        ),
      ),
      ComputeNetworkConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentNetworkConfigRequest" }),
);

export type EnvironmentNetworkConfigRequest =
  typeof EnvironmentNetworkConfigRequest.Type;

export const NetworkConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkConnectorStatus" }),
);

export type NetworkConnectorStatus = typeof NetworkConnectorStatus.Type;

export const ZipUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Digest: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "ZipUploadRequest" }),
);

export type ZipUploadRequest = typeof ZipUploadRequest.Type;

export const ZipUpload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Digest: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    UploadUrl: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    UrlExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ZipUpload" }),
);

export type ZipUpload = typeof ZipUpload.Type;

export const GitProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GitProvider" }),
);

export type GitProvider = typeof GitProvider.Type;

export const AccessControlScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessControlScope" }),
);

export type AccessControlScope = typeof AccessControlScope.Type;

export const AccessControlStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessControlStatus" }),
);

export type AccessControlStatus = typeof AccessControlStatus.Type;

export const ProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderType" }),
);

export type ProviderType = typeof ProviderType.Type;

export const AliasType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AliasType" }),
);

export type AliasType = typeof AliasType.Type;

export const RoutingConfigEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeploymentId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_5,
    ),
    Weight: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "RoutingConfigEntry" }),
);

export type RoutingConfigEntry = typeof RoutingConfigEntry.Type;

export const ApiKeyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiKeyStatus" }),
);

export type ApiKeyStatus = typeof ApiKeyStatus.Type;

export const RestoreSourceBranch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12,
    ),
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    RestoreToTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RestoreSourceBranch" }),
);

export type RestoreSourceBranch = typeof RestoreSourceBranch.Type;

export const DeploymentStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatusReasonCode" }),
);

export type DeploymentStatusReasonCode = typeof DeploymentStatusReasonCode.Type;

export const DomainStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainStatusReasonCode" }),
);

export type DomainStatusReasonCode = typeof DomainStatusReasonCode.Type;

export const OwnershipVerificationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "OwnershipVerificationStatus" }),
);

export type OwnershipVerificationStatus =
  typeof OwnershipVerificationStatus.Type;

export const CertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateStatus" }),
);

export type CertificateStatus = typeof CertificateStatus.Type;

export const DomainConnectStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainConnectStatus" }),
);

export type DomainConnectStatus = typeof DomainConnectStatus.Type;

export const EnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentType" }),
);

export type EnvironmentType = typeof EnvironmentType.Type;

export const EnvironmentNetworkConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuildNetworkConnectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_16,
        ),
      ),
    ),
    ComputeNetworkConnectorArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "EnvironmentNetworkConfig" }),
);

export type EnvironmentNetworkConfig = typeof EnvironmentNetworkConfig.Type;

export const FolderReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AbsolutePath: Schema_String,
    RelativePath: Schema_String,
  }).annotate({ identifier: "FolderReference" }),
);

export type FolderReference = typeof FolderReference.Type;

export const FileReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AbsolutePath: Schema_String,
    RelativePath: Schema_String,
  }).annotate({ identifier: "FileReference" }),
);

export type FileReference = typeof FileReference.Type;

export const IdentityProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityProviderStatus" }),
);

export type IdentityProviderStatus = typeof IdentityProviderStatus.Type;

export const GitBranchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
  }).annotate({ identifier: "GitBranchSummary" }),
);

export type GitBranchSummary = typeof GitBranchSummary.Type;

export const IntegrationConnectionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConnectionId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
      IntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "IntegrationConnectionSummary" }),
);

export type IntegrationConnectionSummary =
  typeof IntegrationConnectionSummary.Type;

export const PlanTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlanTier" }),
);

export type PlanTier = typeof PlanTier.Type;

export const SourceUploadSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceUploadId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_11,
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UploadExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SizeInBytes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "SourceUploadSummary" }),
);

export type SourceUploadSummary = typeof SourceUploadSummary.Type;

export const BackendStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BackendStatus" }),
);

export type BackendStatus = typeof BackendStatus.Type;

export const EnvironmentUpdateNetworkConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BuildNetworkConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_22,
          ),
        ),
      ),
      ComputeNetworkConnectorArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_22,
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentUpdateNetworkConfigRequest" }),
  );

export type EnvironmentUpdateNetworkConfigRequest =
  typeof EnvironmentUpdateNetworkConfigRequest.Type;

export const AppGitHubSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RepositoryUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ProductionBranch: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "AppGitHubSourceRequest" }),
);

export type AppGitHubSourceRequest = typeof AppGitHubSourceRequest.Type;

export const AppGitLabSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RepositoryUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Owner: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_23,
    ),
    ProductionBranch: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "AppGitLabSourceRequest" }),
);

export type AppGitLabSourceRequest = typeof AppGitLabSourceRequest.Type;

export const AppBuildConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstallCommand: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    BuildCommand: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    RootDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    OutputDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "AppBuildConfigRequest" }),
);

export type AppBuildConfigRequest = typeof AppBuildConfigRequest.Type;

export const AppEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppEnvironmentType" }),
);

export type AppEnvironmentType = typeof AppEnvironmentType.Type;

export const DeploymentGitSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GitRef: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "DeploymentGitSourceRequest" }),
);

export type DeploymentGitSourceRequest = typeof DeploymentGitSourceRequest.Type;

export const AliasRouting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
  }).annotate({ identifier: "AliasRouting" }),
);

export type AliasRouting = typeof AliasRouting.Type;

export const DnsRecordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsRecordType" }),
);

export type DnsRecordType = typeof DnsRecordType.Type;

export const DnsRecordPurpose = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsRecordPurpose" }),
);

export type DnsRecordPurpose = typeof DnsRecordPurpose.Type;

export const DatabaseConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxBackendCapacityUnits: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(256).annotate({
            expected: "a value less than or equal to 256",
          }),
        ),
      ),
    ),
    BackupRetentionDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DatabaseConfigRequest" }),
);

export type DatabaseConfigRequest = typeof DatabaseConfigRequest.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = typeof S3Configuration.Type;

export const DsqlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    DatabaseUser: Schema_String.check(isMinLength(1), isMaxCodePoints(63)),
  }).annotate({ identifier: "DsqlConfiguration" }),
);

export type DsqlConfiguration = typeof DsqlConfiguration.Type;

export const BedrockConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_25,
    ),
    ModelId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "BedrockConfiguration" }),
);

export type BedrockConfiguration = typeof BedrockConfiguration.Type;

export const CustomConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "CustomConfiguration" }),
);

export type CustomConfiguration = typeof CustomConfiguration.Type;

export const EnvironmentVariableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentVariableType" }),
);

export type EnvironmentVariableType = typeof EnvironmentVariableType.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const GradualRolloutStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GradualRolloutStatus" }),
);

export type GradualRolloutStatus = typeof GradualRolloutStatus.Type;

export const RolloutStage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Weight: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    EffectiveAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RolloutStage" }),
);

export type RolloutStage = typeof RolloutStage.Type;

export const AppGitHubSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RepositoryUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "AppGitHubSource" }),
);

export type AppGitHubSource = typeof AppGitHubSource.Type;

export const AppGitLabSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RepositoryUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Owner: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "AppGitLabSource" }),
);

export type AppGitLabSource = typeof AppGitLabSource.Type;

export const AppBuildConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstallCommand: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    BuildCommand: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    RootDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    OutputDirectory: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "AppBuildConfig" }),
);

export type AppBuildConfig = typeof AppBuildConfig.Type;

export const BackendDatabaseUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastUsedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MonthlyBackendCapacityUnitHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BackendDatabaseUsage" }),
);

export type BackendDatabaseUsage = typeof BackendDatabaseUsage.Type;

export const WafStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafStatus" }),
);

export type WafStatus = typeof WafStatus.Type;

export const WafStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafStatusReasonCode" }),
);

export type WafStatusReasonCode = typeof WafStatusReasonCode.Type;

export const BranchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BranchStatus" }),
);

export type BranchStatus = typeof BranchStatus.Type;

export const BranchDatabaseConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxBackendCapacityUnits: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      BackupRetentionDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "BranchDatabaseConfiguration" }),
);

export type BranchDatabaseConfiguration =
  typeof BranchDatabaseConfiguration.Type;

export const BranchDatabaseUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StorageBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Connections: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUsedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SampledAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MonthlyBackendCapacityUnitHours: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BranchDatabaseUsage" }),
);

export type BranchDatabaseUsage = typeof BranchDatabaseUsage.Type;

export const BranchDatabaseConnection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Host: Schema_String,
    Port: Schema_Number.check(Schema_isFinite()),
    Username: Schema_String,
    DatabaseName: Schema_String,
  }).annotate({ identifier: "BranchDatabaseConnection" }),
);

export type BranchDatabaseConnection = typeof BranchDatabaseConnection.Type;

export const DeploymentGitSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GitRef: Schema_String,
    RepositoryUrl: Schema_String,
    CommitId: optionalKey(optionalRestJsonMember(Schema_String)),
    CommitMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    Author: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DeploymentGitSource" }),
);

export type DeploymentGitSource = typeof DeploymentGitSource.Type;

export const EnvironmentVariableScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentVariableScope" }),
);

export type EnvironmentVariableScope = typeof EnvironmentVariableScope.Type;

export const DeploymentBranchBackend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    PublishableKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "DeploymentBranchBackend" }),
);

export type DeploymentBranchBackend = typeof DeploymentBranchBackend.Type;

export const DatabaseConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxBackendCapacityUnits: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    BackupRetentionDays: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DatabaseConfig" }),
);

export type DatabaseConfig = typeof DatabaseConfig.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const IamIdentityCenterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    GroupId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IamIdentityCenterConfig" }),
);

export type IamIdentityCenterConfig = typeof IamIdentityCenterConfig.Type;

export const IntegrationEnvironmentVariableDescriptor =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
    }).annotate({ identifier: "IntegrationEnvironmentVariableDescriptor" }),
  );

export type IntegrationEnvironmentVariableDescriptor =
  typeof IntegrationEnvironmentVariableDescriptor.Type;

export const ViolationCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ViolationCode" }),
);

export type ViolationCode = typeof ViolationCode.Type;

export const RegionLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: Schema_String,
    Current: Schema_Number.check(Schema_isFinite()),
    TargetLimit: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "RegionLimit" }),
);

export type RegionLimit = typeof RegionLimit.Type;

export const AppLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    Region: Schema_String,
    Current: Schema_Number.check(Schema_isFinite()),
    TargetLimit: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AppLimit" }),
);

export type AppLimit = typeof AppLimit.Type;

export const ViolationResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
  }).annotate({ identifier: "ViolationResource" }),
);

export type ViolationResource = typeof ViolationResource.Type;

export const AppUpdateGitHubSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RepositoryUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    }).annotate({ identifier: "AppUpdateGitHubSourceRequest" }),
);

export type AppUpdateGitHubSourceRequest =
  typeof AppUpdateGitHubSourceRequest.Type;

export const AppUpdateGitLabSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RepositoryUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      Owner: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_23,
      ),
    }).annotate({ identifier: "AppUpdateGitLabSourceRequest" }),
);

export type AppUpdateGitLabSourceRequest =
  typeof AppUpdateGitLabSourceRequest.Type;

export const NoSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoSource" }),
);

export type NoSource = typeof NoSource.Type;

export const AppUpdateBuildConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstallCommand: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      BuildCommand: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      RootDirectory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      OutputDirectory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "AppUpdateBuildConfigRequest" }),
);

export type AppUpdateBuildConfigRequest =
  typeof AppUpdateBuildConfigRequest.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const RedirectStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RedirectStatusCode" }),
);

export type RedirectStatusCode = typeof RedirectStatusCode.Type;

export const DeploymentTriggerEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentTriggerEvent" }),
);

export type DeploymentTriggerEvent = typeof DeploymentTriggerEvent.Type;

export const RolloutPreset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RolloutPreset" }),
);

export type RolloutPreset = typeof RolloutPreset.Type;

export const EnvironmentAliasRoutingMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "EnvironmentAliasRoutingMode" }),
);

export type EnvironmentAliasRoutingMode =
  typeof EnvironmentAliasRoutingMode.Type;

export const SkewProtectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SkewProtectionStatus" }),
);

export type SkewProtectionStatus = typeof SkewProtectionStatus.Type;

export const AccessRuleOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessRuleOperator" }),
);

export type AccessRuleOperator = typeof AccessRuleOperator.Type;

export const DeploymentStepStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStepStatus" }),
);

export type DeploymentStepStatus = typeof DeploymentStepStatus.Type;

export const WafCloudWatchLogsDeliveryStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "WafCloudWatchLogsDeliveryStatus" }),
);

export type WafCloudWatchLogsDeliveryStatus =
  typeof WafCloudWatchLogsDeliveryStatus.Type;

export const WafLogScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafLogScope" }),
);

export type WafLogScope = typeof WafLogScope.Type;

export const WafS3DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafS3DeliveryStatus" }),
);

export type WafS3DeliveryStatus = typeof WafS3DeliveryStatus.Type;

export const AccessControlTokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessControlTokenType" }),
);

export type AccessControlTokenType = typeof AccessControlTokenType.Type;

export const AccessControlGrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessControlGrantType" }),
);

export type AccessControlGrantType = typeof AccessControlGrantType.Type;

export const RefreshTokenStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RefreshTokenStrategy" }),
);

export type RefreshTokenStrategy = typeof RefreshTokenStrategy.Type;

export const RequestParamsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "RequestParamsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestParamsMap = typeof RequestParamsMap.Type;

export const CloudWatchLogsDeliveryStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CloudWatchLogsDeliveryStatus" }),
);

export type CloudWatchLogsDeliveryStatus =
  typeof CloudWatchLogsDeliveryStatus.Type;

export const S3DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3DeliveryStatus" }),
);

export type S3DeliveryStatus = typeof S3DeliveryStatus.Type;

export const DatabaseCloudWatchLogsDeliveryStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DatabaseCloudWatchLogsDeliveryStatus",
    }),
  );

export type DatabaseCloudWatchLogsDeliveryStatus =
  typeof DatabaseCloudWatchLogsDeliveryStatus.Type;

export const DatabaseS3DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatabaseS3DeliveryStatus" }),
);

export type DatabaseS3DeliveryStatus = typeof DatabaseS3DeliveryStatus.Type;

export const AcceptForkPullRequestDeploymentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Outcome: ForkPullRequestAcceptanceOutcome,
    }),
  );

export type AcceptForkPullRequestDeploymentResponseContent =
  typeof AcceptForkPullRequestDeploymentResponseContent.Type;

export const CreateNetworkConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NetworkConnectorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_7,
      ),
      SubnetIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(15),
          isMaxCodePoints(24),
          schemaPattern_8,
        ),
      ).check(isMinLength(1), isMaxLength(16)),
      SecurityGroupIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ).check(isMinLength(1), isMaxLength(5)),
      NetworkConnectorRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateNetworkConnectorRequest =
  typeof CreateNetworkConnectorRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(512)),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeploymentId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_5,
      ),
      DeploymentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      Status: DeploymentStatus,
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const DeleteDomainAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainStatus: DomainAssociationStatus,
    }),
  );

export type DeleteDomainAssociationResponseContent =
  typeof DeleteDomainAssociationResponseContent.Type;

export const UpdateDomainAssociationResponseContent =
  DeleteDomainAssociationResponseContent;

export type UpdateDomainAssociationResponseContent =
  typeof UpdateDomainAssociationResponseContent.Type;

export const EnvironmentPermissionsConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExecutionRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      PermissionMode: optionalKey(
        optionalRestJsonMember(EnvironmentRolePermissionMode),
      ),
    }).annotate({ identifier: "EnvironmentPermissionsConfigRequest" }),
  );

export type EnvironmentPermissionsConfigRequest =
  typeof EnvironmentPermissionsConfigRequest.Type;

export const CreateNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: NetworkConnectorStatus,
    }),
  );

export type CreateNetworkConnectorResponseContent =
  typeof CreateNetworkConnectorResponseContent.Type;

export const DeleteNetworkConnectorResponseContent =
  CreateNetworkConnectorResponseContent;

export type DeleteNetworkConnectorResponseContent =
  typeof DeleteNetworkConnectorResponseContent.Type;

export const GetNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkConnectorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_7,
      ),
      NetworkConnectorArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_16,
      ),
      SubnetIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(15),
          isMaxCodePoints(24),
          schemaPattern_8,
        ),
      ).check(isMinLength(1), isMaxLength(16)),
      SecurityGroupIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ).check(isMinLength(1), isMaxLength(5)),
      NetworkConnectorRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_10,
      ),
      Status: NetworkConnectorStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetNetworkConnectorResponseContent =
  typeof GetNetworkConnectorResponseContent.Type;

export const ListNetworkConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StatusFilter: optionalKey(optionalRestJsonMember(NetworkConnectorStatus)),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
);

export type ListNetworkConnectorsRequest =
  typeof ListNetworkConnectorsRequest.Type;

export const UpdateNetworkConnectorResponseContent =
  CreateNetworkConnectorResponseContent;

export type UpdateNetworkConnectorResponseContent =
  typeof UpdateNetworkConnectorResponseContent.Type;

export const NetworkConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkConnectorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_7,
    ),
    NetworkConnectorArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_16,
    ),
    Status: NetworkConnectorStatus,
    StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NetworkConnectorSummary" }),
);

export type NetworkConnectorSummary = typeof NetworkConnectorSummary.Type;

export const CreateSourceUploadRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ZipUpload: ZipUploadRequest,
  }),
);

export type CreateSourceUploadRequest = typeof CreateSourceUploadRequest.Type;

export const CreateSourceUploadResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceUploadId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
      ZipUpload: ZipUpload,
      UploadExpiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateSourceUploadResponseContent =
  typeof CreateSourceUploadResponseContent.Type;

export const GetSourceUploadResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceUploadId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
      ZipUpload: ZipUpload,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UploadExpiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SizeInBytes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
);

export type GetSourceUploadResponseContent =
  typeof GetSourceUploadResponseContent.Type;

export const DeleteGitConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }),
);

export type DeleteGitConnectionRequest = typeof DeleteGitConnectionRequest.Type;

export const GetFileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    RepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    RepositoryPath: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    FilePath: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    Branch: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }),
);

export type GetFileRequest = typeof GetFileRequest.Type;

export const GetFolderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    RepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    RepositoryPath: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    FolderPath: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    Branch: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }),
);

export type GetFolderRequest = typeof GetFolderRequest.Type;

export const ListGitBranchesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    RepositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    RepositoryPath: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListGitBranchesRequest = typeof ListGitBranchesRequest.Type;

export const ListRepositoriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListRepositoriesRequest = typeof ListRepositoriesRequest.Type;

export const StartAuthorizationFlowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Provider: GitProvider,
      RedirectUrl: Schema_String,
    }),
);

export type StartAuthorizationFlowRequest =
  typeof StartAuthorizationFlowRequest.Type;

export const GitConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String,
  }).annotate({ identifier: "GitConnectionSummary" }),
);

export type GitConnectionSummary = typeof GitConnectionSummary.Type;

export const RepositorySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Provider: GitProvider,
    Owner: Schema_String,
    Name: Schema_String,
    DefaultBranch: Schema_String,
    RepositoryPath: Schema_String,
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CloneUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RepositorySummary" }),
);

export type RepositorySummary = typeof RepositorySummary.Type;

export const EnableAccessControlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: AccessControlStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type EnableAccessControlResponseContent =
  typeof EnableAccessControlResponseContent.Type;

export const UpdateAccessControlResponseContent =
  EnableAccessControlResponseContent;

export type UpdateAccessControlResponseContent =
  typeof UpdateAccessControlResponseContent.Type;

export const AliasSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    AliasArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    Type: AliasType,
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    RoutingConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RoutingConfigEntry).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AliasSummary" }),
);

export type AliasSummary = typeof AliasSummary.Type;

export const GetApiKeyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApiKey: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    ApiKeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: ApiKeyStatus,
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetApiKeyResponseContent = typeof GetApiKeyResponseContent.Type;

export const ListApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    Status: optionalKey(optionalRestJsonMember(ApiKeyStatus)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListApiKeysRequest = typeof ListApiKeysRequest.Type;

export const RevokeApiKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ApiKeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      Status: ApiKeyStatus,
    }),
);

export type RevokeApiKeyResponseContent =
  typeof RevokeApiKeyResponseContent.Type;

export const ApiKeySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApiKeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Status: ApiKeyStatus,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ApiKeySummary" }),
);

export type ApiKeySummary = typeof ApiKeySummary.Type;

export const BranchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12,
    ),
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    GitBranchName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    SourceBranch: optionalKey(optionalRestJsonMember(RestoreSourceBranch)),
  }).annotate({ identifier: "BranchSummary" }),
);

export type BranchSummary = typeof BranchSummary.Type;

export const GetDomainConnectUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: DomainConnectStatus,
      SignedRedirectUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      ProviderId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ProviderDisplayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
  );

export type GetDomainConnectUrlResponseContent =
  typeof GetDomainConnectUrlResponseContent.Type;

export const GetFolderResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FolderPath: Schema_String,
    SubFolders: Schema_Array(FolderReference),
    Files: Schema_Array(FileReference),
  }),
);

export type GetFolderResponseContent = typeof GetFolderResponseContent.Type;

export const PutIdentityProviderConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: IdentityProviderStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type PutIdentityProviderConfigResponseContent =
  typeof PutIdentityProviderConfigResponseContent.Type;

export const ListGitBranchesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Branches: Schema_Array(GitBranchSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
);

export type ListGitBranchesResponseContent =
  typeof ListGitBranchesResponseContent.Type;

export const ListIntegrationConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationConnections: Schema_Array(IntegrationConnectionSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListIntegrationConnectionsResponseContent =
  typeof ListIntegrationConnectionsResponseContent.Type;

export const ListPlanViolationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetPlan: PlanTier,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListPlanViolationsRequest = typeof ListPlanViolationsRequest.Type;

export const ListSourceUploadsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceUploads: Schema_Array(SourceUploadSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListSourceUploadsResponseContent =
  typeof ListSourceUploadsResponseContent.Type;

export const ResumeBackendResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: BackendStatus,
    }),
);

export type ResumeBackendResponseContent =
  typeof ResumeBackendResponseContent.Type;

export const AppSourceConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        GitHubSource: AppGitHubSourceRequest,
      }).annotate({ title: "GitHubSource" }),
      Struct({
        GitLabSource: AppGitLabSourceRequest,
      }).annotate({ title: "GitLabSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AppSourceConfigRequest" }),
);

export type AppSourceConfigRequest = typeof AppSourceConfigRequest.Type;

export const AppWebConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuildConfig: optionalKey(optionalRestJsonMember(AppBuildConfigRequest)),
  }).annotate({ identifier: "AppWebConfigRequest" }),
);

export type AppWebConfigRequest = typeof AppWebConfigRequest.Type;

export const DnsRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: DnsRecordType,
    Name: Schema_String,
    Value: Schema_String,
    Purpose: DnsRecordPurpose,
  }).annotate({ identifier: "DnsRecord" }),
);

export type DnsRecord = typeof DnsRecord.Type;

export const EnvironmentBackendConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Auth: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(32768)),
        ),
      ),
      Database: optionalKey(optionalRestJsonMember(DatabaseConfigRequest)),
    }).annotate({ identifier: "EnvironmentBackendConfigRequest" }),
);

export type EnvironmentBackendConfigRequest =
  typeof EnvironmentBackendConfigRequest.Type;

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        S3: S3Configuration,
      }).annotate({ title: "S3" }),
      Struct({
        Dsql: DsqlConfiguration,
      }).annotate({ title: "Dsql" }),
      Struct({
        Bedrock: BedrockConfiguration,
      }).annotate({ title: "Bedrock" }),
      Struct({
        Custom: CustomConfiguration,
      }).annotate({ title: "Custom" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceConfiguration" }),
);

export type ResourceConfiguration = typeof ResourceConfiguration.Type;

export const IntegrationEnvironmentVariableInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
      KeyOverride: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(EnvironmentVariableType)),
    }).annotate({ identifier: "IntegrationEnvironmentVariableInput" }),
  );

export type IntegrationEnvironmentVariableInput =
  typeof IntegrationEnvironmentVariableInput.Type;

export const IntegrationEnvironmentVariable = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_13,
      ),
      KeyOverride: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
      Value: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(EnvironmentVariableType)),
    }).annotate({ identifier: "IntegrationEnvironmentVariable" }),
);

export type IntegrationEnvironmentVariable =
  typeof IntegrationEnvironmentVariable.Type;

export const GradualRolloutState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: GradualRolloutStatus,
    SourceRoutingConfig: Schema_Array(RoutingConfigEntry).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    TargetRoutingConfig: Schema_Array(RoutingConfigEntry).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    Schedule: Schema_Array(RolloutStage).check(isMinLength(1), isMaxLength(20)),
    CurrentStageIndex: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(19).annotate({
        expected: "a value less than or equal to 19",
      }),
    ),
    StartedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "GradualRolloutState" }),
);

export type GradualRolloutState = typeof GradualRolloutState.Type;

export const AppSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        GitHubSource: AppGitHubSource,
      }).annotate({ title: "GitHubSource" }),
      Struct({
        GitLabSource: AppGitLabSource,
      }).annotate({ title: "GitLabSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AppSourceConfig" }),
);

export type AppSourceConfig = typeof AppSourceConfig.Type;

export const AppWebConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuildConfig: AppBuildConfig,
  }).annotate({ identifier: "AppWebConfig" }),
);

export type AppWebConfig = typeof AppWebConfig.Type;

export const AppBackend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MigrationsDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(BackendStatus)),
    DatabaseUsage: optionalKey(optionalRestJsonMember(BackendDatabaseUsage)),
  }).annotate({ identifier: "AppBackend" }),
);

export type AppBackend = typeof AppBackend.Type;

export const WafConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebAclArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_20,
        ),
      ),
    ),
    WafStatus: optionalKey(optionalRestJsonMember(WafStatus)),
    StatusReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    StatusReasonCode: optionalKey(optionalRestJsonMember(WafStatusReasonCode)),
  }).annotate({ identifier: "WafConfig" }),
);

export type WafConfig = typeof WafConfig.Type;

export const BranchBackend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(BranchStatus)),
    DatabaseConfig: optionalKey(
      optionalRestJsonMember(BranchDatabaseConfiguration),
    ),
    Auth: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(32768)),
      ),
    ),
    DatabaseUsage: optionalKey(optionalRestJsonMember(BranchDatabaseUsage)),
    DatabaseConnection: optionalKey(
      optionalRestJsonMember(BranchDatabaseConnection),
    ),
  }).annotate({ identifier: "BranchBackend" }),
);

export type BranchBackend = typeof BranchBackend.Type;

export const EnvironmentVariableOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_13,
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    Type: EnvironmentVariableType,
    Comment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    SourceIntegrationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_21,
        ),
      ),
    ),
    Scope: optionalKey(optionalRestJsonMember(EnvironmentVariableScope)),
  }).annotate({ identifier: "EnvironmentVariableOutput" }),
);

export type EnvironmentVariableOutput = typeof EnvironmentVariableOutput.Type;

export const EnvironmentVariableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_13,
    ),
    Value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    Type: EnvironmentVariableType,
    Comment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    Scope: optionalKey(optionalRestJsonMember(EnvironmentVariableScope)),
  }).annotate({ identifier: "EnvironmentVariableInput" }),
);

export type EnvironmentVariableInput = typeof EnvironmentVariableInput.Type;

export const DeploymentBranch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12,
    ),
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    Backend: optionalKey(optionalRestJsonMember(DeploymentBranchBackend)),
  }).annotate({ identifier: "DeploymentBranch" }),
);

export type DeploymentBranch = typeof DeploymentBranch.Type;

export const DeploymentBackend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MigrationsDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Auth: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(32768)),
      ),
    ),
    Database: optionalKey(optionalRestJsonMember(DatabaseConfig)),
  }).annotate({ identifier: "DeploymentBackend" }),
);

export type DeploymentBackend = typeof DeploymentBackend.Type;

export const ConnectorReferenceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    AppArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    ConnectionTypes: Schema_Array(ConnectionType).check(
      isMinLength(1),
      isMaxLength(2),
    ),
  }).annotate({ identifier: "ConnectorReferenceSummary" }),
);

export type ConnectorReferenceSummary = typeof ConnectorReferenceSummary.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Name: Schema_String,
    EnvironmentVariables: Schema_Array(
      IntegrationEnvironmentVariableDescriptor,
    ),
  }).annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const PlanViolation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: ViolationCode,
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    RegionLimits: optionalKey(
      optionalRestJsonMember(Schema_Array(RegionLimit).check(isMaxLength(50))),
    ),
    AppLimits: optionalKey(
      optionalRestJsonMember(Schema_Array(AppLimit).check(isMaxLength(200))),
    ),
    Resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ViolationResource).check(isMaxLength(200)),
      ),
    ),
  }).annotate({ identifier: "PlanViolation" }),
);

export type PlanViolation = typeof PlanViolation.Type;

export const AppUpdateSourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          GitHubSource: AppUpdateGitHubSourceRequest,
        }).annotate({ title: "GitHubSource" }),
        Struct({
          GitLabSource: AppUpdateGitLabSourceRequest,
        }).annotate({ title: "GitLabSource" }),
        Struct({
          NoSource: NoSource,
        }).annotate({ title: "NoSource" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AppUpdateSourceConfigRequest" }),
);

export type AppUpdateSourceConfigRequest =
  typeof AppUpdateSourceConfigRequest.Type;

export const AppUpdateWebConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BuildConfig: optionalKey(
      optionalRestJsonMember(AppUpdateBuildConfigRequest),
    ),
  }).annotate({ identifier: "AppUpdateWebConfigRequest" }),
);

export type AppUpdateWebConfigRequest = typeof AppUpdateWebConfigRequest.Type;

export const DeploymentManualUploadSourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SourceUploadId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
      SourceType: SourceType,
    }).annotate({ identifier: "DeploymentManualUploadSourceRequest" }),
  );

export type DeploymentManualUploadSourceRequest =
  typeof DeploymentManualUploadSourceRequest.Type;

export const DeploymentManualUploadSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceUploadId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
      SourceType: SourceType,
    }).annotate({ identifier: "DeploymentManualUploadSource" }),
);

export type DeploymentManualUploadSource =
  typeof DeploymentManualUploadSource.Type;

export const RedirectRouting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetUrl: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(2048),
      schemaPattern_24,
    ),
    StatusCode: RedirectStatusCode,
  }).annotate({ identifier: "RedirectRouting" }),
);

export type RedirectRouting = typeof RedirectRouting.Type;

export const EnvironmentGitSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BranchMatchPatterns: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMinLength(1), isMaxLength(50)),
      DeploymentTriggerEvents: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeploymentTriggerEvent).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({ identifier: "EnvironmentGitSourceRequest" }),
);

export type EnvironmentGitSourceRequest =
  typeof EnvironmentGitSourceRequest.Type;

export const EnvironmentGitSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BranchMatchPatterns: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMinLength(1), isMaxLength(50)),
    DeploymentTriggerEvents: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeploymentTriggerEvent).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "EnvironmentGitSource" }),
);

export type EnvironmentGitSource = typeof EnvironmentGitSource.Type;

export const PresetConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Preset: RolloutPreset,
  }).annotate({ identifier: "PresetConfig" }),
);

export type PresetConfig = typeof PresetConfig.Type;

export const EnvironmentAliasConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoutingMode: optionalKey(
      optionalRestJsonMember(EnvironmentAliasRoutingMode),
    ),
  }).annotate({ identifier: "EnvironmentAliasConfig" }),
);

export type EnvironmentAliasConfig = typeof EnvironmentAliasConfig.Type;

export const SkewProtectionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(SkewProtectionStatus)),
    CookieMaxAgeSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SkewProtectionConfig" }),
);

export type SkewProtectionConfig = typeof SkewProtectionConfig.Type;

export const AccessRuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Operator: optionalKey(optionalRestJsonMember(AccessRuleOperator)),
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "AccessRuleCondition" }),
);

export type AccessRuleCondition = typeof AccessRuleCondition.Type;

export const BuildStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DeploymentStepStatus,
    StartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BuildStep" }),
);

export type BuildStep = typeof BuildStep.Type;

export const MigrationStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DeploymentStepStatus,
    StartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AppliedMigrationNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ).check(isMaxLength(200)),
      ),
    ),
    SkippedMigrationNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ).check(isMaxLength(200)),
      ),
    ),
  }).annotate({ identifier: "MigrationStep" }),
);

export type MigrationStep = typeof MigrationStep.Type;

export const DeployStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DeploymentStepStatus,
    StartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DeployStep" }),
);

export type DeployStep = typeof DeployStep.Type;

export const WafCloudWatchLogsDeliveryConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: WafCloudWatchLogsDeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      Scope: optionalKey(optionalRestJsonMember(WafLogScope)),
      LogGroupArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }).annotate({ identifier: "WafCloudWatchLogsDeliveryConfig" }),
);

export type WafCloudWatchLogsDeliveryConfig =
  typeof WafCloudWatchLogsDeliveryConfig.Type;

export const WafCloudWatchLogsDeliveryConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: WafCloudWatchLogsDeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      Scope: optionalKey(optionalRestJsonMember(WafLogScope)),
    }).annotate({ identifier: "WafCloudWatchLogsDeliveryConfigRequest" }),
  );

export type WafCloudWatchLogsDeliveryConfigRequest =
  typeof WafCloudWatchLogsDeliveryConfigRequest.Type;

export const WafS3DeliveryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: WafS3DeliveryStatus,
    SamplingRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Scope: optionalKey(optionalRestJsonMember(WafLogScope)),
    BucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "WafS3DeliveryConfig" }),
);

export type WafS3DeliveryConfig = typeof WafS3DeliveryConfig.Type;

export const WafS3DeliveryConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: WafS3DeliveryStatus,
    SamplingRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    Scope: optionalKey(optionalRestJsonMember(WafLogScope)),
    BucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "WafS3DeliveryConfigRequest" }),
);

export type WafS3DeliveryConfigRequest = typeof WafS3DeliveryConfigRequest.Type;

export const OidcConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IssuerUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    ClientId: optionalKey(optionalRestJsonMember(Schema_String)),
    TokenType: optionalKey(optionalRestJsonMember(AccessControlTokenType)),
    TokenValidations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(10)),
      ),
    ),
    AuthorizationEndpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    TokenEndpoint: optionalKey(optionalRestJsonMember(Schema_String)),
    GrantType: optionalKey(optionalRestJsonMember(AccessControlGrantType)),
    RefreshTokenStrategy: optionalKey(
      optionalRestJsonMember(RefreshTokenStrategy),
    ),
    AuthorizeRequestParams: optionalKey(
      optionalRestJsonMember(RequestParamsMap),
    ),
    TokenRequestParams: optionalKey(optionalRestJsonMember(RequestParamsMap)),
  }).annotate({ identifier: "OidcConfigOutput" }),
);

export type OidcConfigOutput = typeof OidcConfigOutput.Type;

export const OidcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IssuerUrl: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(2048),
      schemaPattern_24,
    ),
    ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ClientSecret: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
    TokenType: optionalKey(optionalRestJsonMember(AccessControlTokenType)),
    TokenValidations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(10)),
      ),
    ),
    AuthorizationEndpoint: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    TokenEndpoint: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    GrantType: optionalKey(optionalRestJsonMember(AccessControlGrantType)),
    RefreshTokenStrategy: optionalKey(
      optionalRestJsonMember(RefreshTokenStrategy),
    ),
    AuthorizeRequestParams: optionalKey(
      optionalRestJsonMember(RequestParamsMap),
    ),
    TokenRequestParams: optionalKey(optionalRestJsonMember(RequestParamsMap)),
  }).annotate({ identifier: "OidcConfig" }),
);

export type OidcConfig = typeof OidcConfig.Type;

export const CloudWatchLogsDeliveryConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: CloudWatchLogsDeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      LogGroupArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }).annotate({ identifier: "CloudWatchLogsDeliveryConfig" }),
);

export type CloudWatchLogsDeliveryConfig =
  typeof CloudWatchLogsDeliveryConfig.Type;

export const CloudWatchLogsDeliveryConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: CloudWatchLogsDeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
    }).annotate({ identifier: "CloudWatchLogsDeliveryConfigRequest" }),
  );

export type CloudWatchLogsDeliveryConfigRequest =
  typeof CloudWatchLogsDeliveryConfigRequest.Type;

export const S3DeliveryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: S3DeliveryStatus,
    SamplingRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    BucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "S3DeliveryConfig" }),
);

export type S3DeliveryConfig = typeof S3DeliveryConfig.Type;

export const S3DeliveryConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: S3DeliveryStatus,
    SamplingRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    BucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "S3DeliveryConfigRequest" }),
);

export type S3DeliveryConfigRequest = typeof S3DeliveryConfigRequest.Type;

export const DatabaseCloudWatchLogsDeliveryConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: DatabaseCloudWatchLogsDeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      LogGroupArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_28,
          ),
        ),
      ),
    }).annotate({ identifier: "DatabaseCloudWatchLogsDeliveryConfig" }),
  );

export type DatabaseCloudWatchLogsDeliveryConfig =
  typeof DatabaseCloudWatchLogsDeliveryConfig.Type;

export const DatabaseCloudWatchLogsDeliveryConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: DatabaseCloudWatchLogsDeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
    }).annotate({ identifier: "DatabaseCloudWatchLogsDeliveryConfigRequest" }),
  );

export type DatabaseCloudWatchLogsDeliveryConfigRequest =
  typeof DatabaseCloudWatchLogsDeliveryConfigRequest.Type;

export const DatabaseS3DeliveryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DatabaseS3DeliveryStatus,
    SamplingRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    BucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "DatabaseS3DeliveryConfig" }),
);

export type DatabaseS3DeliveryConfig = typeof DatabaseS3DeliveryConfig.Type;

export const DatabaseS3DeliveryConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: DatabaseS3DeliveryStatus,
      SamplingRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      BucketArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
    }).annotate({ identifier: "DatabaseS3DeliveryConfigRequest" }),
);

export type DatabaseS3DeliveryConfigRequest =
  typeof DatabaseS3DeliveryConfigRequest.Type;

export const ListNetworkConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkConnectors: Schema_Array(NetworkConnectorSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListNetworkConnectorsResponseContent =
  typeof ListNetworkConnectorsResponseContent.Type;

export const ListGitConnectionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GitConnections: Schema_Array(GitConnectionSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListGitConnectionsResponseContent =
  typeof ListGitConnectionsResponseContent.Type;

export const ListRepositoriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Repositories: Schema_Array(RepositorySummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
);

export type ListRepositoriesResponseContent =
  typeof ListRepositoriesResponseContent.Type;

export const ListAliasesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Aliases: Schema_Array(AliasSummary),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListAliasesResponseContent = typeof ListAliasesResponseContent.Type;

export const ListApiKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApiKeys: Schema_Array(ApiKeySummary).check(isMaxLength(1000)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListApiKeysResponseContent = typeof ListApiKeysResponseContent.Type;

export const ListBranchesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Branches: Schema_Array(BranchSummary).check(isMaxLength(1000)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
);

export type ListBranchesResponseContent =
  typeof ListBranchesResponseContent.Type;

export const CreateDomainAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainAssociationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
      ),
      DomainStatus: DomainAssociationStatus,
      DnsRecords: Schema_Array(DnsRecord),
    }),
  );

export type CreateDomainAssociationResponseContent =
  typeof CreateDomainAssociationResponseContent.Type;

export const DefaultEnvironmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnvironmentType: AppEnvironmentType,
      EnvironmentPermissionsConfig: EnvironmentPermissionsConfigRequest,
      EnvironmentNetworkConfig: optionalKey(
        optionalRestJsonMember(EnvironmentNetworkConfigRequest),
      ),
      Backend: optionalKey(
        optionalRestJsonMember(EnvironmentBackendConfigRequest),
      ),
    }).annotate({ identifier: "DefaultEnvironmentConfiguration" }),
);

export type DefaultEnvironmentConfiguration =
  typeof DefaultEnvironmentConfiguration.Type;

export const CreateIntegrationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
      IntegrationTypeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ResourceConfiguration: optionalKey(
        optionalRestJsonMember(ResourceConfiguration),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      EnvironmentVariables: optionalKey(
        optionalRestJsonMember(
          Schema_Array(IntegrationEnvironmentVariableInput).check(
            isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type CreateIntegrationConfigurationRequest =
  typeof CreateIntegrationConfigurationRequest.Type;

export const UpdateIntegrationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
      IntegrationTypeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ResourceConfiguration: optionalKey(
        optionalRestJsonMember(ResourceConfiguration),
      ),
      EnvironmentVariables: optionalKey(
        optionalRestJsonMember(
          Schema_Array(IntegrationEnvironmentVariableInput).check(
            isMaxLength(50),
          ),
        ),
      ),
      RemoveEnvironmentVariableKeys: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_13,
            ),
          ).check(isMaxLength(50)),
        ),
      ),
    }),
  );

export type UpdateIntegrationConfigurationRequest =
  typeof UpdateIntegrationConfigurationRequest.Type;

export const GetIntegrationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
      IntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      IntegrationTypeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ResourceConfiguration: optionalKey(
        optionalRestJsonMember(ResourceConfiguration),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EnvironmentVariables: Schema_Array(IntegrationEnvironmentVariable),
    }),
  );

export type GetIntegrationConfigurationResponseContent =
  typeof GetIntegrationConfigurationResponseContent.Type;

export const IntegrationConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IntegrationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(140),
        schemaPattern_7,
      ),
      IntegrationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      IntegrationTypeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      ResourceConfiguration: optionalKey(
        optionalRestJsonMember(ResourceConfiguration),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EnvironmentVariables: Schema_Array(IntegrationEnvironmentVariable),
    }).annotate({ identifier: "IntegrationConfigurationSummary" }),
);

export type IntegrationConfigurationSummary =
  typeof IntegrationConfigurationSummary.Type;

export const UpdateAliasRoutingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GradualRolloutState: optionalKey(
        optionalRestJsonMember(GradualRolloutState),
      ),
    }),
  );

export type UpdateAliasRoutingResponseContent =
  typeof UpdateAliasRoutingResponseContent.Type;

export const AppSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    AppArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    SourceConfig: optionalKey(optionalRestJsonMember(AppSourceConfig)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AppSummary" }),
);

export type AppSummary = typeof AppSummary.Type;

export const GetAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    AppArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    SourceConfig: optionalKey(optionalRestJsonMember(AppSourceConfig)),
    Web: optionalKey(optionalRestJsonMember(AppWebConfig)),
    Backend: optionalKey(optionalRestJsonMember(AppBackend)),
    WafConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WafConfig).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetAppResponseContent = typeof GetAppResponseContent.Type;

export const GetBranchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    BranchName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_12,
    ),
    BranchArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_4,
    ),
    GitBranchName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Backend: optionalKey(optionalRestJsonMember(BranchBackend)),
    SourceBranch: optionalKey(optionalRestJsonMember(RestoreSourceBranch)),
  }),
);

export type GetBranchResponseContent = typeof GetBranchResponseContent.Type;

export const ListEnvironmentVariablesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnvironmentVariables: Schema_Array(EnvironmentVariableOutput),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListEnvironmentVariablesResponseContent =
  typeof ListEnvironmentVariablesResponseContent.Type;

export const PutEnvironmentVariablesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentVariables: Schema_Array(EnvironmentVariableInput).check(
        isMinLength(1),
      ),
    }),
);

export type PutEnvironmentVariablesRequest =
  typeof PutEnvironmentVariablesRequest.Type;

export const GetEnvironmentsForNetworkConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectorReferences: Schema_Array(ConnectorReferenceSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type GetEnvironmentsForNetworkConnectorResponseContent =
  typeof GetEnvironmentsForNetworkConnectorResponseContent.Type;

export const ListIntegrationTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationTypes: Schema_Array(IntegrationType),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListIntegrationTypesResponseContent =
  typeof ListIntegrationTypesResponseContent.Type;

export const ListPlanViolationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Violations: Schema_Array(PlanViolation).check(isMaxLength(20)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListPlanViolationsResponseContent =
  typeof ListPlanViolationsResponseContent.Type;

export const UpdateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    SourceConfig: optionalKey(
      optionalRestJsonMember(AppUpdateSourceConfigRequest),
    ),
    Web: optionalKey(optionalRestJsonMember(AppUpdateWebConfigRequest)),
    Backend: optionalKey(optionalRestJsonMember(AppBackendRequest)),
  }),
);

export type UpdateAppRequest = typeof UpdateAppRequest.Type;

export const DeploymentSourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          GitSource: DeploymentGitSourceRequest,
        }).annotate({ title: "GitSource" }),
        Struct({
          ManualUploadSource: DeploymentManualUploadSourceRequest,
        }).annotate({ title: "ManualUploadSource" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DeploymentSourceConfigRequest" }),
);

export type DeploymentSourceConfigRequest =
  typeof DeploymentSourceConfigRequest.Type;

export const DeploymentSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        GitSource: DeploymentGitSource,
      }).annotate({ title: "GitSource" }),
      Struct({
        ManualUploadSource: DeploymentManualUploadSource,
      }).annotate({ title: "ManualUploadSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DeploymentSourceConfig" }),
);

export type DeploymentSourceConfig = typeof DeploymentSourceConfig.Type;

export const Routing = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        alias: AliasRouting,
      }).annotate({ title: "alias" }),
      Struct({
        redirect: RedirectRouting,
      }).annotate({ title: "redirect" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Routing" }),
);

export type Routing = typeof Routing.Type;

export const EnvironmentSourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          GitSource: EnvironmentGitSourceRequest,
        }).annotate({ title: "GitSource" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EnvironmentSourceConfigRequest" }),
);

export type EnvironmentSourceConfigRequest =
  typeof EnvironmentSourceConfigRequest.Type;

export const EnvironmentUpdateSourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          GitSource: EnvironmentGitSourceRequest,
        }).annotate({ title: "GitSource" }),
        Struct({
          NoSource: NoSource,
        }).annotate({ title: "NoSource" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EnvironmentUpdateSourceConfigRequest" }),
  );

export type EnvironmentUpdateSourceConfigRequest =
  typeof EnvironmentUpdateSourceConfigRequest.Type;

export const EnvironmentSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        GitSource: EnvironmentGitSource,
      }).annotate({ title: "GitSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EnvironmentSourceConfig" }),
);

export type EnvironmentSourceConfig = typeof EnvironmentSourceConfig.Type;

export const GradualRolloutConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PresetConfig: PresetConfig,
      }).annotate({ title: "PresetConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GradualRolloutConfig" }),
);

export type GradualRolloutConfig = typeof GradualRolloutConfig.Type;

export const EnvironmentWebConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnvironmentAliasConfig: optionalKey(
        optionalRestJsonMember(EnvironmentAliasConfig),
      ),
      SkewProtectionConfig: optionalKey(
        optionalRestJsonMember(SkewProtectionConfig),
      ),
    }).annotate({ identifier: "EnvironmentWebConfigRequest" }),
);

export type EnvironmentWebConfigRequest =
  typeof EnvironmentWebConfigRequest.Type;

export const AccessControlRule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AnyAuthenticatedUser: Unit,
      }).annotate({ title: "AnyAuthenticatedUser" }),
      Struct({
        UserClaims: Schema_Array(AccessRuleCondition).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      }).annotate({ title: "UserClaims" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AccessControlRule" }),
);

export type AccessControlRule = typeof AccessControlRule.Type;

export const DeploymentSteps = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Build: optionalKey(optionalRestJsonMember(BuildStep)),
    Migration: optionalKey(optionalRestJsonMember(MigrationStep)),
    Deploy: optionalKey(optionalRestJsonMember(DeployStep)),
  }).annotate({ identifier: "DeploymentSteps" }),
);

export type DeploymentSteps = typeof DeploymentSteps.Type;

export const WafLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsConfig: optionalKey(
      optionalRestJsonMember(WafCloudWatchLogsDeliveryConfig),
    ),
    S3Config: optionalKey(optionalRestJsonMember(WafS3DeliveryConfig)),
  }).annotate({ identifier: "WafLogConfig" }),
);

export type WafLogConfig = typeof WafLogConfig.Type;

export const WafLogConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsConfig: optionalKey(
      optionalRestJsonMember(WafCloudWatchLogsDeliveryConfigRequest),
    ),
    S3Config: optionalKey(optionalRestJsonMember(WafS3DeliveryConfigRequest)),
  }).annotate({ identifier: "WafLogConfigRequest" }),
);

export type WafLogConfigRequest = typeof WafLogConfigRequest.Type;

export const IdentityProviderConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Oidc: OidcConfigOutput,
      }).annotate({ title: "Oidc" }),
      Struct({
        IamIdentityCenter: IamIdentityCenterConfig,
      }).annotate({ title: "IamIdentityCenter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdentityProviderConfig" }),
);

export type IdentityProviderConfig = typeof IdentityProviderConfig.Type;

export const IdentityProviderConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Oidc: OidcConfig,
        }).annotate({ title: "Oidc" }),
        Struct({
          IamIdentityCenter: IamIdentityCenterConfig,
        }).annotate({ title: "IamIdentityCenter" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "IdentityProviderConfigRequest" }),
);

export type IdentityProviderConfigRequest =
  typeof IdentityProviderConfigRequest.Type;

export const AccessLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsConfig: optionalKey(
      optionalRestJsonMember(CloudWatchLogsDeliveryConfig),
    ),
    S3Config: optionalKey(optionalRestJsonMember(S3DeliveryConfig)),
  }).annotate({ identifier: "AccessLogConfig" }),
);

export type AccessLogConfig = typeof AccessLogConfig.Type;

export const AccessLogConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsConfig: optionalKey(
      optionalRestJsonMember(CloudWatchLogsDeliveryConfigRequest),
    ),
    S3Config: optionalKey(optionalRestJsonMember(S3DeliveryConfigRequest)),
  }).annotate({ identifier: "AccessLogConfigRequest" }),
);

export type AccessLogConfigRequest = typeof AccessLogConfigRequest.Type;

export const DatabaseLogConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsConfig: optionalKey(
      optionalRestJsonMember(DatabaseCloudWatchLogsDeliveryConfig),
    ),
    S3Config: optionalKey(optionalRestJsonMember(DatabaseS3DeliveryConfig)),
  }).annotate({ identifier: "DatabaseLogConfig" }),
);

export type DatabaseLogConfig = typeof DatabaseLogConfig.Type;

export const DatabaseLogConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogsConfig: optionalKey(
      optionalRestJsonMember(DatabaseCloudWatchLogsDeliveryConfigRequest),
    ),
    S3Config: optionalKey(
      optionalRestJsonMember(DatabaseS3DeliveryConfigRequest),
    ),
  }).annotate({ identifier: "DatabaseLogConfigRequest" }),
);

export type DatabaseLogConfigRequest = typeof DatabaseLogConfigRequest.Type;

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    SourceConfig: optionalKey(optionalRestJsonMember(AppSourceConfigRequest)),
    Web: optionalKey(optionalRestJsonMember(AppWebConfigRequest)),
    Backend: optionalKey(optionalRestJsonMember(AppBackendRequest)),
    DefaultEnvironmentsConfiguration: Schema_Array(
      DefaultEnvironmentConfiguration,
    ).check(isMinLength(2), isMaxLength(2)),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateAppRequest = typeof CreateAppRequest.Type;

export const ListIntegrationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IntegrationConfigurations: Schema_Array(IntegrationConfigurationSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListIntegrationConfigurationsResponseContent =
  typeof ListIntegrationConfigurationsResponseContent.Type;

export const ListAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Apps: Schema_Array(AppSummary),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
    ),
  }),
);

export type ListAppsResponseContent = typeof ListAppsResponseContent.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    SourceConfig: optionalKey(
      optionalRestJsonMember(DeploymentSourceConfigRequest),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    BranchArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    ),
    PublishableKeyAction: optionalKey(
      optionalRestJsonMember(PublishableKeyAction),
    ),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const DeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      ),
    ),
    DeploymentId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern_5,
    ),
    DeploymentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    Status: DeploymentStatus,
    SourceConfig: optionalKey(optionalRestJsonMember(DeploymentSourceConfig)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    DomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StartedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ExpiredAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusReason: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
    ),
    StatusReasonCode: optionalKey(
      optionalRestJsonMember(DeploymentStatusReasonCode),
    ),
    BranchName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    BranchArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "DeploymentSummary" }),
);

export type DeploymentSummary = typeof DeploymentSummary.Type;

export const CreateDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      DomainName: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      Routing: Routing,
      DnsManagementType: DnsManagementType,
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDomainAssociationRequest =
  typeof CreateDomainAssociationRequest.Type;

export const GetDomainAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainAssociationArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
      ),
      DomainName: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      Routing: Routing,
      DnsManagementType: DnsManagementType,
      DomainStatus: DomainAssociationStatus,
      StatusReasonCode: optionalKey(
        optionalRestJsonMember(DomainStatusReasonCode),
      ),
      StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      OwnershipVerificationStatus: optionalKey(
        optionalRestJsonMember(OwnershipVerificationStatus),
      ),
      CertificateStatus: optionalKey(optionalRestJsonMember(CertificateStatus)),
      DnsRecords: Schema_Array(DnsRecord),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetDomainAssociationResponseContent =
  typeof GetDomainAssociationResponseContent.Type;

export const UpdateDomainAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      DomainName: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      Routing: optionalKey(optionalRestJsonMember(Routing)),
    }),
);

export type UpdateDomainAssociationRequest =
  typeof UpdateDomainAssociationRequest.Type;

export const DomainAssociationAccountSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DomainName: Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(64),
        schemaPattern_6,
      ),
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      DomainStatus: DomainAssociationStatus,
      Routing: Routing,
    }).annotate({ identifier: "DomainAssociationAccountSummary" }),
);

export type DomainAssociationAccountSummary =
  typeof DomainAssociationAccountSummary.Type;

export const DomainAssociationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DomainAssociationArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
    ),
    DomainName: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(64),
      schemaPattern_6,
    ),
    DomainStatus: DomainAssociationStatus,
    Routing: Routing,
  }).annotate({ identifier: "DomainAssociationSummary" }),
);

export type DomainAssociationSummary = typeof DomainAssociationSummary.Type;

export const GetAliasResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    AliasArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    Type: AliasType,
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    RoutingConfig: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RoutingConfigEntry).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    GradualRolloutConfig: optionalKey(
      optionalRestJsonMember(GradualRolloutConfig),
    ),
    GradualRolloutState: optionalKey(
      optionalRestJsonMember(GradualRolloutState),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetAliasResponseContent = typeof GetAliasResponseContent.Type;

export const UpdateAliasRoutingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    AliasName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    RoutingConfig: Schema_Array(RoutingConfigEntry).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    GradualRolloutConfig: optionalKey(
      optionalRestJsonMember(GradualRolloutConfig),
    ),
  }),
);

export type UpdateAliasRoutingRequest = typeof UpdateAliasRoutingRequest.Type;

export const CreateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentRoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
    ),
    EnvironmentRolePermissionMode: optionalKey(
      optionalRestJsonMember(EnvironmentRolePermissionMode),
    ),
    SourceConfig: optionalKey(
      optionalRestJsonMember(EnvironmentSourceConfigRequest),
    ),
    GradualRolloutConfig: optionalKey(
      optionalRestJsonMember(GradualRolloutConfig),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    Web: optionalKey(optionalRestJsonMember(EnvironmentWebConfigRequest)),
    NetworkConfig: optionalKey(
      optionalRestJsonMember(EnvironmentNetworkConfigRequest),
    ),
    Backend: optionalKey(
      optionalRestJsonMember(EnvironmentBackendConfigRequest),
    ),
  }),
);

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequest.Type;

export const EnableAccessControlRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    Scope: optionalKey(optionalRestJsonMember(AccessControlScope)),
    Rule: optionalKey(optionalRestJsonMember(AccessControlRule)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type EnableAccessControlRequest = typeof EnableAccessControlRequest.Type;

export const GetAccessControlResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      ProviderType: optionalKey(optionalRestJsonMember(ProviderType)),
      Scope: optionalKey(optionalRestJsonMember(AccessControlScope)),
      Rule: optionalKey(optionalRestJsonMember(AccessControlRule)),
      Status: AccessControlStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      EnabledAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetAccessControlResponseContent =
  typeof GetAccessControlResponseContent.Type;

export const UpdateAccessControlRequest = EnableAccessControlRequest;

export type UpdateAccessControlRequest = typeof UpdateAccessControlRequest.Type;

export const AccessControlSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    ProviderType: optionalKey(optionalRestJsonMember(ProviderType)),
    Scope: optionalKey(optionalRestJsonMember(AccessControlScope)),
    Rule: optionalKey(optionalRestJsonMember(AccessControlRule)),
    Status: AccessControlStatus,
    EnabledAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AccessControlSummary" }),
);

export type AccessControlSummary = typeof AccessControlSummary.Type;

export const GetDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      DeploymentId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern_5,
      ),
      DeploymentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      SourceConfig: optionalKey(optionalRestJsonMember(DeploymentSourceConfig)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Status: DeploymentStatus,
      DomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Aliases: optionalKey(optionalRestJsonMember(Schema_Array(AliasSummary))),
      EnvironmentVariables: optionalKey(
        optionalRestJsonMember(Schema_Array(EnvironmentVariableOutput)),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      StartedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ExpiredAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      StatusReason: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1000))),
      ),
      StatusReasonCode: optionalKey(
        optionalRestJsonMember(DeploymentStatusReasonCode),
      ),
      SessionPolicy: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      Branch: optionalKey(optionalRestJsonMember(DeploymentBranch)),
      Backend: optionalKey(optionalRestJsonMember(DeploymentBackend)),
      Steps: optionalKey(optionalRestJsonMember(DeploymentSteps)),
    }),
);

export type GetDeploymentResponseContent =
  typeof GetDeploymentResponseContent.Type;

export const GetIdentityProviderConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      IdentityProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_15,
      ),
      IdentityProviderConfig: IdentityProviderConfig,
      Status: IdentityProviderStatus,
      StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetIdentityProviderConfigResponseContent =
  typeof GetIdentityProviderConfigResponseContent.Type;

export const PutIdentityProviderConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      IdentityProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_15,
      ),
      IdentityProviderConfig: IdentityProviderConfigRequest,
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
  );

export type PutIdentityProviderConfigRequest =
  typeof PutIdentityProviderConfigRequest.Type;

export const EnvironmentWebConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessLogConfig: optionalKey(optionalRestJsonMember(AccessLogConfig)),
    EnvironmentAliasConfig: optionalKey(
      optionalRestJsonMember(EnvironmentAliasConfig),
    ),
    SkewProtectionConfig: optionalKey(
      optionalRestJsonMember(SkewProtectionConfig),
    ),
  }).annotate({ identifier: "EnvironmentWebConfig" }),
);

export type EnvironmentWebConfig = typeof EnvironmentWebConfig.Type;

export const EnvironmentWebConfigSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessLogConfig: optionalKey(optionalRestJsonMember(AccessLogConfig)),
    }).annotate({ identifier: "EnvironmentWebConfigSummary" }),
);

export type EnvironmentWebConfigSummary =
  typeof EnvironmentWebConfigSummary.Type;

export const EnvironmentUpdateWebConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessLogConfig: optionalKey(
        optionalRestJsonMember(AccessLogConfigRequest),
      ),
      EnvironmentAliasConfig: optionalKey(
        optionalRestJsonMember(EnvironmentAliasConfig),
      ),
      SkewProtectionConfig: optionalKey(
        optionalRestJsonMember(SkewProtectionConfig),
      ),
    }).annotate({ identifier: "EnvironmentUpdateWebConfigRequest" }),
  );

export type EnvironmentUpdateWebConfigRequest =
  typeof EnvironmentUpdateWebConfigRequest.Type;

export const EnvironmentBackend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Auth: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(32768)),
      ),
    ),
    Database: optionalKey(optionalRestJsonMember(DatabaseConfig)),
    DatabaseLogConfig: optionalKey(optionalRestJsonMember(DatabaseLogConfig)),
  }).annotate({ identifier: "EnvironmentBackend" }),
);

export type EnvironmentBackend = typeof EnvironmentBackend.Type;

export const EnvironmentBackendSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatabaseLogConfig: optionalKey(optionalRestJsonMember(DatabaseLogConfig)),
  }).annotate({ identifier: "EnvironmentBackendSummary" }),
);

export type EnvironmentBackendSummary = typeof EnvironmentBackendSummary.Type;

export const EnvironmentUpdateBackendRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Auth: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(2), isMaxCodePoints(32768)),
        ),
      ),
      Database: optionalKey(optionalRestJsonMember(DatabaseConfigRequest)),
      DatabaseLogConfig: optionalKey(
        optionalRestJsonMember(DatabaseLogConfigRequest),
      ),
    }).annotate({ identifier: "EnvironmentUpdateBackendRequest" }),
);

export type EnvironmentUpdateBackendRequest =
  typeof EnvironmentUpdateBackendRequest.Type;

export const ListDeploymentsForAppResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Deployments: Schema_Array(DeploymentSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListDeploymentsForAppResponseContent =
  typeof ListDeploymentsForAppResponseContent.Type;

export const ListDeploymentsForEnvironmentResponseContent =
  ListDeploymentsForAppResponseContent;

export type ListDeploymentsForEnvironmentResponseContent =
  typeof ListDeploymentsForEnvironmentResponseContent.Type;

export const ListDomainAssociationsForAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainAssociations: Schema_Array(DomainAssociationAccountSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListDomainAssociationsForAccountResponseContent =
  typeof ListDomainAssociationsForAccountResponseContent.Type;

export const ListDomainAssociationsForAppResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DomainAssociations: Schema_Array(DomainAssociationSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListDomainAssociationsForAppResponseContent =
  typeof ListDomainAssociationsForAppResponseContent.Type;

export const ListAccessControlsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessControls: Schema_Array(AccessControlSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
  );

export type ListAccessControlsResponseContent =
  typeof ListAccessControlsResponseContent.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
      EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      Type: EnvironmentType,
      EnvironmentRoleArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
      ),
      EnvironmentRolePermissionMode: optionalKey(
        optionalRestJsonMember(EnvironmentRolePermissionMode),
      ),
      SourceConfig: optionalKey(
        optionalRestJsonMember(EnvironmentSourceConfig),
      ),
      WafLogConfigs: optionalKey(
        optionalRestJsonMember(
          Schema_Array(WafLogConfig).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      GradualRolloutConfig: optionalKey(
        optionalRestJsonMember(GradualRolloutConfig),
      ),
      Web: optionalKey(optionalRestJsonMember(EnvironmentWebConfig)),
      Backend: optionalKey(optionalRestJsonMember(EnvironmentBackend)),
      NetworkConfig: optionalKey(
        optionalRestJsonMember(EnvironmentNetworkConfig),
      ),
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentArn: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    Type: EnvironmentType,
    SourceConfig: optionalKey(optionalRestJsonMember(EnvironmentSourceConfig)),
    WafLogConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WafLogConfig).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    Web: optionalKey(optionalRestJsonMember(EnvironmentWebConfigSummary)),
    Backend: optionalKey(optionalRestJsonMember(EnvironmentBackendSummary)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = typeof EnvironmentSummary.Type;

export const UpdateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AppName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
    EnvironmentRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    EnvironmentRolePermissionMode: optionalKey(
      optionalRestJsonMember(EnvironmentRolePermissionMode),
    ),
    SourceConfig: optionalKey(
      optionalRestJsonMember(EnvironmentUpdateSourceConfigRequest),
    ),
    WafLogConfigs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WafLogConfigRequest).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    GradualRolloutConfig: optionalKey(
      optionalRestJsonMember(GradualRolloutConfig),
    ),
    Web: optionalKey(optionalRestJsonMember(EnvironmentUpdateWebConfigRequest)),
    Backend: optionalKey(
      optionalRestJsonMember(EnvironmentUpdateBackendRequest),
    ),
    NetworkConfig: optionalKey(
      optionalRestJsonMember(EnvironmentUpdateNetworkConfigRequest),
    ),
  }),
);

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequest.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Environments: Schema_Array(EnvironmentSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;
