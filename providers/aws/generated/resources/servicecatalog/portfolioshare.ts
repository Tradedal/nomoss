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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }),
  ),
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier.",
  }),
  AccountId: Schema.String.annotate({
    description: "The AWS account ID.",
  }).check(resourcePattern_1),
  ShareTagOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables or disables TagOptions sharing when creating the portfolio share.",
    }),
  ),
});

export type AWSPortfolioShareProps = typeof AWSPortfolioSharePropsSchema.Type;

export const AWSPortfolioShareResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "portfolioshare",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AccountId"], ["PortfolioId"]],
    },
    primaryIdentifier: ["/properties/PortfolioId", "/properties/AccountId"],
  });

export const AWSPortfolioSharePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPortfolioShareResourceSchema,
);

export type AWSPortfolioShareOutputs =
  typeof AWSPortfolioShareOutputsSchema.Type;

export const AWSPortfolioShareOutputsSchema = Schema.Struct({
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier.",
  }),
  AccountId: Schema.String.annotate({
    description: "The AWS account ID.",
  }).check(resourcePattern_1),
});

export type AWSPortfolioShareRequest =
  typeof AWSPortfolioShareRequestSchema.Type;

export const AWSPortfolioShareRequestSchema = ResourceInputProperties;

/**
 * The AWSPortfolioShareResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortfolioShareResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("portfolioshare"),
});

/**
 * The AWSPortfolioShareResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortfolioShareResource<
  Props = AWSPortfolioShareProps,
> extends ResourceDeclaration<
  typeof AWSPortfolioShareResourceTypeSchema.Type,
  Props
> {
  /**
   * The PortfolioId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortfolioId() {
    return this.readOutput(
      "PortfolioId",
      AWSPortfolioShareOutputsSchema.fields.PortfolioId,
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      AWSPortfolioShareOutputsSchema.fields.AccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPortfolioShareOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPortfolioShareOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPortfolioShareDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortfolioShareDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPortfolioShareResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortfolioShareResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortfolioShareResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortfolioShareResource(fields);
}

/**
 * The AWSPortfolioShare function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortfolioShare = Effect.fn("AWSPortfolioShare")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPortfolioShareProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPortfolioSharePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPortfolioShareResourceTypeSchema,
      {
        propsSchema: AWSPortfolioSharePropsSchema,
        requestSchema: AWSPortfolioShareRequestSchema,
        outputsSchema: AWSPortfolioShareOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPortfolioShareResource =
      createAWSPortfolioShareDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
