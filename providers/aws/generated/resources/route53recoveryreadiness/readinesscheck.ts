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
  ResourceSetName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the resource set to check.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  ReadinessCheckName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the ReadinessCheck to create.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource.",
    }),
  ),
});

export type AWSReadinessCheckProps = typeof AWSReadinessCheckPropsSchema.Type;

export const AWSReadinessCheckResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53recoveryreadiness",
    resource: "readinesscheck",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ReadinessCheckName"]],
    },
    primaryIdentifier: ["/properties/ReadinessCheckName"],
  });

export const AWSReadinessCheckPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReadinessCheckResourceSchema,
);

export type AWSReadinessCheckOutputs =
  typeof AWSReadinessCheckOutputsSchema.Type;

export const AWSReadinessCheckOutputsSchema = Schema.Struct({
  ReadinessCheckArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the readiness check.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  ReadinessCheckName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the ReadinessCheck to create.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSReadinessCheckRequest =
  typeof AWSReadinessCheckRequestSchema.Type;

export const AWSReadinessCheckRequestSchema = ResourceInputProperties;

/**
 * The AWSReadinessCheckResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReadinessCheckResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoveryreadiness"),
  resource: Schema.tag("readinesscheck"),
});

/**
 * The AWSReadinessCheckResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReadinessCheckResource<
  Props = AWSReadinessCheckProps,
> extends ResourceDeclaration<
  typeof AWSReadinessCheckResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReadinessCheckArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReadinessCheckArn() {
    return this.readOutput(
      "ReadinessCheckArn",
      Schema.requiredKey(
        AWSReadinessCheckOutputsSchema.fields.ReadinessCheckArn,
      ),
    );
  }
  /**
   * The ReadinessCheckName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReadinessCheckName() {
    return this.readOutput(
      "ReadinessCheckName",
      Schema.requiredKey(
        AWSReadinessCheckOutputsSchema.fields.ReadinessCheckName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReadinessCheckOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReadinessCheckOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReadinessCheckDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReadinessCheckDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReadinessCheckResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReadinessCheckResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReadinessCheckResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReadinessCheckResource(fields);
}

/**
 * The AWSReadinessCheck function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReadinessCheck = Effect.fn("AWSReadinessCheck")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReadinessCheckProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReadinessCheckPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReadinessCheckResourceTypeSchema,
      {
        propsSchema: AWSReadinessCheckPropsSchema,
        requestSchema: AWSReadinessCheckRequestSchema,
        outputsSchema: AWSReadinessCheckOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReadinessCheckResource =
      createAWSReadinessCheckDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
