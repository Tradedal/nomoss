// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A unique identifier for the tag. The combination of tag keys and values can help you organize and categorize your resources.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Metadata that you can assign to a cloudwatch dashboard. Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DashboardName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the dashboard. The name must be between 1 and 255 characters. If you do not specify a name, one will be generated automatically.",
    }),
  ),
  DashboardBody: Schema.String.annotate({
    description:
      "The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs to associate with the cloudwatch dashboard. You can associate up to 50 tags with a dashboard",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSDashboardProps = typeof AWSDashboardPropsSchema.Type;

export const AWSDashboardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudwatch",
  resource: "dashboard",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DashboardName"]],
  },
  primaryIdentifier: ["/properties/DashboardName"],
});

export const AWSDashboardPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDashboardResourceSchema,
);

export type AWSDashboardOutputs = typeof AWSDashboardOutputsSchema.Type;

export const AWSDashboardOutputsSchema = Schema.Struct({
  DashboardName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the dashboard. The name must be between 1 and 255 characters. If you do not specify a name, one will be generated automatically.",
    }),
  ),
});

export type AWSDashboardRequest = typeof AWSDashboardRequestSchema.Type;

export const AWSDashboardRequestSchema = ResourceInputProperties;

/**
 * The AWSDashboardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDashboardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("dashboard"),
});

/**
 * The AWSDashboardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDashboardResource<
  Props = AWSDashboardProps,
> extends ResourceDeclaration<
  typeof AWSDashboardResourceTypeSchema.Type,
  Props
> {
  /**
   * The DashboardName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashboardName() {
    return this.readOutput(
      "DashboardName",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.DashboardName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDashboardOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDashboardOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDashboardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDashboardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDashboardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDashboardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDashboardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDashboardResource(fields);
}

/**
 * The AWSDashboard function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDashboard = Effect.fn("AWSDashboard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDashboardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDashboardPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDashboardResourceTypeSchema,
    {
      propsSchema: AWSDashboardPropsSchema,
      requestSchema: AWSDashboardRequestSchema,
      outputsSchema: AWSDashboardOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDashboardResource = createAWSDashboardDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
