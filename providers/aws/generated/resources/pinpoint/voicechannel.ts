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

const ResourceInputProperties = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  ApplicationId: Schema.String,
});

export type AWSVoiceChannelProps = typeof AWSVoiceChannelPropsSchema.Type;

export const AWSVoiceChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "voicechannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVoiceChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVoiceChannelResourceSchema,
);

export type AWSVoiceChannelOutputs = typeof AWSVoiceChannelOutputsSchema.Type;

export const AWSVoiceChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSVoiceChannelRequest = typeof AWSVoiceChannelRequestSchema.Type;

export const AWSVoiceChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSVoiceChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVoiceChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("voicechannel"),
});

/**
 * The AWSVoiceChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVoiceChannelResource<
  Props = AWSVoiceChannelProps,
> extends ResourceDeclaration<
  typeof AWSVoiceChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVoiceChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVoiceChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVoiceChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVoiceChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVoiceChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVoiceChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVoiceChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVoiceChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVoiceChannelResource(fields);
}

/**
 * The AWSVoiceChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVoiceChannel = Effect.fn("AWSVoiceChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVoiceChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVoiceChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVoiceChannelResourceTypeSchema,
    {
      propsSchema: AWSVoiceChannelPropsSchema,
      requestSchema: AWSVoiceChannelRequestSchema,
      outputsSchema: AWSVoiceChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVoiceChannelResource = createAWSVoiceChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
