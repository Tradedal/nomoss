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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  PermissionsMode: Schema.String,
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  KmsKey: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.optionalKey(Schema.String),
});

export type AWSLedgerProps = typeof AWSLedgerPropsSchema.Type;

export const AWSLedgerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qldb",
  resource: "ledger",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSLedgerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLedgerResourceSchema,
);

export type AWSLedgerOutputs = typeof AWSLedgerOutputsSchema.Type;

export const AWSLedgerOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSLedgerRequest = typeof AWSLedgerRequestSchema.Type;

export const AWSLedgerRequestSchema = ResourceInputProperties;

/**
 * The AWSLedgerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLedgerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qldb"),
  resource: Schema.tag("ledger"),
});

/**
 * The AWSLedgerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLedgerResource<
  Props = AWSLedgerProps,
> extends ResourceDeclaration<typeof AWSLedgerResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLedgerOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLedgerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLedgerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLedgerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLedgerDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLedgerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLedgerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLedgerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLedgerResource(fields);
}

/**
 * The AWSLedger function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLedger = Effect.fn("AWSLedger")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLedgerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLedgerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLedgerResourceTypeSchema,
    {
      propsSchema: AWSLedgerPropsSchema,
      requestSchema: AWSLedgerRequestSchema,
      outputsSchema: AWSLedgerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLedgerResource = createAWSLedgerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
