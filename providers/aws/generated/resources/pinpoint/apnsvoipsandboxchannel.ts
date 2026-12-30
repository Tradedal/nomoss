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

export type AWSAPNSVoipSandboxChannelProps =
  typeof AWSAPNSVoipSandboxChannelPropsSchema.Type;

export const AWSAPNSVoipSandboxChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "apnsvoipsandboxchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSAPNSVoipSandboxChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAPNSVoipSandboxChannelResourceSchema,
);

export type AWSAPNSVoipSandboxChannelOutputs =
  typeof AWSAPNSVoipSandboxChannelOutputsSchema.Type;

export const AWSAPNSVoipSandboxChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAPNSVoipSandboxChannelRequest =
  typeof AWSAPNSVoipSandboxChannelRequestSchema.Type;

export const AWSAPNSVoipSandboxChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSAPNSVoipSandboxChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAPNSVoipSandboxChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("apnsvoipsandboxchannel"),
});

/**
 * The AWSAPNSVoipSandboxChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAPNSVoipSandboxChannelResource<
  Props = AWSAPNSVoipSandboxChannelProps,
> extends ResourceDeclaration<
  typeof AWSAPNSVoipSandboxChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAPNSVoipSandboxChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAPNSVoipSandboxChannelOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAPNSVoipSandboxChannelOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAPNSVoipSandboxChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAPNSVoipSandboxChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAPNSVoipSandboxChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAPNSVoipSandboxChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAPNSVoipSandboxChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAPNSVoipSandboxChannelResource(fields);
}

/**
 * The AWSAPNSVoipSandboxChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAPNSVoipSandboxChannel = Effect.fn("AWSAPNSVoipSandboxChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAPNSVoipSandboxChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAPNSVoipSandboxChannelPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAPNSVoipSandboxChannelResourceTypeSchema,
      {
        propsSchema: AWSAPNSVoipSandboxChannelPropsSchema,
        requestSchema: AWSAPNSVoipSandboxChannelRequestSchema,
        outputsSchema: AWSAPNSVoipSandboxChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAPNSVoipSandboxChannelResource =
      createAWSAPNSVoipSandboxChannelDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
