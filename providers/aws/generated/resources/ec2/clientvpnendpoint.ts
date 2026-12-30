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

const ClientConnectOptions = Schema.Struct({
  Enabled: Schema.Boolean,
  LambdaFunctionArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ClientConnectOptions" });

const ClientRouteEnforcementOptions = Schema.Struct({
  Enforced: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ClientRouteEnforcementOptions" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const TagSpecification = Schema.Struct({
  ResourceType: Schema.String,
  Tags: Schema.Array(Tag),
}).annotate({ identifier: "TagSpecification" });

const CertificateAuthenticationRequest = Schema.Struct({
  ClientRootCertificateChainArn: Schema.String,
}).annotate({ identifier: "CertificateAuthenticationRequest" });

const DirectoryServiceAuthenticationRequest = Schema.Struct({
  DirectoryId: Schema.String,
}).annotate({ identifier: "DirectoryServiceAuthenticationRequest" });

const FederatedAuthenticationRequest = Schema.Struct({
  SAMLProviderArn: Schema.String,
  SelfServiceSAMLProviderArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FederatedAuthenticationRequest" });

const ClientAuthenticationRequest = Schema.Struct({
  MutualAuthentication: Schema.optionalKey(CertificateAuthenticationRequest),
  Type: Schema.String,
  ActiveDirectory: Schema.optionalKey(DirectoryServiceAuthenticationRequest),
  FederatedAuthentication: Schema.optionalKey(FederatedAuthenticationRequest),
}).annotate({ identifier: "ClientAuthenticationRequest" });

const ConnectionLogOptions = Schema.Struct({
  Enabled: Schema.Boolean,
  CloudwatchLogGroup: Schema.optionalKey(Schema.String),
  CloudwatchLogStream: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ConnectionLogOptions" });

const ClientLoginBannerOptions = Schema.Struct({
  Enabled: Schema.Boolean,
  BannerText: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ClientLoginBannerOptions" });

const TransitGatewayConfiguration = Schema.Struct({
  TransitGatewayId: Schema.String,
  AvailabilityZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "TransitGatewayConfiguration" });

const ResourceInputProperties = Schema.Struct({
  ClientCidrBlock: Schema.optionalKey(Schema.String),
  ClientConnectOptions: Schema.optionalKey(ClientConnectOptions),
  Description: Schema.optionalKey(Schema.String),
  ClientRouteEnforcementOptions: Schema.optionalKey(
    ClientRouteEnforcementOptions,
  ),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  AuthenticationOptions: Schema.Array(ClientAuthenticationRequest),
  ServerCertificateArn: Schema.String,
  SessionTimeoutHours: Schema.optionalKey(Schema.Int),
  DnsServers: Schema.optionalKey(Schema.Array(Schema.String)),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  DisconnectOnSessionTimeout: Schema.optionalKey(Schema.Boolean),
  ConnectionLogOptions: ConnectionLogOptions,
  SplitTunnel: Schema.optionalKey(Schema.Boolean),
  TrafficIpAddressType: Schema.optionalKey(Schema.String),
  ClientLoginBannerOptions: Schema.optionalKey(ClientLoginBannerOptions),
  VpcId: Schema.optionalKey(Schema.String),
  SelfServicePortal: Schema.optionalKey(Schema.String),
  TransitGatewayConfiguration: Schema.optionalKey(TransitGatewayConfiguration),
  TransportProtocol: Schema.optionalKey(Schema.String),
  EndpointIpAddressType: Schema.optionalKey(Schema.String),
  VpnPort: Schema.optionalKey(Schema.Int),
});

export type AWSClientVpnEndpointProps =
  typeof AWSClientVpnEndpointPropsSchema.Type;

export const AWSClientVpnEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "clientvpnendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TransportProtocol"],
        ["ClientCidrBlock"],
        ["TagSpecifications"],
        ["AuthenticationOptions"],
        ["TransitGatewayConfiguration"],
        ["EndpointIpAddressType"],
        ["TrafficIpAddressType"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSClientVpnEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClientVpnEndpointResourceSchema,
);

export type AWSClientVpnEndpointOutputs =
  typeof AWSClientVpnEndpointOutputsSchema.Type;

export const AWSClientVpnEndpointOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClientVpnEndpointRequest =
  typeof AWSClientVpnEndpointRequestSchema.Type;

export const AWSClientVpnEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSClientVpnEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClientVpnEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("clientvpnendpoint"),
});

/**
 * The AWSClientVpnEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClientVpnEndpointResource<
  Props = AWSClientVpnEndpointProps,
> extends ResourceDeclaration<
  typeof AWSClientVpnEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClientVpnEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClientVpnEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSClientVpnEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClientVpnEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClientVpnEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClientVpnEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClientVpnEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClientVpnEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClientVpnEndpointResource(fields);
}

/**
 * The AWSClientVpnEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClientVpnEndpoint = Effect.fn("AWSClientVpnEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClientVpnEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSClientVpnEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClientVpnEndpointResourceTypeSchema,
      {
        propsSchema: AWSClientVpnEndpointPropsSchema,
        requestSchema: AWSClientVpnEndpointRequestSchema,
        outputsSchema: AWSClientVpnEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClientVpnEndpointResource =
      createAWSClientVpnEndpointDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
