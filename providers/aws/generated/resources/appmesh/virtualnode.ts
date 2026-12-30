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

const JsonFormatRef = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "JsonFormatRef" });

const LoggingFormat = Schema.Struct({
  Text: Schema.optionalKey(Schema.String),
  Json: Schema.optionalKey(Schema.Array(JsonFormatRef)),
}).annotate({ identifier: "LoggingFormat" });

const FileAccessLog = Schema.Struct({
  Path: Schema.String,
  Format: Schema.optionalKey(LoggingFormat),
}).annotate({ identifier: "FileAccessLog" });

const AccessLog = Schema.Struct({
  File: Schema.optionalKey(FileAccessLog),
}).annotate({ identifier: "AccessLog" });

const Logging = Schema.Struct({
  AccessLog: Schema.optionalKey(AccessLog),
}).annotate({ identifier: "Logging" });

const SubjectAlternativeNameMatchers = Schema.Struct({
  Exact: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SubjectAlternativeNameMatchers" });

const SubjectAlternativeNames = Schema.Struct({
  Match: SubjectAlternativeNameMatchers,
}).annotate({ identifier: "SubjectAlternativeNames" });

const TlsValidationContextSdsTrust = Schema.Struct({
  SecretName: Schema.String,
}).annotate({ identifier: "TlsValidationContextSdsTrust" });

const TlsValidationContextAcmTrust = Schema.Struct({
  CertificateAuthorityArns: Schema.Array(Schema.String),
}).annotate({ identifier: "TlsValidationContextAcmTrust" });

const TlsValidationContextFileTrust = Schema.Struct({
  CertificateChain: Schema.String,
}).annotate({ identifier: "TlsValidationContextFileTrust" });

const TlsValidationContextTrust = Schema.Struct({
  SDS: Schema.optionalKey(TlsValidationContextSdsTrust),
  ACM: Schema.optionalKey(TlsValidationContextAcmTrust),
  File: Schema.optionalKey(TlsValidationContextFileTrust),
}).annotate({ identifier: "TlsValidationContextTrust" });

const TlsValidationContext = Schema.Struct({
  SubjectAlternativeNames: Schema.optionalKey(SubjectAlternativeNames),
  Trust: TlsValidationContextTrust,
}).annotate({ identifier: "TlsValidationContext" });

const ListenerTlsFileCertificate = Schema.Struct({
  CertificateChain: Schema.String,
  PrivateKey: Schema.String,
}).annotate({ identifier: "ListenerTlsFileCertificate" });

const ListenerTlsSdsCertificate = Schema.Struct({
  SecretName: Schema.String,
}).annotate({ identifier: "ListenerTlsSdsCertificate" });

const ClientTlsCertificate = Schema.Struct({
  File: Schema.optionalKey(ListenerTlsFileCertificate),
  SDS: Schema.optionalKey(ListenerTlsSdsCertificate),
}).annotate({ identifier: "ClientTlsCertificate" });

const ClientPolicyTls = Schema.Struct({
  Validation: TlsValidationContext,
  Ports: Schema.optionalKey(Schema.Array(Schema.Int)),
  Enforce: Schema.optionalKey(Schema.Boolean),
  Certificate: Schema.optionalKey(ClientTlsCertificate),
}).annotate({ identifier: "ClientPolicyTls" });

const ClientPolicy = Schema.Struct({
  TLS: Schema.optionalKey(ClientPolicyTls),
}).annotate({ identifier: "ClientPolicy" });

const VirtualServiceBackend = Schema.Struct({
  VirtualServiceName: Schema.String,
  ClientPolicy: Schema.optionalKey(ClientPolicy),
}).annotate({ identifier: "VirtualServiceBackend" });

const Backend = Schema.Struct({
  VirtualService: Schema.optionalKey(VirtualServiceBackend),
}).annotate({ identifier: "Backend" });

const VirtualNodeTcpConnectionPool = Schema.Struct({
  MaxConnections: Schema.Int,
}).annotate({ identifier: "VirtualNodeTcpConnectionPool" });

const VirtualNodeHttpConnectionPool = Schema.Struct({
  MaxConnections: Schema.Int,
  MaxPendingRequests: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VirtualNodeHttpConnectionPool" });

const VirtualNodeHttp2ConnectionPool = Schema.Struct({
  MaxRequests: Schema.Int,
}).annotate({ identifier: "VirtualNodeHttp2ConnectionPool" });

const VirtualNodeGrpcConnectionPool = Schema.Struct({
  MaxRequests: Schema.Int,
}).annotate({ identifier: "VirtualNodeGrpcConnectionPool" });

const VirtualNodeConnectionPool = Schema.Struct({
  TCP: Schema.optionalKey(VirtualNodeTcpConnectionPool),
  HTTP: Schema.optionalKey(VirtualNodeHttpConnectionPool),
  HTTP2: Schema.optionalKey(VirtualNodeHttp2ConnectionPool),
  GRPC: Schema.optionalKey(VirtualNodeGrpcConnectionPool),
}).annotate({ identifier: "VirtualNodeConnectionPool" });

const Duration = Schema.Struct({
  Value: Schema.Int,
  Unit: Schema.String,
}).annotate({ identifier: "Duration" });

const TcpTimeout = Schema.Struct({
  Idle: Schema.optionalKey(Duration),
}).annotate({ identifier: "TcpTimeout" });

const HttpTimeout = Schema.Struct({
  PerRequest: Schema.optionalKey(Duration),
  Idle: Schema.optionalKey(Duration),
}).annotate({ identifier: "HttpTimeout" });

const GrpcTimeout = Schema.Struct({
  PerRequest: Schema.optionalKey(Duration),
  Idle: Schema.optionalKey(Duration),
}).annotate({ identifier: "GrpcTimeout" });

const ListenerTimeout = Schema.Struct({
  TCP: Schema.optionalKey(TcpTimeout),
  HTTP: Schema.optionalKey(HttpTimeout),
  HTTP2: Schema.optionalKey(HttpTimeout),
  GRPC: Schema.optionalKey(GrpcTimeout),
}).annotate({ identifier: "ListenerTimeout" });

const HealthCheck = Schema.Struct({
  Path: Schema.optionalKey(Schema.String),
  UnhealthyThreshold: Schema.Int,
  Port: Schema.optionalKey(Schema.Int),
  HealthyThreshold: Schema.Int,
  TimeoutMillis: Schema.Int,
  Protocol: Schema.String,
  IntervalMillis: Schema.Int,
}).annotate({ identifier: "HealthCheck" });

const ListenerTlsValidationContextTrust = Schema.Struct({
  File: Schema.optionalKey(TlsValidationContextFileTrust),
  SDS: Schema.optionalKey(TlsValidationContextSdsTrust),
}).annotate({ identifier: "ListenerTlsValidationContextTrust" });

const ListenerTlsValidationContext = Schema.Struct({
  SubjectAlternativeNames: Schema.optionalKey(SubjectAlternativeNames),
  Trust: ListenerTlsValidationContextTrust,
}).annotate({ identifier: "ListenerTlsValidationContext" });

const ListenerTlsAcmCertificate = Schema.Struct({
  CertificateArn: Schema.String,
}).annotate({ identifier: "ListenerTlsAcmCertificate" });

const ListenerTlsCertificate = Schema.Struct({
  SDS: Schema.optionalKey(ListenerTlsSdsCertificate),
  ACM: Schema.optionalKey(ListenerTlsAcmCertificate),
  File: Schema.optionalKey(ListenerTlsFileCertificate),
}).annotate({ identifier: "ListenerTlsCertificate" });

const ListenerTls = Schema.Struct({
  Validation: Schema.optionalKey(ListenerTlsValidationContext),
  Mode: Schema.String,
  Certificate: ListenerTlsCertificate,
}).annotate({ identifier: "ListenerTls" });

const PortMapping = Schema.Struct({
  Protocol: Schema.String,
  Port: Schema.Int,
}).annotate({ identifier: "PortMapping" });

const OutlierDetection = Schema.Struct({
  MaxEjectionPercent: Schema.Int,
  BaseEjectionDuration: Duration,
  MaxServerErrors: Schema.Int,
  Interval: Duration,
}).annotate({ identifier: "OutlierDetection" });

const Listener = Schema.Struct({
  ConnectionPool: Schema.optionalKey(VirtualNodeConnectionPool),
  Timeout: Schema.optionalKey(ListenerTimeout),
  HealthCheck: Schema.optionalKey(HealthCheck),
  TLS: Schema.optionalKey(ListenerTls),
  PortMapping: PortMapping,
  OutlierDetection: Schema.optionalKey(OutlierDetection),
}).annotate({ identifier: "Listener" });

const BackendDefaults = Schema.Struct({
  ClientPolicy: Schema.optionalKey(ClientPolicy),
}).annotate({ identifier: "BackendDefaults" });

const DnsServiceDiscovery = Schema.Struct({
  Hostname: Schema.String,
  IpPreference: Schema.optionalKey(Schema.String),
  ResponseType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DnsServiceDiscovery" });

const AwsCloudMapInstanceAttribute = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "AwsCloudMapInstanceAttribute" });

const AwsCloudMapServiceDiscovery = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Array(AwsCloudMapInstanceAttribute)),
  NamespaceName: Schema.String,
  ServiceName: Schema.String,
  IpPreference: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AwsCloudMapServiceDiscovery" });

const ServiceDiscovery = Schema.Struct({
  DNS: Schema.optionalKey(DnsServiceDiscovery),
  AWSCloudMap: Schema.optionalKey(AwsCloudMapServiceDiscovery),
}).annotate({ identifier: "ServiceDiscovery" });

const VirtualNodeSpec = Schema.Struct({
  Logging: Schema.optionalKey(Logging),
  Backends: Schema.optionalKey(Schema.Array(Backend)),
  Listeners: Schema.optionalKey(Schema.Array(Listener)),
  BackendDefaults: Schema.optionalKey(BackendDefaults),
  ServiceDiscovery: Schema.optionalKey(ServiceDiscovery),
}).annotate({ identifier: "VirtualNodeSpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MeshName: Schema.String,
  MeshOwner: Schema.optionalKey(Schema.String),
  Spec: VirtualNodeSpec,
  VirtualNodeName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSVirtualNodeProps = typeof AWSVirtualNodePropsSchema.Type;

export const AWSVirtualNodeResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "appmesh",
    resource: "virtualnode",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MeshName"], ["VirtualNodeName"], ["MeshOwner"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSVirtualNodePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVirtualNodeResourceSchema,
);

export type AWSVirtualNodeOutputs = typeof AWSVirtualNodeOutputsSchema.Type;

export const AWSVirtualNodeOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSVirtualNodeRequest = typeof AWSVirtualNodeRequestSchema.Type;

export const AWSVirtualNodeRequestSchema = ResourceInputProperties;

/**
 * The AWSVirtualNodeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVirtualNodeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("virtualnode"),
});

/**
 * The AWSVirtualNodeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVirtualNodeResource<
  Props = AWSVirtualNodeProps,
> extends ResourceDeclaration<
  typeof AWSVirtualNodeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVirtualNodeOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSVirtualNodeOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVirtualNodeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSVirtualNodeOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVirtualNodeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVirtualNodeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVirtualNodeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVirtualNodeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVirtualNodeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualNodeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVirtualNodeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVirtualNodeResource(fields);
}

/**
 * The AWSVirtualNode function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVirtualNode = Effect.fn("AWSVirtualNode")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVirtualNodeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVirtualNodePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVirtualNodeResourceTypeSchema,
    {
      propsSchema: AWSVirtualNodePropsSchema,
      requestSchema: AWSVirtualNodeRequestSchema,
      outputsSchema: AWSVirtualNodeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVirtualNodeResource = createAWSVirtualNodeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
