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

export type AWSAPNSVoipChannelProps = typeof AWSAPNSVoipChannelPropsSchema.Type;

export const AWSAPNSVoipChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "apnsvoipchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSAPNSVoipChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAPNSVoipChannelResourceSchema,
);

export type AWSAPNSVoipChannelOutputs =
  typeof AWSAPNSVoipChannelOutputsSchema.Type;

export const AWSAPNSVoipChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAPNSVoipChannelRequest =
  typeof AWSAPNSVoipChannelRequestSchema.Type;

export const AWSAPNSVoipChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSAPNSVoipChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAPNSVoipChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("apnsvoipchannel"),
});

/**
 * The AWSAPNSVoipChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAPNSVoipChannelResource<
  Props = AWSAPNSVoipChannelProps,
> extends ResourceDeclaration<
  typeof AWSAPNSVoipChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAPNSVoipChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAPNSVoipChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAPNSVoipChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAPNSVoipChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAPNSVoipChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAPNSVoipChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAPNSVoipChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAPNSVoipChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAPNSVoipChannelResource(fields);
}

/**
 * The AWSAPNSVoipChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAPNSVoipChannel = Effect.fn("AWSAPNSVoipChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAPNSVoipChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAPNSVoipChannelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAPNSVoipChannelResourceTypeSchema,
      {
        propsSchema: AWSAPNSVoipChannelPropsSchema,
        requestSchema: AWSAPNSVoipChannelRequestSchema,
        outputsSchema: AWSAPNSVoipChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAPNSVoipChannelResource =
      createAWSAPNSVoipChannelDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
