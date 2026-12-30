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
  Key: Schema.String.annotate({
    description: "The key of the key-value tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value of the key-value tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "An object that defines the tags (keys and values) that you want to associate with the tenant.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  TemplateName: Schema.String.annotate({
    description: "The name of the custom verification email template.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  FromEmailAddress: Schema.String.annotate({
    description:
      "The email address that the custom verification email is sent from.",
  }),
  TemplateSubject: Schema.String.annotate({
    description: "The subject line of the custom verification email.",
  }),
  TemplateContent: Schema.String.annotate({
    description:
      "The content of the custom verification email. The total size of the email must be less than 10 MB. The message body may contain HTML, with some limitations.",
  }),
  SuccessRedirectionURL: Schema.String.annotate({
    description:
      "The URL that the recipient of the verification email is sent to if his or her address is successfully verified.",
  }),
  FailureRedirectionURL: Schema.String.annotate({
    description:
      "The URL that the recipient of the verification email is sent to if his or her address is not successfully verified.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags (keys and values) associated with the tenant.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSCustomVerificationEmailTemplateProps =
  typeof AWSCustomVerificationEmailTemplatePropsSchema.Type;

export const AWSCustomVerificationEmailTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "customverificationemailtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TemplateName"]],
    },
    primaryIdentifier: ["/properties/TemplateName"],
  });

export const AWSCustomVerificationEmailTemplatePropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSCustomVerificationEmailTemplateResourceSchema,
  );

export type AWSCustomVerificationEmailTemplateOutputs =
  typeof AWSCustomVerificationEmailTemplateOutputsSchema.Type;

export const AWSCustomVerificationEmailTemplateOutputsSchema = Schema.Struct({
  TemplateName: Schema.String.annotate({
    description: "The name of the custom verification email template.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
});

export type AWSCustomVerificationEmailTemplateRequest =
  typeof AWSCustomVerificationEmailTemplateRequestSchema.Type;

export const AWSCustomVerificationEmailTemplateRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCustomVerificationEmailTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomVerificationEmailTemplateResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ses"),
    resource: Schema.tag("customverificationemailtemplate"),
  });

/**
 * The AWSCustomVerificationEmailTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomVerificationEmailTemplateResource<
  Props = AWSCustomVerificationEmailTemplateProps,
> extends ResourceDeclaration<
  typeof AWSCustomVerificationEmailTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The TemplateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateName() {
    return this.readOutput(
      "TemplateName",
      AWSCustomVerificationEmailTemplateOutputsSchema.fields.TemplateName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCustomVerificationEmailTemplateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCustomVerificationEmailTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCustomVerificationEmailTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomVerificationEmailTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCustomVerificationEmailTemplateResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomVerificationEmailTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomVerificationEmailTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomVerificationEmailTemplateResource(fields);
}

/**
 * The AWSCustomVerificationEmailTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomVerificationEmailTemplate = Effect.fn(
  "AWSCustomVerificationEmailTemplate",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCustomVerificationEmailTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCustomVerificationEmailTemplatePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCustomVerificationEmailTemplateResourceTypeSchema,
    {
      propsSchema: AWSCustomVerificationEmailTemplatePropsSchema,
      requestSchema: AWSCustomVerificationEmailTemplateRequestSchema,
      outputsSchema: AWSCustomVerificationEmailTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCustomVerificationEmailTemplateResource =
    createAWSCustomVerificationEmailTemplateDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
