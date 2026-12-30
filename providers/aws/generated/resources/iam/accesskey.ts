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
  Serial: Schema.optionalKey(Schema.Int),
  Status: Schema.optionalKey(Schema.String),
  UserName: Schema.String,
});

export type AWSAccessKeyProps = typeof AWSAccessKeyPropsSchema.Type;

export const AWSAccessKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iam",
  resource: "accesskey",
  operation: "create",
  stateSecretOutputKeys: ["SecretAccessKey"],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["UserName"], ["Serial"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSAccessKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessKeyResourceSchema,
);

export type AWSAccessKeyOutputs = typeof AWSAccessKeyOutputsSchema.Type;

export const AWSAccessKeyOutputsSchema = Schema.Struct({
  SecretAccessKey: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSAccessKeyRequest = typeof AWSAccessKeyRequestSchema.Type;

export const AWSAccessKeyRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("accesskey"),
});

/**
 * The AWSAccessKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessKeyResource<
  Props = AWSAccessKeyProps,
> extends ResourceDeclaration<
  typeof AWSAccessKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The SecretAccessKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecretAccessKey() {
    return this.readOutput(
      "SecretAccessKey",
      Schema.requiredKey(AWSAccessKeyOutputsSchema.fields.SecretAccessKey),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAccessKeyOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessKeyResource(fields);
}

/**
 * The AWSAccessKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessKey = Effect.fn("AWSAccessKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessKeyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessKeyResourceTypeSchema,
    {
      propsSchema: AWSAccessKeyPropsSchema,
      requestSchema: AWSAccessKeyRequestSchema,
      outputsSchema: AWSAccessKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessKeyResource = createAWSAccessKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
