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
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}):[0-9]+?$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  MessageTemplateArn: Schema.String.annotate({
    description:
      "The unqualified Amazon Resource Name (ARN) of the message template.",
  }).check(resourcePattern_1),
  MessageTemplateContentSha256: Schema.optionalKey(
    Schema.String.annotate({
      description: "The content SHA256 of the message template.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
});

export type AWSMessageTemplateVersionProps =
  typeof AWSMessageTemplateVersionPropsSchema.Type;

export const AWSMessageTemplateVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "messagetemplateversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["MessageTemplateArn"]],
    },
    primaryIdentifier: ["/properties/MessageTemplateVersionArn"],
  });

export const AWSMessageTemplateVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMessageTemplateVersionResourceSchema,
);

export type AWSMessageTemplateVersionOutputs =
  typeof AWSMessageTemplateVersionOutputsSchema.Type;

export const AWSMessageTemplateVersionOutputsSchema = Schema.Struct({
  MessageTemplateVersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Current version number of the message template.",
    }).check(Schema.isFinite()),
  ),
  MessageTemplateVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unqualified Amazon Resource Name (ARN) of the message template version.",
    }).check(resourcePattern_2),
  ),
});

export type AWSMessageTemplateVersionRequest =
  typeof AWSMessageTemplateVersionRequestSchema.Type;

export const AWSMessageTemplateVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSMessageTemplateVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMessageTemplateVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("messagetemplateversion"),
});

/**
 * The AWSMessageTemplateVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMessageTemplateVersionResource<
  Props = AWSMessageTemplateVersionProps,
> extends ResourceDeclaration<
  typeof AWSMessageTemplateVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The MessageTemplateVersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MessageTemplateVersionNumber() {
    return this.readOutput(
      "MessageTemplateVersionNumber",
      Schema.requiredKey(
        AWSMessageTemplateVersionOutputsSchema.fields
          .MessageTemplateVersionNumber,
      ),
    );
  }
  /**
   * The MessageTemplateVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MessageTemplateVersionArn() {
    return this.readOutput(
      "MessageTemplateVersionArn",
      Schema.requiredKey(
        AWSMessageTemplateVersionOutputsSchema.fields.MessageTemplateVersionArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMessageTemplateVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMessageTemplateVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMessageTemplateVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMessageTemplateVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMessageTemplateVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMessageTemplateVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMessageTemplateVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMessageTemplateVersionResource(fields);
}

/**
 * The AWSMessageTemplateVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMessageTemplateVersion = Effect.fn("AWSMessageTemplateVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMessageTemplateVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSMessageTemplateVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMessageTemplateVersionResourceTypeSchema,
      {
        propsSchema: AWSMessageTemplateVersionPropsSchema,
        requestSchema: AWSMessageTemplateVersionRequestSchema,
        outputsSchema: AWSMessageTemplateVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMessageTemplateVersionResource =
      createAWSMessageTemplateVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
