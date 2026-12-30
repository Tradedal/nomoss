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
  new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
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

const SecurityDetails = Schema.Struct({
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  RoleArn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "SecurityDetails" });

const SocketAddress = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SocketAddress" });

const DataflowEndpoint = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  Address: Schema.optionalKey(SocketAddress),
  Mtu: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DataflowEndpoint" });

const ConnectionDetails = Schema.Struct({
  SocketAddress: Schema.optionalKey(SocketAddress),
  Mtu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Egress address of AgentEndpoint with an optional mtu.",
  identifier: "ConnectionDetails",
});

const IntegerRange = Schema.Struct({
  Minimum: Schema.optionalKey(
    Schema.Number.annotate({ description: "A minimum value." }).check(
      Schema.isInt(),
    ),
  ),
  Maximum: Schema.optionalKey(
    Schema.Number.annotate({ description: "A maximum value." }).check(
      Schema.isInt(),
    ),
  ),
}).annotate({
  description: "An integer range that has a minimum and maximum value.",
  identifier: "IntegerRange",
});

const RangedSocketAddress = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "IPv4 socket address." }),
  ),
  PortRange: Schema.optionalKey(IntegerRange),
}).annotate({
  description: "A socket address with a port range.",
  identifier: "RangedSocketAddress",
});

const RangedConnectionDetails = Schema.Struct({
  SocketAddress: Schema.optionalKey(RangedSocketAddress),
  Mtu: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Ingress address of AgentEndpoint with a port range and an optional mtu.",
  identifier: "RangedConnectionDetails",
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

const AwsGroundStationAgentEndpoint = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  EgressAddress: Schema.optionalKey(ConnectionDetails),
  IngressAddress: Schema.optionalKey(RangedConnectionDetails),
  AgentStatus: Schema.optionalKey(AgentStatus),
  AuditResults: Schema.optionalKey(AuditResults),
}).annotate({
  description: "Information about AwsGroundStationAgentEndpoint.",
  identifier: "AwsGroundStationAgentEndpoint",
});

const EndpointDetails = Schema.Union(
  [
    Schema.Struct({
      SecurityDetails: SecurityDetails,
      Endpoint: DataflowEndpoint,
      AwsGroundStationAgentEndpoint: Schema.optionalKey(
        AwsGroundStationAgentEndpoint,
      ),
    }),
    Schema.Struct({
      SecurityDetails: Schema.optionalKey(SecurityDetails),
      Endpoint: Schema.optionalKey(DataflowEndpoint),
      AwsGroundStationAgentEndpoint: AwsGroundStationAgentEndpoint,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EndpointDetails" });

const Tag = Schema.Struct({
  Key: Schema.String.check(resourcePattern_3),
  Value: Schema.String.check(resourcePattern_4),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  EndpointDetails: Schema.Array(EndpointDetails).check(Schema.isMinLength(1)),
  ContactPrePassDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a PREPASS state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the PREPASS state.",
    }).check(Schema.isInt()),
  ),
  ContactPostPassDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a POSTPASS state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the POSTPASS state.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSDataflowEndpointGroupProps =
  typeof AWSDataflowEndpointGroupPropsSchema.Type;

export const AWSDataflowEndpointGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "groundstation",
    resource: "dataflowendpointgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["EndpointDetails"],
        ["ContactPrePassDurationSeconds"],
        ["ContactPostPassDurationSeconds"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDataflowEndpointGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataflowEndpointGroupResourceSchema,
);

export type AWSDataflowEndpointGroupOutputs =
  typeof AWSDataflowEndpointGroupOutputsSchema.Type;

export const AWSDataflowEndpointGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
});

export type AWSDataflowEndpointGroupRequest =
  typeof AWSDataflowEndpointGroupRequestSchema.Type;

export const AWSDataflowEndpointGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSDataflowEndpointGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataflowEndpointGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("groundstation"),
  resource: Schema.tag("dataflowendpointgroup"),
});

/**
 * The AWSDataflowEndpointGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataflowEndpointGroupResource<
  Props = AWSDataflowEndpointGroupProps,
> extends ResourceDeclaration<
  typeof AWSDataflowEndpointGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDataflowEndpointGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataflowEndpointGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDataflowEndpointGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataflowEndpointGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataflowEndpointGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataflowEndpointGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataflowEndpointGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataflowEndpointGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataflowEndpointGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataflowEndpointGroupResource(fields);
}

/**
 * The AWSDataflowEndpointGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataflowEndpointGroup = Effect.fn("AWSDataflowEndpointGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataflowEndpointGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDataflowEndpointGroupPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataflowEndpointGroupResourceTypeSchema,
      {
        propsSchema: AWSDataflowEndpointGroupPropsSchema,
        requestSchema: AWSDataflowEndpointGroupRequestSchema,
        outputsSchema: AWSDataflowEndpointGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataflowEndpointGroupResource =
      createAWSDataflowEndpointGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
