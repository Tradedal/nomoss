// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ResourceInputProperties = Schema.Struct({
  StateMachineArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  StateMachineRevisionId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSStateMachineVersionProps =
  typeof AWSStateMachineVersionPropsSchema.Type;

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

export type AWSStateMachineVersionOutputs =
  typeof AWSStateMachineVersionOutputsSchema.Type;

export const AWSStateMachineVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSStateMachineVersionRequest =
  typeof AWSStateMachineVersionRequestSchema.Type;

export const AWSStateMachineVersionRequestSchema = ResourceInputProperties;

export const AWSStateMachineVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("statemachineversion"),
});

/**
 * The AWSStateMachineVersionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSStateMachineVersionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSStateMachineVersion = Effect.fn("AWSStateMachineVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSStateMachineVersionProps;
  }) {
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
        retainOnDelete: input.retainOnDelete,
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
