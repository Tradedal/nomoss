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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});
interface ResourceInputProperties {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
}
const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags to assign to the internet gateway.",
    }),
  ),
});
export type AWSInternetGatewayProps = ResourceInputProperties;
export const AWSInternetGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "internetgateway",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/InternetGatewayId"],
  });
export const AWSInternetGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInternetGatewayResourceSchema,
);
export interface AWSInternetGatewayOutputs {
  readonly InternetGatewayId?: string;
}
export const AWSInternetGatewayOutputsSchema = Schema.Struct({
  InternetGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});
export type AWSInternetGatewayRequest = ResourceInputProperties;
export const AWSInternetGatewayRequestSchema = ResourceInputProperties;
/**
 * The AWSInternetGatewayRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSInternetGatewayRelationshipIssues = [];
export const AWSInternetGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("internetgateway"),
});
/**
 * The AWSInternetGatewayResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSInternetGatewayResource<
  Props = AWSInternetGatewayProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "internetgateway";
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
        service: "ec2",
        resource: "internetgateway",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get InternetGatewayId(): Required<AWSInternetGatewayOutputs>["InternetGatewayId"] {
    const value: Required<AWSInternetGatewayOutputs>["InternetGatewayId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "InternetGatewayId",
        Schema.requiredKey(
          AWSInternetGatewayOutputsSchema.fields.InternetGatewayId,
        ),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSInternetGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSInternetGatewayOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSInternetGatewayDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInternetGatewayResource<Props> {
  const resource: AWSInternetGatewayResource<Props> =
    new AWSInternetGatewayResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSInternetGateway resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSInternetGateway = Effect.fn("AWSInternetGateway")(
  function* (input: { logicalId: string; props: AWSInternetGatewayProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSInternetGatewayPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSInternetGatewayResourceTypeSchema, {
      propsSchema: AWSInternetGatewayPropsSchema,
      requestSchema: AWSInternetGatewayRequestSchema,
      outputsSchema: AWSInternetGatewayOutputsSchema,
      props,
    });
    const resource: AWSInternetGatewayResource =
      createAWSInternetGatewayDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
