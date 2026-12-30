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
  new globalThis.RegExp("^(op-[a-f0-9]{17}|\\d{12}|ec2)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^sg-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^subnet-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^ipv4pool-coip-([0-9a-f]{17})$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[^:]+:s3-outposts:[a-zA-Z0-9\\-]+:\\d{12}:outpost\\/[^:]+\\/endpoint\\/[a-zA-Z0-9]{19}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{19}$", "u"),
);

const FailedReason = Schema.Struct({
  ErrorCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The failure code, if any, for a create or delete endpoint operation.",
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Additional error details describing the endpoint failure and recommended action.",
    }),
  ),
}).annotate({ identifier: "FailedReason" });

const ResourceInputProperties = Schema.Struct({
  OutpostId: Schema.String.annotate({
    description: "The id of the customer outpost on which the bucket resides.",
  }).check(resourcePattern_1),
  SecurityGroupId: Schema.String.annotate({
    description: "The ID of the security group to use with the endpoint.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  SubnetId: Schema.String.annotate({
    description:
      "The ID of the subnet in the selected VPC. The subnet must belong to the Outpost.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
  AccessType: Schema.optionalKey(
    Schema.Literals(["CustomerOwnedIp", "Private"]).annotate({
      description:
        "The type of access for the on-premise network connectivity for the Outpost endpoint. To access endpoint from an on-premises network, you must specify the access type and provide the customer owned Ipv4 pool.",
    }),
  ),
  CustomerOwnedIpv4Pool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the customer-owned IPv4 pool for the Endpoint. IP addresses will be allocated from this pool for the endpoint.",
    }).check(resourcePattern_4),
  ),
  FailedReason: Schema.optionalKey(FailedReason),
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
}).check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

const NetworkInterface = Schema.Struct({
  NetworkInterfaceId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
}).annotate({
  description: "The container for the network interface.",
  identifier: "NetworkInterface",
});

export type AWSEndpointProps = typeof AWSEndpointPropsSchema.Type;

export const AWSEndpointResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "s3outposts",
  resource: "endpoint",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["OutpostId"],
      ["SecurityGroupId"],
      ["SubnetId"],
      ["AccessType"],
      ["CustomerOwnedIpv4Pool"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEndpointResourceSchema,
);

export type AWSEndpointOutputs = typeof AWSEndpointOutputsSchema.Type;

export const AWSEndpointOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the endpoint.",
    }).check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(500),
      resourcePattern_6,
    ),
  ),
  CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description: "The VPC CIDR committed by this endpoint.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(20)),
  ),
  CreationTime: Schema.optionalKey(Iso8601UTC),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the endpoint." }).check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(500),
      resourcePattern_7,
    ),
  ),
  NetworkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterface)
      .annotate({ description: "The network interfaces of the endpoint." })
      .check(Schema.isUnique()),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "Available",
      "Pending",
      "Deleting",
      "Create_Failed",
      "Delete_Failed",
    ]),
  ),
});

export type AWSEndpointRequest = typeof AWSEndpointRequestSchema.Type;

export const AWSEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3outposts"),
  resource: Schema.tag("endpoint"),
});

/**
 * The AWSEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointResource<
  Props = AWSEndpointProps,
> extends ResourceDeclaration<
  typeof AWSEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CidrBlock getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CidrBlock() {
    return this.readOutput(
      "CidrBlock",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.CidrBlock),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The NetworkInterfaces getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaces() {
    return this.readOutput(
      "NetworkInterfaces",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.NetworkInterfaces),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointResource(fields);
}

/**
 * The AWSEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEndpointResourceTypeSchema,
    {
      propsSchema: AWSEndpointPropsSchema,
      requestSchema: AWSEndpointRequestSchema,
      outputsSchema: AWSEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEndpointResource = createAWSEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
