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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "The tags for the global network." })
  .check(Schema.isUnique());

const CoreNetworkSegment = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of segment" }),
  ),
  EdgeLocations: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The Regions where the edges are located.",
      }),
    ),
  ),
  SharedSegments: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The shared segments of a core network.",
      }),
    ),
  ),
}).annotate({ identifier: "CoreNetworkSegment" });

const CoreNetworkNetworkFunctionGroup = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of network function group" }),
  ),
  EdgeLocations: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The Regions where the edges are located.",
      }),
    ),
  ),
  Segments: Schema.optionalKey(
    Schema.Struct({
      SendTo: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: "The send-to segments." }),
        ),
      ),
      SendVia: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: "The send-via segments." }),
        ),
      ),
    }),
  ),
}).annotate({ identifier: "CoreNetworkNetworkFunctionGroup" });

const CoreNetworkEdge = Schema.Struct({
  EdgeLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Region where a core network edge is located.",
    }),
  ),
  Asn: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The ASN of a core network edge.",
    }).check(Schema.isFinite()),
  ),
  InsideCidrBlocks: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "The inside IP addresses used for core network edges.",
      }),
    ),
  ),
}).annotate({ identifier: "CoreNetworkEdge" });

export type AWSCoreNetworkProps = typeof AWSCoreNetworkPropsSchema.Type;

export const AWSCoreNetworkResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "networkmanager",
    resource: "corenetwork",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GlobalNetworkId"]],
    },
    primaryIdentifier: ["/properties/CoreNetworkId"],
  },
);

export const AWSCoreNetworkPropsSchema = annotateResourceSchema(
  Schema.Struct({
    GlobalNetworkId: Schema.String.annotate({
      description:
        "The ID of the global network that your core network is a part of.",
    }),
    PolicyDocument: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "Live policy document for the core network, you must provide PolicyDocument in Json Format",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of core network",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSCoreNetworkResourceSchema,
);

export type AWSCoreNetworkOutputs = typeof AWSCoreNetworkOutputsSchema.Type;

export const AWSCoreNetworkOutputsSchema = Schema.Struct({
  OwnerAccount: Schema.optionalKey(
    Schema.String.annotate({ description: "Owner of the core network" }),
  ),
  CoreNetworkId: Schema.optionalKey(
    Schema.String.annotate({ description: "The Id of core network" }),
  ),
  CoreNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN (Amazon resource name) of core network",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The creation time of core network",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "The state of core network" }),
  ),
  Segments: Schema.optionalKey(
    Schema.Array(CoreNetworkSegment).annotate({
      description: "The segments within a core network.",
    }),
  ),
  NetworkFunctionGroups: Schema.optionalKey(
    Schema.Array(CoreNetworkNetworkFunctionGroup).annotate({
      description: "The network function groups within a core network.",
    }),
  ),
  Edges: Schema.optionalKey(
    Schema.Array(CoreNetworkEdge).annotate({
      description: "The edges within a core network.",
    }),
  ),
});

export type AWSCoreNetworkRequest = typeof AWSCoreNetworkRequestSchema.Type;

export const AWSCoreNetworkRequestSchema = Schema.Struct({
  GlobalNetworkId: Schema.String.annotate({
    description:
      "The ID of the global network that your core network is a part of.",
  }),
  PolicyDocument: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Live policy document for the core network, you must provide PolicyDocument in Json Format",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of core network" }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSCoreNetworkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCoreNetworkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("corenetwork"),
});

/**
 * The AWSCoreNetworkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCoreNetworkResource<
  Props = AWSCoreNetworkProps,
> extends ResourceDeclaration<
  typeof AWSCoreNetworkResourceTypeSchema.Type,
  Props
> {
  /**
   * The OwnerAccount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccount() {
    return this.readOutput(
      "OwnerAccount",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.OwnerAccount),
    );
  }
  /**
   * The CoreNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkId() {
    return this.readOutput(
      "CoreNetworkId",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.CoreNetworkId),
    );
  }
  /**
   * The CoreNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkArn() {
    return this.readOutput(
      "CoreNetworkArn",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.CoreNetworkArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.State),
    );
  }
  /**
   * The Segments getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Segments() {
    return this.readOutput(
      "Segments",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.Segments),
    );
  }
  /**
   * The NetworkFunctionGroups getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkFunctionGroups() {
    return this.readOutput(
      "NetworkFunctionGroups",
      Schema.requiredKey(
        AWSCoreNetworkOutputsSchema.fields.NetworkFunctionGroups,
      ),
    );
  }
  /**
   * The Edges getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Edges() {
    return this.readOutput(
      "Edges",
      Schema.requiredKey(AWSCoreNetworkOutputsSchema.fields.Edges),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCoreNetworkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCoreNetworkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCoreNetworkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCoreNetworkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCoreNetworkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCoreNetworkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCoreNetworkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCoreNetworkResource(fields);
}

/**
 * The AWSCoreNetwork function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCoreNetwork = Effect.fn("AWSCoreNetwork")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCoreNetworkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCoreNetworkPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCoreNetworkResourceTypeSchema,
    {
      propsSchema: AWSCoreNetworkPropsSchema,
      requestSchema: AWSCoreNetworkRequestSchema,
      outputsSchema: AWSCoreNetworkOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCoreNetworkResource = createAWSCoreNetworkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
