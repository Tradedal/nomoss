// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const SrtCallerDecryptionRequest = Schema.Struct({
  Algorithm: Schema.optionalKey(Schema.String),
  PassphraseSecretArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SrtCallerDecryptionRequest" });

const SrtCallerSourceRequest = Schema.Struct({
  SrtListenerPort: Schema.optionalKey(Schema.String),
  StreamId: Schema.optionalKey(Schema.String),
  MinimumLatency: Schema.optionalKey(Schema.Int),
  Decryption: Schema.optionalKey(SrtCallerDecryptionRequest),
  SrtListenerAddress: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SrtCallerSourceRequest" });

const SrtListenerDecryptionRequest = Schema.Struct({
  Algorithm: Schema.optionalKey(Schema.String),
  PassphraseSecretArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SrtListenerDecryptionRequest" });

const SrtListenerSettingsRequest = Schema.Struct({
  StreamId: Schema.optionalKey(Schema.String),
  MinimumLatency: Schema.optionalKey(Schema.Int),
  Decryption: Schema.optionalKey(SrtListenerDecryptionRequest),
}).annotate({ identifier: "SrtListenerSettingsRequest" });

const SrtSettingsRequest = Schema.Struct({
  SrtCallerSources: Schema.optionalKey(Schema.Array(SrtCallerSourceRequest)),
  SrtListenerSettings: Schema.optionalKey(SrtListenerSettingsRequest),
}).annotate({ identifier: "SrtSettingsRequest" });

const InputRequestDestinationRoute = Schema.Struct({
  Cidr: Schema.optionalKey(Schema.String),
  Gateway: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputRequestDestinationRoute" });

const InputDestinationRequest = Schema.Struct({
  StreamName: Schema.optionalKey(Schema.String),
  NetworkRoutes: Schema.optionalKey(Schema.Array(InputRequestDestinationRoute)),
  StaticIpAddress: Schema.optionalKey(Schema.String),
  Network: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputDestinationRequest" });

const ResourceInputItems = Schema.Array(InputDestinationRequest);

const InputVpcRequest = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "InputVpcRequest" });

const MediaConnectFlowRequest = Schema.Struct({
  FlowArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MediaConnectFlowRequest" });

const ResourceInputItems_1 = Schema.Array(MediaConnectFlowRequest);

const InputSourceRequest = Schema.Struct({
  PasswordParam: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
  Url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputSourceRequest" });

const ResourceInputItems_2 = Schema.Array(InputSourceRequest);

const RouterDestinationSettings = Schema.Struct({
  AvailabilityZoneName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RouterDestinationSettings" });

const RouterSettings = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
  Destinations: Schema.optionalKey(Schema.Array(RouterDestinationSettings)),
  EncryptionType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RouterSettings" });

const InputSdpLocation = Schema.Struct({
  MediaIndex: Schema.optionalKey(Schema.Int),
  SdpUrl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputSdpLocation" });

const Smpte2110ReceiverGroupSdpSettings = Schema.Struct({
  AudioSdps: Schema.optionalKey(Schema.Array(InputSdpLocation)),
  AncillarySdps: Schema.optionalKey(Schema.Array(InputSdpLocation)),
  VideoSdp: Schema.optionalKey(InputSdpLocation),
}).annotate({ identifier: "Smpte2110ReceiverGroupSdpSettings" });

const Smpte2110ReceiverGroup = Schema.Struct({
  SdpSettings: Schema.optionalKey(Smpte2110ReceiverGroupSdpSettings),
}).annotate({ identifier: "Smpte2110ReceiverGroup" });

const Smpte2110ReceiverGroupSettings = Schema.Struct({
  Smpte2110ReceiverGroups: Schema.optionalKey(
    Schema.Array(Smpte2110ReceiverGroup),
  ),
}).annotate({ identifier: "Smpte2110ReceiverGroupSettings" });

const ResourceInputItems_3 = Schema.Array(Schema.String);

const ResourceInputItems_4 = Schema.Array(Schema.String);

const MulticastSourceCreateRequest = Schema.Struct({
  Url: Schema.optionalKey(Schema.String),
  SourceIp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MulticastSourceCreateRequest" });

const MulticastSettingsCreateRequest = Schema.Struct({
  Sources: Schema.optionalKey(Schema.Array(MulticastSourceCreateRequest)),
}).annotate({ identifier: "MulticastSettingsCreateRequest" });

const InputDeviceSettings = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InputDeviceSettings" });

const ResourceInputItems_5 = Schema.Array(InputDeviceSettings);

export type AWSInputProps = typeof AWSInputPropsSchema.Type;

export const AWSInputResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "input",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Vpc"],
      ["Type"],
      ["RouterSettings"],
      ["InputNetworkLocation"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSInputPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SrtSettings: Schema.optionalKey(SrtSettingsRequest),
    InputNetworkLocation: Schema.optionalKey(Schema.String),
    Destinations: Schema.optionalKey(ResourceInputItems),
    Vpc: Schema.optionalKey(InputVpcRequest),
    MediaConnectFlows: Schema.optionalKey(ResourceInputItems_1),
    Sources: Schema.optionalKey(ResourceInputItems_2),
    RoleArn: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    RouterSettings: Schema.optionalKey(RouterSettings),
    Type: Schema.optionalKey(Schema.String),
    Smpte2110ReceiverGroupSettings: Schema.optionalKey(
      Smpte2110ReceiverGroupSettings,
    ),
    SdiSources: Schema.optionalKey(ResourceInputItems_3),
    InputSecurityGroups: Schema.optionalKey(ResourceInputItems_4),
    MulticastSettings: Schema.optionalKey(MulticastSettingsCreateRequest),
    InputDevices: Schema.optionalKey(ResourceInputItems_5),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSInputResourceSchema,
);

export type AWSInputOutputs = typeof AWSInputOutputsSchema.Type;

export const AWSInputOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSInputRequest = typeof AWSInputRequestSchema.Type;

export const AWSInputRequestSchema = Schema.Struct({
  SrtSettings: Schema.optionalKey(SrtSettingsRequest),
  InputNetworkLocation: Schema.optionalKey(Schema.String),
  Destinations: Schema.optionalKey(ResourceInputItems),
  Vpc: Schema.optionalKey(InputVpcRequest),
  MediaConnectFlows: Schema.optionalKey(ResourceInputItems_1),
  Sources: Schema.optionalKey(ResourceInputItems_2),
  RoleArn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  RouterSettings: Schema.optionalKey(RouterSettings),
  Type: Schema.optionalKey(Schema.String),
  Smpte2110ReceiverGroupSettings: Schema.optionalKey(
    Smpte2110ReceiverGroupSettings,
  ),
  SdiSources: Schema.optionalKey(ResourceInputItems_3),
  InputSecurityGroups: Schema.optionalKey(ResourceInputItems_4),
  MulticastSettings: Schema.optionalKey(MulticastSettingsCreateRequest),
  InputDevices: Schema.optionalKey(ResourceInputItems_5),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSInputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("input"),
});

/**
 * The AWSInputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInputResource<
  Props = AWSInputProps,
> extends ResourceDeclaration<typeof AWSInputResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSInputOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSInputOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInputOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSInputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInputDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSInputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInputResource(fields);
}

/**
 * The AWSInput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInput = Effect.fn("AWSInput")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInputProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInputPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSInputResourceTypeSchema, {
    propsSchema: AWSInputPropsSchema,
    requestSchema: AWSInputRequestSchema,
    outputsSchema: AWSInputOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSInputResource = createAWSInputDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
