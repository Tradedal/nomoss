// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^alias\\/[a-zA-Z0-9/_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:payment-cryptography:[a-z]{2}-[a-z]{1,16}-[0-9]+:[0-9]{12}:key\\/[0-9a-zA-Z]{16,64}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinCodePoints(7),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  KeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(70),
      Schema.isMaxCodePoints(150),
      resourcePattern_2,
    ),
  ),
});

export type AWSAliasProps = typeof AWSAliasPropsSchema.Type;

export const AWSAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "paymentcryptography",
  resource: "alias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AliasName"]],
  },
  primaryIdentifier: ["/properties/AliasName"],
});

export const AWSAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAliasResourceSchema,
);

export type AWSAliasOutputs = typeof AWSAliasOutputsSchema.Type;

export const AWSAliasOutputsSchema = Schema.Struct({
  AliasName: Schema.String.check(
    Schema.isMinCodePoints(7),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSAliasRequest = typeof AWSAliasRequestSchema.Type;

export const AWSAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("paymentcryptography"),
  resource: Schema.tag("alias"),
});

/**
 * The AWSAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAliasResource<
  Props = AWSAliasProps,
> extends ResourceDeclaration<typeof AWSAliasResourceTypeSchema.Type, Props> {
  /**
   * The AliasName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasName() {
    return this.readOutput("AliasName", AWSAliasOutputsSchema.fields.AliasName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAliasOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAliasDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAliasResource(fields);
}

/**
 * The AWSAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAlias = Effect.fn("AWSAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAliasPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAliasResourceTypeSchema, {
    propsSchema: AWSAliasPropsSchema,
    requestSchema: AWSAliasRequestSchema,
    outputsSchema: AWSAliasOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAliasResource = createAWSAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
