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

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "A collection of tags associated with a resource",
});

export type AWSControlPanelProps = typeof AWSControlPanelPropsSchema.Type;

export const AWSControlPanelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53recoverycontrol",
    resource: "controlpanel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClusterArn"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/ControlPanelArn"],
  });

export const AWSControlPanelPropsSchema = annotateResourceSchema(
  Schema.Struct({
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
          description: "Cluster to associate with the Control Panel",
        }).check(resourcePattern_1),
      ]),
    ),
    Name: Schema.String.annotate({
      description:
        "The name of the control panel. You can use any non-white space character in the name.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSControlPanelResourceSchema,
);

export type AWSControlPanelOutputs = typeof AWSControlPanelOutputsSchema.Type;

export const AWSControlPanelOutputsSchema = Schema.Struct({
  ControlPanelArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the cluster.",
    }).check(resourcePattern_1),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "DEPLOYED", "PENDING_DELETION"]).annotate({
      description:
        "The deployment status of control panel. Status can be one of the following: PENDING, DEPLOYED, PENDING_DELETION.",
    }),
  ),
  RoutingControlCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Count of associated routing controls",
    }).check(Schema.isInt()),
  ),
  DefaultControlPanel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that Amazon Route 53 Application Recovery Controller sets to true to designate the default control panel for a cluster. When you create a cluster, Amazon Route 53 Application Recovery Controller creates a control panel, and sets this flag for that control panel. If you create a control panel yourself, this flag is set to false.",
    }),
  ),
});

export type AWSControlPanelRequest = typeof AWSControlPanelRequestSchema.Type;

export const AWSControlPanelRequestSchema = Schema.Struct({
  ClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Cluster to associate with the Control Panel",
    }).check(resourcePattern_1),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the control panel. You can use any non-white space character in the name.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSControlPanelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSControlPanelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoverycontrol"),
  resource: Schema.tag("controlpanel"),
});

/**
 * The AWSControlPanelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSControlPanelResource<
  Props = AWSControlPanelProps,
> extends ResourceDeclaration<
  typeof AWSControlPanelResourceTypeSchema.Type,
  Props
> {
  /**
   * The ControlPanelArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ControlPanelArn() {
    return this.readOutput(
      "ControlPanelArn",
      Schema.requiredKey(AWSControlPanelOutputsSchema.fields.ControlPanelArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSControlPanelOutputsSchema.fields.Status),
    );
  }
  /**
   * The RoutingControlCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoutingControlCount() {
    return this.readOutput(
      "RoutingControlCount",
      Schema.requiredKey(
        AWSControlPanelOutputsSchema.fields.RoutingControlCount,
      ),
    );
  }
  /**
   * The DefaultControlPanel getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultControlPanel() {
    return this.readOutput(
      "DefaultControlPanel",
      Schema.requiredKey(
        AWSControlPanelOutputsSchema.fields.DefaultControlPanel,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSControlPanelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSControlPanelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSControlPanelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSControlPanelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSControlPanelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSControlPanelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSControlPanelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSControlPanelResource(fields);
}

/**
 * The AWSControlPanel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSControlPanel = Effect.fn("AWSControlPanel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSControlPanelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSControlPanelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSControlPanelResourceTypeSchema,
    {
      propsSchema: AWSControlPanelPropsSchema,
      requestSchema: AWSControlPanelRequestSchema,
      outputsSchema: AWSControlPanelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSControlPanelResource = createAWSControlPanelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
