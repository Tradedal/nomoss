// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface Targets {
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Key: string;
}
const Targets = Schema.Struct({
  Values: Schema.Array(Schema.String).annotate({
    description: "User-defined criteria that maps to Key.",
  }),
  Key: Schema.String.annotate({
    description:
      "User-defined criteria for sending commands that target managed nodes that meet the criteria.",
  }),
}).annotate({ identifier: "Targets" });
type ResourceInputItems = globalThis.ReadonlyArray<Targets>;
const ResourceInputItems = Schema.Array(Targets).annotate({
  description: "The targets to register with the maintenance window.",
});
export interface AWSMaintenanceWindowTargetProps {
  readonly OwnerInformation?: string;
  readonly Description?: string;
  readonly WindowId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ssm";
        readonly resource: "maintenancewindow";
      }>
    | string;
  readonly ResourceType: string;
  readonly Targets: ResourceInputItems;
  readonly Name?: string;
}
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
export interface AWSMaintenanceWindowTargetOutputs {
  readonly WindowTargetId?: string;
  readonly WindowId: string;
}
export const AWSMaintenanceWindowTargetOutputsSchema = Schema.Struct({
  WindowTargetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the target." }),
  ),
  WindowId: Schema.String.annotate({
    description:
      "The ID of the maintenance window to register the target with.",
  }),
});
export interface AWSMaintenanceWindowTargetRequest {
  readonly OwnerInformation?: string;
  readonly Description?: string;
  readonly WindowId: string;
  readonly ResourceType: string;
  readonly Targets: ResourceInputItems;
  readonly Name?: string;
}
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
 * The AWSMaintenanceWindowTargetRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSMaintenanceWindowTargetRelationshipIssues = [];
export const AWSMaintenanceWindowTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("maintenancewindowtarget"),
});
/**
 * The AWSMaintenanceWindowTargetResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSMaintenanceWindowTarget resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSMaintenanceWindowTarget = Effect.fn(
  "AWSMaintenanceWindowTarget",
)(function* (input: {
  logicalId: string;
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
