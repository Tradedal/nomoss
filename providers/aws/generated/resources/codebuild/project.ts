// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const VpcConfig = Schema.Struct({
  Subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcId: Schema.optionalKey(Schema.String),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "VpcConfig" });

const SourceAuth = Schema.Struct({
  Resource: Schema.optionalKey(Schema.String),
  Type: Schema.String,
}).annotate({ identifier: "SourceAuth" });

const BuildStatusConfig = Schema.Struct({
  Context: Schema.optionalKey(Schema.String),
  TargetUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BuildStatusConfig" });

const GitSubmodulesConfig = Schema.Struct({
  FetchSubmodules: Schema.Boolean,
}).annotate({ identifier: "GitSubmodulesConfig" });

const Source = Schema.Struct({
  Type: Schema.String,
  ReportBuildStatus: Schema.optionalKey(Schema.Boolean),
  Auth: Schema.optionalKey(SourceAuth),
  SourceIdentifier: Schema.optionalKey(Schema.String),
  BuildSpec: Schema.optionalKey(Schema.String),
  GitCloneDepth: Schema.optionalKey(Schema.Int),
  BuildStatusConfig: Schema.optionalKey(BuildStatusConfig),
  GitSubmodulesConfig: Schema.optionalKey(GitSubmodulesConfig),
  InsecureSsl: Schema.optionalKey(Schema.Boolean),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Source" });

const Artifacts = Schema.Struct({
  Path: Schema.optionalKey(Schema.String),
  Type: Schema.String,
  ArtifactIdentifier: Schema.optionalKey(Schema.String),
  OverrideArtifactName: Schema.optionalKey(Schema.Boolean),
  Packaging: Schema.optionalKey(Schema.String),
  EncryptionDisabled: Schema.optionalKey(Schema.Boolean),
  Location: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  NamespaceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Artifacts" });

const CloudWatchLogsConfig = Schema.Struct({
  Status: Schema.String,
  GroupName: Schema.optionalKey(Schema.String),
  StreamName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CloudWatchLogsConfig" });

const S3LogsConfig = Schema.Struct({
  Status: Schema.String,
  EncryptionDisabled: Schema.optionalKey(Schema.Boolean),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3LogsConfig" });

const LogsConfig = Schema.Struct({
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogsConfig),
  S3Logs: Schema.optionalKey(S3LogsConfig),
}).annotate({ identifier: "LogsConfig" });

const ProjectSourceVersion = Schema.Struct({
  SourceIdentifier: Schema.String,
  SourceVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectSourceVersion" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const FilterGroup = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "FilterGroup",
});

const ScopeConfiguration = Schema.Struct({
  Scope: Schema.optionalKey(Schema.String),
  Domain: Schema.optionalKey(Schema.String),
  Name: Schema.String,
}).annotate({ identifier: "ScopeConfiguration" });

const PullRequestBuildPolicy = Schema.Struct({
  RequiresCommentApproval: Schema.String,
  ApproverRoles: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "PullRequestBuildPolicy" });

const ProjectTriggers = Schema.Struct({
  BuildType: Schema.optionalKey(Schema.String),
  FilterGroups: Schema.optionalKey(Schema.Array(FilterGroup)),
  Webhook: Schema.optionalKey(Schema.Boolean),
  ScopeConfiguration: Schema.optionalKey(ScopeConfiguration),
  PullRequestBuildPolicy: Schema.optionalKey(PullRequestBuildPolicy),
}).annotate({ identifier: "ProjectTriggers" });

const ProjectFileSystemLocation = Schema.Struct({
  MountPoint: Schema.String,
  Type: Schema.String,
  Identifier: Schema.String,
  MountOptions: Schema.optionalKey(Schema.String),
  Location: Schema.String,
}).annotate({ identifier: "ProjectFileSystemLocation" });

const EnvironmentVariable = Schema.Struct({
  Value: Schema.String,
  Type: Schema.optionalKey(Schema.String),
  Name: Schema.String,
}).annotate({ identifier: "EnvironmentVariable" });

const ProjectFleet = Schema.Struct({
  FleetArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectFleet" });

const RegistryCredential = Schema.Struct({
  Credential: Schema.String,
  CredentialProvider: Schema.String,
}).annotate({ identifier: "RegistryCredential" });

const DockerServer = Schema.Struct({
  ComputeType: Schema.String,
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "DockerServer" });

const Environment = Schema.Struct({
  Type: Schema.String,
  EnvironmentVariables: Schema.optionalKey(Schema.Array(EnvironmentVariable)),
  Fleet: Schema.optionalKey(ProjectFleet),
  PrivilegedMode: Schema.optionalKey(Schema.Boolean),
  ImagePullCredentialsType: Schema.optionalKey(Schema.String),
  Image: Schema.String,
  RegistryCredential: Schema.optionalKey(RegistryCredential),
  ComputeType: Schema.String,
  DockerServer: Schema.optionalKey(DockerServer),
  Certificate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Environment" });

const BatchRestrictions = Schema.Struct({
  ComputeTypesAllowed: Schema.optionalKey(Schema.Array(Schema.String)),
  MaximumBuildsAllowed: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "BatchRestrictions" });

const ProjectBuildBatchConfig = Schema.Struct({
  CombineArtifacts: Schema.optionalKey(Schema.Boolean),
  ServiceRole: Schema.optionalKey(Schema.String),
  BatchReportMode: Schema.optionalKey(Schema.String),
  TimeoutInMins: Schema.optionalKey(Schema.Int),
  Restrictions: Schema.optionalKey(BatchRestrictions),
}).annotate({ identifier: "ProjectBuildBatchConfig" });

const ProjectCache = Schema.Struct({
  Modes: Schema.optionalKey(Schema.Array(Schema.String)),
  Type: Schema.String,
  CacheNamespace: Schema.optionalKey(Schema.String),
  Location: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProjectCache" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  ResourceAccessRole: Schema.optionalKey(Schema.String),
  VpcConfig: Schema.optionalKey(VpcConfig),
  SecondarySources: Schema.optionalKey(Schema.Array(Source)),
  EncryptionKey: Schema.optionalKey(Schema.String),
  SecondaryArtifacts: Schema.optionalKey(Schema.Array(Artifacts)),
  Source: Source,
  Name: Schema.optionalKey(Schema.String),
  LogsConfig: Schema.optionalKey(LogsConfig),
  ServiceRole: Schema.String,
  QueuedTimeoutInMinutes: Schema.optionalKey(Schema.Int),
  SecondarySourceVersions: Schema.optionalKey(
    Schema.Array(ProjectSourceVersion),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AutoRetryLimit: Schema.optionalKey(Schema.Int),
  SourceVersion: Schema.optionalKey(Schema.String),
  Triggers: Schema.optionalKey(ProjectTriggers),
  Artifacts: Artifacts,
  BadgeEnabled: Schema.optionalKey(Schema.Boolean),
  FileSystemLocations: Schema.optionalKey(
    Schema.Array(ProjectFileSystemLocation),
  ),
  Environment: Environment,
  ConcurrentBuildLimit: Schema.optionalKey(Schema.Int),
  Visibility: Schema.optionalKey(Schema.String),
  BuildBatchConfig: Schema.optionalKey(ProjectBuildBatchConfig),
  TimeoutInMinutes: Schema.optionalKey(Schema.Int),
  Cache: Schema.optionalKey(ProjectCache),
});

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codebuild",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codebuild"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
