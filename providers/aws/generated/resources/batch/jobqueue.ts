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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ComputeEnvironmentOrder = Schema.Struct({
  ComputeEnvironment: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("batch"),
          resource: Schema.Literal("computeenvironment"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ComputeEnvironmentArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  Order: Schema.Int,
}).annotate({ identifier: "ComputeEnvironmentOrder" });

const ServiceEnvironmentOrder = Schema.Struct({
  ServiceEnvironment: Schema.String,
  Order: Schema.Int,
}).annotate({ identifier: "ServiceEnvironmentOrder" });

const ResourceInputItems = Schema.Array(ServiceEnvironmentOrder);

const JobStateTimeLimitAction = Schema.Struct({
  Action: Schema.Literals(["CANCEL", "TERMINATE"]),
  MaxTimeSeconds: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(600),
    Schema.isLessThanOrEqualTo(86400),
  ),
  Reason: Schema.String,
  State: Schema.Literal("RUNNABLE"),
}).annotate({ identifier: "JobStateTimeLimitAction" });

const ResourceInputItems_1 = Schema.Array(JobStateTimeLimitAction);

const ResourceInputAlternatives = Schema.Literals(["DISABLED", "ENABLED"]);

const ResourceArn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    identifier: "ResourceArn",
  }),
);

const ComputeEnvironmentOrder_1 = Schema.Struct({
  ComputeEnvironment: Schema.String,
  Order: Schema.Int,
}).annotate({ identifier: "ComputeEnvironmentOrder_1" });

export type AWSJobQueueProps = typeof AWSJobQueuePropsSchema.Type;

export const AWSJobQueueResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "batch",
  resource: "jobqueue",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["JobQueueName"], ["JobQueueType"]],
  },
  primaryIdentifier: ["/properties/JobQueueArn"],
});

export const AWSJobQueuePropsSchema = annotateResourceSchema(
  Schema.Struct({
    JobQueueName: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ),
    JobQueueType: Schema.optionalKey(Schema.String),
    ComputeEnvironmentOrder: Schema.optionalKey(
      Schema.Array(ComputeEnvironmentOrder),
    ),
    ServiceEnvironmentOrder: Schema.optionalKey(ResourceInputItems),
    JobStateTimeLimitActions: Schema.optionalKey(ResourceInputItems_1),
    Priority: Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
    State: Schema.optionalKey(ResourceInputAlternatives),
    SchedulingPolicyArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("batch"),
              resource: Schema.Literal("schedulingpolicy"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        ResourceArn,
      ]),
    ),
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
  AWSJobQueueResourceSchema,
);

export type AWSJobQueueOutputs = typeof AWSJobQueueOutputsSchema.Type;

export const AWSJobQueueOutputsSchema = Schema.Struct({
  JobQueueArn: Schema.optionalKey(ResourceArn),
});

export type AWSJobQueueRequest = typeof AWSJobQueueRequestSchema.Type;

export const AWSJobQueueRequestSchema = Schema.Struct({
  JobQueueName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  JobQueueType: Schema.optionalKey(Schema.String),
  ComputeEnvironmentOrder: Schema.optionalKey(
    Schema.Array(ComputeEnvironmentOrder_1),
  ),
  ServiceEnvironmentOrder: Schema.optionalKey(ResourceInputItems),
  JobStateTimeLimitActions: Schema.optionalKey(ResourceInputItems_1),
  Priority: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1000),
  ),
  State: Schema.optionalKey(ResourceInputAlternatives),
  SchedulingPolicyArn: Schema.optionalKey(ResourceArn),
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
 * The AWSJobQueueResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSJobQueueResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("jobqueue"),
});

/**
 * The AWSJobQueueResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSJobQueueResource<
  Props = AWSJobQueueProps,
> extends ResourceDeclaration<
  typeof AWSJobQueueResourceTypeSchema.Type,
  Props
> {
  /**
   * The JobQueueArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JobQueueArn() {
    return this.readOutput(
      "JobQueueArn",
      Schema.requiredKey(AWSJobQueueOutputsSchema.fields.JobQueueArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSJobQueueOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSJobQueueOutputsSchema.fields, name);
  }
}

/**
 * The createAWSJobQueueDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSJobQueueDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSJobQueueResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSJobQueueResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSJobQueueResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSJobQueueResource(fields);
}

/**
 * The AWSJobQueue function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSJobQueue = Effect.fn("AWSJobQueue")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSJobQueueProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSJobQueuePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSJobQueueResourceTypeSchema,
    {
      propsSchema: AWSJobQueuePropsSchema,
      requestSchema: AWSJobQueueRequestSchema,
      outputsSchema: AWSJobQueueOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSJobQueueResource = createAWSJobQueueDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
