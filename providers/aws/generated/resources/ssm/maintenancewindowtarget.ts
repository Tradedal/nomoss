// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Targets = Schema.Struct({
  Values: Schema.Array(Schema.String).annotate({
    description: "User-defined criteria that maps to Key.",
  }),
  Key: Schema.String.annotate({
    description:
      "User-defined criteria for sending commands that target managed nodes that meet the criteria.",
  }),
}).annotate({ identifier: "Targets" });

const ResourceInputItems = Schema.Array(Targets).annotate({
  description: "The targets to register with the maintenance window.",
});

export type AWSMaintenanceWindowTargetProps =
  typeof AWSMaintenanceWindowTargetPropsSchema.Type;

export const AWSMaintenanceWindowTargetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssm",
    resource: "maintenancewindowtarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WindowId"]],
    },
    primaryIdentifier: ["/properties/WindowId", "/properties/WindowTargetId"],
  });

export const AWSMaintenanceWindowTargetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    OwnerInformation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A user-provided value that will be included in any Amazon CloudWatch Events events that are raised while running tasks for these targets in this maintenance window.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description for the target." }),
    ),
    WindowId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ssm"),
            resource: Schema.Literal("maintenancewindow"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["WindowId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the maintenance window to register the target with.",
      }),
    ]),
    ResourceType: Schema.String.annotate({
      description:
        "The type of target that is being registered with the maintenance window.",
    }),
    Targets: ResourceInputItems,
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name for the maintenance window target.",
      }),
    ),
  }),
  AWSMaintenanceWindowTargetResourceSchema,
);

export type AWSMaintenanceWindowTargetOutputs =
  typeof AWSMaintenanceWindowTargetOutputsSchema.Type;

export const AWSMaintenanceWindowTargetOutputsSchema = Schema.Struct({
  WindowTargetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the target." }),
  ),
  WindowId: Schema.String.annotate({
    description:
      "The ID of the maintenance window to register the target with.",
  }),
});

export type AWSMaintenanceWindowTargetRequest =
  typeof AWSMaintenanceWindowTargetRequestSchema.Type;

export const AWSMaintenanceWindowTargetRequestSchema = Schema.Struct({
  OwnerInformation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-provided value that will be included in any Amazon CloudWatch Events events that are raised while running tasks for these targets in this maintenance window.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description for the target." }),
  ),
  WindowId: Schema.String.annotate({
    description:
      "The ID of the maintenance window to register the target with.",
  }),
  ResourceType: Schema.String.annotate({
    description:
      "The type of target that is being registered with the maintenance window.",
  }),
  Targets: ResourceInputItems,
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name for the maintenance window target.",
    }),
  ),
});

export const AWSMaintenanceWindowTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("maintenancewindowtarget"),
});

/**
 * The AWSMaintenanceWindowTargetResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSMaintenanceWindowTargetResource<
  Props = AWSMaintenanceWindowTargetProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "maintenancewindowtarget";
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
        service: "ssm",
        resource: "maintenancewindowtarget",
      },
    });
  }
  /**
   * The WindowTargetId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get WindowTargetId(): Required<AWSMaintenanceWindowTargetOutputs>["WindowTargetId"] {
    const value: Required<AWSMaintenanceWindowTargetOutputs>["WindowTargetId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "WindowTargetId",
        Schema.requiredKey(
          AWSMaintenanceWindowTargetOutputsSchema.fields.WindowTargetId,
        ),
      );
    return value;
  }
  /**
   * The WindowId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get WindowId(): Required<AWSMaintenanceWindowTargetOutputs>["WindowId"] {
    const value: Required<AWSMaintenanceWindowTargetOutputs>["WindowId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "WindowId",
        AWSMaintenanceWindowTargetOutputsSchema.fields.WindowId,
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
  output<
    Name extends keyof typeof AWSMaintenanceWindowTargetOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSMaintenanceWindowTargetOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSMaintenanceWindowTargetDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSMaintenanceWindowTargetDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMaintenanceWindowTargetResource<Props> {
  const resource: AWSMaintenanceWindowTargetResource<Props> =
    new AWSMaintenanceWindowTargetResource<Props>(key, props, binding);
  return resource;
}

export const AWSMaintenanceWindowTarget = Effect.fn(
  "AWSMaintenanceWindowTarget",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSMaintenanceWindowTargetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSMaintenanceWindowTargetPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSMaintenanceWindowTargetResourceTypeSchema,
    {
      propsSchema: AWSMaintenanceWindowTargetPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSMaintenanceWindowTargetRequestSchema,
      outputsSchema: AWSMaintenanceWindowTargetOutputsSchema,
      props,
    },
  );
  const resource: AWSMaintenanceWindowTargetResource =
    createAWSMaintenanceWindowTargetDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
