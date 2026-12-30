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
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u"),
);

const Template = Schema.Struct({
  TemplateName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the template." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  SubjectPart: Schema.String.annotate({
    description: "The subject line of the email.",
  }),
  TextPart: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The email body that is visible to recipients whose email clients do not display HTML content.",
    }),
  ),
  HtmlPart: Schema.optionalKey(
    Schema.String.annotate({ description: "The HTML body of the email." }),
  ),
}).annotate({
  description:
    "The content of the email, composed of a subject line, an HTML part, and a text-only part",
  identifier: "Template",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Template: Schema.optionalKey(Template),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the email template.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSTemplateProps = typeof AWSTemplatePropsSchema.Type;

export const AWSTemplateResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ses",
  resource: "template",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Template", "TemplateName"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTemplateResourceSchema,
);

export type AWSTemplateOutputs = typeof AWSTemplateOutputsSchema.Type;

export const AWSTemplateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSTemplateRequest = typeof AWSTemplateRequestSchema.Type;

export const AWSTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("template"),
});

/**
 * The AWSTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTemplateResource<
  Props = AWSTemplateProps,
> extends ResourceDeclaration<
  typeof AWSTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTemplateOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTemplateResource(fields);
}

/**
 * The AWSTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTemplate = Effect.fn("AWSTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTemplatePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTemplateResourceTypeSchema,
    {
      propsSchema: AWSTemplatePropsSchema,
      requestSchema: AWSTemplateRequestSchema,
      outputsSchema: AWSTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTemplateResource = createAWSTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
