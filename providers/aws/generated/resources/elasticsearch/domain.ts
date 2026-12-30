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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const ZoneAwarenessConfig = Schema.Struct({
  AvailabilityZoneCount: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ZoneAwarenessConfig" });

const ColdStorageOptions = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ColdStorageOptions" });

const ElasticsearchClusterConfig = Schema.Struct({
  InstanceCount: Schema.optionalKey(Schema.Int),
  WarmEnabled: Schema.optionalKey(Schema.Boolean),
  WarmCount: Schema.optionalKey(Schema.Int),
  DedicatedMasterEnabled: Schema.optionalKey(Schema.Boolean),
  ZoneAwarenessConfig: Schema.optionalKey(ZoneAwarenessConfig),
  ColdStorageOptions: Schema.optionalKey(ColdStorageOptions),
  DedicatedMasterCount: Schema.optionalKey(Schema.Int),
  InstanceType: Schema.optionalKey(Schema.String),
  WarmType: Schema.optionalKey(Schema.String),
  ZoneAwarenessEnabled: Schema.optionalKey(Schema.Boolean),
  DedicatedMasterType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ElasticsearchClusterConfig" });

const LogPublishingOption = Schema.Struct({
  CloudWatchLogsLogGroupArn: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LogPublishingOption" });

const ResourceInputProperties = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Json),
  Schema.Record(Schema.String.check(resourcePattern_1), LogPublishingOption),
]);

const SnapshotOptions = Schema.Struct({
  AutomatedSnapshotStartHour: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SnapshotOptions" });

const VPCOptions = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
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
  IdentityPoolId: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.optionalKey(Schema.String),
  RoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CognitoOptions" });

const MasterUserOptions = Schema.Struct({
  MasterUserPassword: Schema.optionalKey(Schema.String),
  MasterUserName: Schema.optionalKey(Schema.String),
  MasterUserARN: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MasterUserOptions" });

const AdvancedSecurityOptionsInput = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  MasterUserOptions: Schema.optionalKey(MasterUserOptions),
  AnonymousAuthEnabled: Schema.optionalKey(Schema.Boolean),
  InternalUserDatabaseEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AdvancedSecurityOptionsInput" });

const EBSOptions = Schema.Struct({
  EBSEnabled: Schema.optionalKey(Schema.Boolean),
  VolumeType: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Int),
  VolumeSize: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "EBSOptions" });

const EncryptionAtRestOptions = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EncryptionAtRestOptions" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag);

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elasticsearch",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ElasticsearchClusterConfig: Schema.optionalKey(ElasticsearchClusterConfig),
    DomainName: Schema.optionalKey(Schema.String),
    ElasticsearchVersion: Schema.optionalKey(Schema.String),
    LogPublishingOptions: Schema.optionalKey(ResourceInputProperties),
    SnapshotOptions: Schema.optionalKey(SnapshotOptions),
    VPCOptions: Schema.optionalKey(VPCOptions),
    NodeToNodeEncryptionOptions: Schema.optionalKey(
      NodeToNodeEncryptionOptions,
    ),
    AccessPolicies: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    DomainEndpointOptions: Schema.optionalKey(DomainEndpointOptions),
    CognitoOptions: Schema.optionalKey(CognitoOptions),
    AdvancedOptions: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Json),
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ),
      ]),
    ),
    AdvancedSecurityOptions: Schema.optionalKey(AdvancedSecurityOptionsInput),
    EBSOptions: Schema.optionalKey(EBSOptions),
    EncryptionAtRestOptions: Schema.optionalKey(EncryptionAtRestOptions),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  DomainArn: Schema.optionalKey(Schema.String),
  DomainEndpoint: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = Schema.Struct({
  ElasticsearchClusterConfig: Schema.optionalKey(ElasticsearchClusterConfig),
  DomainName: Schema.optionalKey(Schema.String),
  ElasticsearchVersion: Schema.optionalKey(Schema.String),
  LogPublishingOptions: Schema.optionalKey(ResourceInputProperties),
  SnapshotOptions: Schema.optionalKey(SnapshotOptions),
  VPCOptions: Schema.optionalKey(VPCOptions),
  NodeToNodeEncryptionOptions: Schema.optionalKey(NodeToNodeEncryptionOptions),
  AccessPolicies: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  DomainEndpointOptions: Schema.optionalKey(DomainEndpointOptions),
  CognitoOptions: Schema.optionalKey(CognitoOptions),
  AdvancedOptions: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Json),
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
    ]),
  ),
  AdvancedSecurityOptions: Schema.optionalKey(AdvancedSecurityOptionsInput),
  EBSOptions: Schema.optionalKey(EBSOptions),
  EncryptionAtRestOptions: Schema.optionalKey(EncryptionAtRestOptions),
  Tags: Schema.optionalKey(ResourceInputItems),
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
  service: Schema.tag("elasticsearch"),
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
