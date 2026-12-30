// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceArn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ResourceArn",
  }),
);

export type AWSWebACLAssociationProps =
  typeof AWSWebACLAssociationPropsSchema.Type;

export const AWSWebACLAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafv2",
    resource: "webaclassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"], ["WebACLArn"]],
    },
    primaryIdentifier: ["/properties/ResourceArn", "/properties/WebACLArn"],
  });

export const AWSWebACLAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ResourceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticloadbalancingv2"),
            resource: Schema.Literal("loadbalancer"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LoadBalancerArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("wafv2"),
            resource: Schema.Literal("webacl"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      ResourceArn,
    ]),
    WebACLArn: ResourceArn,
  }),
  AWSWebACLAssociationResourceSchema,
);

export type AWSWebACLAssociationOutputs =
  typeof AWSWebACLAssociationOutputsSchema.Type;

export const AWSWebACLAssociationOutputsSchema = Schema.Struct({
  ResourceArn: ResourceArn,
  WebACLArn: ResourceArn,
});

export type AWSWebACLAssociationRequest =
  typeof AWSWebACLAssociationRequestSchema.Type;

export const AWSWebACLAssociationRequestSchema = Schema.Struct({
  ResourceArn: ResourceArn,
  WebACLArn: ResourceArn,
});

/**
 * The AWSWebACLAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebACLAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafv2"),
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
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      AWSWebACLAssociationOutputsSchema.fields.ResourceArn,
    );
  }
  /**
   * The WebACLArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebACLArn() {
    return this.readOutput(
      "WebACLArn",
      AWSWebACLAssociationOutputsSchema.fields.WebACLArn,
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
