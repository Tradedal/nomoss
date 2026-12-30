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
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:([\\w+=,.@-]+[/:])*[\\w+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$", "u"),
);

const Provisioning = Schema.Literal("CUSTOMER_MANAGED").annotate({
  identifier: "Provisioning",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "<p>The key of the resource tag.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "<p>The value of the resource tag.</p>",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "<p>A description of a resource tag.</p>",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>A description of the environment template.</p>",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The environment template name as displayed in the developer interface.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  EncryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A customer provided encryption key that Proton uses to encrypt data.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  Provisioning: Schema.optionalKey(Provisioning),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          '<p>An optional list of metadata items that you can associate with the Proton environment template. A tag is a key-value pair.</p>\n         <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the\n        <i>Proton User Guide</i>.</p>',
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSEnvironmentTemplateProps =
  typeof AWSEnvironmentTemplatePropsSchema.Type;

export const AWSEnvironmentTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "proton",
    resource: "environmenttemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EncryptionKey"], ["Name"], ["Provisioning"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSEnvironmentTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentTemplateResourceSchema,
);

export type AWSEnvironmentTemplateOutputs =
  typeof AWSEnvironmentTemplateOutputsSchema.Type;

export const AWSEnvironmentTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of the environment template.</p>",
    }),
  ),
});

export type AWSEnvironmentTemplateRequest =
  typeof AWSEnvironmentTemplateRequestSchema.Type;

export const AWSEnvironmentTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("proton"),
  resource: Schema.tag("environmenttemplate"),
});

/**
 * The AWSEnvironmentTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentTemplateResource<
  Props = AWSEnvironmentTemplateProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEnvironmentTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSEnvironmentTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnvironmentTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentTemplateResource(fields);
}

/**
 * The AWSEnvironmentTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironmentTemplate = Effect.fn("AWSEnvironmentTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEnvironmentTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEnvironmentTemplatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEnvironmentTemplateResourceTypeSchema,
      {
        propsSchema: AWSEnvironmentTemplatePropsSchema,
        requestSchema: AWSEnvironmentTemplateRequestSchema,
        outputsSchema: AWSEnvironmentTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEnvironmentTemplateResource =
      createAWSEnvironmentTemplateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
