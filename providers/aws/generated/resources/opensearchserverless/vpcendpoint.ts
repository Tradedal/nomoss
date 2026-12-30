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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^subnet-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z][a-z0-9-]{2,31}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w+\\-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[0-9a-z]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^vpce-[0-9a-z]*$", "u"),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
)
  .annotate({
    description:
      "The ID of one or more subnets in which to create an endpoint network interface",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(6));

export type AWSVpcEndpointProps = typeof AWSVpcEndpointPropsSchema.Type;

export const AWSVpcEndpointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "opensearchserverless",
    resource: "vpcendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["Name"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSVpcEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the VPC Endpoint",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(32),
      resourcePattern_2,
    ),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            resourcePattern_3,
          ),
        ]),
      )
        .annotate({
          description:
            "The ID of one or more security groups to associate with the endpoint network interface",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
    ),
    SubnetIds: ResourceInputItems,
    VpcId: Schema.String.annotate({
      description: "The ID of the VPC in which the endpoint will be used.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_4,
    ),
  }),
  AWSVpcEndpointResourceSchema,
);

export type AWSVpcEndpointOutputs = typeof AWSVpcEndpointOutputsSchema.Type;

export const AWSVpcEndpointOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the VPC Endpoint",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
  ),
});

export type AWSVpcEndpointRequest = typeof AWSVpcEndpointRequestSchema.Type;

export const AWSVpcEndpointRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the VPC Endpoint",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(32),
    resourcePattern_2,
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    )
      .annotate({
        description:
          "The ID of one or more security groups to associate with the endpoint network interface",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  ),
  SubnetIds: ResourceInputItems,
  VpcId: Schema.String.annotate({
    description: "The ID of the VPC in which the endpoint will be used.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
});

/**
 * The AWSVpcEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("vpcendpoint"),
});

/**
 * The AWSVpcEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcEndpointResource<
  Props = AWSVpcEndpointProps,
> extends ResourceDeclaration<
  typeof AWSVpcEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVpcEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVpcEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcEndpointResource(fields);
}

/**
 * The AWSVpcEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcEndpoint = Effect.fn("AWSVpcEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVpcEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVpcEndpointPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVpcEndpointResourceTypeSchema,
    {
      propsSchema: AWSVpcEndpointPropsSchema,
      requestSchema: AWSVpcEndpointRequestSchema,
      outputsSchema: AWSVpcEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVpcEndpointResource = createAWSVpcEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
