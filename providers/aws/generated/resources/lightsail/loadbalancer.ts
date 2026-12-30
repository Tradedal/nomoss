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
  new globalThis.RegExp("\\w[\\w\\-]*\\w", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  LoadBalancerName: Schema.String.annotate({
    description: "The name of your load balancer.",
  }).check(resourcePattern_1),
  InstancePort: Schema.Number.annotate({
    description: "The instance port where you're creating your load balancer.",
  }).check(Schema.isInt()),
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address type for the load balancer. The possible values are ipv4 for IPv4 only, and dualstack for IPv4 and IPv6. The default value is dualstack.",
    }),
  ),
  AttachedInstances: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The names of the instances attached to the load balancer.",
      })
      .check(Schema.isUnique()),
  ),
  HealthCheckPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path you provided to perform the load balancer health check. If you didn\'t specify a health check path, Lightsail uses the root path of your website (e.g., "/").',
    }),
  ),
  SessionStickinessEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Configuration option to enable session stickiness.",
    }),
  ),
  SessionStickinessLBCookieDurationSeconds: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Configuration option to adjust session stickiness cookie duration parameter.",
    }),
  ),
  TlsPolicyName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the TLS policy to apply to the load balancer.",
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

export type AWSLoadBalancerProps = typeof AWSLoadBalancerPropsSchema.Type;

export const AWSLoadBalancerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lightsail",
    resource: "loadbalancer",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LoadBalancerName"], ["InstancePort"], ["IpAddressType"]],
    },
    primaryIdentifier: ["/properties/LoadBalancerName"],
  });

export const AWSLoadBalancerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLoadBalancerResourceSchema,
);

export type AWSLoadBalancerOutputs = typeof AWSLoadBalancerOutputsSchema.Type;

export const AWSLoadBalancerOutputsSchema = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(Schema.String),
  LoadBalancerName: Schema.String.annotate({
    description: "The name of your load balancer.",
  }).check(resourcePattern_1),
});

export type AWSLoadBalancerRequest = typeof AWSLoadBalancerRequestSchema.Type;

export const AWSLoadBalancerRequestSchema = ResourceInputProperties;

/**
 * The AWSLoadBalancerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoadBalancerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("loadbalancer"),
});

/**
 * The AWSLoadBalancerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoadBalancerResource<
  Props = AWSLoadBalancerProps,
> extends ResourceDeclaration<
  typeof AWSLoadBalancerResourceTypeSchema.Type,
  Props
> {
  /**
   * The LoadBalancerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerArn() {
    return this.readOutput(
      "LoadBalancerArn",
      Schema.requiredKey(AWSLoadBalancerOutputsSchema.fields.LoadBalancerArn),
    );
  }
  /**
   * The LoadBalancerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerName() {
    return this.readOutput(
      "LoadBalancerName",
      AWSLoadBalancerOutputsSchema.fields.LoadBalancerName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLoadBalancerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLoadBalancerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLoadBalancerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoadBalancerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLoadBalancerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoadBalancerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoadBalancerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoadBalancerResource(fields);
}

/**
 * The AWSLoadBalancer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoadBalancer = Effect.fn("AWSLoadBalancer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLoadBalancerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLoadBalancerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLoadBalancerResourceTypeSchema,
    {
      propsSchema: AWSLoadBalancerPropsSchema,
      requestSchema: AWSLoadBalancerRequestSchema,
      outputsSchema: AWSLoadBalancerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLoadBalancerResource = createAWSLoadBalancerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
