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
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9.:\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^subnet-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^((\\d{1,5}-\\d{1,5})|(\\d+))$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]([a-z0-9-]*[a-z0-9])?$", "u"),
);

const SelfManagedMode = Schema.Struct({
  ResourceConfigurationId: Schema.String.annotate({
    description: "The ARN of the Resource Configuration.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({
  description: "Configuration for a self-managed Private Connection.",
  identifier: "SelfManagedMode",
});

const ServiceManagedMode = Schema.Struct({
  HostAddress: Schema.String.annotate({
    description: "IP address or DNS name of the target resource.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  VpcId: Schema.String.annotate({
    description: "VPC to create the service-managed Resource Gateway in.",
  }).check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(50),
    resourcePattern_3,
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(15),
        Schema.isMaxCodePoints(24),
        resourcePattern_4,
      ),
    )
      .annotate({
        description:
          "Subnets that the service-managed Resource Gateway will span.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11),
        Schema.isMaxCodePoints(20),
        resourcePattern_5,
      ),
    )
      .annotate({
        description:
          "Security groups to attach to the service-managed Resource Gateway.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.Literals(["IPV4", "IPV6", "DUAL_STACK"]).annotate({
      description: "IP address type of the service-managed Resource Gateway.",
    }),
  ),
  Ipv4AddressesPerEni: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Number of IPv4 addresses in each ENI for the service-managed Resource Gateway.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(62),
    ),
  ),
  PortRanges: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6))
      .annotate({
        description:
          "TCP port ranges that a consumer can use to access the resource.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(11)),
  ),
  DnsResolution: Schema.optionalKey(
    Schema.Literals(["PUBLIC", "IN_VPC"]).annotate({
      description:
        "DNS resolution mode for the resource gateway. Defaults to PUBLIC when not set.",
    }),
  ),
}).annotate({
  description: "Configuration for a service-managed Private Connection.",
  identifier: "ServiceManagedMode",
});

const ConnectionConfiguration = Schema.Union(
  [
    Schema.Struct({ SelfManaged: SelfManagedMode }).annotate({
      title: "SelfManaged",
      description:
        "The connection configuration, either SelfManaged or ServiceManaged.",
    }),
    Schema.Struct({ ServiceManaged: ServiceManagedMode }).annotate({
      title: "ServiceManaged",
      description:
        "The connection configuration, either SelfManaged or ServiceManaged.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ConnectionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Unique name for this Private Connection within the account.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(30),
    resourcePattern_7,
  ),
  ConnectionConfiguration: ConnectionConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  Certificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "Certificate for the Private Connection.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32768)),
  ),
});

export type AWSPrivateConnectionProps =
  typeof AWSPrivateConnectionPropsSchema.Type;

export const AWSPrivateConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "devopsagent",
    resource: "privateconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["ConnectionConfiguration"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSPrivateConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPrivateConnectionResourceSchema,
);

export type AWSPrivateConnectionOutputs =
  typeof AWSPrivateConnectionOutputsSchema.Type;

export const AWSPrivateConnectionOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.Literals([
      "ACTIVE",
      "CREATE_IN_PROGRESS",
      "CREATE_FAILED",
      "DELETE_IN_PROGRESS",
      "DELETE_FAILED",
    ]).annotate({ description: "The status of the Private Connection." }),
  ),
  CertificateExpiryTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The expiry time of the certificate associated with the Private Connection.",
      format: "date-time",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Private Connection.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "Unique name for this Private Connection within the account.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(30),
    resourcePattern_7,
  ),
});

export type AWSPrivateConnectionRequest =
  typeof AWSPrivateConnectionRequestSchema.Type;

export const AWSPrivateConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSPrivateConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPrivateConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("devopsagent"),
  resource: Schema.tag("privateconnection"),
});

/**
 * The AWSPrivateConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPrivateConnectionResource<
  Props = AWSPrivateConnectionProps,
> extends ResourceDeclaration<
  typeof AWSPrivateConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSPrivateConnectionOutputsSchema.fields.Status),
    );
  }
  /**
   * The CertificateExpiryTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateExpiryTime() {
    return this.readOutput(
      "CertificateExpiryTime",
      Schema.requiredKey(
        AWSPrivateConnectionOutputsSchema.fields.CertificateExpiryTime,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPrivateConnectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSPrivateConnectionOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPrivateConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPrivateConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPrivateConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPrivateConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPrivateConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPrivateConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPrivateConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPrivateConnectionResource(fields);
}

/**
 * The AWSPrivateConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPrivateConnection = Effect.fn("AWSPrivateConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPrivateConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPrivateConnectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPrivateConnectionResourceTypeSchema,
      {
        propsSchema: AWSPrivateConnectionPropsSchema,
        requestSchema: AWSPrivateConnectionRequestSchema,
        outputsSchema: AWSPrivateConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPrivateConnectionResource =
      createAWSPrivateConnectionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
