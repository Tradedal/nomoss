// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([^:*\\/]+\\/?)*[^:*\\/]+$", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+", "u"),
);
export interface AWSResourcePolicyProps {
  readonly PolicyName: string;
  readonly PolicyDocument:
    | string
    | {
        readonly [x: string]: ResourceInputJson;
      };
}
export const AWSResourcePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "resourcepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PolicyName"]],
    },
    primaryIdentifier: ["/properties/PolicyName"],
  });
export const AWSResourcePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PolicyName: Schema.String.annotate({
      description: "A name for resource policy",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp ^([^:*\\/]+\\/?)*[^:*\\/]+$",
        }),
      ),
    PolicyDocument: Schema.Union([
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(5120).annotate({
            expected: "a string with at most 5120 code points",
          }),
        )
        .check(
          resourcePattern_2.annotate({
            expected:
              "a string matching the RegExp [\\u0009\\u000A\\u000D\\u0020-\\u00FF]+",
          }),
        ),
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ]).annotate({ description: "The policy document" }),
  }),
  AWSResourcePolicyResourceSchema,
);
export interface AWSResourcePolicyOutputs {
  readonly PolicyName: string;
}
export const AWSResourcePolicyOutputsSchema = Schema.Struct({
  PolicyName: Schema.String.annotate({
    description: "A name for resource policy",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      resourcePattern_1.annotate({
        expected: "a string matching the RegExp ^([^:*\\/]+\\/?)*[^:*\\/]+$",
      }),
    ),
});
export interface AWSResourcePolicyRequest {
  readonly PolicyName: string;
  readonly PolicyDocument:
    | string
    | {
        readonly [x: string]: Schema.Json;
      };
}
export const AWSResourcePolicyRequestSchema = Schema.Struct({
  PolicyName: Schema.String.annotate({
    description: "A name for resource policy",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      resourcePattern_1.annotate({
        expected: "a string matching the RegExp ^([^:*\\/]+\\/?)*[^:*\\/]+$",
      }),
    ),
  PolicyDocument: Schema.Union([
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(5120).annotate({
          expected: "a string with at most 5120 code points",
        }),
      )
      .check(
        resourcePattern_2.annotate({
          expected:
            "a string matching the RegExp [\\u0009\\u000A\\u000D\\u0020-\\u00FF]+",
        }),
      ),
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({ description: "The policy document" }),
});
/**
 * The AWSResourcePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResourcePolicyRelationshipIssues = [];
export const AWSResourcePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("logs"),
  resource: Schema.Literal("resourcepolicy"),
});
/**
 * The AWSResourcePolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSResourcePolicyResource<
  Props = AWSResourcePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "logs";
  readonly resource: "resourcepolicy";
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
        resource: "resourcepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get PolicyName(): Required<AWSResourcePolicyOutputs>["PolicyName"] {
    const value: Required<AWSResourcePolicyOutputs>["PolicyName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PolicyName",
        AWSResourcePolicyOutputsSchema.fields.PolicyName,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSResourcePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourcePolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSResourcePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourcePolicyResource<Props> {
  const resource: AWSResourcePolicyResource<Props> =
    new AWSResourcePolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSResourcePolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSResourcePolicy = Effect.fn("AWSResourcePolicy")(
  function* (input: { logicalId: string; props: AWSResourcePolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSResourcePolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSResourcePolicyResourceTypeSchema, {
      propsSchema: AWSResourcePolicyPropsSchema,
      requestSchema: AWSResourcePolicyRequestSchema,
      outputsSchema: AWSResourcePolicyOutputsSchema,
      props,
    });
    const resource: AWSResourcePolicyResource =
      createAWSResourcePolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
