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
  SecretKey: Schema.String,
  ApiKey: Schema.String,
  Enabled: Schema.optionalKey(Schema.Boolean),
  ApplicationId: Schema.String,
});

export type AWSBaiduChannelProps = typeof AWSBaiduChannelPropsSchema.Type;

export const AWSBaiduChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "baiduchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSBaiduChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBaiduChannelResourceSchema,
);

export type AWSBaiduChannelOutputs = typeof AWSBaiduChannelOutputsSchema.Type;

export const AWSBaiduChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSBaiduChannelRequest = typeof AWSBaiduChannelRequestSchema.Type;

export const AWSBaiduChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSBaiduChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBaiduChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("baiduchannel"),
});

/**
 * The AWSBaiduChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBaiduChannelResource<
  Props = AWSBaiduChannelProps,
> extends ResourceDeclaration<
  typeof AWSBaiduChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBaiduChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBaiduChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBaiduChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBaiduChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBaiduChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBaiduChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBaiduChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBaiduChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBaiduChannelResource(fields);
}

/**
 * The AWSBaiduChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBaiduChannel = Effect.fn("AWSBaiduChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBaiduChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBaiduChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBaiduChannelResourceTypeSchema,
    {
      propsSchema: AWSBaiduChannelPropsSchema,
      requestSchema: AWSBaiduChannelRequestSchema,
      outputsSchema: AWSBaiduChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBaiduChannelResource = createAWSBaiduChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
