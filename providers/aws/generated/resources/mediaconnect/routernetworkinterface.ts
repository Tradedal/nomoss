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
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:routerNetworkInterface:[a-z0-9]{12}$",
    "u",
  ),
);

const PublicRouterNetworkInterfaceRule = Schema.Struct({
  Cidr: Schema.String.annotate({
    description:
      "The CIDR block that is allowed to access the public router network interface.",
  }),
}).annotate({
  description:
    "A rule that allows a specific CIDR block to access the public router network interface.",
  identifier: "PublicRouterNetworkInterfaceRule",
});

const PublicRouterNetworkInterfaceConfiguration = Schema.Struct({
  AllowRules: Schema.Array(PublicRouterNetworkInterfaceRule)
    .annotate({
      description:
        "The list of allowed CIDR blocks for the public router network interface.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
}).annotate({
  description:
    "The configuration settings for a public router network interface, including the list of allowed CIDR blocks.",
  identifier: "PublicRouterNetworkInterfaceConfiguration",
});

const VpcRouterNetworkInterfaceConfiguration = Schema.Struct({
  SecurityGroupIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The IDs of the security groups to associate with the router network interface within the VPC.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  SubnetId: Schema.String.annotate({
    description:
      "The ID of the subnet within the VPC to associate the router network interface with.",
  }),
}).annotate({
  description:
    "The configuration settings for a router network interface within a VPC, including the security group IDs and subnet ID.",
  identifier: "VpcRouterNetworkInterfaceConfiguration",
});

const RouterNetworkInterfaceConfiguration = Schema.Union(
  [
    Schema.Struct({
      Public: PublicRouterNetworkInterfaceConfiguration,
    }).annotate({ title: "Public" }),
    Schema.Struct({ Vpc: VpcRouterNetworkInterfaceConfiguration }).annotate({
      title: "Vpc",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The configuration settings for a router network interface.",
  identifier: "RouterNetworkInterfaceConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Configuration: RouterNetworkInterfaceConfiguration,
  Name: Schema.String.annotate({
    description: "The name of the router network interface.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Region for the router network interface. Defaults to the current region if not specified.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Key-value pairs that can be used to tag and organize this router network interface.",
    }),
  ),
});

const RouterNetworkInterfaceType = Schema.Literals(["PUBLIC", "VPC"]).annotate({
  identifier: "RouterNetworkInterfaceType",
});

const RouterNetworkInterfaceState = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETING",
  "ERROR",
  "RECOVERING",
]).annotate({ identifier: "RouterNetworkInterfaceState" });

export type AWSRouterNetworkInterfaceProps =
  typeof AWSRouterNetworkInterfacePropsSchema.Type;

export const AWSRouterNetworkInterfaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediaconnect",
    resource: "routernetworkinterface",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RegionName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRouterNetworkInterfacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouterNetworkInterfaceResourceSchema,
);

export type AWSRouterNetworkInterfaceOutputs =
  typeof AWSRouterNetworkInterfaceOutputsSchema.Type;

export const AWSRouterNetworkInterfaceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  AssociatedInputCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of router inputs associated with the network interface.",
    }).check(Schema.isInt()),
  ),
  AssociatedOutputCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of router outputs associated with the network interface.",
    }).check(Schema.isInt()),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the router network interface was created.",
      format: "date-time",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the router network interface.",
    }),
  ),
  NetworkInterfaceType: Schema.optionalKey(RouterNetworkInterfaceType),
  State: Schema.optionalKey(RouterNetworkInterfaceState),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the router network interface was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSRouterNetworkInterfaceRequest =
  typeof AWSRouterNetworkInterfaceRequestSchema.Type;

export const AWSRouterNetworkInterfaceRequestSchema = ResourceInputProperties;

/**
 * The AWSRouterNetworkInterfaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouterNetworkInterfaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("routernetworkinterface"),
});

/**
 * The AWSRouterNetworkInterfaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouterNetworkInterfaceResource<
  Props = AWSRouterNetworkInterfaceProps,
> extends ResourceDeclaration<
  typeof AWSRouterNetworkInterfaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouterNetworkInterfaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AssociatedInputCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedInputCount() {
    return this.readOutput(
      "AssociatedInputCount",
      Schema.requiredKey(
        AWSRouterNetworkInterfaceOutputsSchema.fields.AssociatedInputCount,
      ),
    );
  }
  /**
   * The AssociatedOutputCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedOutputCount() {
    return this.readOutput(
      "AssociatedOutputCount",
      Schema.requiredKey(
        AWSRouterNetworkInterfaceOutputsSchema.fields.AssociatedOutputCount,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSRouterNetworkInterfaceOutputsSchema.fields.CreatedAt,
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
      Schema.requiredKey(AWSRouterNetworkInterfaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The NetworkInterfaceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceType() {
    return this.readOutput(
      "NetworkInterfaceType",
      Schema.requiredKey(
        AWSRouterNetworkInterfaceOutputsSchema.fields.NetworkInterfaceType,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSRouterNetworkInterfaceOutputsSchema.fields.State),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSRouterNetworkInterfaceOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRouterNetworkInterfaceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRouterNetworkInterfaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRouterNetworkInterfaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouterNetworkInterfaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouterNetworkInterfaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouterNetworkInterfaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouterNetworkInterfaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouterNetworkInterfaceResource(fields);
}

/**
 * The AWSRouterNetworkInterface function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouterNetworkInterface = Effect.fn("AWSRouterNetworkInterface")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouterNetworkInterfaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSRouterNetworkInterfacePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouterNetworkInterfaceResourceTypeSchema,
      {
        propsSchema: AWSRouterNetworkInterfacePropsSchema,
        requestSchema: AWSRouterNetworkInterfaceRequestSchema,
        outputsSchema: AWSRouterNetworkInterfaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouterNetworkInterfaceResource =
      createAWSRouterNetworkInterfaceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
