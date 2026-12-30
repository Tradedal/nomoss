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

const AssetId = Schema.String.annotate({
  description: "The ID of the asset",
  identifier: "AssetId",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({
  description:
    "To add or update tag, provide both key and value. To delete tag, provide only tag key to be deleted",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  PortalId: Schema.String.annotate({
    description: "The ID of the portal in which to create the project.",
  }),
  ProjectName: Schema.String.annotate({
    description: "A friendly name for the project.",
  }),
  ProjectDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "A description for the project." }),
  ),
  AssetIds: Schema.optionalKey(
    Schema.Array(AssetId)
      .annotate({
        description: "The IDs of the assets to be associated to the project.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of key-value pairs that contain metadata for the project.",
    }),
  ),
});

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PortalId"]],
  },
  primaryIdentifier: ["/properties/ProjectId"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the project." }),
  ),
  ProjectArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the project." }),
  ),
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The ProjectArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectArn() {
    return this.readOutput(
      "ProjectArn",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.ProjectArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
