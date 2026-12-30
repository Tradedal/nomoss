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
  ServiceJson: Schema.optionalKey(Schema.String),
  DefaultAuthenticationMethod: Schema.optionalKey(Schema.String),
  ApiKey: Schema.optionalKey(Schema.String),
  ApplicationId: Schema.String,
});

export type AWSGCMChannelProps = typeof AWSGCMChannelPropsSchema.Type;

export const AWSGCMChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpoint",
  resource: "gcmchannel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSGCMChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGCMChannelResourceSchema,
);

export type AWSGCMChannelOutputs = typeof AWSGCMChannelOutputsSchema.Type;

export const AWSGCMChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSGCMChannelRequest = typeof AWSGCMChannelRequestSchema.Type;

export const AWSGCMChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSGCMChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGCMChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("gcmchannel"),
});

/**
 * The AWSGCMChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGCMChannelResource<
  Props = AWSGCMChannelProps,
> extends ResourceDeclaration<
  typeof AWSGCMChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGCMChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGCMChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGCMChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGCMChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGCMChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGCMChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGCMChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGCMChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGCMChannelResource(fields);
}

/**
 * The AWSGCMChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGCMChannel = Effect.fn("AWSGCMChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGCMChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGCMChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGCMChannelResourceTypeSchema,
    {
      propsSchema: AWSGCMChannelPropsSchema,
      requestSchema: AWSGCMChannelRequestSchema,
      outputsSchema: AWSGCMChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGCMChannelResource = createAWSGCMChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
