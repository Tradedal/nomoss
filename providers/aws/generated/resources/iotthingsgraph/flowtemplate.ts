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

const DefinitionDocument = Schema.Struct({
  Language: Schema.String,
  Text: Schema.String,
}).annotate({ identifier: "DefinitionDocument" });

const ResourceInputProperties = Schema.Struct({
  CompatibleNamespaceVersion: Schema.optionalKey(Schema.Finite),
  Definition: DefinitionDocument,
});

export type AWSFlowTemplateProps = typeof AWSFlowTemplatePropsSchema.Type;

export const AWSFlowTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotthingsgraph",
    resource: "flowtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFlowTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowTemplateResourceSchema,
);

export type AWSFlowTemplateOutputs = typeof AWSFlowTemplateOutputsSchema.Type;

export const AWSFlowTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSFlowTemplateRequest = typeof AWSFlowTemplateRequestSchema.Type;

export const AWSFlowTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotthingsgraph"),
  resource: Schema.tag("flowtemplate"),
});

/**
 * The AWSFlowTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowTemplateResource<
  Props = AWSFlowTemplateProps,
> extends ResourceDeclaration<
  typeof AWSFlowTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFlowTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowTemplateResource(fields);
}

/**
 * The AWSFlowTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowTemplate = Effect.fn("AWSFlowTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowTemplatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlowTemplateResourceTypeSchema,
    {
      propsSchema: AWSFlowTemplatePropsSchema,
      requestSchema: AWSFlowTemplateRequestSchema,
      outputsSchema: AWSFlowTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlowTemplateResource = createAWSFlowTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
