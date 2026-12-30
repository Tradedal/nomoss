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

export type AWSSmsTemplateProps = typeof AWSSmsTemplatePropsSchema.Type;

export const AWSSmsTemplateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "pinpoint",
    resource: "smstemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TemplateName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSSmsTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    TemplateName: Schema.String,
    TemplateDescription: Schema.optionalKey(Schema.String),
    DefaultSubstitutions: Schema.optionalKey(Schema.String),
    Body: Schema.String,
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSSmsTemplateResourceSchema,
);

export type AWSSmsTemplateOutputs = typeof AWSSmsTemplateOutputsSchema.Type;

export const AWSSmsTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSSmsTemplateRequest = typeof AWSSmsTemplateRequestSchema.Type;

export const AWSSmsTemplateRequestSchema = Schema.Struct({
  TemplateName: Schema.String,
  TemplateDescription: Schema.optionalKey(Schema.String),
  DefaultSubstitutions: Schema.optionalKey(Schema.String),
  Body: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSSmsTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSmsTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("smstemplate"),
});

/**
 * The AWSSmsTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSmsTemplateResource<
  Props = AWSSmsTemplateProps,
> extends ResourceDeclaration<
  typeof AWSSmsTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSmsTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSmsTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSmsTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSmsTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSmsTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSmsTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSmsTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSmsTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSmsTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSmsTemplateResource(fields);
}

/**
 * The AWSSmsTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSmsTemplate = Effect.fn("AWSSmsTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSmsTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSmsTemplatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSmsTemplateResourceTypeSchema,
    {
      propsSchema: AWSSmsTemplatePropsSchema,
      requestSchema: AWSSmsTemplateRequestSchema,
      outputsSchema: AWSSmsTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSmsTemplateResource = createAWSSmsTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
