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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z\\-]*:batch:[a-z0-9\\-]+:[0-9]{12}:job-queue\\/[a-zA-Z0-9_\\-]{1,128}\\/quota-share\\/[a-zA-Z0-9_\\-]{1,128}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const QuotaShareCapacityLimit = Schema.Struct({
  MaxCapacity: Schema.Number.annotate({
    description:
      "The maximum capacity available for the quota share. This value represents the maximum quantity of a resource that can be allocated to jobs in the quota share without borrowing.",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  CapacityUnit: Schema.String.annotate({
    description:
      "The unit of compute capacity for the capacityLimit. For example, `ml.m5.large`.",
  }),
}).annotate({ identifier: "QuotaShareCapacityLimit" });

const ResourceInputItems = Schema.Array(QuotaShareCapacityLimit).annotate({
  description:
    "A list that specifies the quantity and type of compute capacity allocated to the quota share.",
});

const QuotaShareResourceSharingConfiguration = Schema.Struct({
  Strategy: Schema.Literals(["RESERVE", "LEND", "LEND_AND_BORROW"]).annotate({
    description:
      "The resource sharing strategy for the quota share. The `RESERVE` strategy allows a quota share to reserve idle capacity for itself. `LEND` configures the share to lend its idle capacity to another share in need of capacity. The `LEND_AND_BORROW` strategy configures the share to borrow idle capacity from an underutilized share, as well as lend to another share.",
  }),
  BorrowLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum percentage of additional capacity that the quota share can borrow from other shares. `BorrowLimit` can only be applied to quota shares with a strategy of `LEND_AND_BORROW`. This value is expressed as a percentage of the quota share's configured CapacityLimits. The `BorrowLimit` is applied uniformly across all capacity units. For example, if the `BorrowLimit` is 200, the quota share can borrow up to 200% of its configured `maxCapacity` for each capacity unit. The default `BorrowLimit` is -1, which indicates unlimited borrowing.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
  ),
}).annotate({ identifier: "QuotaShareResourceSharingConfiguration" });

const QuotaSharePreemptionConfiguration = Schema.Struct({
  InSharePreemption: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description:
      "Specifies whether jobs within a quota share can be preempted by another, higher priority job in the same quota share.",
  }),
}).annotate({ identifier: "QuotaSharePreemptionConfiguration" });

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "The state of the quota share. If the quota share is `ENABLED`, it is able to accept jobs. If the quota share is `DISABLED`, new jobs won't be accepted but jobs already submitted can finish. The default state is `ENABLED`.",
});

const ResourceArn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[a-z\\-]*:batch:[a-z0-9\\-]+:[0-9]{12}:job-queue\\/[a-zA-Z0-9_\\-]{1,128}\\/quota-share\\/[a-zA-Z0-9_\\-]{1,128}$",
    identifier: "ResourceArn",
  }),
);

export type AWSQuotaShareProps = typeof AWSQuotaSharePropsSchema.Type;

export const AWSQuotaShareResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "batch",
  resource: "quotashare",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["QuotaShareName"], ["JobQueue"]],
  },
  primaryIdentifier: ["/properties/QuotaShareArn"],
});

export const AWSQuotaSharePropsSchema = annotateResourceSchema(
  Schema.Struct({
    QuotaShareName: Schema.String.annotate({
      description:
        "The name of the quota share. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    JobQueue: Schema.String.annotate({
      description:
        "The AWS Batch job queue associated with the quota share. This can be the job queue name or ARN. A job queue must be in the `VALID` state before you can associate it with a quota share.",
    }),
    CapacityLimits: ResourceInputItems,
    ResourceSharingConfiguration: QuotaShareResourceSharingConfiguration,
    PreemptionConfiguration: QuotaSharePreemptionConfiguration,
    State: Schema.optionalKey(ResourceInputAlternatives),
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
        description:
          "The tags that you apply to the quota share to help you categorize and organize your resources. Each tag consists of a key and an optional value.",
      }),
    ),
  }),
  AWSQuotaShareResourceSchema,
);

export type AWSQuotaShareOutputs = typeof AWSQuotaShareOutputsSchema.Type;

export const AWSQuotaShareOutputsSchema = Schema.Struct({
  QuotaShareArn: Schema.optionalKey(ResourceArn),
});

export type AWSQuotaShareRequest = typeof AWSQuotaShareRequestSchema.Type;

export const AWSQuotaShareRequestSchema = Schema.Struct({
  QuotaShareName: Schema.String.annotate({
    description:
      "The name of the quota share. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  JobQueue: Schema.String.annotate({
    description:
      "The AWS Batch job queue associated with the quota share. This can be the job queue name or ARN. A job queue must be in the `VALID` state before you can associate it with a quota share.",
  }),
  CapacityLimits: ResourceInputItems,
  ResourceSharingConfiguration: QuotaShareResourceSharingConfiguration,
  PreemptionConfiguration: QuotaSharePreemptionConfiguration,
  State: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({
      description:
        "The tags that you apply to the quota share to help you categorize and organize your resources. Each tag consists of a key and an optional value.",
    }),
  ),
});

/**
 * The AWSQuotaShareResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQuotaShareResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("batch"),
  resource: Schema.tag("quotashare"),
});

/**
 * The AWSQuotaShareResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQuotaShareResource<
  Props = AWSQuotaShareProps,
> extends ResourceDeclaration<
  typeof AWSQuotaShareResourceTypeSchema.Type,
  Props
> {
  /**
   * The QuotaShareArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QuotaShareArn() {
    return this.readOutput(
      "QuotaShareArn",
      Schema.requiredKey(AWSQuotaShareOutputsSchema.fields.QuotaShareArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQuotaShareOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQuotaShareOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQuotaShareDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQuotaShareDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQuotaShareResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQuotaShareResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQuotaShareResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQuotaShareResource(fields);
}

/**
 * The AWSQuotaShare function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQuotaShare = Effect.fn("AWSQuotaShare")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSQuotaShareProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSQuotaSharePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSQuotaShareResourceTypeSchema,
    {
      propsSchema: AWSQuotaSharePropsSchema,
      requestSchema: AWSQuotaShareRequestSchema,
      outputsSchema: AWSQuotaShareOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSQuotaShareResource = createAWSQuotaShareDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
