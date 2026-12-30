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
  ClientSecret: Schema.String,
  Enabled: Schema.optionalKey(Schema.Boolean),
  ClientId: Schema.String,
  ApplicationId: Schema.String,
});

export type AWSADMChannelProps = typeof AWSADMChannelPropsSchema.Type;

export const AWSADMChannelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpoint",
  resource: "admchannel",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSADMChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSADMChannelResourceSchema,
);

export type AWSADMChannelOutputs = typeof AWSADMChannelOutputsSchema.Type;

export const AWSADMChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSADMChannelRequest = typeof AWSADMChannelRequestSchema.Type;

export const AWSADMChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSADMChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSADMChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("admchannel"),
});

/**
 * The AWSADMChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSADMChannelResource<
  Props = AWSADMChannelProps,
> extends ResourceDeclaration<
  typeof AWSADMChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSADMChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSADMChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSADMChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSADMChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSADMChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSADMChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSADMChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSADMChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSADMChannelResource(fields);
}

/**
 * The AWSADMChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSADMChannel = Effect.fn("AWSADMChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSADMChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSADMChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSADMChannelResourceTypeSchema,
    {
      propsSchema: AWSADMChannelPropsSchema,
      requestSchema: AWSADMChannelRequestSchema,
      outputsSchema: AWSADMChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSADMChannelResource = createAWSADMChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
