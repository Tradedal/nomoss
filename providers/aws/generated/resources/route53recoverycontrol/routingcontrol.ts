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
  new globalThis.RegExp("^[A-Za-z0-9:\\/_-]*$", "u"),
);

export type AWSRoutingControlProps = typeof AWSRoutingControlPropsSchema.Type;

export const AWSRoutingControlResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53recoverycontrol",
    resource: "routingcontrol",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ControlPanelArn"], ["ClusterArn"]],
    },
    primaryIdentifier: ["/properties/RoutingControlArn"],
  });

export const AWSRoutingControlPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ControlPanelArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("route53recoverycontrol"),
              resource: Schema.Literal("controlpanel"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ControlPanelArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The Amazon Resource Name (ARN) of the control panel.",
        }).check(resourcePattern_1),
      ]),
    ),
    Name: Schema.String.annotate({
      description:
        "The name of the routing control. You can use any non-white space character in the name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    ClusterArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("route53recoverycontrol"),
              resource: Schema.Literal("cluster"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ClusterArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "Arn associated with Control Panel",
        }).check(resourcePattern_1),
      ]),
    ),
  }),
  AWSRoutingControlResourceSchema,
);

export type AWSRoutingControlOutputs =
  typeof AWSRoutingControlOutputsSchema.Type;

export const AWSRoutingControlOutputsSchema = Schema.Struct({
  RoutingControlArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the routing control.",
    }).check(resourcePattern_1),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "DEPLOYED", "PENDING_DELETION"]).annotate({
      description:
        "The deployment status of the routing control. Status can be one of the following: PENDING, DEPLOYED, PENDING_DELETION.",
    }),
  ),
});

export type AWSRoutingControlRequest =
  typeof AWSRoutingControlRequestSchema.Type;

export const AWSRoutingControlRequestSchema = Schema.Struct({
  ControlPanelArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the control panel.",
    }).check(resourcePattern_1),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the routing control. You can use any non-white space character in the name.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn associated with Control Panel",
    }).check(resourcePattern_1),
  ),
});

/**
 * The AWSRoutingControlResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRoutingControlResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoverycontrol"),
  resource: Schema.tag("routingcontrol"),
});

/**
 * The AWSRoutingControlResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRoutingControlResource<
  Props = AWSRoutingControlProps,
> extends ResourceDeclaration<
  typeof AWSRoutingControlResourceTypeSchema.Type,
  Props
> {
  /**
   * The RoutingControlArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoutingControlArn() {
    return this.readOutput(
      "RoutingControlArn",
      Schema.requiredKey(
        AWSRoutingControlOutputsSchema.fields.RoutingControlArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSRoutingControlOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRoutingControlOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRoutingControlOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRoutingControlDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRoutingControlDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRoutingControlResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRoutingControlResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRoutingControlResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRoutingControlResource(fields);
}

/**
 * The AWSRoutingControl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoutingControl = Effect.fn("AWSRoutingControl")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRoutingControlProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRoutingControlPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRoutingControlResourceTypeSchema,
      {
        propsSchema: AWSRoutingControlPropsSchema,
        requestSchema: AWSRoutingControlRequestSchema,
        outputsSchema: AWSRoutingControlOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRoutingControlResource =
      createAWSRoutingControlDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
