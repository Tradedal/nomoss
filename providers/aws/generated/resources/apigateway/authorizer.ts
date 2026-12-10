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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
export interface AWSAuthorizerProps {
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly AuthType?: string;
  readonly AuthorizerCredentials?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly AuthorizerResultTtlInSeconds?: number;
  readonly AuthorizerUri?: string;
  readonly IdentitySource?: string;
  readonly IdentityValidationExpression?: string;
  readonly Name: string;
  readonly ProviderARNs?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string
  >;
  readonly Type: string;
}
export const AWSAuthorizerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "authorizer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RestApiId"]],
  },
  primaryIdentifier: ["/properties/RestApiId", "/properties/AuthorizerId"],
});
export const AWSAuthorizerPropsSchema = annotateResourceSchema(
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
    AuthType: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    AuthorizerCredentials: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ description: "" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    AuthorizerUri: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    IdentitySource: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    IdentityValidationExpression: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Name: Schema.String.annotate({ description: "" }),
    ProviderARNs: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("cognito"),
                resource: Schema.Literal("userpool"),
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
          Schema.String,
        ]),
      )
        .annotate({ description: "" })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    Type: Schema.String.annotate({ description: "" }),
  }),
  AWSAuthorizerResourceSchema,
);
export interface AWSAuthorizerOutputs {
  readonly AuthorizerId?: string;
  readonly RestApiId: string;
}
export const AWSAuthorizerOutputsSchema = Schema.Struct({
  AuthorizerId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
});
export interface AWSAuthorizerRequest {
  readonly RestApiId: string;
  readonly AuthType?: string;
  readonly AuthorizerCredentials?: string;
  readonly AuthorizerResultTtlInSeconds?: number;
  readonly AuthorizerUri?: string;
  readonly IdentitySource?: string;
  readonly IdentityValidationExpression?: string;
  readonly Name: string;
  readonly ProviderARNs?: globalThis.ReadonlyArray<string>;
  readonly Type: string;
}
export const AWSAuthorizerRequestSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  AuthType: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AuthorizerCredentials: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  AuthorizerUri: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  IdentitySource: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  IdentityValidationExpression: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Name: Schema.String.annotate({ description: "" }),
  ProviderARNs: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  Type: Schema.String.annotate({ description: "" }),
});
/**
 * The AWSAuthorizerRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSAuthorizerRelationshipIssues = [];
export const AWSAuthorizerResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("authorizer"),
});
/**
 * The AWSAuthorizerResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSAuthorizerResource<
  Props = AWSAuthorizerProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "authorizer";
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
        resource: "authorizer",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AuthorizerId(): Required<AWSAuthorizerOutputs>["AuthorizerId"] {
    const value: Required<AWSAuthorizerOutputs>["AuthorizerId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AuthorizerId",
        Schema.requiredKey(AWSAuthorizerOutputsSchema.fields.AuthorizerId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSAuthorizerOutputs>["RestApiId"] {
    const value: Required<AWSAuthorizerOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSAuthorizerOutputsSchema.fields.RestApiId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSAuthorizerOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAuthorizerOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSAuthorizerDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAuthorizerResource<Props> {
  const resource: AWSAuthorizerResource<Props> =
    new AWSAuthorizerResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSAuthorizer resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSAuthorizer = Effect.fn("AWSAuthorizer")(function* (input: {
  logicalId: string;
  props: AWSAuthorizerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSAuthorizerPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSAuthorizerResourceTypeSchema, {
    propsSchema: AWSAuthorizerPropsSchema,
    requestSchema: AWSAuthorizerRequestSchema,
    outputsSchema: AWSAuthorizerOutputsSchema,
    props,
  });
  const resource: AWSAuthorizerResource = createAWSAuthorizerDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
