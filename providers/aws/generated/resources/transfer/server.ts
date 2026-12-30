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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-f]{8,17}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*role\\/\\S+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^d-[0-9a-f]{10}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:[a-z-]+:lambda:.*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^w-([a-z0-9]{17})$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(|arn:.*role\\/\\S+)$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[\\x09-\\x0D\\x20-\\x7E]*$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^TransferSecurityPolicy-.+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^arn:\\S+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^s-([0-9a-f]{17})$", "u"),
);

const Domain = Schema.Literals(["S3", "EFS"]).annotate({
  identifier: "Domain",
});

const EndpointDetails = Schema.Struct({
  AddressAllocationIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  VpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(22),
      resourcePattern_1,
    ),
  ),
  VpcId: Schema.optionalKey(Schema.String),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11),
        Schema.isMaxCodePoints(20),
        resourcePattern_2,
      ),
    ),
  ),
}).annotate({ identifier: "EndpointDetails" });

const EndpointType = Schema.Literals([
  "PUBLIC",
  "VPC",
  "VPC_ENDPOINT",
]).annotate({ identifier: "EndpointType" });

const SftpAuthenticationMethods = Schema.Literals([
  "PASSWORD",
  "PUBLIC_KEY",
  "PUBLIC_KEY_OR_PASSWORD",
  "PUBLIC_KEY_AND_PASSWORD",
]).annotate({ identifier: "SftpAuthenticationMethods" });

const IdentityProviderDetails = Schema.Struct({
  Url: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(255))),
  InvocationRole: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  DirectoryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_4,
    ),
  ),
  Function: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(170),
      resourcePattern_5,
    ),
  ),
  SftpAuthenticationMethods: Schema.optionalKey(SftpAuthenticationMethods),
}).annotate({ identifier: "IdentityProviderDetails" });

const IdentityProviderType = Schema.Literals([
  "SERVICE_MANAGED",
  "API_GATEWAY",
  "AWS_DIRECTORY_SERVICE",
  "AWS_LAMBDA",
]).annotate({ identifier: "IdentityProviderType" });

const IpAddressType = Schema.Literals(["IPV4", "DUALSTACK"]).annotate({
  identifier: "IpAddressType",
});

const TlsSessionResumptionMode = Schema.Literals([
  "DISABLED",
  "ENABLED",
  "ENFORCED",
]).annotate({ identifier: "TlsSessionResumptionMode" });

const SetStatOption = Schema.Literals(["DEFAULT", "ENABLE_NO_OP"]).annotate({
  identifier: "SetStatOption",
});

const As2Transport = Schema.Literal("HTTP").annotate({
  identifier: "As2Transport",
});

const ProtocolDetails = Schema.Struct({
  PassiveIp: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(15)),
  ),
  TlsSessionResumptionMode: Schema.optionalKey(TlsSessionResumptionMode),
  SetStatOption: Schema.optionalKey(SetStatOption),
  As2Transports: Schema.optionalKey(
    Schema.Array(As2Transport).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "ProtocolDetails" });

const Protocol = Schema.Literals(["SFTP", "FTP", "FTPS", "AS2"]).annotate({
  identifier: "Protocol",
});

const DirectoryListingOptimization = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Indicates whether optimization to directory listing on S3 servers is used. Disabled by default for compatibility.",
  identifier: "DirectoryListingOptimization",
});

const S3StorageOptions = Schema.Struct({
  DirectoryListingOptimization: Schema.optionalKey(
    DirectoryListingOptimization,
  ),
}).annotate({ identifier: "S3StorageOptions" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const WorkflowDetail = Schema.Struct({
  WorkflowId: Schema.String.check(
    Schema.isMinCodePoints(19),
    Schema.isMaxCodePoints(19),
    resourcePattern_6,
  ),
  ExecutionRole: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
}).annotate({ identifier: "WorkflowDetail" });

const WorkflowDetails = Schema.Struct({
  OnUpload: Schema.optionalKey(
    Schema.Array(WorkflowDetail).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  OnPartialUpload: Schema.optionalKey(
    Schema.Array(WorkflowDetail).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "WorkflowDetails" });

const ResourceInputProperties = Schema.Struct({
  Certificate: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600)),
  ),
  Domain: Schema.optionalKey(Domain),
  EndpointDetails: Schema.optionalKey(EndpointDetails),
  EndpointType: Schema.optionalKey(EndpointType),
  IdentityProviderDetails: Schema.optionalKey(IdentityProviderDetails),
  IdentityProviderType: Schema.optionalKey(IdentityProviderType),
  IpAddressType: Schema.optionalKey(IpAddressType),
  LoggingRole: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_7),
  ),
  PostAuthenticationLoginBanner: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096), resourcePattern_8),
  ),
  PreAuthenticationLoginBanner: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096), resourcePattern_8),
  ),
  ProtocolDetails: Schema.optionalKey(ProtocolDetails),
  Protocols: Schema.optionalKey(
    Schema.Array(Protocol).check(Schema.isMinLength(1), Schema.isMaxLength(4)),
  ),
  S3StorageOptions: Schema.optionalKey(S3StorageOptions),
  SecurityPolicyName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100), resourcePattern_9),
  ),
  StructuredLogDestinations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(1600),
        resourcePattern_10,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  WorkflowDetails: Schema.optionalKey(WorkflowDetails),
});

const State = Schema.Literals([
  "OFFLINE",
  "ONLINE",
  "STARTING",
  "STOPPING",
  "START_FAILED",
  "STOP_FAILED",
]).annotate({ identifier: "State" });

export type AWSServerProps = typeof AWSServerPropsSchema.Type;

export const AWSServerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "transfer",
  resource: "server",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Domain"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSServerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServerResourceSchema,
);

export type AWSServerOutputs = typeof AWSServerOutputsSchema.Type;

export const AWSServerOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_10,
    ),
  ),
  As2ServiceManagedEgressIpAddresses: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_11)).annotate({
      description:
        "The list of egress IP addresses of this server. These IP addresses are only relevant for servers that use the AS2 protocol. They are used for sending asynchronous MDNs. These IP addresses are assigned automatically when you create an AS2 server. Additionally, if you update an existing server and add the AS2 protocol, static IP addresses are assigned as well.",
    }),
  ),
  ServerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(19),
      Schema.isMaxCodePoints(19),
      resourcePattern_12,
    ),
  ),
  State: Schema.optionalKey(State),
});

export type AWSServerRequest = typeof AWSServerRequestSchema.Type;

export const AWSServerRequestSchema = ResourceInputProperties;

/**
 * The AWSServerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("server"),
});

/**
 * The AWSServerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServerResource<
  Props = AWSServerProps,
> extends ResourceDeclaration<typeof AWSServerResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The As2ServiceManagedEgressIpAddresses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get As2ServiceManagedEgressIpAddresses() {
    return this.readOutput(
      "As2ServiceManagedEgressIpAddresses",
      Schema.requiredKey(
        AWSServerOutputsSchema.fields.As2ServiceManagedEgressIpAddresses,
      ),
    );
  }
  /**
   * The ServerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServerId() {
    return this.readOutput(
      "ServerId",
      Schema.requiredKey(AWSServerOutputsSchema.fields.ServerId),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSServerOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServerDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSServerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServerResource(fields);
}

/**
 * The AWSServer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServer = Effect.fn("AWSServer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServerResourceTypeSchema,
    {
      propsSchema: AWSServerPropsSchema,
      requestSchema: AWSServerRequestSchema,
      outputsSchema: AWSServerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServerResource = createAWSServerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
