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
  ResourceArn: Schema.String,
  WebACLId: Schema.String,
});

export type AWSWebACLAssociationProps =
  typeof AWSWebACLAssociationPropsSchema.Type;

export const AWSWebACLAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafregional",
    resource: "webaclassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"], ["WebACLId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSWebACLAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWebACLAssociationResourceSchema,
);

export type AWSWebACLAssociationOutputs =
  typeof AWSWebACLAssociationOutputsSchema.Type;

export const AWSWebACLAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSWebACLAssociationRequest =
  typeof AWSWebACLAssociationRequestSchema.Type;

export const AWSWebACLAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSWebACLAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebACLAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafregional"),
  resource: Schema.tag("webaclassociation"),
});

/**
 * The AWSWebACLAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebACLAssociationResource<
  Props = AWSWebACLAssociationProps,
> extends ResourceDeclaration<
  typeof AWSWebACLAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWebACLAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebACLAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWebACLAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebACLAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebACLAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebACLAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebACLAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebACLAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebACLAssociationResource(fields);
}

/**
 * The AWSWebACLAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebACLAssociation = Effect.fn("AWSWebACLAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWebACLAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWebACLAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWebACLAssociationResourceTypeSchema,
      {
        propsSchema: AWSWebACLAssociationPropsSchema,
        requestSchema: AWSWebACLAssociationRequestSchema,
        outputsSchema: AWSWebACLAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWebACLAssociationResource =
      createAWSWebACLAssociationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
