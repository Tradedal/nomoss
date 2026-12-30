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
    "^arn:[a-zA-Z0-9_\\-]+:bedrock-mantle:[a-zA-Z0-9_\\-]+:[0-9]+:project\\/(default|proj_[a-z0-9]+)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(default|proj_[a-z0-9]+)$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the project.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockmantle",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the project." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the project was created.",
      format: "date-time",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the project.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(25),
      resourcePattern_2,
    ),
  ),
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockmantle"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
