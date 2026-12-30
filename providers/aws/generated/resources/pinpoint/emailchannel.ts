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
  ConfigurationSet: Schema.optionalKey(Schema.String),
  FromAddress: Schema.String,
  OrchestrationSendingRoleArn: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
  ApplicationId: Schema.String,
  Identity: Schema.String,
  RoleArn: Schema.optionalKey(Schema.String),
});

export type AWSEmailChannelProps = typeof AWSEmailChannelPropsSchema.Type;

export const AWSEmailChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpoint",
    resource: "emailchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEmailChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEmailChannelResourceSchema,
);

export type AWSEmailChannelOutputs = typeof AWSEmailChannelOutputsSchema.Type;

export const AWSEmailChannelOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSEmailChannelRequest = typeof AWSEmailChannelRequestSchema.Type;

export const AWSEmailChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSEmailChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEmailChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("emailchannel"),
});

/**
 * The AWSEmailChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEmailChannelResource<
  Props = AWSEmailChannelProps,
> extends ResourceDeclaration<
  typeof AWSEmailChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEmailChannelOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEmailChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEmailChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEmailChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEmailChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEmailChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEmailChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEmailChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEmailChannelResource(fields);
}

/**
 * The AWSEmailChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEmailChannel = Effect.fn("AWSEmailChannel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEmailChannelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEmailChannelPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEmailChannelResourceTypeSchema,
    {
      propsSchema: AWSEmailChannelPropsSchema,
      requestSchema: AWSEmailChannelRequestSchema,
      outputsSchema: AWSEmailChannelOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEmailChannelResource = createAWSEmailChannelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
