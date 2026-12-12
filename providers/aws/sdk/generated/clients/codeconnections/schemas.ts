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
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:(codestar-connections|codeconnections):.+:[0-9]{12}:host\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:kms:[a-z\\-0-9]+:\\d{12}:key\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9A-Za-z]+[0-9A-Za-z_\\\\-]*$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-\\w{8}(\\w{9})?$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-\\w{8}(\\w{9})?$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-\\w{8}(\\w{9})?$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:(codestar-connections|codeconnections):[a-z\\-0-9]+:\\d{12}:repository-link\\/[a-zA-Z0-9\\-:/]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const ProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Bitbucket"),
    Schema_Literal("GitHub"),
    Schema_Literal("GitHubEnterpriseServer"),
    Schema_Literal("GitLab"),
    Schema_Literal("GitLabSelfManaged"),
    Schema_Literal("AzureDevOps"),
  ]).annotate({ identifier: "ProviderType" }),
);

export type ProviderType = typeof ProviderType.Type;

export const ConnectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "ConnectionName" }),
  ),
);

export type ConnectionName = typeof ConnectionName.Type;

export const HostArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "HostArn" }),
  ),
);

export type HostArn = typeof HostArn.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(600).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const HostName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "HostName" }),
  ),
);

export type HostName = typeof HostName.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Url.Type;

export const OwnerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "OwnerId" }),
  ),
);

export type OwnerId = typeof OwnerId.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const BranchName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "BranchName" }),
  ),
);

export type BranchName = typeof BranchName.Type;

export const RepositoryLinkId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_7.annotate({ identifier: "RepositoryLinkId" }),
  ),
);

export type RepositoryLinkId = typeof RepositoryLinkId.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const SyncConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CFN_STACK_SYNC").annotate({
    identifier: "SyncConfigurationType",
  }),
);

export type SyncConfigurationType = typeof SyncConfigurationType.Type;

export const PublishDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PublishDeploymentStatus" }),
);

export type PublishDeploymentStatus = typeof PublishDeploymentStatus.Type;

export const TriggerResourceUpdateOn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ANY_CHANGE"),
    Schema_Literal("FILE_CHANGE"),
  ]).annotate({ identifier: "TriggerResourceUpdateOn" }),
);

export type TriggerResourceUpdateOn = typeof TriggerResourceUpdateOn.Type;

export const PullRequestComment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PullRequestComment" }),
);

export type PullRequestComment = typeof PullRequestComment.Type;

export const HostStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "HostStatus" }),
  ),
);

export type HostStatus = typeof HostStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const SharpNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "SharpNextToken" }),
  ),
);

export type SharpNextToken = typeof SharpNextToken.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_3.annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Id = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "Id" }),
  ),
);

export type Id = typeof Id.Type;

export const ResolvedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(250).annotate({ identifier: "ResolvedReason" }),
  ),
);

export type ResolvedReason = typeof ResolvedReason.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(21),
    schemaPattern_10.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof VpcId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(24),
    schemaPattern_11.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(11),
    Schema_isMaxCodePoints(20),
    schemaPattern_12.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const TlsCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(16384),
    schemaPattern.annotate({ identifier: "TlsCertificate" }),
  ),
);

export type TlsCertificate = typeof TlsCertificate.Type;

export const RepositoryLinkArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_13.annotate({ identifier: "RepositoryLinkArn" }),
  ),
);

export type RepositoryLinkArn = typeof RepositoryLinkArn.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_14.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("ERROR"),
  ]).annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const RepositorySyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FAILED"),
    Schema_Literal("INITIATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("QUEUED"),
  ]).annotate({ identifier: "RepositorySyncStatus" }),
);

export type RepositorySyncStatus = typeof RepositorySyncStatus.Type;

export const RepositorySyncEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Event: Schema_String,
    ExternalId: Schema_optionalKey(Schema_String),
    Time: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    Type: Schema_String,
  }).annotate({ identifier: "RepositorySyncEvent" }),
);

export type RepositorySyncEvent = typeof RepositorySyncEvent.Type;

export const SHA = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SHA" }),
  ),
);

export type SHA = typeof SHA.Type;

export const ResourceSyncEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Event: Schema_String,
    ExternalId: Schema_optionalKey(Schema_String),
    Time: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    Type: Schema_String,
  }).annotate({ identifier: "ResourceSyncEvent" }),
);

export type ResourceSyncEvent = typeof ResourceSyncEvent.Type;

export const ResourceSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FAILED"),
    Schema_Literal("INITIATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
  ]).annotate({ identifier: "ResourceSyncStatus" }),
);

export type ResourceSyncStatus = typeof ResourceSyncStatus.Type;

export const BlockerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AUTOMATED").annotate({ identifier: "BlockerType" }),
);

export type BlockerType = typeof BlockerType.Type;

export const BlockerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("RESOLVED")]).annotate(
    { identifier: "BlockerStatus" },
  ),
);

export type BlockerStatus = typeof BlockerStatus.Type;

export const SyncBlockerContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "SyncBlockerContext" }),
);

export type SyncBlockerContext = typeof SyncBlockerContext.Type;

export const DeleteHostInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostArn: HostArn,
  }),
);

export type DeleteHostInput = typeof DeleteHostInput.Type;

export const GetHostInput = DeleteHostInput;

export type GetHostInput = typeof GetHostInput.Type;

export const DeleteConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: ConnectionArn,
  }),
);

export type DeleteConnectionInput = typeof DeleteConnectionInput.Type;

export const GetConnectionInput = DeleteConnectionInput;

export type GetConnectionInput = typeof GetConnectionInput.Type;

export const ResourceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(ErrorMessage),
    }),
);

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const ResourceNotFoundException = ResourceUnavailableException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LimitExceededException = ResourceUnavailableException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const InvalidInputException = ResourceUnavailableException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const AccessDeniedException = ResourceUnavailableException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConcurrentModificationException = ResourceUnavailableException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const ResourceAlreadyExistsException = ResourceUnavailableException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ThrottlingException = ResourceUnavailableException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ResourceUnavailableException;

export type InternalServerException = typeof InternalServerException.Type;

export const UnsupportedProviderTypeException = ResourceUnavailableException;

export type UnsupportedProviderTypeException =
  typeof UnsupportedProviderTypeException.Type;

export const SyncConfigurationStillExistsException =
  ResourceUnavailableException;

export type SyncConfigurationStillExistsException =
  typeof SyncConfigurationStillExistsException.Type;

export const UnsupportedOperationException = ResourceUnavailableException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const ConflictException = ResourceUnavailableException;

export type ConflictException = typeof ConflictException.Type;

export const ConditionalCheckFailedException = ResourceUnavailableException;

export type ConditionalCheckFailedException =
  typeof ConditionalCheckFailedException.Type;

export const UpdateOutOfSyncException = ResourceUnavailableException;

export type UpdateOutOfSyncException = typeof UpdateOutOfSyncException.Type;

export const SyncBlockerDoesNotExistException = ResourceUnavailableException;

export type SyncBlockerDoesNotExistException =
  typeof SyncBlockerDoesNotExistException.Type;

export const RetryLatestCommitFailedException = ResourceUnavailableException;

export type RetryLatestCommitFailedException =
  typeof RetryLatestCommitFailedException.Type;

export const RepositorySyncDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Branch: BranchName,
    Directory: Schema_String,
    Parent: Schema_String,
    Target: Schema_String,
  }).annotate({ identifier: "RepositorySyncDefinition" }),
);

export type RepositorySyncDefinition = typeof RepositorySyncDefinition.Type;

export const DeleteRepositoryLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryLinkId: RepositoryLinkId,
  }),
);

export type DeleteRepositoryLinkInput = typeof DeleteRepositoryLinkInput.Type;

export const GetRepositoryLinkInput = DeleteRepositoryLinkInput;

export type GetRepositoryLinkInput = typeof GetRepositoryLinkInput.Type;

export const UpdateRepositoryLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    EncryptionKeyArn: Schema_optionalKey(KmsKeyArn),
    RepositoryLinkId: RepositoryLinkId,
  }),
);

export type UpdateRepositoryLinkInput = typeof UpdateRepositoryLinkInput.Type;

export const DeleteSyncConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SyncType: SyncConfigurationType,
      ResourceName: ResourceName,
    }),
);

export type DeleteSyncConfigurationInput =
  typeof DeleteSyncConfigurationInput.Type;

export const GetRepositorySyncStatusInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Branch: BranchName,
      RepositoryLinkId: RepositoryLinkId,
      SyncType: SyncConfigurationType,
    }),
);

export type GetRepositorySyncStatusInput =
  typeof GetRepositorySyncStatusInput.Type;

export const GetResourceSyncStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: ResourceName,
    SyncType: SyncConfigurationType,
  }),
);

export type GetResourceSyncStatusInput = typeof GetResourceSyncStatusInput.Type;

export const GetSyncBlockerSummaryInput = DeleteSyncConfigurationInput;

export type GetSyncBlockerSummaryInput = typeof GetSyncBlockerSummaryInput.Type;

export const GetSyncConfigurationInput = DeleteSyncConfigurationInput;

export type GetSyncConfigurationInput = typeof GetSyncConfigurationInput.Type;

export const ListRepositorySyncDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RepositoryLinkId: RepositoryLinkId,
      SyncType: SyncConfigurationType,
    }),
  );

export type ListRepositorySyncDefinitionsInput =
  typeof ListRepositorySyncDefinitionsInput.Type;

export const CreateSyncConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Branch: BranchName,
      ConfigFile: Schema_String,
      RepositoryLinkId: RepositoryLinkId,
      ResourceName: ResourceName,
      RoleArn: IamRoleArn,
      SyncType: SyncConfigurationType,
      PublishDeploymentStatus: Schema_optionalKey(PublishDeploymentStatus),
      TriggerResourceUpdateOn: Schema_optionalKey(TriggerResourceUpdateOn),
      PullRequestComment: Schema_optionalKey(PullRequestComment),
    }),
);

export type CreateSyncConfigurationInput =
  typeof CreateSyncConfigurationInput.Type;

export const UpdateSyncConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Branch: Schema_optionalKey(BranchName),
      ConfigFile: Schema_optionalKey(Schema_String),
      RepositoryLinkId: Schema_optionalKey(RepositoryLinkId),
      ResourceName: ResourceName,
      RoleArn: Schema_optionalKey(IamRoleArn),
      SyncType: SyncConfigurationType,
      PublishDeploymentStatus: Schema_optionalKey(PublishDeploymentStatus),
      TriggerResourceUpdateOn: Schema_optionalKey(TriggerResourceUpdateOn),
      PullRequestComment: Schema_optionalKey(PullRequestComment),
    }),
);

export type UpdateSyncConfigurationInput =
  typeof UpdateSyncConfigurationInput.Type;

export const SyncConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Branch: BranchName,
    ConfigFile: Schema_optionalKey(Schema_String),
    OwnerId: OwnerId,
    ProviderType: ProviderType,
    RepositoryLinkId: RepositoryLinkId,
    RepositoryName: RepositoryName,
    ResourceName: ResourceName,
    RoleArn: IamRoleArn,
    SyncType: SyncConfigurationType,
    PublishDeploymentStatus: Schema_optionalKey(PublishDeploymentStatus),
    TriggerResourceUpdateOn: Schema_optionalKey(TriggerResourceUpdateOn),
    PullRequestComment: Schema_optionalKey(PullRequestComment),
  }).annotate({ identifier: "SyncConfiguration" }),
);

export type SyncConfiguration = typeof SyncConfiguration.Type;

export const ListConnectionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProviderTypeFilter: Schema_optionalKey(ProviderType),
    HostArnFilter: Schema_optionalKey(HostArn),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsInput = typeof ListConnectionsInput.Type;

export const ListHostsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListHostsInput = typeof ListHostsInput.Type;

export const ListRepositoryLinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(SharpNextToken),
  }),
);

export type ListRepositoryLinksInput = typeof ListRepositoryLinksInput.Type;

export const ListSyncConfigurationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(SharpNextToken),
      RepositoryLinkId: RepositoryLinkId,
      SyncType: SyncConfigurationType,
    }),
);

export type ListSyncConfigurationsInput =
  typeof ListSyncConfigurationsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateSyncBlockerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Id,
    SyncType: SyncConfigurationType,
    ResourceName: ResourceName,
    ResolvedReason: ResolvedReason,
  }),
);

export type UpdateSyncBlockerInput = typeof UpdateSyncBlockerInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: VpcId,
    SubnetIds: Schema_Array(SubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    SecurityGroupIds: Schema_Array(SecurityGroupId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    TlsCertificate: Schema_optionalKey(TlsCertificate),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const RepositoryLinkInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: ConnectionArn,
    EncryptionKeyArn: Schema_optionalKey(KmsKeyArn),
    OwnerId: OwnerId,
    ProviderType: ProviderType,
    RepositoryLinkArn: RepositoryLinkArn,
    RepositoryLinkId: RepositoryLinkId,
    RepositoryName: RepositoryName,
  }).annotate({ identifier: "RepositoryLinkInfo" }),
);

export type RepositoryLinkInfo = typeof RepositoryLinkInfo.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(ConnectionName),
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    ProviderType: Schema_optionalKey(ProviderType),
    OwnerAccountId: Schema_optionalKey(AccountId),
    ConnectionStatus: Schema_optionalKey(ConnectionStatus),
    HostArn: Schema_optionalKey(HostArn),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const RepositorySyncAttempt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: RepositorySyncStatus,
    Events: Schema_Array(RepositorySyncEvent),
  }).annotate({ identifier: "RepositorySyncAttempt" }),
);

export type RepositorySyncAttempt = typeof RepositorySyncAttempt.Type;

export const Revision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Branch: BranchName,
    Directory: Schema_String,
    OwnerId: OwnerId,
    RepositoryName: RepositoryName,
    ProviderType: ProviderType,
    Sha: SHA,
  }).annotate({ identifier: "Revision" }),
);

export type Revision = typeof Revision.Type;

export const SyncBlocker = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Id,
    Type: BlockerType,
    Status: BlockerStatus,
    CreatedReason: Schema_String,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Contexts: Schema_optionalKey(Schema_Array(SyncBlockerContext)),
    ResolvedReason: Schema_optionalKey(ResolvedReason),
    ResolvedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SyncBlocker" }),
);

export type SyncBlocker = typeof SyncBlocker.Type;

export const ListRepositorySyncDefinitionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RepositorySyncDefinitions: Schema_Array(RepositorySyncDefinition),
      NextToken: Schema_optionalKey(SharpNextToken),
    }),
  );

export type ListRepositorySyncDefinitionsOutput =
  typeof ListRepositorySyncDefinitionsOutput.Type;

export const CreateSyncConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SyncConfiguration: SyncConfiguration,
    }),
);

export type CreateSyncConfigurationOutput =
  typeof CreateSyncConfigurationOutput.Type;

export const GetSyncConfigurationOutput = CreateSyncConfigurationOutput;

export type GetSyncConfigurationOutput = typeof GetSyncConfigurationOutput.Type;

export const ListSyncConfigurationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SyncConfigurations: Schema_Array(SyncConfiguration),
      NextToken: Schema_optionalKey(SharpNextToken),
    }),
);

export type ListSyncConfigurationsOutput =
  typeof ListSyncConfigurationsOutput.Type;

export const UpdateSyncConfigurationOutput = CreateSyncConfigurationOutput;

export type UpdateSyncConfigurationOutput =
  typeof UpdateSyncConfigurationOutput.Type;

export const CreateConnectionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProviderType: Schema_optionalKey(ProviderType),
    ConnectionName: ConnectionName,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    HostArn: Schema_optionalKey(HostArn),
  }),
);

export type CreateConnectionInput = typeof CreateConnectionInput.Type;

export const CreateConnectionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: ConnectionArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateConnectionOutput = typeof CreateConnectionOutput.Type;

export const CreateHostOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostArn: Schema_optionalKey(HostArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateHostOutput = typeof CreateHostOutput.Type;

export const CreateRepositoryLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: ConnectionArn,
    OwnerId: OwnerId,
    RepositoryName: RepositoryName,
    EncryptionKeyArn: Schema_optionalKey(KmsKeyArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateRepositoryLinkInput = typeof CreateRepositoryLinkInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateHostInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: HostName,
    ProviderType: ProviderType,
    ProviderEndpoint: Url,
    VpcConfiguration: Schema_optionalKey(VpcConfiguration),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateHostInput = typeof CreateHostInput.Type;

export const GetHostOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(HostName),
    Status: Schema_optionalKey(HostStatus),
    ProviderType: Schema_optionalKey(ProviderType),
    ProviderEndpoint: Schema_optionalKey(Url),
    VpcConfiguration: Schema_optionalKey(VpcConfiguration),
  }),
);

export type GetHostOutput = typeof GetHostOutput.Type;

export const UpdateHostInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostArn: HostArn,
    ProviderEndpoint: Schema_optionalKey(Url),
    VpcConfiguration: Schema_optionalKey(VpcConfiguration),
  }),
);

export type UpdateHostInput = typeof UpdateHostInput.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(HostName),
    HostArn: Schema_optionalKey(HostArn),
    ProviderType: Schema_optionalKey(ProviderType),
    ProviderEndpoint: Schema_optionalKey(Url),
    VpcConfiguration: Schema_optionalKey(VpcConfiguration),
    Status: Schema_optionalKey(HostStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Host" }),
);

export type Host = typeof Host.Type;

export const CreateRepositoryLinkOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryLinkInfo: RepositoryLinkInfo,
  }),
);

export type CreateRepositoryLinkOutput = typeof CreateRepositoryLinkOutput.Type;

export const GetRepositoryLinkOutput = CreateRepositoryLinkOutput;

export type GetRepositoryLinkOutput = typeof GetRepositoryLinkOutput.Type;

export const ListRepositoryLinksOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryLinks: Schema_Array(RepositoryLinkInfo),
    NextToken: Schema_optionalKey(SharpNextToken),
  }),
);

export type ListRepositoryLinksOutput = typeof ListRepositoryLinksOutput.Type;

export const UpdateRepositoryLinkOutput = CreateRepositoryLinkOutput;

export type UpdateRepositoryLinkOutput = typeof UpdateRepositoryLinkOutput.Type;

export const GetConnectionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connection: Schema_optionalKey(Connection),
  }),
);

export type GetConnectionOutput = typeof GetConnectionOutput.Type;

export const ListConnectionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connections: Schema_optionalKey(Schema_Array(Connection)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsOutput = typeof ListConnectionsOutput.Type;

export const GetRepositorySyncStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LatestSync: RepositorySyncAttempt,
    }),
);

export type GetRepositorySyncStatusOutput =
  typeof GetRepositorySyncStatusOutput.Type;

export const ResourceSyncAttempt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Events: Schema_Array(ResourceSyncEvent),
    InitialRevision: Revision,
    StartedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: ResourceSyncStatus,
    TargetRevision: Revision,
    Target: Schema_String,
  }).annotate({ identifier: "ResourceSyncAttempt" }),
);

export type ResourceSyncAttempt = typeof ResourceSyncAttempt.Type;

export const UpdateSyncBlockerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: ResourceName,
    ParentResourceName: Schema_optionalKey(ResourceName),
    SyncBlocker: SyncBlocker,
  }),
);

export type UpdateSyncBlockerOutput = typeof UpdateSyncBlockerOutput.Type;

export const SyncBlockerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: ResourceName,
    ParentResourceName: Schema_optionalKey(ResourceName),
    LatestBlockers: Schema_optionalKey(Schema_Array(SyncBlocker)),
  }).annotate({ identifier: "SyncBlockerSummary" }),
);

export type SyncBlockerSummary = typeof SyncBlockerSummary.Type;

export const ListHostsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hosts: Schema_optionalKey(Schema_Array(Host)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListHostsOutput = typeof ListHostsOutput.Type;

export const GetResourceSyncStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DesiredState: Schema_optionalKey(Revision),
      LatestSuccessfulSync: Schema_optionalKey(ResourceSyncAttempt),
      LatestSync: ResourceSyncAttempt,
    }),
);

export type GetResourceSyncStatusOutput =
  typeof GetResourceSyncStatusOutput.Type;

export const GetSyncBlockerSummaryOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SyncBlockerSummary: SyncBlockerSummary,
    }),
);

export type GetSyncBlockerSummaryOutput =
  typeof GetSyncBlockerSummaryOutput.Type;
