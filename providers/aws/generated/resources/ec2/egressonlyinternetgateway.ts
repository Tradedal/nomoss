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

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the egress only internet gateway.",
});

export type AWSEgressOnlyInternetGatewayProps =
  typeof AWSEgressOnlyInternetGatewayPropsSchema.Type;

export const AWSEgressOnlyInternetGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "egressonlyinternetgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEgressOnlyInternetGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the VPC for which to create the egress-only internet gateway.",
      }),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEgressOnlyInternetGatewayResourceSchema,
);

export type AWSEgressOnlyInternetGatewayOutputs =
  typeof AWSEgressOnlyInternetGatewayOutputsSchema.Type;

export const AWSEgressOnlyInternetGatewayOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Service Generated ID of the EgressOnlyInternetGateway",
    }),
  ),
});

export type AWSEgressOnlyInternetGatewayRequest =
  typeof AWSEgressOnlyInternetGatewayRequestSchema.Type;

export const AWSEgressOnlyInternetGatewayRequestSchema = Schema.Struct({
  VpcId: Schema.String.annotate({
    description:
      "The ID of the VPC for which to create the egress-only internet gateway.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSEgressOnlyInternetGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEgressOnlyInternetGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("egressonlyinternetgateway"),
});

/**
 * The AWSEgressOnlyInternetGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEgressOnlyInternetGatewayResource<
  Props = AWSEgressOnlyInternetGatewayProps,
> extends ResourceDeclaration<
  typeof AWSEgressOnlyInternetGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEgressOnlyInternetGatewayOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSEgressOnlyInternetGatewayOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEgressOnlyInternetGatewayOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEgressOnlyInternetGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEgressOnlyInternetGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSEgressOnlyInternetGatewayResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEgressOnlyInternetGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEgressOnlyInternetGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEgressOnlyInternetGatewayResource(fields);
}

/**
 * The AWSEgressOnlyInternetGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEgressOnlyInternetGateway = Effect.fn(
  "AWSEgressOnlyInternetGateway",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEgressOnlyInternetGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEgressOnlyInternetGatewayPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEgressOnlyInternetGatewayResourceTypeSchema,
    {
      propsSchema: AWSEgressOnlyInternetGatewayPropsSchema,
      requestSchema: AWSEgressOnlyInternetGatewayRequestSchema,
      outputsSchema: AWSEgressOnlyInternetGatewayOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEgressOnlyInternetGatewayResource =
    createAWSEgressOnlyInternetGatewayDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
