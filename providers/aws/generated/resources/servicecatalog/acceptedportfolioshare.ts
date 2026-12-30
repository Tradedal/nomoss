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
  new globalThis.RegExp("^(en|jp|zh)$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }).check(
      resourcePattern_1,
    ),
  ),
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
});

export type AWSAcceptedPortfolioShareProps =
  typeof AWSAcceptedPortfolioSharePropsSchema.Type;

export const AWSAcceptedPortfolioShareResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "acceptedportfolioshare",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AcceptLanguage"], ["PortfolioId"]],
    },
    primaryIdentifier: ["/properties/PortfolioId"],
  });

export const AWSAcceptedPortfolioSharePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAcceptedPortfolioShareResourceSchema,
);

export type AWSAcceptedPortfolioShareOutputs =
  typeof AWSAcceptedPortfolioShareOutputsSchema.Type;

export const AWSAcceptedPortfolioShareOutputsSchema = Schema.Struct({
  PortfolioId: Schema.String.annotate({
    description: "The portfolio identifier.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
});

export type AWSAcceptedPortfolioShareRequest =
  typeof AWSAcceptedPortfolioShareRequestSchema.Type;

export const AWSAcceptedPortfolioShareRequestSchema = ResourceInputProperties;

/**
 * The AWSAcceptedPortfolioShareResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAcceptedPortfolioShareResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("acceptedportfolioshare"),
});

/**
 * The AWSAcceptedPortfolioShareResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAcceptedPortfolioShareResource<
  Props = AWSAcceptedPortfolioShareProps,
> extends ResourceDeclaration<
  typeof AWSAcceptedPortfolioShareResourceTypeSchema.Type,
  Props
> {
  /**
   * The PortfolioId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortfolioId() {
    return this.readOutput(
      "PortfolioId",
      AWSAcceptedPortfolioShareOutputsSchema.fields.PortfolioId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAcceptedPortfolioShareOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAcceptedPortfolioShareOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAcceptedPortfolioShareDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAcceptedPortfolioShareDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAcceptedPortfolioShareResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAcceptedPortfolioShareResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAcceptedPortfolioShareResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAcceptedPortfolioShareResource(fields);
}

/**
 * The AWSAcceptedPortfolioShare function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAcceptedPortfolioShare = Effect.fn("AWSAcceptedPortfolioShare")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAcceptedPortfolioShareProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAcceptedPortfolioSharePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAcceptedPortfolioShareResourceTypeSchema,
      {
        propsSchema: AWSAcceptedPortfolioSharePropsSchema,
        requestSchema: AWSAcceptedPortfolioShareRequestSchema,
        outputsSchema: AWSAcceptedPortfolioShareOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAcceptedPortfolioShareResource =
      createAWSAcceptedPortfolioShareDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
