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
  new globalThis.RegExp("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9_:-]{1,256}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9\\+\\-=._:/@]{1,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[ a-zA-Z0-9\\+\\-=._:/@]{1,256}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
);

const SocketAddress = Schema.Struct({
  Name: Schema.String.annotate({ description: "IPv4 socket address." }),
  Port: Schema.Number.annotate({
    description: "Port of a socket address.",
  }).check(Schema.isInt()),
}).annotate({ identifier: "SocketAddress" });

const ConnectionDetails = Schema.Struct({
  SocketAddress: SocketAddress,
  Mtu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1400),
      Schema.isLessThanOrEqualTo(1500),
    ),
  ),
}).annotate({
  description:
    "Socket address of an uplink or downlink agent endpoint with an optional mtu.",
  identifier: "ConnectionDetails",
});

const IntegerRange = Schema.Struct({
  Minimum: Schema.Number.annotate({ description: "A minimum value." }).check(
    Schema.isInt(),
  ),
  Maximum: Schema.Number.annotate({ description: "A maximum value." }).check(
    Schema.isInt(),
  ),
}).annotate({
  description: "An integer range that has a minimum and maximum value.",
  identifier: "IntegerRange",
});

const RangedSocketAddress = Schema.Struct({
  Name: Schema.String.annotate({ description: "IPv4 socket address." }).check(
    resourcePattern_1,
  ),
  PortRange: IntegerRange,
}).annotate({
  description: "A socket address with a port range.",
  identifier: "RangedSocketAddress",
});

const RangedConnectionDetails = Schema.Struct({
  SocketAddress: RangedSocketAddress,
  Mtu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1400),
      Schema.isLessThanOrEqualTo(1500),
    ),
  ),
}).annotate({
  description:
    "Socket address of an uplink or downlink agent endpoint with a port range and an optional mtu.",
  identifier: "RangedConnectionDetails",
});

const UplinkConnectionDetails = Schema.Struct({
  IngressAddressAndPort: ConnectionDetails,
  AgentIpAndPortAddress: RangedConnectionDetails,
}).annotate({
  description:
    "Connection details for uplink, from ground station to agent, and customer to agent",
  identifier: "UplinkConnectionDetails",
});

const UplinkDataflowDetails = Schema.Union(
  [
    Schema.Struct({ AgentConnectionDetails: UplinkConnectionDetails }).annotate(
      { description: "Dataflow details for uplink" },
    ),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "UplinkDataflowDetails" });

const UplinkAwsGroundStationAgentEndpoint = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  DataflowDetails: UplinkDataflowDetails,
}).annotate({
  description:
    "Information about UplinkAwsGroundStationAgentEndpoint used for create",
  identifier: "UplinkAwsGroundStationAgentEndpoint",
});

const DownlinkConnectionDetails = Schema.Struct({
  EgressAddressAndPort: ConnectionDetails,
  AgentIpAndPortAddress: RangedConnectionDetails,
}).annotate({
  description:
    "Connection details for downlink, from ground station to agent, and customer to agent",
  identifier: "DownlinkConnectionDetails",
});

const DownlinkDataflowDetails = Schema.Union(
  [
    Schema.Struct({
      AgentConnectionDetails: DownlinkConnectionDetails,
    }).annotate({ description: "Dataflow details for downlink" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DownlinkDataflowDetails" });

const DownlinkAwsGroundStationAgentEndpoint = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  DataflowDetails: DownlinkDataflowDetails,
}).annotate({
  description:
    "Information about DownlinkAwsGroundStationAgentEndpoint used for create",
  identifier: "DownlinkAwsGroundStationAgentEndpoint",
});

const CreateEndpointDetails = Schema.Union(
  [
    Schema.Struct({
      UplinkAwsGroundStationAgentEndpoint: UplinkAwsGroundStationAgentEndpoint,
      DownlinkAwsGroundStationAgentEndpoint: Schema.optionalKey(
        DownlinkAwsGroundStationAgentEndpoint,
      ),
    }),
    Schema.Struct({
      UplinkAwsGroundStationAgentEndpoint: Schema.optionalKey(
        UplinkAwsGroundStationAgentEndpoint,
      ),
      DownlinkAwsGroundStationAgentEndpoint:
        DownlinkAwsGroundStationAgentEndpoint,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CreateEndpointDetails" });

const Tag = Schema.Struct({
  Key: Schema.String.check(resourcePattern_3),
  Value: Schema.String.check(resourcePattern_4),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Endpoints: Schema.optionalKey(
    Schema.Array(CreateEndpointDetails).check(Schema.isMinLength(1)),
  ),
  ContactPrePassDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a PREPASS state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the PREPASS state.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(30),
      Schema.isLessThanOrEqualTo(480),
    ),
  ),
  ContactPostPassDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a POSTPASS state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the POSTPASS state.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(30),
      Schema.isLessThanOrEqualTo(480),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

const AgentStatus = Schema.Literals([
  "SUCCESS",
  "FAILED",
  "ACTIVE",
  "INACTIVE",
]).annotate({
  description: "The status of AgentEndpoint.",
  identifier: "AgentStatus",
});

const AuditResults = Schema.Literals(["HEALTHY", "UNHEALTHY"]).annotate({
  description: "The results of the audit.",
  identifier: "AuditResults",
});

const UplinkAwsGroundStationAgentEndpointDetails = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  DataflowDetails: UplinkDataflowDetails,
  AgentStatus: Schema.optionalKey(AgentStatus),
  AuditResults: Schema.optionalKey(AuditResults),
}).annotate({
  description: "Information about UplinkAwsGroundStationAgentEndpoint",
  identifier: "UplinkAwsGroundStationAgentEndpointDetails",
});

const DownlinkAwsGroundStationAgentEndpointDetails = Schema.Struct({
  Name: Schema.String.check(resourcePattern_2),
  DataflowDetails: DownlinkDataflowDetails,
  AgentStatus: Schema.optionalKey(AgentStatus),
  AuditResults: Schema.optionalKey(AuditResults),
}).annotate({
  description: "Information about DownlinkAwsGroundStationAgentEndpoint",
  identifier: "DownlinkAwsGroundStationAgentEndpointDetails",
});

const EndpointDetails = Schema.Union(
  [
    Schema.Struct({
      UplinkAwsGroundStationAgentEndpoint:
        UplinkAwsGroundStationAgentEndpointDetails,
      DownlinkAwsGroundStationAgentEndpoint: Schema.optionalKey(
        DownlinkAwsGroundStationAgentEndpointDetails,
      ),
    }),
    Schema.Struct({
      UplinkAwsGroundStationAgentEndpoint: Schema.optionalKey(
        UplinkAwsGroundStationAgentEndpointDetails,
      ),
      DownlinkAwsGroundStationAgentEndpoint:
        DownlinkAwsGroundStationAgentEndpointDetails,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EndpointDetails" });

export type AWSDataflowEndpointGroupV2Props =
  typeof AWSDataflowEndpointGroupV2PropsSchema.Type;

export const AWSDataflowEndpointGroupV2ResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "groundstation",
    resource: "dataflowendpointgroupv2",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Endpoints"],
        ["ContactPrePassDurationSeconds"],
        ["ContactPostPassDurationSeconds"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDataflowEndpointGroupV2PropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataflowEndpointGroupV2ResourceSchema,
);

export type AWSDataflowEndpointGroupV2Outputs =
  typeof AWSDataflowEndpointGroupV2OutputsSchema.Type;

export const AWSDataflowEndpointGroupV2OutputsSchema = Schema.Struct({
  EndpointDetails: Schema.optionalKey(
    Schema.Array(EndpointDetails).check(Schema.isMinLength(1)),
  ),
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
});

export type AWSDataflowEndpointGroupV2Request =
  typeof AWSDataflowEndpointGroupV2RequestSchema.Type;

export const AWSDataflowEndpointGroupV2RequestSchema = ResourceInputProperties;

/**
 * The AWSDataflowEndpointGroupV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataflowEndpointGroupV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("groundstation"),
  resource: Schema.tag("dataflowendpointgroupv2"),
});

/**
 * The AWSDataflowEndpointGroupV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataflowEndpointGroupV2Resource<
  Props = AWSDataflowEndpointGroupV2Props,
> extends ResourceDeclaration<
  typeof AWSDataflowEndpointGroupV2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The EndpointDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointDetails() {
    return this.readOutput(
      "EndpointDetails",
      Schema.requiredKey(
        AWSDataflowEndpointGroupV2OutputsSchema.fields.EndpointDetails,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDataflowEndpointGroupV2OutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataflowEndpointGroupV2OutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDataflowEndpointGroupV2OutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataflowEndpointGroupV2OutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataflowEndpointGroupV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataflowEndpointGroupV2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataflowEndpointGroupV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataflowEndpointGroupV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataflowEndpointGroupV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataflowEndpointGroupV2Resource(fields);
}

/**
 * The AWSDataflowEndpointGroupV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataflowEndpointGroupV2 = Effect.fn(
  "AWSDataflowEndpointGroupV2",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataflowEndpointGroupV2Props;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDataflowEndpointGroupV2PropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataflowEndpointGroupV2ResourceTypeSchema,
    {
      propsSchema: AWSDataflowEndpointGroupV2PropsSchema,
      requestSchema: AWSDataflowEndpointGroupV2RequestSchema,
      outputsSchema: AWSDataflowEndpointGroupV2OutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataflowEndpointGroupV2Resource =
    createAWSDataflowEndpointGroupV2Declaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
