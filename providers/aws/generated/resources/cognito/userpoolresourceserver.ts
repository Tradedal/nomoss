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

interface ResourceServerScopeType {
  readonly ScopeDescription: string;
  readonly ScopeName: string;
}
const ResourceServerScopeType = Schema.Struct({
  ScopeDescription: Schema.String,
  ScopeName: Schema.String,
}).annotate({ identifier: "ResourceServerScopeType" });
type ResourceInputItems = globalThis.ReadonlyArray<ResourceServerScopeType>;
const ResourceInputItems = Schema.Array(ResourceServerScopeType);
export interface AWSUserPoolResourceServerProps {
  readonly UserPoolId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly Identifier: string;
  readonly Name: string;
  readonly Scopes?: ResourceInputItems;
}
export const AWSUserPoolResourceServerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolresourceserver",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["Identifier"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/Identifier"],
  });
export const AWSUserPoolResourceServerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.Union([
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
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Identifier: Schema.String,
    Name: Schema.String,
    Scopes: Schema.optionalKey(ResourceInputItems),
  }),
  AWSUserPoolResourceServerResourceSchema,
);
export interface AWSUserPoolResourceServerOutputs {
  readonly UserPoolId: string;
  readonly Identifier: string;
}
export const AWSUserPoolResourceServerOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Identifier: Schema.String,
});
export interface AWSUserPoolResourceServerRequest {
  readonly UserPoolId: string;
  readonly Identifier: string;
  readonly Name: string;
  readonly Scopes?: ResourceInputItems;
}
export const AWSUserPoolResourceServerRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Identifier: Schema.String,
  Name: Schema.String,
  Scopes: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSUserPoolResourceServerRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUserPoolResourceServerRelationshipIssues = [];
export const AWSUserPoolResourceServerResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolresourceserver"),
});
/**
 * The AWSUserPoolResourceServerResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUserPoolResourceServerResource<
  Props = AWSUserPoolResourceServerProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolresourceserver";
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
        service: "cognito",
        resource: "userpoolresourceserver",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId(): Required<AWSUserPoolResourceServerOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolResourceServerOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolResourceServerOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Identifier(): Required<AWSUserPoolResourceServerOutputs>["Identifier"] {
    const value: Required<AWSUserPoolResourceServerOutputs>["Identifier"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Identifier",
        AWSUserPoolResourceServerOutputsSchema.fields.Identifier,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<
    Name extends keyof typeof AWSUserPoolResourceServerOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolResourceServerOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUserPoolResourceServerDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolResourceServerResource<Props> {
  const resource: AWSUserPoolResourceServerResource<Props> =
    new AWSUserPoolResourceServerResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSUserPoolResourceServer resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUserPoolResourceServer = Effect.fn("AWSUserPoolResourceServer")(
  function* (input: {
    logicalId: string;
    props: AWSUserPoolResourceServerProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSUserPoolResourceServerPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSUserPoolResourceServerResourceTypeSchema,
      {
        propsSchema: AWSUserPoolResourceServerPropsSchema,
        requestSchema: AWSUserPoolResourceServerRequestSchema,
        outputsSchema: AWSUserPoolResourceServerOutputsSchema,
        props,
      },
    );
    const resource: AWSUserPoolResourceServerResource =
      createAWSUserPoolResourceServerDeclaration(
        key,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
