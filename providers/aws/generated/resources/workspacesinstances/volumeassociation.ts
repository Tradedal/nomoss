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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^wsinst-[0-9a-zA-Z]{8,63}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^vol-[0-9a-zA-Z]{1,63}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  WorkspaceInstanceId: Schema.String.annotate({
    description: "ID of the workspace instance to associate with the volume",
  }).check(resourcePattern_1),
  VolumeId: Schema.String.annotate({
    description: "ID of the volume to attach to the workspace instance",
  }).check(resourcePattern_2),
  Device: Schema.String.annotate({
    description: "The device name for the volume attachment",
  }).check(Schema.isMaxCodePoints(32)),
  DisassociateMode: Schema.optionalKey(
    Schema.Literals(["FORCE", "NO_FORCE"]).annotate({
      description: "Mode to use when disassociating the volume",
    }),
  ),
});

export type AWSVolumeAssociationProps =
  typeof AWSVolumeAssociationPropsSchema.Type;

export const AWSVolumeAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesinstances",
    resource: "volumeassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WorkspaceInstanceId"], ["VolumeId"], ["Device"]],
    },
    primaryIdentifier: [
      "/properties/WorkspaceInstanceId",
      "/properties/VolumeId",
      "/properties/Device",
    ],
  });

export const AWSVolumeAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVolumeAssociationResourceSchema,
);

export type AWSVolumeAssociationOutputs =
  typeof AWSVolumeAssociationOutputsSchema.Type;

export const AWSVolumeAssociationOutputsSchema = Schema.Struct({
  WorkspaceInstanceId: Schema.String.annotate({
    description: "ID of the workspace instance to associate with the volume",
  }).check(resourcePattern_1),
  VolumeId: Schema.String.annotate({
    description: "ID of the volume to attach to the workspace instance",
  }).check(resourcePattern_2),
  Device: Schema.String.annotate({
    description: "The device name for the volume attachment",
  }).check(Schema.isMaxCodePoints(32)),
});

export type AWSVolumeAssociationRequest =
  typeof AWSVolumeAssociationRequestSchema.Type;

export const AWSVolumeAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSVolumeAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVolumeAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesinstances"),
  resource: Schema.tag("volumeassociation"),
});

/**
 * The AWSVolumeAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVolumeAssociationResource<
  Props = AWSVolumeAssociationProps,
> extends ResourceDeclaration<
  typeof AWSVolumeAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkspaceInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceInstanceId() {
    return this.readOutput(
      "WorkspaceInstanceId",
      AWSVolumeAssociationOutputsSchema.fields.WorkspaceInstanceId,
    );
  }
  /**
   * The VolumeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VolumeId() {
    return this.readOutput(
      "VolumeId",
      AWSVolumeAssociationOutputsSchema.fields.VolumeId,
    );
  }
  /**
   * The Device getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Device() {
    return this.readOutput(
      "Device",
      AWSVolumeAssociationOutputsSchema.fields.Device,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVolumeAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVolumeAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVolumeAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVolumeAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVolumeAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVolumeAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVolumeAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVolumeAssociationResource(fields);
}

/**
 * The AWSVolumeAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVolumeAssociation = Effect.fn("AWSVolumeAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVolumeAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVolumeAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVolumeAssociationResourceTypeSchema,
      {
        propsSchema: AWSVolumeAssociationPropsSchema,
        requestSchema: AWSVolumeAssociationRequestSchema,
        outputsSchema: AWSVolumeAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVolumeAssociationResource =
      createAWSVolumeAssociationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
