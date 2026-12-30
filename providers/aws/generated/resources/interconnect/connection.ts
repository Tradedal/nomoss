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
    "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[-a-zA-Z0-9_ ]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\d+[MG]bps$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[-a-zA-Z0-9_@\\.]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^mcc-[a-z0-9]{8}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:interconnect:[^:]+:[0-9]{12}:connection\\/mcc-[a-z0-9]{8}$",
    "u",
  ),
);

const AttachPoint = Schema.Struct({
  DirectConnectGateway: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Direct Connect Gateway to attach to.",
    }).check(resourcePattern_1),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the resource to attach to.",
    }),
  ),
}).annotate({
  description:
    "The logical attachment point in your AWS network where the managed connection will be connected.",
  identifier: "AttachPoint",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the connection.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_2),
  ),
  Bandwidth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The bandwidth of the connection (e.g., 50Mbps, 1Gbps). Required when creating a connection through AWS.",
    }).check(resourcePattern_3),
  ),
  AttachPoint: AttachPoint,
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment for the connection. Required when creating a connection through AWS. Mutually exclusive with ActivationKey.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
  RemoteOwnerAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Deprecated. Use RemoteAccount instead. The account ID of the remote owner. Required when creating a connection through AWS.",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_4),
  ),
  RemoteAccount: Schema.optionalKey(
    Schema.Struct({
      Identifier: Schema.String.annotate({
        description: "The identifier of the remote account.",
      }).check(Schema.isMaxCodePoints(255), resourcePattern_4),
    }).annotate({
      description:
        "The remote account identifier for the connection. Required when creating a connection through AWS. Replaces RemoteOwnerAccount.",
    }),
  ),
  ActivationKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The activation key for accepting a connection proposal from a partner CSP. Mutually exclusive with EnvironmentId.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const Provider = Schema.Struct({
  CloudServiceProvider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the cloud service provider.",
    }).check(Schema.isMaxCodePoints(32)),
  ),
  LastMileProvider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the last mile provider.",
    }).check(Schema.isMaxCodePoints(32)),
  ),
}).annotate({
  description: "The partner cloud service provider.",
  identifier: "Provider",
});

export type AWSConnectionProps = typeof AWSConnectionPropsSchema.Type;

export const AWSConnectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "interconnect",
  resource: "connection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AttachPoint"],
      ["EnvironmentId"],
      ["ActivationKey"],
      ["RemoteAccount"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectionResourceSchema,
);

export type AWSConnectionOutputs = typeof AWSConnectionOutputsSchema.Type;

export const AWSConnectionOutputsSchema = Schema.Struct({
  ConnectionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the connection.",
    }).check(resourcePattern_5),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the connection.",
    }).check(resourcePattern_6),
  ),
  Provider: Schema.optionalKey(Provider),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of managed connection.",
    }).check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(32)),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "available",
      "requested",
      "pending",
      "down",
      "deleting",
      "deleted",
      "failed",
    ]).annotate({ description: "The current state of the connection." }),
  ),
  SharedId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The shared identifier for the connection pairing.",
    }).check(resourcePattern_1),
  ),
  OwnerAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS account ID of the connection owner.",
    }),
  ),
  BillingTier: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The billing tier for the connection.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(8),
    ),
  ),
});

export type AWSConnectionRequest = typeof AWSConnectionRequestSchema.Type;

export const AWSConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("interconnect"),
  resource: Schema.tag("connection"),
});

/**
 * The AWSConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionResource<
  Props = AWSConnectionProps,
> extends ResourceDeclaration<
  typeof AWSConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionId() {
    return this.readOutput(
      "ConnectionId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ConnectionId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Provider getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Provider() {
    return this.readOutput(
      "Provider",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Provider),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Type),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.State),
    );
  }
  /**
   * The SharedId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SharedId() {
    return this.readOutput(
      "SharedId",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.SharedId),
    );
  }
  /**
   * The OwnerAccount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccount() {
    return this.readOutput(
      "OwnerAccount",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.OwnerAccount),
    );
  }
  /**
   * The BillingTier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingTier() {
    return this.readOutput(
      "BillingTier",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.BillingTier),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionResource(fields);
}

/**
 * The AWSConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectionResourceTypeSchema,
    {
      propsSchema: AWSConnectionPropsSchema,
      requestSchema: AWSConnectionRequestSchema,
      outputsSchema: AWSConnectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectionResource = createAWSConnectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
