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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

export type AWSVpcLinkProps = typeof AWSVpcLinkPropsSchema.Type;

export const AWSVpcLinkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "vpclink",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SecurityGroupIds"], ["SubnetIds"]],
  },
  primaryIdentifier: ["/properties/VpcLinkId"],
});

export const AWSVpcLinkPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({
      description: "A list of subnet IDs to include in the VPC link.",
    }),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description: "A list of security group IDs for the VPC link.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The collection of tags. Each tag element is associated with a given resource.",
      }),
    ),
    Name: Schema.String.annotate({ description: "The name of the VPC link." }),
  }),
  AWSVpcLinkResourceSchema,
);

export type AWSVpcLinkOutputs = typeof AWSVpcLinkOutputsSchema.Type;

export const AWSVpcLinkOutputsSchema = Schema.Struct({
  VpcLinkId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSVpcLinkRequest = typeof AWSVpcLinkRequestSchema.Type;

export const AWSVpcLinkRequestSchema = Schema.Struct({
  SubnetIds: Schema.Array(Schema.String).annotate({
    description: "A list of subnet IDs to include in the VPC link.",
  }),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of security group IDs for the VPC link.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "The collection of tags. Each tag element is associated with a given resource.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the VPC link." }),
});

/**
 * The AWSVpcLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("vpclink"),
});

/**
 * The AWSVpcLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcLinkResource<
  Props = AWSVpcLinkProps,
> extends ResourceDeclaration<typeof AWSVpcLinkResourceTypeSchema.Type, Props> {
  /**
   * The VpcLinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcLinkId() {
    return this.readOutput(
      "VpcLinkId",
      Schema.requiredKey(AWSVpcLinkOutputsSchema.fields.VpcLinkId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcLinkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVpcLinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcLinkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcLinkResource(fields);
}

/**
 * The AWSVpcLink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcLink = Effect.fn("AWSVpcLink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVpcLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVpcLinkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVpcLinkResourceTypeSchema,
    {
      propsSchema: AWSVpcLinkPropsSchema,
      requestSchema: AWSVpcLinkRequestSchema,
      outputsSchema: AWSVpcLinkOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVpcLinkResource = createAWSVpcLinkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
