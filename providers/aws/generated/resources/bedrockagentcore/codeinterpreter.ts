// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]+:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter\\/aws\\.codeinterpreter\\.v1$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^aws\\.codeinterpreter\\.v1$", "u"),
);

const ResourceInputProperties = Schema.Record(Schema.String, Schema.Never);

export type AWSCodeInterpreterProps = typeof AWSCodeInterpreterPropsSchema.Type;

export const AWSCodeInterpreterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "codeinterpreter",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/CodeInterpreterArn"],
  });

export const AWSCodeInterpreterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCodeInterpreterResourceSchema,
);

export type AWSCodeInterpreterOutputs =
  typeof AWSCodeInterpreterOutputsSchema.Type;

export const AWSCodeInterpreterOutputsSchema = Schema.Struct({
  CodeInterpreterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the code interpreter.",
    }).check(resourcePattern_1),
  ),
  CodeInterpreterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the code interpreter.",
    }).check(resourcePattern_2),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "CREATE_FAILED",
      "READY",
      "DELETING",
      "DELETE_FAILED",
      "DELETED",
    ]).annotate({ description: "The current status of the code interpreter." }),
  ),
});

export type AWSCodeInterpreterRequest =
  typeof AWSCodeInterpreterRequestSchema.Type;

export const AWSCodeInterpreterRequestSchema = ResourceInputProperties;

/**
 * The AWSCodeInterpreterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCodeInterpreterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("codeinterpreter"),
});

/**
 * The AWSCodeInterpreterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCodeInterpreterResource<
  Props = AWSCodeInterpreterProps,
> extends ResourceDeclaration<
  typeof AWSCodeInterpreterResourceTypeSchema.Type,
  Props
> {
  /**
   * The CodeInterpreterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CodeInterpreterArn() {
    return this.readOutput(
      "CodeInterpreterArn",
      Schema.requiredKey(
        AWSCodeInterpreterOutputsSchema.fields.CodeInterpreterArn,
      ),
    );
  }
  /**
   * The CodeInterpreterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CodeInterpreterId() {
    return this.readOutput(
      "CodeInterpreterId",
      Schema.requiredKey(
        AWSCodeInterpreterOutputsSchema.fields.CodeInterpreterId,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCodeInterpreterOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCodeInterpreterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCodeInterpreterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCodeInterpreterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCodeInterpreterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCodeInterpreterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeInterpreterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCodeInterpreterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCodeInterpreterResource(fields);
}

/**
 * The AWSCodeInterpreter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCodeInterpreter = Effect.fn("AWSCodeInterpreter")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCodeInterpreterProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCodeInterpreterPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCodeInterpreterResourceTypeSchema,
      {
        propsSchema: AWSCodeInterpreterPropsSchema,
        requestSchema: AWSCodeInterpreterRequestSchema,
        outputsSchema: AWSCodeInterpreterOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCodeInterpreterResource =
      createAWSCodeInterpreterDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
