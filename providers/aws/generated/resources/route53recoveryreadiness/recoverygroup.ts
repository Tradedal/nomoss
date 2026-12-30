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
  new globalThis.RegExp("[a-zA-Z0-9_]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  RecoveryGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the recovery group to create.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Cells: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    )
      .annotate({
        description:
          "A list of the cell Amazon Resource Names (ARNs) in the recovery group.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource.",
    }),
  ),
});

export type AWSRecoveryGroupProps = typeof AWSRecoveryGroupPropsSchema.Type;

export const AWSRecoveryGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53recoveryreadiness",
    resource: "recoverygroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RecoveryGroupName"]],
    },
    primaryIdentifier: ["/properties/RecoveryGroupName"],
  });

export const AWSRecoveryGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRecoveryGroupResourceSchema,
);

export type AWSRecoveryGroupOutputs = typeof AWSRecoveryGroupOutputsSchema.Type;

export const AWSRecoveryGroupOutputsSchema = Schema.Struct({
  RecoveryGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A collection of tags associated with a resource.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  RecoveryGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the recovery group to create.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSRecoveryGroupRequest = typeof AWSRecoveryGroupRequestSchema.Type;

export const AWSRecoveryGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSRecoveryGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRecoveryGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoveryreadiness"),
  resource: Schema.tag("recoverygroup"),
});

/**
 * The AWSRecoveryGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRecoveryGroupResource<
  Props = AWSRecoveryGroupProps,
> extends ResourceDeclaration<
  typeof AWSRecoveryGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The RecoveryGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecoveryGroupArn() {
    return this.readOutput(
      "RecoveryGroupArn",
      Schema.requiredKey(AWSRecoveryGroupOutputsSchema.fields.RecoveryGroupArn),
    );
  }
  /**
   * The RecoveryGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecoveryGroupName() {
    return this.readOutput(
      "RecoveryGroupName",
      Schema.requiredKey(
        AWSRecoveryGroupOutputsSchema.fields.RecoveryGroupName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRecoveryGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRecoveryGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRecoveryGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRecoveryGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRecoveryGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecoveryGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRecoveryGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRecoveryGroupResource(fields);
}

/**
 * The AWSRecoveryGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRecoveryGroup = Effect.fn("AWSRecoveryGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRecoveryGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRecoveryGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRecoveryGroupResourceTypeSchema,
      {
        propsSchema: AWSRecoveryGroupPropsSchema,
        requestSchema: AWSRecoveryGroupRequestSchema,
        outputsSchema: AWSRecoveryGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRecoveryGroupResource =
      createAWSRecoveryGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
