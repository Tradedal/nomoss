// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSVpcLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("vpclink"),
});

/**
 * The AWSVpcLinkResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSVpcLinkResource<
  Props = AWSVpcLinkProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "vpclink";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "apigatewayv2",
        resource: "vpclink",
      },
    });
  }
  /**
   * The VpcLinkId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get VpcLinkId(): Required<AWSVpcLinkOutputs>["VpcLinkId"] {
    const value: Required<AWSVpcLinkOutputs>["VpcLinkId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "VpcLinkId",
        Schema.requiredKey(AWSVpcLinkOutputsSchema.fields.VpcLinkId),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSVpcLinkOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVpcLinkOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSVpcLinkDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSVpcLinkDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcLinkResource<Props> {
  const resource: AWSVpcLinkResource<Props> = new AWSVpcLinkResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSVpcLink = Effect.fn("AWSVpcLink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSVpcLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSVpcLinkPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSVpcLinkResourceTypeSchema, {
    propsSchema: AWSVpcLinkPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSVpcLinkRequestSchema,
    outputsSchema: AWSVpcLinkOutputsSchema,
    props,
  });
  const resource: AWSVpcLinkResource = createAWSVpcLinkDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
