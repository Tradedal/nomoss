// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

export type AWSDevEndpointProps = typeof AWSDevEndpointPropsSchema.Type;

export const AWSDevEndpointResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "glue",
    resource: "devendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EndpointName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSDevEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ExtraJarsS3Path: Schema.optionalKey(Schema.String),
    PublicKey: Schema.optionalKey(Schema.String),
    NumberOfNodes: Schema.optionalKey(Schema.Int),
    Arguments: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    SubnetId: Schema.optionalKey(Schema.String),
    PublicKeys: Schema.optionalKey(ResourceInputItems),
    SecurityGroupIds: Schema.optionalKey(ResourceInputItems_1),
    RoleArn: Schema.String,
    WorkerType: Schema.optionalKey(Schema.String),
    EndpointName: Schema.optionalKey(Schema.String),
    GlueVersion: Schema.optionalKey(Schema.String),
    ExtraPythonLibsS3Path: Schema.optionalKey(Schema.String),
    SecurityConfiguration: Schema.optionalKey(Schema.String),
    NumberOfWorkers: Schema.optionalKey(Schema.Int),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSDevEndpointResourceSchema,
);

export type AWSDevEndpointOutputs = typeof AWSDevEndpointOutputsSchema.Type;

export const AWSDevEndpointOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSDevEndpointRequest = typeof AWSDevEndpointRequestSchema.Type;

export const AWSDevEndpointRequestSchema = Schema.Struct({
  ExtraJarsS3Path: Schema.optionalKey(Schema.String),
  PublicKey: Schema.optionalKey(Schema.String),
  NumberOfNodes: Schema.optionalKey(Schema.Int),
  Arguments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  SubnetId: Schema.optionalKey(Schema.String),
  PublicKeys: Schema.optionalKey(ResourceInputItems),
  SecurityGroupIds: Schema.optionalKey(ResourceInputItems_1),
  RoleArn: Schema.String,
  WorkerType: Schema.optionalKey(Schema.String),
  EndpointName: Schema.optionalKey(Schema.String),
  GlueVersion: Schema.optionalKey(Schema.String),
  ExtraPythonLibsS3Path: Schema.optionalKey(Schema.String),
  SecurityConfiguration: Schema.optionalKey(Schema.String),
  NumberOfWorkers: Schema.optionalKey(Schema.Int),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSDevEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDevEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("devendpoint"),
});

/**
 * The AWSDevEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDevEndpointResource<
  Props = AWSDevEndpointProps,
> extends ResourceDeclaration<
  typeof AWSDevEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDevEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDevEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDevEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDevEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDevEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDevEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDevEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDevEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDevEndpointResource(fields);
}

/**
 * The AWSDevEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDevEndpoint = Effect.fn("AWSDevEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDevEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDevEndpointPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDevEndpointResourceTypeSchema,
    {
      propsSchema: AWSDevEndpointPropsSchema,
      requestSchema: AWSDevEndpointRequestSchema,
      outputsSchema: AWSDevEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDevEndpointResource = createAWSDevEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
