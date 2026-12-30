// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(Schema.String);

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "The tags to add to the VPC endpoint service.",
});

const IpAddressType = Schema.Literals(["ipv4", "ipv6"]).annotate({
  identifier: "IpAddressType",
});

const ResourceInputItems_2 = Schema.Array(IpAddressType).annotate({
  description:
    "Specify which Ip Address types are supported for VPC endpoint service.",
});

const ResourceInputItems_3 = Schema.Array(Schema.String)
  .annotate({
    description:
      "The Regions from which service consumers can access the service.",
  })
  .check(Schema.isUnique());

export type AWSVPCEndpointServiceProps =
  typeof AWSVPCEndpointServicePropsSchema.Type;

export const AWSVPCEndpointServiceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcendpointservice",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ServiceId"],
  });

export const AWSVPCEndpointServicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    NetworkLoadBalancerArns: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("elasticloadbalancingv2"),
                resource: Schema.Literal("loadbalancer"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["LoadBalancerArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ),
    ),
    ContributorInsightsEnabled: Schema.optionalKey(Schema.Boolean),
    PayerResponsibility: Schema.optionalKey(Schema.String),
    AcceptanceRequired: Schema.optionalKey(Schema.Boolean),
    GatewayLoadBalancerArns: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    SupportedIpAddressTypes: Schema.optionalKey(ResourceInputItems_2),
    SupportedRegions: Schema.optionalKey(ResourceInputItems_3),
  }),
  AWSVPCEndpointServiceResourceSchema,
);

export type AWSVPCEndpointServiceOutputs =
  typeof AWSVPCEndpointServiceOutputsSchema.Type;

export const AWSVPCEndpointServiceOutputsSchema = Schema.Struct({
  ServiceId: Schema.optionalKey(Schema.String),
});

export type AWSVPCEndpointServiceRequest =
  typeof AWSVPCEndpointServiceRequestSchema.Type;

export const AWSVPCEndpointServiceRequestSchema = Schema.Struct({
  NetworkLoadBalancerArns: Schema.optionalKey(Schema.Array(Schema.String)),
  ContributorInsightsEnabled: Schema.optionalKey(Schema.Boolean),
  PayerResponsibility: Schema.optionalKey(Schema.String),
  AcceptanceRequired: Schema.optionalKey(Schema.Boolean),
  GatewayLoadBalancerArns: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  SupportedIpAddressTypes: Schema.optionalKey(ResourceInputItems_2),
  SupportedRegions: Schema.optionalKey(ResourceInputItems_3),
});

/**
 * The AWSVPCEndpointServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCEndpointServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpcendpointservice"),
});

/**
 * The AWSVPCEndpointServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCEndpointServiceResource<
  Props = AWSVPCEndpointServiceProps,
> extends ResourceDeclaration<
  typeof AWSVPCEndpointServiceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ServiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceId() {
    return this.readOutput(
      "ServiceId",
      Schema.requiredKey(AWSVPCEndpointServiceOutputsSchema.fields.ServiceId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCEndpointServiceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVPCEndpointServiceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCEndpointServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCEndpointServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPCEndpointServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCEndpointServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCEndpointServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCEndpointServiceResource(fields);
}

/**
 * The AWSVPCEndpointService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCEndpointService = Effect.fn("AWSVPCEndpointService")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPCEndpointServiceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVPCEndpointServicePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPCEndpointServiceResourceTypeSchema,
      {
        propsSchema: AWSVPCEndpointServicePropsSchema,
        requestSchema: AWSVPCEndpointServiceRequestSchema,
        outputsSchema: AWSVPCEndpointServiceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPCEndpointServiceResource =
      createAWSVPCEndpointServiceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
