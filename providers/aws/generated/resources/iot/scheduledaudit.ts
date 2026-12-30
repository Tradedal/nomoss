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
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([1-9]|[12][0-9]|3[01])$|^LAST$|^UNSET_VALUE$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ScheduledAuditName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name you want to give to the scheduled audit.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  Frequency: Schema.Literals([
    "DAILY",
    "WEEKLY",
    "BIWEEKLY",
    "MONTHLY",
  ]).annotate({
    description:
      "How often the scheduled audit takes place. Can be one of DAILY, WEEKLY, BIWEEKLY, or MONTHLY.",
  }),
  DayOfMonth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The day of the month on which the scheduled audit takes place. Can be 1 through 31 or LAST. This field is required if the frequency parameter is set to MONTHLY.",
    }).check(resourcePattern_2),
  ),
  DayOfWeek: Schema.optionalKey(
    Schema.Literals([
      "SUN",
      "MON",
      "TUE",
      "WED",
      "THU",
      "FRI",
      "SAT",
      "UNSET_VALUE",
    ]).annotate({
      description:
        "The day of the week on which the scheduled audit takes place. Can be one of SUN, MON, TUE,WED, THU, FRI, or SAT. This field is required if the frequency parameter is set to WEEKLY or BIWEEKLY.",
    }),
  ),
  TargetCheckNames: Schema.Array(Schema.String)
    .annotate({
      description:
        "Which checks are performed during the scheduled audit. Checks must be enabled for your account.",
    })
    .check(Schema.isUnique()),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSScheduledAuditProps = typeof AWSScheduledAuditPropsSchema.Type;

export const AWSScheduledAuditResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "scheduledaudit",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ScheduledAuditName"]],
    },
    primaryIdentifier: ["/properties/ScheduledAuditName"],
  });

export const AWSScheduledAuditPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScheduledAuditResourceSchema,
);

export type AWSScheduledAuditOutputs =
  typeof AWSScheduledAuditOutputsSchema.Type;

export const AWSScheduledAuditOutputsSchema = Schema.Struct({
  ScheduledAuditArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN (Amazon resource name) of the scheduled audit.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
  ScheduledAuditName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name you want to give to the scheduled audit.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSScheduledAuditRequest =
  typeof AWSScheduledAuditRequestSchema.Type;

export const AWSScheduledAuditRequestSchema = ResourceInputProperties;

/**
 * The AWSScheduledAuditResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduledAuditResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("scheduledaudit"),
});

/**
 * The AWSScheduledAuditResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduledAuditResource<
  Props = AWSScheduledAuditProps,
> extends ResourceDeclaration<
  typeof AWSScheduledAuditResourceTypeSchema.Type,
  Props
> {
  /**
   * The ScheduledAuditArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScheduledAuditArn() {
    return this.readOutput(
      "ScheduledAuditArn",
      Schema.requiredKey(
        AWSScheduledAuditOutputsSchema.fields.ScheduledAuditArn,
      ),
    );
  }
  /**
   * The ScheduledAuditName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScheduledAuditName() {
    return this.readOutput(
      "ScheduledAuditName",
      Schema.requiredKey(
        AWSScheduledAuditOutputsSchema.fields.ScheduledAuditName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduledAuditOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduledAuditOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduledAuditDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduledAuditDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduledAuditResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduledAuditResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduledAuditResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduledAuditResource(fields);
}

/**
 * The AWSScheduledAudit function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScheduledAudit = Effect.fn("AWSScheduledAudit")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScheduledAuditProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScheduledAuditPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScheduledAuditResourceTypeSchema,
      {
        propsSchema: AWSScheduledAuditPropsSchema,
        requestSchema: AWSScheduledAuditRequestSchema,
        outputsSchema: AWSScheduledAuditOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScheduledAuditResource =
      createAWSScheduledAuditDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
