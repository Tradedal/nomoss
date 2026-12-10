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
export interface AWSUserPoolGroupProps {
  readonly Description?: string;
  readonly GroupName?: string;
  readonly Precedence?: number;
  readonly RoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly UserPoolId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
}
export const AWSUserPoolGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["GroupName"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/GroupName"],
  });
export const AWSUserPoolGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    GroupName: Schema.optionalKey(Schema.String),
    Precedence: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    RoleArn: Schema.optionalKey(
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
        Schema.String,
      ]),
    ),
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
  }),
  AWSUserPoolGroupResourceSchema,
);
export interface AWSUserPoolGroupOutputs {
  readonly UserPoolId: string;
  readonly GroupName?: string;
}
export const AWSUserPoolGroupOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  GroupName: Schema.optionalKey(Schema.String),
});
export interface AWSUserPoolGroupRequest {
  readonly Description?: string;
  readonly GroupName?: string;
  readonly Precedence?: number;
  readonly RoleArn?: string;
  readonly UserPoolId: string;
}
export const AWSUserPoolGroupRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  GroupName: Schema.optionalKey(Schema.String),
  Precedence: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
});
/**
 * The AWSUserPoolGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUserPoolGroupRelationshipIssues = [];
export const AWSUserPoolGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpoolgroup"),
});
/**
 * The AWSUserPoolGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUserPoolGroupResource<
  Props = AWSUserPoolGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpoolgroup";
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
        resource: "userpoolgroup",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId(): Required<AWSUserPoolGroupOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolGroupOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolGroupOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get GroupName(): Required<AWSUserPoolGroupOutputs>["GroupName"] {
    const value: Required<AWSUserPoolGroupOutputs>["GroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GroupName",
        Schema.requiredKey(AWSUserPoolGroupOutputsSchema.fields.GroupName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSUserPoolGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolGroupOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUserPoolGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolGroupResource<Props> {
  const resource: AWSUserPoolGroupResource<Props> =
    new AWSUserPoolGroupResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSUserPoolGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUserPoolGroup = Effect.fn("AWSUserPoolGroup")(
  function* (input: { logicalId: string; props: AWSUserPoolGroupProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSUserPoolGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSUserPoolGroupResourceTypeSchema, {
      propsSchema: AWSUserPoolGroupPropsSchema,
      requestSchema: AWSUserPoolGroupRequestSchema,
      outputsSchema: AWSUserPoolGroupOutputsSchema,
      props,
    });
    const resource: AWSUserPoolGroupResource =
      createAWSUserPoolGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
