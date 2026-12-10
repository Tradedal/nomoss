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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);
export interface AWSGatewayResponseProps {
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly ResponseType: string;
  readonly StatusCode?: string;
  readonly ResponseParameters?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly ResponseTemplates?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
}
export const AWSGatewayResponseResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "gatewayresponse",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResponseType"], ["RestApiId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSGatewayResponsePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RestApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    ResponseType: Schema.String.annotate({ description: "" }),
    StatusCode: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    ResponseParameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "" }),
    ),
    ResponseTemplates: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "" }),
    ),
  }),
  AWSGatewayResponseResourceSchema,
);
export interface AWSGatewayResponseOutputs {
  readonly Id?: string;
}
export const AWSGatewayResponseOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSGatewayResponseRequest {
  readonly RestApiId: string;
  readonly ResponseType: string;
  readonly StatusCode?: string;
  readonly ResponseParameters?: {
    readonly [x: string]: string;
  };
  readonly ResponseTemplates?: {
    readonly [x: string]: string;
  };
}
export const AWSGatewayResponseRequestSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  ResponseType: Schema.String.annotate({ description: "" }),
  StatusCode: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ResponseParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  ResponseTemplates: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
});
/**
 * The AWSGatewayResponseRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSGatewayResponseRelationshipIssues = [];
export const AWSGatewayResponseResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("gatewayresponse"),
});
/**
 * The AWSGatewayResponseResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSGatewayResponseResource<
  Props = AWSGatewayResponseProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "gatewayresponse";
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
        service: "apigateway",
        resource: "gatewayresponse",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSGatewayResponseOutputs>["Id"] {
    const value: Required<AWSGatewayResponseOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSGatewayResponseOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSGatewayResponseOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGatewayResponseOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSGatewayResponseDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayResponseResource<Props> {
  const resource: AWSGatewayResponseResource<Props> =
    new AWSGatewayResponseResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSGatewayResponse resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSGatewayResponse = Effect.fn("AWSGatewayResponse")(
  function* (input: { logicalId: string; props: AWSGatewayResponseProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSGatewayResponsePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSGatewayResponseResourceTypeSchema, {
      propsSchema: AWSGatewayResponsePropsSchema,
      requestSchema: AWSGatewayResponseRequestSchema,
      outputsSchema: AWSGatewayResponseOutputsSchema,
      props,
    });
    const resource: AWSGatewayResponseResource =
      createAWSGatewayResponseDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
