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
  BundleId: Schema.optionalKey(Schema.String),
  PrivateKey: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
  DefaultAuthenticationMethod: Schema.optionalKey(Schema.String),
  TokenKey: Schema.optionalKey(Schema.String),
  ApplicationId: Schema.String,
  TeamId: Schema.optionalKey(Schema.String),
  Certificate: Schema.optionalKey(Schema.String),
  TokenKeyId: Schema.optionalKey(Schema.String),
});

export type AWSAPNSChannelProps = typeof AWSAPNSChannelPropsSchema.Type;

export const AWSAPNSChannelResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "pinpoint",
    resource: "apnschannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSAPNSChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAPNSChannelResourceSchema,
);

export type AWSAPNSChannelOutputs = typeof AWSAPNSChannelOutputsSchema.Type;

export const AWSAPNSChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAPNSChannelRequest = typeof AWSAPNSChannelRequestSchema.Type;

export const AWSAPNSChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSAPNSChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAPNSChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("apnschannel"),
});

/**
 * The AWSAPNSChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAPNSChannelResource<
  Props = AWSAPNSChannelProps,
> extends ResourceDeclaration<
  typeof AWSAPNSChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAPNSChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAPNSChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAPNSChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAPNSChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAPNSChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAPNSChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAPNSChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAPNSChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAPNSChannelResource(fields);
}

/**
 * The AWSAPNSChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAPNSChannel = Effect.fn("AWSAPNSChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAPNSChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAPNSChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAPNSChannelResourceTypeSchema,
    {
      propsSchema: AWSAPNSChannelPropsSchema,
      requestSchema: AWSAPNSChannelRequestSchema,
      outputsSchema: AWSAPNSChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAPNSChannelResource = createAWSAPNSChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
