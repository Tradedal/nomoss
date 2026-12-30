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

export type AWSEmailTemplateProps = typeof AWSEmailTemplatePropsSchema.Type;

export const AWSEmailTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "emailtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TemplateName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEmailTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    HtmlPart: Schema.optionalKey(Schema.String),
    TextPart: Schema.optionalKey(Schema.String),
    TemplateName: Schema.String,
    TemplateDescription: Schema.optionalKey(Schema.String),
    DefaultSubstitutions: Schema.optionalKey(Schema.String),
    Subject: Schema.String,
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSEmailTemplateResourceSchema,
);

export type AWSEmailTemplateOutputs = typeof AWSEmailTemplateOutputsSchema.Type;

export const AWSEmailTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSEmailTemplateRequest = typeof AWSEmailTemplateRequestSchema.Type;

export const AWSEmailTemplateRequestSchema = Schema.Struct({
  HtmlPart: Schema.optionalKey(Schema.String),
  TextPart: Schema.optionalKey(Schema.String),
  TemplateName: Schema.String,
  TemplateDescription: Schema.optionalKey(Schema.String),
  DefaultSubstitutions: Schema.optionalKey(Schema.String),
  Subject: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSEmailTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEmailTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("emailtemplate"),
});

/**
 * The AWSEmailTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEmailTemplateResource<
  Props = AWSEmailTemplateProps,
> extends ResourceDeclaration<
  typeof AWSEmailTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEmailTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEmailTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEmailTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEmailTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEmailTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEmailTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEmailTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEmailTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEmailTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEmailTemplateResource(fields);
}

/**
 * The AWSEmailTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEmailTemplate = Effect.fn("AWSEmailTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEmailTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEmailTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEmailTemplateResourceTypeSchema,
      {
        propsSchema: AWSEmailTemplatePropsSchema,
        requestSchema: AWSEmailTemplateRequestSchema,
        outputsSchema: AWSEmailTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEmailTemplateResource =
      createAWSEmailTemplateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
