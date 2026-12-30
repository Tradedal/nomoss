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

/**
 * The AWSMaintenanceWindowTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMaintenanceWindowTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssm"),
  resource: Schema.tag("maintenancewindowtarget"),
});

/**
 * The AWSMaintenanceWindowTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMaintenanceWindowTargetResource<
  Props = AWSMaintenanceWindowTargetProps,
> extends ResourceDeclaration<
  typeof AWSMaintenanceWindowTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The WindowTargetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WindowTargetId() {
    return this.readOutput(
      "WindowTargetId",
      Schema.requiredKey(
        AWSMaintenanceWindowTargetOutputsSchema.fields.WindowTargetId,
      ),
    );
  }
  /**
   * The WindowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WindowId() {
    return this.readOutput(
      "WindowId",
      AWSMaintenanceWindowTargetOutputsSchema.fields.WindowId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMaintenanceWindowTargetOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMaintenanceWindowTargetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMaintenanceWindowTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMaintenanceWindowTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMaintenanceWindowTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMaintenanceWindowTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMaintenanceWindowTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMaintenanceWindowTargetResource(fields);
}

/**
 * The AWSMaintenanceWindowTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMaintenanceWindowTarget = Effect.fn(
  "AWSMaintenanceWindowTarget",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMaintenanceWindowTargetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMaintenanceWindowTargetPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMaintenanceWindowTargetResourceTypeSchema,
    {
      propsSchema: AWSMaintenanceWindowTargetPropsSchema,
      requestSchema: AWSMaintenanceWindowTargetRequestSchema,
      outputsSchema: AWSMaintenanceWindowTargetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMaintenanceWindowTargetResource =
    createAWSMaintenanceWindowTargetDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
