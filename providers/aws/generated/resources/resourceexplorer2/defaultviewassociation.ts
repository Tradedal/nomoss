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

const ResourceInputProperties = Schema.Struct({ ViewArn: Schema.String });

export type AWSDefaultViewAssociationProps =
  typeof AWSDefaultViewAssociationPropsSchema.Type;

export const AWSDefaultViewAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "resourceexplorer2",
    resource: "defaultviewassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AssociatedAwsPrincipal"],
  });

export const AWSDefaultViewAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDefaultViewAssociationResourceSchema,
);

export type AWSDefaultViewAssociationOutputs =
  typeof AWSDefaultViewAssociationOutputsSchema.Type;

export const AWSDefaultViewAssociationOutputsSchema = Schema.Struct({
  AssociatedAwsPrincipal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS principal that the default view is associated with, used as the unique identifier for this resource.",
    }).check(resourcePattern_1),
  ),
});

export type AWSDefaultViewAssociationRequest =
  typeof AWSDefaultViewAssociationRequestSchema.Type;

export const AWSDefaultViewAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSDefaultViewAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDefaultViewAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resourceexplorer2"),
  resource: Schema.tag("defaultviewassociation"),
});

/**
 * The AWSDefaultViewAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDefaultViewAssociationResource<
  Props = AWSDefaultViewAssociationProps,
> extends ResourceDeclaration<
  typeof AWSDefaultViewAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociatedAwsPrincipal getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedAwsPrincipal() {
    return this.readOutput(
      "AssociatedAwsPrincipal",
      Schema.requiredKey(
        AWSDefaultViewAssociationOutputsSchema.fields.AssociatedAwsPrincipal,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDefaultViewAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDefaultViewAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDefaultViewAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDefaultViewAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDefaultViewAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDefaultViewAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDefaultViewAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDefaultViewAssociationResource(fields);
}

/**
 * The AWSDefaultViewAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDefaultViewAssociation = Effect.fn("AWSDefaultViewAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDefaultViewAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDefaultViewAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDefaultViewAssociationResourceTypeSchema,
      {
        propsSchema: AWSDefaultViewAssociationPropsSchema,
        requestSchema: AWSDefaultViewAssociationRequestSchema,
        outputsSchema: AWSDefaultViewAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDefaultViewAssociationResource =
      createAWSDefaultViewAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
