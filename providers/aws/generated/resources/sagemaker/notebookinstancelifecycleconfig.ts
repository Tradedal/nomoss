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

const NotebookInstanceLifecycleHook = Schema.Struct({
  Content: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NotebookInstanceLifecycleHook" });

const ResourceInputProperties = Schema.Struct({
  NotebookInstanceLifecycleConfigName: Schema.optionalKey(Schema.String),
  OnStart: Schema.optionalKey(Schema.Array(NotebookInstanceLifecycleHook)),
  OnCreate: Schema.optionalKey(Schema.Array(NotebookInstanceLifecycleHook)),
});

export type AWSNotebookInstanceLifecycleConfigProps =
  typeof AWSNotebookInstanceLifecycleConfigPropsSchema.Type;

export const AWSNotebookInstanceLifecycleConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "notebookinstancelifecycleconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["NotebookInstanceLifecycleConfigName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSNotebookInstanceLifecycleConfigPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSNotebookInstanceLifecycleConfigResourceSchema,
  );

export type AWSNotebookInstanceLifecycleConfigOutputs =
  typeof AWSNotebookInstanceLifecycleConfigOutputsSchema.Type;

export const AWSNotebookInstanceLifecycleConfigOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSNotebookInstanceLifecycleConfigRequest =
  typeof AWSNotebookInstanceLifecycleConfigRequestSchema.Type;

export const AWSNotebookInstanceLifecycleConfigRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNotebookInstanceLifecycleConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotebookInstanceLifecycleConfigResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("sagemaker"),
    resource: Schema.tag("notebookinstancelifecycleconfig"),
  });

/**
 * The AWSNotebookInstanceLifecycleConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotebookInstanceLifecycleConfigResource<
  Props = AWSNotebookInstanceLifecycleConfigProps,
> extends ResourceDeclaration<
  typeof AWSNotebookInstanceLifecycleConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSNotebookInstanceLifecycleConfigOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSNotebookInstanceLifecycleConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNotebookInstanceLifecycleConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNotebookInstanceLifecycleConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotebookInstanceLifecycleConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNotebookInstanceLifecycleConfigResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotebookInstanceLifecycleConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotebookInstanceLifecycleConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotebookInstanceLifecycleConfigResource(fields);
}

/**
 * The AWSNotebookInstanceLifecycleConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotebookInstanceLifecycleConfig = Effect.fn(
  "AWSNotebookInstanceLifecycleConfig",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNotebookInstanceLifecycleConfigProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNotebookInstanceLifecycleConfigPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNotebookInstanceLifecycleConfigResourceTypeSchema,
    {
      propsSchema: AWSNotebookInstanceLifecycleConfigPropsSchema,
      requestSchema: AWSNotebookInstanceLifecycleConfigRequestSchema,
      outputsSchema: AWSNotebookInstanceLifecycleConfigOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNotebookInstanceLifecycleConfigResource =
    createAWSNotebookInstanceLifecycleConfigDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
