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

export type AWSAPNSSandboxChannelProps =
  typeof AWSAPNSSandboxChannelPropsSchema.Type;

export const AWSAPNSSandboxChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "apnssandboxchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSAPNSSandboxChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAPNSSandboxChannelResourceSchema,
);

export type AWSAPNSSandboxChannelOutputs =
  typeof AWSAPNSSandboxChannelOutputsSchema.Type;

export const AWSAPNSSandboxChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAPNSSandboxChannelRequest =
  typeof AWSAPNSSandboxChannelRequestSchema.Type;

export const AWSAPNSSandboxChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSAPNSSandboxChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAPNSSandboxChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("apnssandboxchannel"),
});

/**
 * The AWSAPNSSandboxChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAPNSSandboxChannelResource<
  Props = AWSAPNSSandboxChannelProps,
> extends ResourceDeclaration<
  typeof AWSAPNSSandboxChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAPNSSandboxChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAPNSSandboxChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAPNSSandboxChannelOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAPNSSandboxChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAPNSSandboxChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAPNSSandboxChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAPNSSandboxChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAPNSSandboxChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAPNSSandboxChannelResource(fields);
}

/**
 * The AWSAPNSSandboxChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAPNSSandboxChannel = Effect.fn("AWSAPNSSandboxChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAPNSSandboxChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAPNSSandboxChannelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAPNSSandboxChannelResourceTypeSchema,
      {
        propsSchema: AWSAPNSSandboxChannelPropsSchema,
        requestSchema: AWSAPNSSandboxChannelRequestSchema,
        outputsSchema: AWSAPNSSandboxChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAPNSSandboxChannelResource =
      createAWSAPNSSandboxChannelDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
