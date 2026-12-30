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
  new globalThis.RegExp("\\w+|[a-z0-9]{12}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "\\w+|arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:stack\\/[a-zA-Z][-A-Za-z0-9]{0,127}\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:\\/applications\\/[a-z0-9]+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[-a-z]*:cloudformation:[a-z]{2}(-gov)?-[a-z]+-\\d:\\d{12}:stack\\/[a-zA-Z][-A-Za-z0-9]{0,127}\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  Application: Schema.String.annotate({
    description: "The name or the Id of the Application.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Resource: Schema.String.annotate({
    description: "The name or the Id of the Resource.",
  }).check(resourcePattern_2),
  ResourceType: Schema.Literal("CFN_STACK").annotate({
    description: "The type of the CFN Resource for now it's enum CFN_STACK.",
  }),
});

export type AWSResourceAssociationProps =
  typeof AWSResourceAssociationPropsSchema.Type;

export const AWSResourceAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalogappregistry",
    resource: "resourceassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Application"], ["Resource"], ["ResourceType"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationArn",
      "/properties/ResourceArn",
      "/properties/ResourceType",
    ],
  });

export const AWSResourceAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceAssociationResourceSchema,
);

export type AWSResourceAssociationOutputs =
  typeof AWSResourceAssociationOutputsSchema.Type;

export const AWSResourceAssociationOutputsSchema = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  ResourceArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  ResourceType: Schema.Literal("CFN_STACK").annotate({
    description: "The type of the CFN Resource for now it's enum CFN_STACK.",
  }),
});

export type AWSResourceAssociationRequest =
  typeof AWSResourceAssociationRequestSchema.Type;

export const AWSResourceAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalogappregistry"),
  resource: Schema.tag("resourceassociation"),
});

/**
 * The AWSResourceAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceAssociationResource<
  Props = AWSResourceAssociationProps,
> extends ResourceDeclaration<
  typeof AWSResourceAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      Schema.requiredKey(
        AWSResourceAssociationOutputsSchema.fields.ApplicationArn,
      ),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(
        AWSResourceAssociationOutputsSchema.fields.ResourceArn,
      ),
    );
  }
  /**
   * The ResourceType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceType() {
    return this.readOutput(
      "ResourceType",
      AWSResourceAssociationOutputsSchema.fields.ResourceType,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSResourceAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceAssociationResource(fields);
}

/**
 * The AWSResourceAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceAssociation = Effect.fn("AWSResourceAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceAssociationResourceTypeSchema,
      {
        propsSchema: AWSResourceAssociationPropsSchema,
        requestSchema: AWSResourceAssociationRequestSchema,
        outputsSchema: AWSResourceAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceAssociationResource =
      createAWSResourceAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
