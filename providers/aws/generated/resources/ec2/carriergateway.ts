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
  new globalThis.RegExp("^(?!aws:.*)", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "Tags",
  }),
);

export type AWSCarrierGatewayProps = typeof AWSCarrierGatewayPropsSchema.Type;

export const AWSCarrierGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "carriergateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VpcId"]],
    },
    primaryIdentifier: ["/properties/CarrierGatewayId"],
  });

export const AWSCarrierGatewayPropsSchema = annotateResourceSchema(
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
      Schema.String.annotate({ description: "The ID of the VPC." }),
    ]),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSCarrierGatewayResourceSchema,
);

export type AWSCarrierGatewayOutputs =
  typeof AWSCarrierGatewayOutputsSchema.Type;

export const AWSCarrierGatewayOutputsSchema = Schema.Struct({
  CarrierGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the carrier gateway." }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the owner." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the carrier gateway.",
    }),
  ),
});

export type AWSCarrierGatewayRequest =
  typeof AWSCarrierGatewayRequestSchema.Type;

export const AWSCarrierGatewayRequestSchema = Schema.Struct({
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  Tags: Schema.optionalKey(Tags),
});

/**
 * The AWSCarrierGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCarrierGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("carriergateway"),
});

/**
 * The AWSCarrierGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCarrierGatewayResource<
  Props = AWSCarrierGatewayProps,
> extends ResourceDeclaration<
  typeof AWSCarrierGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The CarrierGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CarrierGatewayId() {
    return this.readOutput(
      "CarrierGatewayId",
      Schema.requiredKey(
        AWSCarrierGatewayOutputsSchema.fields.CarrierGatewayId,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSCarrierGatewayOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSCarrierGatewayOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCarrierGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCarrierGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCarrierGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCarrierGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCarrierGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCarrierGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCarrierGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCarrierGatewayResource(fields);
}

/**
 * The AWSCarrierGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCarrierGateway = Effect.fn("AWSCarrierGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCarrierGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCarrierGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCarrierGatewayResourceTypeSchema,
      {
        propsSchema: AWSCarrierGatewayPropsSchema,
        requestSchema: AWSCarrierGatewayRequestSchema,
        outputsSchema: AWSCarrierGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCarrierGatewayResource =
      createAWSCarrierGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
