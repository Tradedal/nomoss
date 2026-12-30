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

const IPSetDescriptor = Schema.Struct({
  Type: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "IPSetDescriptor" });

const ResourceInputProperties = Schema.Struct({
  IPSetDescriptors: Schema.optionalKey(
    Schema.Array(IPSetDescriptor).check(Schema.isUnique()),
  ),
  Name: Schema.String,
});

export type AWSIPSetProps = typeof AWSIPSetPropsSchema.Type;

export const AWSIPSetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "waf",
  resource: "ipset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSIPSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPSetResourceSchema,
);

export type AWSIPSetOutputs = typeof AWSIPSetOutputsSchema.Type;

export const AWSIPSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSIPSetRequest = typeof AWSIPSetRequestSchema.Type;

export const AWSIPSetRequestSchema = ResourceInputProperties;

/**
 * The AWSIPSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("waf"),
  resource: Schema.tag("ipset"),
});

/**
 * The AWSIPSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPSetResource<
  Props = AWSIPSetProps,
> extends ResourceDeclaration<typeof AWSIPSetResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSIPSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPSetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIPSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPSetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIPSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPSetResource(fields);
}

/**
 * The AWSIPSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPSet = Effect.fn("AWSIPSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIPSetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIPSetResourceTypeSchema, {
    propsSchema: AWSIPSetPropsSchema,
    requestSchema: AWSIPSetRequestSchema,
    outputsSchema: AWSIPSetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIPSetResource = createAWSIPSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
