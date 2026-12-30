// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const ProvisionedThroughput = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  VolumeThroughput: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ProvisionedThroughput" });

const EBSStorageInfo = Schema.Struct({
  VolumeSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(16384),
    ),
  ),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
}).annotate({ identifier: "EBSStorageInfo" });

const StorageInfo = Schema.Struct({
  EBSStorageInfo: Schema.optionalKey(EBSStorageInfo),
}).annotate({ identifier: "StorageInfo" });

const PublicAccess = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(7), Schema.isMaxCodePoints(23)),
  ),
}).annotate({ identifier: "PublicAccess" });

const VpcConnectivityTls = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "VpcConnectivityTls",
});

const VpcConnectivityScram = Schema.Struct({
  Enabled: Schema.Boolean,
}).annotate({ identifier: "VpcConnectivityScram" });

const VpcConnectivityIam = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "VpcConnectivityIam",
});

const VpcConnectivitySasl = Schema.Struct({
  Scram: Schema.optionalKey(VpcConnectivityScram),
  Iam: Schema.optionalKey(VpcConnectivityIam),
}).annotate({ identifier: "VpcConnectivitySasl" });

const VpcConnectivityClientAuthentication = Schema.Struct({
  Tls: Schema.optionalKey(VpcConnectivityTls),
  Sasl: Schema.optionalKey(VpcConnectivitySasl),
}).annotate({ identifier: "VpcConnectivityClientAuthentication" });

const VpcConnectivity = Schema.Struct({
  ClientAuthentication: Schema.optionalKey(VpcConnectivityClientAuthentication),
}).annotate({ identifier: "VpcConnectivity" });

const NetworkType = Schema.Literals(["IPV4", "DUAL"]).annotate({
  identifier: "NetworkType",
});

const ConnectivityInfo = Schema.Struct({
  PublicAccess: Schema.optionalKey(PublicAccess),
  VpcConnectivity: Schema.optionalKey(VpcConnectivity),
  NetworkType: Schema.optionalKey(NetworkType),
}).annotate({ identifier: "ConnectivityInfo" });

const BrokerNodeGroupInfo = Schema.Struct({
  StorageInfo: Schema.optionalKey(StorageInfo),
  ConnectivityInfo: Schema.optionalKey(ConnectivityInfo),
  SecurityGroups: Schema.optionalKey(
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
    ),
  ),
  BrokerAZDistribution: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(6), Schema.isMaxCodePoints(9)),
  ),
  ClientSubnets: Schema.Array(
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
  ),
  InstanceType: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(32),
  ),
}).annotate({ identifier: "BrokerNodeGroupInfo" });

const ResourceInputAlternatives = Schema.Literals([
  "DEFAULT",
  "PER_BROKER",
  "PER_TOPIC_PER_BROKER",
  "PER_TOPIC_PER_PARTITION",
]);

const EncryptionAtRest = Schema.Struct({
  DataVolumeKMSKeyId: Schema.String,
}).annotate({ identifier: "EncryptionAtRest" });

const EncryptionInTransit = Schema.Struct({
  InCluster: Schema.optionalKey(Schema.Boolean),
  ClientBroker: Schema.optionalKey(
    Schema.Literals(["TLS", "TLS_PLAINTEXT", "PLAINTEXT"]),
  ),
}).annotate({ identifier: "EncryptionInTransit" });

const EncryptionInfo = Schema.Struct({
  EncryptionAtRest: Schema.optionalKey(EncryptionAtRest),
  EncryptionInTransit: Schema.optionalKey(EncryptionInTransit),
}).annotate({ identifier: "EncryptionInfo" });

const JmxExporter = Schema.Struct({ EnabledInBroker: Schema.Boolean }).annotate(
  { identifier: "JmxExporter" },
);

const NodeExporter = Schema.Struct({
  EnabledInBroker: Schema.Boolean,
}).annotate({ identifier: "NodeExporter" });

const Prometheus = Schema.Struct({
  JmxExporter: Schema.optionalKey(JmxExporter),
  NodeExporter: Schema.optionalKey(NodeExporter),
}).annotate({ identifier: "Prometheus" });

const OpenMonitoring = Schema.Struct({ Prometheus: Prometheus }).annotate({
  identifier: "OpenMonitoring",
});

const Tls = Schema.Struct({
  CertificateAuthorityArnList: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("acmpca"),
              resource: Schema.Literal("certificateauthority"),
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
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Tls" });

const Scram = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "Scram",
});

const Iam = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "Iam",
});

const Sasl = Schema.Struct({
  Scram: Schema.optionalKey(Scram),
  Iam: Schema.optionalKey(Iam),
}).annotate({ identifier: "Sasl" });

const Unauthenticated = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "Unauthenticated",
});

const ClientAuthentication = Schema.Struct({
  Tls: Schema.optionalKey(Tls),
  Sasl: Schema.optionalKey(Sasl),
  Unauthenticated: Schema.optionalKey(Unauthenticated),
}).annotate({ identifier: "ClientAuthentication" });

const S3 = Schema.Struct({
  Enabled: Schema.Boolean,
  Prefix: Schema.optionalKey(Schema.String),
  Bucket: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3" });

const CloudWatchLogs = Schema.Struct({
  LogGroup: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "CloudWatchLogs" });

const Firehose = Schema.Struct({
  Enabled: Schema.Boolean,
  DeliveryStream: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Firehose" });

const BrokerLogs = Schema.Struct({
  S3: Schema.optionalKey(S3),
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogs),
  Firehose: Schema.optionalKey(Firehose),
}).annotate({ identifier: "BrokerLogs" });

const LoggingInfo = Schema.Struct({ BrokerLogs: BrokerLogs }).annotate({
  identifier: "LoggingInfo",
});

const ConfigurationInfo = Schema.Struct({
  Revision: Schema.Int,
  Arn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("msk"),
          resource: Schema.Literal("configuration"),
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
}).annotate({ identifier: "ConfigurationInfo" });

const ResourceInputAlternatives_1 = Schema.Literals(["LOCAL", "TIERED"]);

const Rebalancing = Schema.Struct({
  Status: Schema.Literals(["PAUSED", "ACTIVE"]),
}).annotate({ identifier: "Rebalancing" });

const ZookeeperAccess = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ZookeeperAccess" });

const BrokerNodeGroupInfo_1 = Schema.Struct({
  StorageInfo: Schema.optionalKey(StorageInfo),
  ConnectivityInfo: Schema.optionalKey(ConnectivityInfo),
  SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  BrokerAZDistribution: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(6), Schema.isMaxCodePoints(9)),
  ),
  ClientSubnets: Schema.Array(Schema.String),
  InstanceType: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(32),
  ),
}).annotate({ identifier: "BrokerNodeGroupInfo_1" });

const Tls_1 = Schema.Struct({
  CertificateAuthorityArnList: Schema.optionalKey(Schema.Array(Schema.String)),
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Tls_1" });

const ClientAuthentication_1 = Schema.Struct({
  Tls: Schema.optionalKey(Tls_1),
  Sasl: Schema.optionalKey(Sasl),
  Unauthenticated: Schema.optionalKey(Unauthenticated),
}).annotate({ identifier: "ClientAuthentication_1" });

const CloudWatchLogs_1 = Schema.Struct({
  LogGroup: Schema.optionalKey(Schema.String),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "CloudWatchLogs_1" });

const BrokerLogs_1 = Schema.Struct({
  S3: Schema.optionalKey(S3),
  CloudWatchLogs: Schema.optionalKey(CloudWatchLogs_1),
  Firehose: Schema.optionalKey(Firehose),
}).annotate({ identifier: "BrokerLogs_1" });

const LoggingInfo_1 = Schema.Struct({ BrokerLogs: BrokerLogs_1 }).annotate({
  identifier: "LoggingInfo_1",
});

const ConfigurationInfo_1 = Schema.Struct({
  Revision: Schema.Int,
  Arn: Schema.String,
}).annotate({ identifier: "ConfigurationInfo_1" });

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "msk",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["BrokerNodeGroupInfo", "BrokerAZDistribution"],
      ["BrokerNodeGroupInfo", "ClientSubnets"],
      ["BrokerNodeGroupInfo", "SecurityGroups"],
      ["EncryptionInfo", "EncryptionAtRest"],
      ["EncryptionInfo", "EncryptionInTransit", "InCluster"],
      ["ClusterName"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BrokerNodeGroupInfo: BrokerNodeGroupInfo,
    EnhancedMonitoring: Schema.optionalKey(ResourceInputAlternatives),
    KafkaVersion: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
    NumberOfBrokerNodes: Schema.Int,
    EncryptionInfo: Schema.optionalKey(EncryptionInfo),
    OpenMonitoring: Schema.optionalKey(OpenMonitoring),
    ClusterName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
    ClientAuthentication: Schema.optionalKey(ClientAuthentication),
    LoggingInfo: Schema.optionalKey(LoggingInfo),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
    ConfigurationInfo: Schema.optionalKey(ConfigurationInfo),
    StorageMode: Schema.optionalKey(ResourceInputAlternatives_1),
    Rebalancing: Schema.optionalKey(Rebalancing),
    ZookeeperAccess: Schema.optionalKey(ZookeeperAccess),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CurrentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current version of the MSK cluster",
    }),
  ),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  BrokerNodeGroupInfo: BrokerNodeGroupInfo_1,
  EnhancedMonitoring: Schema.optionalKey(ResourceInputAlternatives),
  KafkaVersion: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  NumberOfBrokerNodes: Schema.Int,
  EncryptionInfo: Schema.optionalKey(EncryptionInfo),
  OpenMonitoring: Schema.optionalKey(OpenMonitoring),
  ClusterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  ClientAuthentication: Schema.optionalKey(ClientAuthentication_1),
  LoggingInfo: Schema.optionalKey(LoggingInfo_1),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
  ConfigurationInfo: Schema.optionalKey(ConfigurationInfo_1),
  StorageMode: Schema.optionalKey(ResourceInputAlternatives_1),
  Rebalancing: Schema.optionalKey(Rebalancing),
  ZookeeperAccess: Schema.optionalKey(ZookeeperAccess),
});

/**
 * The AWSClusterRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSClusterRelationshipIssues = [
  {
    propertyPath: ["EncryptionInfo", "EncryptionAtRest", "DataVolumeKMSKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CurrentVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CurrentVersion() {
    return this.readOutput(
      "CurrentVersion",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.CurrentVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
