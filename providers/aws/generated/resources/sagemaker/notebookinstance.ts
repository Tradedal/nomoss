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

const InstanceMetadataServiceConfiguration = Schema.Struct({
  MinimumInstanceMetadataServiceVersion: Schema.String,
}).annotate({ identifier: "InstanceMetadataServiceConfiguration" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  VolumeSizeInGB: Schema.optionalKey(Schema.Int),
  AdditionalCodeRepositories: Schema.optionalKey(Schema.Array(Schema.String)),
  DefaultCodeRepository: Schema.optionalKey(Schema.String),
  DirectInternetAccess: Schema.optionalKey(Schema.String),
  PlatformIdentifier: Schema.optionalKey(Schema.String),
  AcceleratorTypes: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetId: Schema.optionalKey(Schema.String),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  RoleArn: Schema.String,
  InstanceMetadataServiceConfiguration: Schema.optionalKey(
    InstanceMetadataServiceConfiguration,
  ),
  RootAccess: Schema.optionalKey(Schema.String),
  NotebookInstanceName: Schema.optionalKey(Schema.String),
  InstanceType: Schema.String,
  LifecycleConfigName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSNotebookInstanceProps =
  typeof AWSNotebookInstancePropsSchema.Type;

export const AWSNotebookInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "notebookinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["KmsKeyId"],
        ["NotebookInstanceName"],
        ["SecurityGroupIds"],
        ["SubnetId"],
        ["DirectInternetAccess"],
        ["PlatformIdentifier"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSNotebookInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNotebookInstanceResourceSchema,
);

export type AWSNotebookInstanceOutputs =
  typeof AWSNotebookInstanceOutputsSchema.Type;

export const AWSNotebookInstanceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSNotebookInstanceRequest =
  typeof AWSNotebookInstanceRequestSchema.Type;

export const AWSNotebookInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSNotebookInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotebookInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("notebookinstance"),
});

/**
 * The AWSNotebookInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotebookInstanceResource<
  Props = AWSNotebookInstanceProps,
> extends ResourceDeclaration<
  typeof AWSNotebookInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNotebookInstanceOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNotebookInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNotebookInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNotebookInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotebookInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNotebookInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotebookInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotebookInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotebookInstanceResource(fields);
}

/**
 * The AWSNotebookInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotebookInstance = Effect.fn("AWSNotebookInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNotebookInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNotebookInstancePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNotebookInstanceResourceTypeSchema,
      {
        propsSchema: AWSNotebookInstancePropsSchema,
        requestSchema: AWSNotebookInstanceRequestSchema,
        outputsSchema: AWSNotebookInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNotebookInstanceResource =
      createAWSNotebookInstanceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
