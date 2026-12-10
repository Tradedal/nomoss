// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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
export interface AWSVpcLinkProps {
  readonly SubnetIds: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "subnet";
      }>
    | string
  >;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string
  >;
  readonly Tags?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly Name: string;
}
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
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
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
export interface AWSVpcLinkOutputs {
  readonly VpcLinkId?: string;
}
export const AWSVpcLinkOutputsSchema = Schema.Struct({
  VpcLinkId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSVpcLinkRequest {
  readonly SubnetIds: globalThis.ReadonlyArray<string>;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Tags?: {
    readonly [x: string]: string;
  };
  readonly Name: string;
}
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
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
      Schema.String,
    ).annotate({
      description:
        "The collection of tags. Each tag element is associated with a given resource.",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the VPC link." }),
});
/**
 * The AWSVpcLinkRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVpcLinkRelationshipIssues = [];
export const AWSVpcLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("vpclink"),
});
/**
 * The AWSVpcLinkResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSVpcLink resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVpcLink = Effect.fn("AWSVpcLink")(function* (input: {
  logicalId: string;
  props: AWSVpcLinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSVpcLinkPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSVpcLinkResourceTypeSchema, {
    propsSchema: AWSVpcLinkPropsSchema,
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
