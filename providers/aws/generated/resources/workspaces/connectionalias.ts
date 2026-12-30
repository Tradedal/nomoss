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
  new globalThis.RegExp("^[.0-9a-zA-Z\\-]{1,255}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^wsca-[0-9a-z]{8,63}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ConnectionString: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

const ConnectionAliasAssociation = Schema.Struct({
  AssociationStatus: Schema.optionalKey(
    Schema.Literals([
      "NOT_ASSOCIATED",
      "PENDING_ASSOCIATION",
      "ASSOCIATED_WITH_OWNER_ACCOUNT",
      "ASSOCIATED_WITH_SHARED_ACCOUNT",
      "PENDING_DISASSOCIATION",
    ]),
  ),
  AssociatedAccountId: Schema.optionalKey(Schema.String),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_2,
    ),
  ),
  ConnectionIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "ConnectionAliasAssociation" });

export type AWSConnectionAliasProps = typeof AWSConnectionAliasPropsSchema.Type;

export const AWSConnectionAliasResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspaces",
    resource: "connectionalias",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConnectionString"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/AliasId"],
  });

export const AWSConnectionAliasPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectionAliasResourceSchema,
);

export type AWSConnectionAliasOutputs =
  typeof AWSConnectionAliasOutputsSchema.Type;

export const AWSConnectionAliasOutputsSchema = Schema.Struct({
  ConnectionAliasState: Schema.optionalKey(
    Schema.Literals(["CREATING", "CREATED", "DELETING"]),
  ),
  AliasId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(13),
      Schema.isMaxCodePoints(68),
      resourcePattern_4,
    ),
  ),
  Associations: Schema.optionalKey(Schema.Array(ConnectionAliasAssociation)),
});

export type AWSConnectionAliasRequest =
  typeof AWSConnectionAliasRequestSchema.Type;

export const AWSConnectionAliasRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectionAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspaces"),
  resource: Schema.tag("connectionalias"),
});

/**
 * The AWSConnectionAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionAliasResource<
  Props = AWSConnectionAliasProps,
> extends ResourceDeclaration<
  typeof AWSConnectionAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectionAliasState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionAliasState() {
    return this.readOutput(
      "ConnectionAliasState",
      Schema.requiredKey(
        AWSConnectionAliasOutputsSchema.fields.ConnectionAliasState,
      ),
    );
  }
  /**
   * The AliasId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AliasId() {
    return this.readOutput(
      "AliasId",
      Schema.requiredKey(AWSConnectionAliasOutputsSchema.fields.AliasId),
    );
  }
  /**
   * The Associations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Associations() {
    return this.readOutput(
      "Associations",
      Schema.requiredKey(AWSConnectionAliasOutputsSchema.fields.Associations),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionAliasResource(fields);
}

/**
 * The AWSConnectionAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectionAlias = Effect.fn("AWSConnectionAlias")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConnectionAliasProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConnectionAliasPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConnectionAliasResourceTypeSchema,
      {
        propsSchema: AWSConnectionAliasPropsSchema,
        requestSchema: AWSConnectionAliasRequestSchema,
        outputsSchema: AWSConnectionAliasOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConnectionAliasResource =
      createAWSConnectionAliasDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
