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
}).annotate({ identifier: "Tag" });

const WorkspaceProperties = Schema.Struct({
  ComputeTypeName: Schema.optionalKey(Schema.String),
  RootVolumeSizeGib: Schema.optionalKey(Schema.Int),
  RunningMode: Schema.optionalKey(Schema.String),
  RunningModeAutoStopTimeoutInMinutes: Schema.optionalKey(Schema.Int),
  UserVolumeSizeGib: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "WorkspaceProperties" });

const ResourceInputProperties = Schema.Struct({
  BundleId: Schema.String,
  DirectoryId: Schema.String,
  RootVolumeEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  UserName: Schema.String,
  UserVolumeEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  VolumeEncryptionKey: Schema.optionalKey(Schema.String),
  WorkspaceProperties: Schema.optionalKey(WorkspaceProperties),
});

export type AWSWorkspaceProps = typeof AWSWorkspacePropsSchema.Type;

export const AWSWorkspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "workspaces",
  resource: "workspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["UserName"], ["DirectoryId"]],
  },
  primaryIdentifier: ["/properties/WorkspaceId"],
});

export const AWSWorkspacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkspaceResourceSchema,
);

export type AWSWorkspaceOutputs = typeof AWSWorkspaceOutputsSchema.Type;

export const AWSWorkspaceOutputsSchema = Schema.Struct({
  WorkspaceId: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWorkspaceRequest = typeof AWSWorkspaceRequestSchema.Type;

export const AWSWorkspaceRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspaces"),
  resource: Schema.tag("workspace"),
});

/**
 * The AWSWorkspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspaceResource<
  Props = AWSWorkspaceProps,
> extends ResourceDeclaration<
  typeof AWSWorkspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkspaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkspaceId() {
    return this.readOutput(
      "WorkspaceId",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.WorkspaceId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkspaceOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspaceResource(fields);
}

/**
 * The AWSWorkspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspace = Effect.fn("AWSWorkspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkspacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkspaceResourceTypeSchema,
    {
      propsSchema: AWSWorkspacePropsSchema,
      requestSchema: AWSWorkspaceRequestSchema,
      outputsSchema: AWSWorkspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkspaceResource = createAWSWorkspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
