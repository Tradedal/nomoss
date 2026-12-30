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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ProviderName: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  DisplayName: Schema.String,
  AcceptLanguage: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSPortfolioProps = typeof AWSPortfolioPropsSchema.Type;

export const AWSPortfolioResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "servicecatalog",
  resource: "portfolio",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPortfolioPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPortfolioResourceSchema,
);

export type AWSPortfolioOutputs = typeof AWSPortfolioOutputsSchema.Type;

export const AWSPortfolioOutputsSchema = Schema.Struct({
  PortfolioName: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSPortfolioRequest = typeof AWSPortfolioRequestSchema.Type;

export const AWSPortfolioRequestSchema = ResourceInputProperties;

/**
 * The AWSPortfolioResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortfolioResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("portfolio"),
});

/**
 * The AWSPortfolioResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortfolioResource<
  Props = AWSPortfolioProps,
> extends ResourceDeclaration<
  typeof AWSPortfolioResourceTypeSchema.Type,
  Props
> {
  /**
   * The PortfolioName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortfolioName() {
    return this.readOutput(
      "PortfolioName",
      Schema.requiredKey(AWSPortfolioOutputsSchema.fields.PortfolioName),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPortfolioOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPortfolioOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPortfolioOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPortfolioDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortfolioDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPortfolioResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortfolioResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortfolioResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortfolioResource(fields);
}

/**
 * The AWSPortfolio function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortfolio = Effect.fn("AWSPortfolio")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPortfolioProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPortfolioPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPortfolioResourceTypeSchema,
    {
      propsSchema: AWSPortfolioPropsSchema,
      requestSchema: AWSPortfolioRequestSchema,
      outputsSchema: AWSPortfolioOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPortfolioResource = createAWSPortfolioDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
