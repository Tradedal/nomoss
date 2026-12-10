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
export interface AWSLogStreamProps {
  readonly LogStreamName?: string;
  readonly LogGroupName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
}
export const AWSLogStreamResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "logs",
  resource: "logstream",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["LogGroupName"], ["LogStreamName"]],
  },
  primaryIdentifier: ["/properties/LogGroupName", "/properties/LogStreamName"],
});
export const AWSLogStreamPropsSchema = annotateResourceSchema(
  Schema.Struct({
    LogStreamName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the log stream. The name must be unique wihtin the log group.",
      }),
    ),
    LogGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the log group where the log stream is created.",
      }),
    ]),
  }),
  AWSLogStreamResourceSchema,
);
export interface AWSLogStreamOutputs {
  readonly LogGroupName: string;
  readonly LogStreamName?: string;
}
export const AWSLogStreamOutputsSchema = Schema.Struct({
  LogGroupName: Schema.String.annotate({
    description: "The name of the log group where the log stream is created.",
  }),
  LogStreamName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log stream. The name must be unique wihtin the log group.",
    }),
  ),
});
export interface AWSLogStreamRequest {
  readonly LogStreamName?: string;
  readonly LogGroupName: string;
}
export const AWSLogStreamRequestSchema = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the log stream. The name must be unique wihtin the log group.",
    }),
  ),
  LogGroupName: Schema.String.annotate({
    description: "The name of the log group where the log stream is created.",
  }),
});
/**
 * The AWSLogStreamRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSLogStreamRelationshipIssues = [];
export const AWSLogStreamResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("logs"),
  resource: Schema.Literal("logstream"),
});
/**
 * The AWSLogStreamResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSLogStreamResource<
  Props = AWSLogStreamProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "logs";
  readonly resource: "logstream";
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
        service: "logs",
        resource: "logstream",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName(): Required<AWSLogStreamOutputs>["LogGroupName"] {
    const value: Required<AWSLogStreamOutputs>["LogGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogGroupName",
        AWSLogStreamOutputsSchema.fields.LogGroupName,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LogStreamName(): Required<AWSLogStreamOutputs>["LogStreamName"] {
    const value: Required<AWSLogStreamOutputs>["LogStreamName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogStreamName",
        Schema.requiredKey(AWSLogStreamOutputsSchema.fields.LogStreamName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSLogStreamOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSLogStreamOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSLogStreamDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogStreamResource<Props> {
  const resource: AWSLogStreamResource<Props> = new AWSLogStreamResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSLogStream resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSLogStream = Effect.fn("AWSLogStream")(function* (input: {
  logicalId: string;
  props: AWSLogStreamProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSLogStreamPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSLogStreamResourceTypeSchema, {
    propsSchema: AWSLogStreamPropsSchema,
    requestSchema: AWSLogStreamRequestSchema,
    outputsSchema: AWSLogStreamOutputsSchema,
    props,
  });
  const resource: AWSLogStreamResource = createAWSLogStreamDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
