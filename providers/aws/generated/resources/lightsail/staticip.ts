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
  StaticIpName: Schema.String.annotate({
    description: "The name of the static IP address.",
  }),
  AttachedTo: Schema.optionalKey(
    Schema.String.annotate({
      description: "The instance where the static IP is attached.",
    }),
  ),
});

export type AWSStaticIpProps = typeof AWSStaticIpPropsSchema.Type;

export const AWSStaticIpResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lightsail",
  resource: "staticip",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["StaticIpName"]],
  },
  primaryIdentifier: ["/properties/StaticIpName"],
});

export const AWSStaticIpPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStaticIpResourceSchema,
);

export type AWSStaticIpOutputs = typeof AWSStaticIpOutputsSchema.Type;

export const AWSStaticIpOutputsSchema = Schema.Struct({
  StaticIpArn: Schema.optionalKey(Schema.String),
  IsAttached: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value indicating whether the static IP is attached.",
    }),
  ),
  IpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "The static IP address." }),
  ),
  StaticIpName: Schema.String.annotate({
    description: "The name of the static IP address.",
  }),
});

export type AWSStaticIpRequest = typeof AWSStaticIpRequestSchema.Type;

export const AWSStaticIpRequestSchema = ResourceInputProperties;

/**
 * The AWSStaticIpResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStaticIpResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("staticip"),
});

/**
 * The AWSStaticIpResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStaticIpResource<
  Props = AWSStaticIpProps,
> extends ResourceDeclaration<
  typeof AWSStaticIpResourceTypeSchema.Type,
  Props
> {
  /**
   * The StaticIpArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StaticIpArn() {
    return this.readOutput(
      "StaticIpArn",
      Schema.requiredKey(AWSStaticIpOutputsSchema.fields.StaticIpArn),
    );
  }
  /**
   * The IsAttached getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsAttached() {
    return this.readOutput(
      "IsAttached",
      Schema.requiredKey(AWSStaticIpOutputsSchema.fields.IsAttached),
    );
  }
  /**
   * The IpAddress getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpAddress() {
    return this.readOutput(
      "IpAddress",
      Schema.requiredKey(AWSStaticIpOutputsSchema.fields.IpAddress),
    );
  }
  /**
   * The StaticIpName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StaticIpName() {
    return this.readOutput(
      "StaticIpName",
      AWSStaticIpOutputsSchema.fields.StaticIpName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStaticIpOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStaticIpOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStaticIpDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStaticIpDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStaticIpResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStaticIpResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStaticIpResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStaticIpResource(fields);
}

/**
 * The AWSStaticIp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStaticIp = Effect.fn("AWSStaticIp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStaticIpProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStaticIpPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStaticIpResourceTypeSchema,
    {
      propsSchema: AWSStaticIpPropsSchema,
      requestSchema: AWSStaticIpRequestSchema,
      outputsSchema: AWSStaticIpOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStaticIpResource = createAWSStaticIpDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
