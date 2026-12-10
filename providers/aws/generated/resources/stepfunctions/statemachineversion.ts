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

interface ResourceInputProperties {
  readonly StateMachineArn: string;
  readonly StateMachineRevisionId?: string;
  readonly Description?: string;
}
const ResourceInputProperties = Schema.Struct({
  StateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  StateMachineRevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});
export type AWSStateMachineVersionProps = ResourceInputProperties;
export const AWSStateMachineVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "stepfunctions",
    resource: "statemachineversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["StateMachineArn"],
        ["StateMachineRevisionId"],
        ["Description"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });
export const AWSStateMachineVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStateMachineVersionResourceSchema,
);
export interface AWSStateMachineVersionOutputs {
  readonly Arn?: string;
}
export const AWSStateMachineVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});
export type AWSStateMachineVersionRequest = ResourceInputProperties;
export const AWSStateMachineVersionRequestSchema = ResourceInputProperties;
/**
 * The AWSStateMachineVersionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSStateMachineVersionRelationshipIssues = [];
export const AWSStateMachineVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("statemachineversion"),
});
/**
 * The AWSStateMachineVersionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSStateMachineVersionResource<
  Props = AWSStateMachineVersionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "stepfunctions";
  readonly resource: "statemachineversion";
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
        service: "stepfunctions",
        resource: "statemachineversion",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSStateMachineVersionOutputs>["Arn"] {
    const value: Required<AWSStateMachineVersionOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSStateMachineVersionOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSStateMachineVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSStateMachineVersionOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSStateMachineVersionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateMachineVersionResource<Props> {
  const resource: AWSStateMachineVersionResource<Props> =
    new AWSStateMachineVersionResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSStateMachineVersion resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSStateMachineVersion = Effect.fn("AWSStateMachineVersion")(
  function* (input: { logicalId: string; props: AWSStateMachineVersionProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSStateMachineVersionPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSStateMachineVersionResourceTypeSchema,
      {
        propsSchema: AWSStateMachineVersionPropsSchema,
        requestSchema: AWSStateMachineVersionRequestSchema,
        outputsSchema: AWSStateMachineVersionOutputsSchema,
        props,
      },
    );
    const resource: AWSStateMachineVersionResource =
      createAWSStateMachineVersionDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
