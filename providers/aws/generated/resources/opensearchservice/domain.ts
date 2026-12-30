// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const ZoneAwarenessConfig = Schema.Struct({
  AvailabilityZoneCount: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ZoneAwarenessConfig" });

const ColdStorageOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ColdStorageOptions" });

const NodeConfig = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Type: Schema.optionalKey(Schema.String),
  Count: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "NodeConfig" });

const NodeOption = Schema.Struct({
  NodeType: Schema.optionalKey(Schema.Literal("coordinator")),
  NodeConfig: Schema.optionalKey(NodeConfig),
}).annotate({ identifier: "NodeOption" });

const ClusterConfig = Schema.Struct({
  InstanceCount: Schema.optionalKey(Schema.Int),
  WarmEnabled: Schema.optionalKey(Schema.Boolean),
  WarmCount: Schema.optionalKey(Schema.Int),
  DedicatedMasterEnabled: Schema.optionalKey(Schema.Boolean),
  ZoneAwarenessConfig: Schema.optionalKey(ZoneAwarenessConfig),
  DedicatedMasterCount: Schema.optionalKey(Schema.Int),
  InstanceType: Schema.optionalKey(Schema.String),
  WarmType: Schema.optionalKey(Schema.String),
  ZoneAwarenessEnabled: Schema.optionalKey(Schema.Boolean),
  DedicatedMasterType: Schema.optionalKey(Schema.String),
  MultiAZWithStandbyEnabled: Schema.optionalKey(Schema.Boolean),
  ColdStorageOptions: Schema.optionalKey(ColdStorageOptions),
  NodeOptions: Schema.optionalKey(Schema.Array(NodeOption)),
}).annotate({ identifier: "ClusterConfig" });

const LogPublishingOption = Schema.Struct({
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LogPublishingOption" });

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  LogPublishingOption,
);

const SnapshotOptions = Schema.Struct({
  AutomatedSnapshotStartHour: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SnapshotOptions" });

const VPCOptions = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("securitygroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).check(Schema.isUnique()),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).check(Schema.isUnique()),
  ),
  EgressEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Controls whether egress traffic from the domain is routed through the customer VPC.",
    }),
  ),
}).annotate({ identifier: "VPCOptions" });

const NodeToNodeEncryptionOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "NodeToNodeEncryptionOptions" });

const DomainEndpointOptions = Schema.Struct({
  CustomEndpointCertificateArn: Schema.optionalKey(Schema.String),
  CustomEndpointEnabled: Schema.optionalKey(Schema.Boolean),
  EnforceHTTPS: Schema.optionalKey(Schema.Boolean),
  CustomEndpoint: Schema.optionalKey(Schema.String),
  TLSSecurityPolicy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DomainEndpointOptions" });

const CognitoOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  IdentityPoolId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("identitypool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  UserPoolId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("userpool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  RoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "CognitoOptions" });

const MasterUserOptions = Schema.Struct({
  MasterUserPassword: Schema.optionalKey(Schema.String),
  MasterUserName: Schema.optionalKey(Schema.String),
  MasterUserARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
}).annotate({ identifier: "MasterUserOptions" });

const Idp = Schema.Struct({
  MetadataContent: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1048576),
  ),
  EntityId: Schema.String,
}).annotate({ identifier: "Idp" });

const SAMLOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  Idp: Schema.optionalKey(Idp),
  MasterUserName: Schema.optionalKey(Schema.String),
  MasterBackendRole: Schema.optionalKey(Schema.String),
  SubjectKey: Schema.optionalKey(Schema.String),
  RolesKey: Schema.optionalKey(Schema.String),
  SessionTimeoutMinutes: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SAMLOptions" });

const JWTOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  PublicKey: Schema.optionalKey(Schema.String),
  SubjectKey: Schema.optionalKey(Schema.String),
  RolesKey: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "JWTOptions" });

const IAMFederationOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  RolesKey: Schema.optionalKey(Schema.String),
  SubjectKey: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IAMFederationOptions" });

const AdvancedSecurityOptionsInput = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  MasterUserOptions: Schema.optionalKey(MasterUserOptions),
  InternalUserDatabaseEnabled: Schema.optionalKey(Schema.Boolean),
  AnonymousAuthEnabled: Schema.optionalKey(Schema.Boolean),
  SAMLOptions: Schema.optionalKey(SAMLOptions),
  JWTOptions: Schema.optionalKey(JWTOptions),
  IAMFederationOptions: Schema.optionalKey(IAMFederationOptions),
  AnonymousAuthDisableDate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdvancedSecurityOptionsInput" });

const EBSOptions = Schema.Struct({
  EBSEnabled: Schema.optionalKey(Schema.Boolean),
  VolumeType: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Int),
  VolumeSize: Schema.optionalKey(Schema.Int),
  Throughput: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "EBSOptions" });

const EncryptionAtRestOptions = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kms"),
            resource: Schema.Literal("key"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["KeyId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EncryptionAtRestOptions" });

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The key of the tag." }).check(
    Schema.isMaxCodePoints(256),
  ),
  Key: Schema.String.annotate({ description: "The value of the tag." }).check(
    Schema.isMaxCodePoints(128),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An arbitrary set of tags (key-value pairs) for this Domain.",
  })
  .check(Schema.isUnique());

const WindowStartTime = Schema.Struct({
  Hours: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(23),
  ),
  Minutes: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(59),
  ),
}).annotate({ identifier: "WindowStartTime" });

const OffPeakWindow = Schema.Struct({
  WindowStartTime: Schema.optionalKey(WindowStartTime),
}).annotate({ identifier: "OffPeakWindow" });

const OffPeakWindowOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  OffPeakWindow: Schema.optionalKey(OffPeakWindow),
}).annotate({ identifier: "OffPeakWindowOptions" });

const SoftwareUpdateOptions = Schema.Struct({
  AutoSoftwareUpdateEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SoftwareUpdateOptions" });

const SubjectKeyIdcType = Schema.Literals([
  "UserName",
  "UserId",
  "Email",
]).annotate({
  description: "Subject Key Idc type values.",
  identifier: "SubjectKeyIdcType",
});

const RolesKeyIdcType = Schema.Literals(["GroupName", "GroupId"]).annotate({
  description: "Roles Key Idc type values.",
  identifier: "RolesKeyIdcType",
});

const IdentityCenterOptions = Schema.Struct({
  EnabledAPIAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether Identity Center is enabled.",
    }),
  ),
  IdentityCenterInstanceARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Identity Center instance.",
    }),
  ),
  SubjectKey: Schema.optionalKey(SubjectKeyIdcType),
  RolesKey: Schema.optionalKey(RolesKeyIdcType),
  IdentityCenterApplicationARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Identity Center application.",
    }),
  ),
  IdentityStoreId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IdentityStoreId for Identity Center options.",
    }),
  ),
}).annotate({
  description: "Options for configuring Identity Center",
  identifier: "IdentityCenterOptions",
});

const S3VectorsEngine = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description: "Whether to enable S3 vectors engine.",
  }),
}).annotate({ identifier: "S3VectorsEngine" });

const ServerlessVectorAcceleration = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to enable serverless vector acceleration.",
    }),
  ),
}).annotate({ identifier: "ServerlessVectorAcceleration" });

const AIMLOptions = Schema.Struct({
  S3VectorsEngine: Schema.optionalKey(S3VectorsEngine),
  ServerlessVectorAcceleration: Schema.optionalKey(
    ServerlessVectorAcceleration,
  ),
}).annotate({ identifier: "AIMLOptions" });

const DeploymentStrategyOptions = Schema.Struct({
  DeploymentStrategy: Schema.optionalKey(
    Schema.Literals(["Default", "CapacityOptimized"]),
  ),
}).annotate({ identifier: "DeploymentStrategyOptions" });

const AutomatedSnapshotPauseOptions = Schema.Struct({
  Enabled: Schema.Boolean,
  StartTime: Schema.optionalKey(Schema.String),
  EndTime: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AutomatedSnapshotPauseOptions" });

const ServiceSoftwareOptions = Schema.Struct({
  CurrentVersion: Schema.optionalKey(Schema.String),
  NewVersion: Schema.optionalKey(Schema.String),
  UpdateAvailable: Schema.optionalKey(Schema.Boolean),
  Cancellable: Schema.optionalKey(Schema.Boolean),
  UpdateStatus: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  AutomatedUpdateDate: Schema.optionalKey(Schema.String),
  OptionalDeployment: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ServiceSoftwareOptions" });

const VPCOptions_1 = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  EgressEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Controls whether egress traffic from the domain is routed through the customer VPC.",
    }),
  ),
}).annotate({ identifier: "VPCOptions_1" });

const CognitoOptions_1 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  IdentityPoolId: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CognitoOptions_1" });

const MasterUserOptions_1 = Schema.Struct({
  MasterUserPassword: Schema.optionalKey(Schema.String),
  MasterUserName: Schema.optionalKey(Schema.String),
  MasterUserARN: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MasterUserOptions_1" });

const AdvancedSecurityOptionsInput_1 = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  MasterUserOptions: Schema.optionalKey(MasterUserOptions_1),
  InternalUserDatabaseEnabled: Schema.optionalKey(Schema.Boolean),
  AnonymousAuthEnabled: Schema.optionalKey(Schema.Boolean),
  SAMLOptions: Schema.optionalKey(SAMLOptions),
  JWTOptions: Schema.optionalKey(JWTOptions),
  IAMFederationOptions: Schema.optionalKey(IAMFederationOptions),
  AnonymousAuthDisableDate: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdvancedSecurityOptionsInput_1" });

const EncryptionAtRestOptions_1 = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EncryptionAtRestOptions_1" });

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "opensearchservice",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"]],
  },
  primaryIdentifier: ["/properties/DomainName"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterConfig: Schema.optionalKey(ClusterConfig),
    DomainName: Schema.optionalKey(Schema.String),
    AccessPolicies: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    IPAddressType: Schema.optionalKey(Schema.String),
    EngineVersion: Schema.optionalKey(Schema.String),
    AdvancedOptions: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    LogPublishingOptions: Schema.optionalKey(ResourceInputProperties),
    SnapshotOptions: Schema.optionalKey(SnapshotOptions),
    VPCOptions: Schema.optionalKey(VPCOptions),
    NodeToNodeEncryptionOptions: Schema.optionalKey(
      NodeToNodeEncryptionOptions,
    ),
    DomainEndpointOptions: Schema.optionalKey(DomainEndpointOptions),
    CognitoOptions: Schema.optionalKey(CognitoOptions),
    AdvancedSecurityOptions: Schema.optionalKey(AdvancedSecurityOptionsInput),
    EBSOptions: Schema.optionalKey(EBSOptions),
    EncryptionAtRestOptions: Schema.optionalKey(EncryptionAtRestOptions),
    Tags: Schema.optionalKey(ResourceInputItems),
    OffPeakWindowOptions: Schema.optionalKey(OffPeakWindowOptions),
    SoftwareUpdateOptions: Schema.optionalKey(SoftwareUpdateOptions),
    SkipShardMigrationWait: Schema.optionalKey(Schema.Boolean),
    IdentityCenterOptions: Schema.optionalKey(IdentityCenterOptions),
    AIMLOptions: Schema.optionalKey(AIMLOptions),
    DeploymentStrategyOptions: Schema.optionalKey(DeploymentStrategyOptions),
    AutomatedSnapshotPauseOptions: Schema.optionalKey(
      AutomatedSnapshotPauseOptions,
    ),
  }),
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  DomainArn: Schema.optionalKey(Schema.String),
  DomainEndpoint: Schema.optionalKey(Schema.String),
  DomainEndpointV2: Schema.optionalKey(Schema.String),
  DomainEndpoints: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String),
  ),
  ServiceSoftwareOptions: Schema.optionalKey(ServiceSoftwareOptions),
  DomainName: Schema.optionalKey(Schema.String),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = Schema.Struct({
  ClusterConfig: Schema.optionalKey(ClusterConfig),
  DomainName: Schema.optionalKey(Schema.String),
  AccessPolicies: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  IPAddressType: Schema.optionalKey(Schema.String),
  EngineVersion: Schema.optionalKey(Schema.String),
  AdvancedOptions: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  LogPublishingOptions: Schema.optionalKey(ResourceInputProperties),
  SnapshotOptions: Schema.optionalKey(SnapshotOptions),
  VPCOptions: Schema.optionalKey(VPCOptions_1),
  NodeToNodeEncryptionOptions: Schema.optionalKey(NodeToNodeEncryptionOptions),
  DomainEndpointOptions: Schema.optionalKey(DomainEndpointOptions),
  CognitoOptions: Schema.optionalKey(CognitoOptions_1),
  AdvancedSecurityOptions: Schema.optionalKey(AdvancedSecurityOptionsInput_1),
  EBSOptions: Schema.optionalKey(EBSOptions),
  EncryptionAtRestOptions: Schema.optionalKey(EncryptionAtRestOptions_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  OffPeakWindowOptions: Schema.optionalKey(OffPeakWindowOptions),
  SoftwareUpdateOptions: Schema.optionalKey(SoftwareUpdateOptions),
  SkipShardMigrationWait: Schema.optionalKey(Schema.Boolean),
  IdentityCenterOptions: Schema.optionalKey(IdentityCenterOptions),
  AIMLOptions: Schema.optionalKey(AIMLOptions),
  DeploymentStrategyOptions: Schema.optionalKey(DeploymentStrategyOptions),
  AutomatedSnapshotPauseOptions: Schema.optionalKey(
    AutomatedSnapshotPauseOptions,
  ),
});

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchservice"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DomainArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainArn() {
    return this.readOutput(
      "DomainArn",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainArn),
    );
  }
  /**
   * The DomainEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainEndpoint() {
    return this.readOutput(
      "DomainEndpoint",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainEndpoint),
    );
  }
  /**
   * The DomainEndpointV2 getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainEndpointV2() {
    return this.readOutput(
      "DomainEndpointV2",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainEndpointV2),
    );
  }
  /**
   * The DomainEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainEndpoints() {
    return this.readOutput(
      "DomainEndpoints",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainEndpoints),
    );
  }
  /**
   * The ServiceSoftwareOptions getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceSoftwareOptions() {
    return this.readOutput(
      "ServiceSoftwareOptions",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.ServiceSoftwareOptions),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
