// Generated from the CloudFormation Registry resource schema. Do not edit.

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

/**
 * The AWSStateMachineVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStateMachineVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("stepfunctions"),
  resource: Schema.tag("statemachineversion"),
});

/**
 * The AWSStateMachineVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStateMachineVersionResource<
  Props = AWSStateMachineVersionProps,
> extends ResourceDeclaration<
  typeof AWSStateMachineVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStateMachineVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStateMachineVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSStateMachineVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStateMachineVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStateMachineVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStateMachineVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateMachineVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStateMachineVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStateMachineVersionResource(fields);
}

/**
 * The AWSStateMachineVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStateMachineVersion = Effect.fn("AWSStateMachineVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStateMachineVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSStateMachineVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStateMachineVersionResourceTypeSchema,
      {
        propsSchema: AWSStateMachineVersionPropsSchema,
        requestSchema: AWSStateMachineVersionRequestSchema,
        outputsSchema: AWSStateMachineVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStateMachineVersionResource =
      createAWSStateMachineVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
