// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSDashboardResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudwatch"),
  resource: Schema.Literal("dashboard"),
});

/**
 * The AWSDashboardResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDashboardResource<
  Props = AWSDashboardProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudwatch";
  readonly resource: "dashboard";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cloudwatch",
        resource: "dashboard",
      },
    });
  }
  /**
   * The DashboardName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DashboardName(): Required<AWSDashboardOutputs>["DashboardName"] {
    const value: Required<AWSDashboardOutputs>["DashboardName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DashboardName",
        Schema.requiredKey(AWSDashboardOutputsSchema.fields.DashboardName),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSDashboardOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDashboardOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDashboardDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDashboardDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDashboardResource<Props> {
  const resource: AWSDashboardResource<Props> = new AWSDashboardResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSDashboard = Effect.fn("AWSDashboard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDashboardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDashboardPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDashboardResourceTypeSchema, {
    propsSchema: AWSDashboardPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDashboardRequestSchema,
    outputsSchema: AWSDashboardOutputsSchema,
    props,
  });
  const resource: AWSDashboardResource = createAWSDashboardDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
