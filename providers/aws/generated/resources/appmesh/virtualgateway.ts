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

const VirtualGatewayFileAccessLog = Schema.Struct({
  Path: Schema.String,
  Format: Schema.optionalKey(LoggingFormat),
}).annotate({ identifier: "VirtualGatewayFileAccessLog" });

const VirtualGatewayAccessLog = Schema.Struct({
  File: Schema.optionalKey(VirtualGatewayFileAccessLog),
}).annotate({ identifier: "VirtualGatewayAccessLog" });

const VirtualGatewayLogging = Schema.Struct({
  AccessLog: Schema.optionalKey(VirtualGatewayAccessLog),
}).annotate({ identifier: "VirtualGatewayLogging" });

const VirtualGatewayHttpConnectionPool = Schema.Struct({
  MaxConnections: Schema.Int,
  MaxPendingRequests: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "VirtualGatewayHttpConnectionPool" });

const VirtualGatewayHttp2ConnectionPool = Schema.Struct({
  MaxRequests: Schema.Int,
}).annotate({ identifier: "VirtualGatewayHttp2ConnectionPool" });

const VirtualGatewayGrpcConnectionPool = Schema.Struct({
  MaxRequests: Schema.Int,
}).annotate({ identifier: "VirtualGatewayGrpcConnectionPool" });

const VirtualGatewayConnectionPool = Schema.Struct({
  HTTP: Schema.optionalKey(VirtualGatewayHttpConnectionPool),
  HTTP2: Schema.optionalKey(VirtualGatewayHttp2ConnectionPool),
  GRPC: Schema.optionalKey(VirtualGatewayGrpcConnectionPool),
}).annotate({ identifier: "VirtualGatewayConnectionPool" });

const VirtualGatewayHealthCheckPolicy = Schema.Struct({
  Path: Schema.optionalKey(Schema.String),
  UnhealthyThreshold: Schema.Int,
  Port: Schema.optionalKey(Schema.Int),
  HealthyThreshold: Schema.Int,
  TimeoutMillis: Schema.Int,
  Protocol: Schema.String,
  IntervalMillis: Schema.Int,
}).annotate({ identifier: "VirtualGatewayHealthCheckPolicy" });

const SubjectAlternativeNameMatchers = Schema.Struct({
  Exact: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SubjectAlternativeNameMatchers" });

const SubjectAlternativeNames = Schema.Struct({
  Match: SubjectAlternativeNameMatchers,
}).annotate({ identifier: "SubjectAlternativeNames" });

const VirtualGatewayTlsValidationContextFileTrust = Schema.Struct({
  CertificateChain: Schema.String,
}).annotate({ identifier: "VirtualGatewayTlsValidationContextFileTrust" });

const VirtualGatewayTlsValidationContextSdsTrust = Schema.Struct({
  SecretName: Schema.String,
}).annotate({ identifier: "VirtualGatewayTlsValidationContextSdsTrust" });

const VirtualGatewayListenerTlsValidationContextTrust = Schema.Struct({
  File: Schema.optionalKey(VirtualGatewayTlsValidationContextFileTrust),
  SDS: Schema.optionalKey(VirtualGatewayTlsValidationContextSdsTrust),
}).annotate({ identifier: "VirtualGatewayListenerTlsValidationContextTrust" });

const VirtualGatewayListenerTlsValidationContext = Schema.Struct({
  SubjectAlternativeNames: Schema.optionalKey(SubjectAlternativeNames),
  Trust: VirtualGatewayListenerTlsValidationContextTrust,
}).annotate({ identifier: "VirtualGatewayListenerTlsValidationContext" });

const VirtualGatewayListenerTlsSdsCertificate = Schema.Struct({
  SecretName: Schema.String,
}).annotate({ identifier: "VirtualGatewayListenerTlsSdsCertificate" });

const VirtualGatewayListenerTlsAcmCertificate = Schema.Struct({
  CertificateArn: Schema.String,
}).annotate({ identifier: "VirtualGatewayListenerTlsAcmCertificate" });

const VirtualGatewayListenerTlsFileCertificate = Schema.Struct({
  CertificateChain: Schema.String,
  PrivateKey: Schema.String,
}).annotate({ identifier: "VirtualGatewayListenerTlsFileCertificate" });

const VirtualGatewayListenerTlsCertificate = Schema.Struct({
  SDS: Schema.optionalKey(VirtualGatewayListenerTlsSdsCertificate),
  ACM: Schema.optionalKey(VirtualGatewayListenerTlsAcmCertificate),
  File: Schema.optionalKey(VirtualGatewayListenerTlsFileCertificate),
}).annotate({ identifier: "VirtualGatewayListenerTlsCertificate" });

const VirtualGatewayListenerTls = Schema.Struct({
  Validation: Schema.optionalKey(VirtualGatewayListenerTlsValidationContext),
  Mode: Schema.String,
  Certificate: VirtualGatewayListenerTlsCertificate,
}).annotate({ identifier: "VirtualGatewayListenerTls" });

const VirtualGatewayPortMapping = Schema.Struct({
  Protocol: Schema.String,
  Port: Schema.Int,
}).annotate({ identifier: "VirtualGatewayPortMapping" });

const VirtualGatewayListener = Schema.Struct({
  ConnectionPool: Schema.optionalKey(VirtualGatewayConnectionPool),
  HealthCheck: Schema.optionalKey(VirtualGatewayHealthCheckPolicy),
  TLS: Schema.optionalKey(VirtualGatewayListenerTls),
  PortMapping: VirtualGatewayPortMapping,
}).annotate({ identifier: "VirtualGatewayListener" });

const VirtualGatewayTlsValidationContextAcmTrust = Schema.Struct({
  CertificateAuthorityArns: Schema.Array(Schema.String),
}).annotate({ identifier: "VirtualGatewayTlsValidationContextAcmTrust" });

const VirtualGatewayTlsValidationContextTrust = Schema.Struct({
  SDS: Schema.optionalKey(VirtualGatewayTlsValidationContextSdsTrust),
  ACM: Schema.optionalKey(VirtualGatewayTlsValidationContextAcmTrust),
  File: Schema.optionalKey(VirtualGatewayTlsValidationContextFileTrust),
}).annotate({ identifier: "VirtualGatewayTlsValidationContextTrust" });

const VirtualGatewayTlsValidationContext = Schema.Struct({
  SubjectAlternativeNames: Schema.optionalKey(SubjectAlternativeNames),
  Trust: VirtualGatewayTlsValidationContextTrust,
}).annotate({ identifier: "VirtualGatewayTlsValidationContext" });

const VirtualGatewayClientTlsCertificate = Schema.Struct({
  File: Schema.optionalKey(VirtualGatewayListenerTlsFileCertificate),
  SDS: Schema.optionalKey(VirtualGatewayListenerTlsSdsCertificate),
}).annotate({ identifier: "VirtualGatewayClientTlsCertificate" });

const VirtualGatewayClientPolicyTls = Schema.Struct({
  Validation: VirtualGatewayTlsValidationContext,
  Ports: Schema.optionalKey(Schema.Array(Schema.Int)),
  Enforce: Schema.optionalKey(Schema.Boolean),
  Certificate: Schema.optionalKey(VirtualGatewayClientTlsCertificate),
}).annotate({ identifier: "VirtualGatewayClientPolicyTls" });

const VirtualGatewayClientPolicy = Schema.Struct({
  TLS: Schema.optionalKey(VirtualGatewayClientPolicyTls),
}).annotate({ identifier: "VirtualGatewayClientPolicy" });

const VirtualGatewayBackendDefaults = Schema.Struct({
  ClientPolicy: Schema.optionalKey(VirtualGatewayClientPolicy),
}).annotate({ identifier: "VirtualGatewayBackendDefaults" });

const VirtualGatewaySpec = Schema.Struct({
  Logging: Schema.optionalKey(VirtualGatewayLogging),
  Listeners: Schema.Array(VirtualGatewayListener),
  BackendDefaults: Schema.optionalKey(VirtualGatewayBackendDefaults),
}).annotate({ identifier: "VirtualGatewaySpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  VirtualGatewayName: Schema.optionalKey(Schema.String),
  MeshName: Schema.String,
  MeshOwner: Schema.optionalKey(Schema.String),
  Spec: VirtualGatewaySpec,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSVirtualGatewayProps = typeof AWSVirtualGatewayPropsSchema.Type;

export const AWSVirtualGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appmesh",
    resource: "virtualgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MeshName"], ["VirtualGatewayName"], ["MeshOwner"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVirtualGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVirtualGatewayResourceSchema,
);

export type AWSVirtualGatewayOutputs =
  typeof AWSVirtualGatewayOutputsSchema.Type;

export const AWSVirtualGatewayOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSVirtualGatewayRequest =
  typeof AWSVirtualGatewayRequestSchema.Type;

export const AWSVirtualGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSVirtualGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVirtualGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("virtualgateway"),
});

/**
 * The AWSVirtualGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVirtualGatewayResource<
  Props = AWSVirtualGatewayProps,
> extends ResourceDeclaration<
  typeof AWSVirtualGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVirtualGatewayOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSVirtualGatewayOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVirtualGatewayOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSVirtualGatewayOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVirtualGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVirtualGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVirtualGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVirtualGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVirtualGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVirtualGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVirtualGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVirtualGatewayResource(fields);
}

/**
 * The AWSVirtualGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVirtualGateway = Effect.fn("AWSVirtualGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVirtualGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVirtualGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVirtualGatewayResourceTypeSchema,
      {
        propsSchema: AWSVirtualGatewayPropsSchema,
        requestSchema: AWSVirtualGatewayRequestSchema,
        outputsSchema: AWSVirtualGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVirtualGatewayResource =
      createAWSVirtualGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
