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
  ShortCode: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
  ApplicationId: Schema.String,
  SenderId: Schema.optionalKey(Schema.String),
});

export type AWSSMSChannelProps = typeof AWSSMSChannelPropsSchema.Type;

export const AWSSMSChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpoint",
  resource: "smschannel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSSMSChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSMSChannelResourceSchema,
);

export type AWSSMSChannelOutputs = typeof AWSSMSChannelOutputsSchema.Type;

export const AWSSMSChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSMSChannelRequest = typeof AWSSMSChannelRequestSchema.Type;

export const AWSSMSChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSSMSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSMSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("smschannel"),
});

/**
 * The AWSSMSChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSMSChannelResource<
  Props = AWSSMSChannelProps,
> extends ResourceDeclaration<
  typeof AWSSMSChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSMSChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSMSChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSMSChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSMSChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSMSChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSMSChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSMSChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSMSChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSMSChannelResource(fields);
}

/**
 * The AWSSMSChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSMSChannel = Effect.fn("AWSSMSChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSMSChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSMSChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSMSChannelResourceTypeSchema,
    {
      propsSchema: AWSSMSChannelPropsSchema,
      requestSchema: AWSSMSChannelRequestSchema,
      outputsSchema: AWSSMSChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSMSChannelResource = createAWSSMSChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
