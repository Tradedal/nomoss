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
  ApplicationId: Schema.String,
  DestinationStreamArn: Schema.String,
  RoleArn: Schema.String,
});

export type AWSEventStreamProps = typeof AWSEventStreamPropsSchema.Type;

export const AWSEventStreamResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "pinpoint",
    resource: "eventstream",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSEventStreamPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventStreamResourceSchema,
);

export type AWSEventStreamOutputs = typeof AWSEventStreamOutputsSchema.Type;

export const AWSEventStreamOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSEventStreamRequest = typeof AWSEventStreamRequestSchema.Type;

export const AWSEventStreamRequestSchema = ResourceInputProperties;

/**
 * The AWSEventStreamResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("eventstream"),
});

/**
 * The AWSEventStreamResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventStreamResource<
  Props = AWSEventStreamProps,
> extends ResourceDeclaration<
  typeof AWSEventStreamResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEventStreamOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventStreamOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventStreamDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventStreamDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventStreamResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventStreamResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventStreamResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventStreamResource(fields);
}

/**
 * The AWSEventStream function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventStream = Effect.fn("AWSEventStream")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEventStreamPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventStreamResourceTypeSchema,
    {
      propsSchema: AWSEventStreamPropsSchema,
      requestSchema: AWSEventStreamRequestSchema,
      outputsSchema: AWSEventStreamOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventStreamResource = createAWSEventStreamDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
