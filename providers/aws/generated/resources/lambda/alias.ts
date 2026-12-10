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

interface ProvisionedConcurrencyConfiguration {
  readonly ProvisionedConcurrentExecutions: number;
}
const ProvisionedConcurrencyConfiguration = Schema.Struct({
  ProvisionedConcurrentExecutions: Schema.Number.annotate({
    description:
      "The amount of provisioned concurrency to allocate for the alias.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    "A provisioned concurrency configuration for a function's alias.",
  identifier: "ProvisionedConcurrencyConfiguration",
});
interface VersionWeight {
  readonly FunctionWeight: number;
  readonly FunctionVersion: string;
}
const VersionWeight = Schema.Struct({
  FunctionWeight: Schema.Number.annotate({
    description:
      "The percentage of traffic that the alias routes to the second version.",
  }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  FunctionVersion: Schema.String.annotate({
    description: "The qualifier of the second version.",
  }),
}).annotate({
  description: "The traffic-shifting configuration of a Lambda function alias.",
  identifier: "VersionWeight",
});
interface AliasRoutingConfiguration {
  readonly AdditionalVersionWeights?: globalThis.ReadonlyArray<VersionWeight>;
}
const AliasRoutingConfiguration = Schema.Struct({
  AdditionalVersionWeights: Schema.optionalKey(
    Schema.Array(VersionWeight)
      .annotate({
        description:
          "The second version, and the percentage of traffic that's routed to it.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description: "The traffic-shifting configuration of a Lambda function alias.",
  identifier: "AliasRoutingConfiguration",
});
export interface AWSAliasProps {
  readonly FunctionName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly ProvisionedConcurrencyConfig?: ProvisionedConcurrencyConfiguration;
  readonly Description?: string;
  readonly FunctionVersion:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | string;
  readonly RoutingConfig?: AliasRoutingConfiguration;
  readonly Name: string;
}
export const AWSAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lambda",
  resource: "alias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["FunctionName"]],
  },
  primaryIdentifier: ["/properties/AliasArn"],
});
export const AWSAliasPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FunctionName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the Lambda function.",
      }),
    ]),
    ProvisionedConcurrencyConfig: Schema.optionalKey(
      ProvisionedConcurrencyConfiguration,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the alias." }),
    ),
    FunctionVersion: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Version"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The function version that the alias invokes.",
      }),
    ]),
    RoutingConfig: Schema.optionalKey(AliasRoutingConfiguration),
    Name: Schema.String.annotate({ description: "The name of the alias." }),
  }),
  AWSAliasResourceSchema,
);
export interface AWSAliasOutputs {
  readonly AliasArn?: string;
}
export const AWSAliasOutputsSchema = Schema.Struct({
  AliasArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Lambda Alias ARN generated by the service.",
    }),
  ),
});
export interface AWSAliasRequest {
  readonly FunctionName: string;
  readonly ProvisionedConcurrencyConfig?: ProvisionedConcurrencyConfiguration;
  readonly Description?: string;
  readonly FunctionVersion: string;
  readonly RoutingConfig?: AliasRoutingConfiguration;
  readonly Name: string;
}
export const AWSAliasRequestSchema = Schema.Struct({
  FunctionName: Schema.String.annotate({
    description: "The name of the Lambda function.",
  }),
  ProvisionedConcurrencyConfig: Schema.optionalKey(
    ProvisionedConcurrencyConfiguration,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the alias." }),
  ),
  FunctionVersion: Schema.String.annotate({
    description: "The function version that the alias invokes.",
  }),
  RoutingConfig: Schema.optionalKey(AliasRoutingConfiguration),
  Name: Schema.String.annotate({ description: "The name of the alias." }),
});
/**
 * The AWSAliasRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSAliasRelationshipIssues = [];
export const AWSAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("alias"),
});
/**
 * The AWSAliasResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSAliasResource<Props = AWSAliasProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "alias";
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
        service: "lambda",
        resource: "alias",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AliasArn(): Required<AWSAliasOutputs>["AliasArn"] {
    const value: Required<AWSAliasOutputs>["AliasArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AliasArn",
        Schema.requiredKey(AWSAliasOutputsSchema.fields.AliasArn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSAliasOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSAliasOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSAliasDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAliasResource<Props> {
  const resource: AWSAliasResource<Props> = new AWSAliasResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSAlias resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSAlias = Effect.fn("AWSAlias")(function* (input: {
  logicalId: string;
  props: AWSAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSAliasPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSAliasResourceTypeSchema, {
    propsSchema: AWSAliasPropsSchema,
    requestSchema: AWSAliasRequestSchema,
    outputsSchema: AWSAliasOutputsSchema,
    props,
  });
  const resource: AWSAliasResource = createAWSAliasDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
