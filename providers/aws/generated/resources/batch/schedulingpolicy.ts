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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("(?:)", "u"));

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ShareAttributes = Schema.Struct({
  ShareIdentifier: Schema.optionalKey(Schema.String),
  WeightFactor: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "ShareAttributes" });

const FairsharePolicy = Schema.Struct({
  ShareDecaySeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(604800),
    ),
  ),
  ComputeReservation: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(99),
    ),
  ),
  ShareDistribution: Schema.optionalKey(
    Schema.Array(ShareAttributes).annotate({
      description: "List of Share Attributes",
    }),
  ),
}).annotate({
  description: "Fair Share Policy for the Job Queue.",
  identifier: "FairsharePolicy",
});

const QuotaSharePolicy = Schema.Struct({
  IdleResourceAssignmentStrategy: Schema.optionalKey(Schema.Literal("FIFO")),
}).annotate({
  description: "Quota Share Policy for the Job Queue.",
  identifier: "QuotaSharePolicy",
});

const ResourceArn = Schema.String.annotate({
  description: "ARN of the Scheduling Policy.",
  identifier: "ResourceArn",
});

export type AWSSchedulingPolicyProps =
  typeof AWSSchedulingPolicyPropsSchema.Type;

export const AWSSchedulingPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "batch",
    resource: "schedulingpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSchedulingPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "Name of Scheduling Policy.",
      }).check(resourcePattern_1),
    ),
    FairsharePolicy: Schema.optionalKey(FairsharePolicy),
    QuotaSharePolicy: Schema.optionalKey(QuotaSharePolicy),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "A key-value pair to associate with a resource.",
      }),
    ),
  }),
  AWSSchedulingPolicyResourceSchema,
);

export type AWSSchedulingPolicyOutputs =
  typeof AWSSchedulingPolicyOutputsSchema.Type;

export const AWSSchedulingPolicyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(ResourceArn),
});

export type AWSSchedulingPolicyRequest =
  typeof AWSSchedulingPolicyRequestSchema.Type;

export const AWSSchedulingPolicyRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of Scheduling Policy." }).check(
      resourcePattern_1,
    ),
  ),
  FairsharePolicy: Schema.optionalKey(FairsharePolicy),
  QuotaSharePolicy: Schema.optionalKey(QuotaSharePolicy),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({
      description: "A key-value pair to associate with a resource.",
    }),
  ),
});

/**
 * The AWSSchedulingPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSchedulingPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("schedulingpolicy"),
});

/**
 * The AWSSchedulingPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSchedulingPolicyResource<
  Props = AWSSchedulingPolicyProps,
> extends ResourceDeclaration<
  typeof AWSSchedulingPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSchedulingPolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSchedulingPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSchedulingPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSchedulingPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSchedulingPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSchedulingPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSchedulingPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSchedulingPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSchedulingPolicyResource(fields);
}

/**
 * The AWSSchedulingPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSchedulingPolicy = Effect.fn("AWSSchedulingPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSchedulingPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSchedulingPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSchedulingPolicyResourceTypeSchema,
      {
        propsSchema: AWSSchedulingPolicyPropsSchema,
        requestSchema: AWSSchedulingPolicyRequestSchema,
        outputsSchema: AWSSchedulingPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSchedulingPolicyResource =
      createAWSSchedulingPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
