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

export type AWSResolverRuleAssociationProps =
  typeof AWSResolverRuleAssociationPropsSchema.Type;

export const AWSResolverRuleAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverruleassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["VPCId"], ["ResolverRuleId"]],
    },
    primaryIdentifier: ["/properties/ResolverRuleAssociationId"],
  });

export const AWSResolverRuleAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VPCId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the VPC that you associated the Resolver rule with.",
      }),
    ]),
    ResolverRuleId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("route53resolver"),
            resource: Schema.Literal("resolverrule"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ResolverRuleId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the Resolver rule that you associated with the VPC that is specified by ``VPCId``.",
      }),
    ]),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of an association between a Resolver rule and a VPC.\n The name can be up to 64 characters long and can contain letters (a-z, A-Z), numbers (0-9), hyphens (-), underscores (_), and spaces. The name cannot consist of only numbers.",
      }),
    ),
  }),
  AWSResolverRuleAssociationResourceSchema,
);

export type AWSResolverRuleAssociationOutputs =
  typeof AWSResolverRuleAssociationOutputsSchema.Type;

export const AWSResolverRuleAssociationOutputsSchema = Schema.Struct({
  ResolverRuleAssociationId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSResolverRuleAssociationRequest =
  typeof AWSResolverRuleAssociationRequestSchema.Type;

export const AWSResolverRuleAssociationRequestSchema = Schema.Struct({
  VPCId: Schema.String.annotate({
    description:
      "The ID of the VPC that you associated the Resolver rule with.",
  }),
  ResolverRuleId: Schema.String.annotate({
    description:
      "The ID of the Resolver rule that you associated with the VPC that is specified by ``VPCId``.",
  }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an association between a Resolver rule and a VPC.\n The name can be up to 64 characters long and can contain letters (a-z, A-Z), numbers (0-9), hyphens (-), underscores (_), and spaces. The name cannot consist of only numbers.",
    }),
  ),
});

/**
 * The AWSResolverRuleAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverRuleAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("resolverruleassociation"),
});

/**
 * The AWSResolverRuleAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverRuleAssociationResource<
  Props = AWSResolverRuleAssociationProps,
> extends ResourceDeclaration<
  typeof AWSResolverRuleAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResolverRuleAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResolverRuleAssociationId() {
    return this.readOutput(
      "ResolverRuleAssociationId",
      Schema.requiredKey(
        AWSResolverRuleAssociationOutputsSchema.fields
          .ResolverRuleAssociationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResolverRuleAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResolverRuleAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResolverRuleAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverRuleAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResolverRuleAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverRuleAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverRuleAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverRuleAssociationResource(fields);
}

/**
 * The AWSResolverRuleAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverRuleAssociation = Effect.fn(
  "AWSResolverRuleAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResolverRuleAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSResolverRuleAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResolverRuleAssociationResourceTypeSchema,
    {
      propsSchema: AWSResolverRuleAssociationPropsSchema,
      requestSchema: AWSResolverRuleAssociationRequestSchema,
      outputsSchema: AWSResolverRuleAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResolverRuleAssociationResource =
    createAWSResolverRuleAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
