// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:[\\w\\-]+:kafka:[\\w-]+:\\d+:cluster.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(K)([a-zA-Z0-9]+)$", "u"),
);

export type AWSClusterPolicyProps = typeof AWSClusterPolicyPropsSchema.Type;

export const AWSClusterPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "msk",
    resource: "clusterpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClusterArn"]],
    },
    primaryIdentifier: ["/properties/ClusterArn"],
  });

export const AWSClusterPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Policy: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "A policy document containing permissions to add to the specified cluster.",
    }),
    ClusterArn: Schema.String.annotate({
      description: "The arn of the cluster for the resource policy.",
    }).check(resourcePattern_1),
  }),
  AWSClusterPolicyResourceSchema,
);

export type AWSClusterPolicyOutputs = typeof AWSClusterPolicyOutputsSchema.Type;

export const AWSClusterPolicyOutputsSchema = Schema.Struct({
  CurrentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current version of the policy attached to the specified cluster",
    }).check(resourcePattern_2),
  ),
  ClusterArn: Schema.String.annotate({
    description: "The arn of the cluster for the resource policy.",
  }).check(resourcePattern_1),
});

export type AWSClusterPolicyRequest = typeof AWSClusterPolicyRequestSchema.Type;

export const AWSClusterPolicyRequestSchema = Schema.Struct({
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A policy document containing permissions to add to the specified cluster.",
  }),
  ClusterArn: Schema.String.annotate({
    description: "The arn of the cluster for the resource policy.",
  }).check(resourcePattern_1),
});

/**
 * The AWSClusterPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("msk"),
  resource: Schema.tag("clusterpolicy"),
});

/**
 * The AWSClusterPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterPolicyResource<
  Props = AWSClusterPolicyProps,
> extends ResourceDeclaration<
  typeof AWSClusterPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The CurrentVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CurrentVersion() {
    return this.readOutput(
      "CurrentVersion",
      Schema.requiredKey(AWSClusterPolicyOutputsSchema.fields.CurrentVersion),
    );
  }
  /**
   * The ClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterArn() {
    return this.readOutput(
      "ClusterArn",
      AWSClusterPolicyOutputsSchema.fields.ClusterArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSClusterPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterPolicyResource(fields);
}

/**
 * The AWSClusterPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClusterPolicy = Effect.fn("AWSClusterPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSClusterPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSClusterPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSClusterPolicyResourceTypeSchema,
      {
        propsSchema: AWSClusterPolicyPropsSchema,
        requestSchema: AWSClusterPolicyRequestSchema,
        outputsSchema: AWSClusterPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSClusterPolicyResource =
      createAWSClusterPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
