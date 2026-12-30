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
  new globalThis.RegExp("^[\\w\\- ]+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AccountAlias: Schema.String.annotate({
    description: "An account alias associated with a customer's account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(30),
    resourcePattern_1,
  ),
});

export type AWSAccountAliasProps = typeof AWSAccountAliasPropsSchema.Type;

export const AWSAccountAliasResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "supportapp",
    resource: "accountalias",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountAliasResourceId"],
  });

export const AWSAccountAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccountAliasResourceSchema,
);

export type AWSAccountAliasOutputs = typeof AWSAccountAliasOutputsSchema.Type;

export const AWSAccountAliasOutputsSchema = Schema.Struct({
  AccountAliasResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier representing an alias tied to an account",
    }).check(
      Schema.isMinCodePoints(29),
      Schema.isMaxCodePoints(29),
      resourcePattern_1,
    ),
  ),
});

export type AWSAccountAliasRequest = typeof AWSAccountAliasRequestSchema.Type;

export const AWSAccountAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSAccountAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccountAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("supportapp"),
  resource: Schema.tag("accountalias"),
});

/**
 * The AWSAccountAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccountAliasResource<
  Props = AWSAccountAliasProps,
> extends ResourceDeclaration<
  typeof AWSAccountAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountAliasResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountAliasResourceId() {
    return this.readOutput(
      "AccountAliasResourceId",
      Schema.requiredKey(
        AWSAccountAliasOutputsSchema.fields.AccountAliasResourceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccountAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccountAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccountAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccountAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccountAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccountAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccountAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccountAliasResource(fields);
}

/**
 * The AWSAccountAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccountAlias = Effect.fn("AWSAccountAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccountAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccountAliasPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccountAliasResourceTypeSchema,
    {
      propsSchema: AWSAccountAliasPropsSchema,
      requestSchema: AWSAccountAliasRequestSchema,
      outputsSchema: AWSAccountAliasOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccountAliasResource = createAWSAccountAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
