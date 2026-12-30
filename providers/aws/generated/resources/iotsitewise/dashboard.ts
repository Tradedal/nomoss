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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({
  description:
    "To add or update tag, provide both key and value. To delete tag, provide only tag key to be deleted",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the project in which to create the dashboard.",
    }),
  ),
  DashboardName: Schema.String.annotate({
    description: "A friendly name for the dashboard.",
  }),
  DashboardDescription: Schema.String.annotate({
    description: "A description for the dashboard.",
  }),
  DashboardDefinition: Schema.String.annotate({
    description: "The dashboard definition specified in a JSON literal.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of key-value pairs that contain metadata for the dashboard.",
    }),
  ),
});

export type AWSDashboardProps = typeof AWSDashboardPropsSchema.Type;

export const AWSDashboardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "dashboard",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ProjectId"]],
  },
  primaryIdentifier: ["/properties/DashboardId"],
});

export const AWSDashboardPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDashboardResourceSchema,
);

export type AWSDashboardOutputs = typeof AWSDashboardOutputsSchema.Type;

export const AWSDashboardOutputsSchema = Schema.Struct({
  DashboardArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the dashboard." }),
  ),
  DashboardId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the dashboard." }),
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
  service: Schema.tag("iotsitewise"),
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
   * The DashboardArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashboardArn() {
    return this.readOutput(
      "DashboardArn",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.DashboardArn),
    );
  }
  /**
   * The DashboardId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashboardId() {
    return this.readOutput(
      "DashboardId",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.DashboardId),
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
