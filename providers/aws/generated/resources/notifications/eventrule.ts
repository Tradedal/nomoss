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
  new globalThis.RegExp("^([a-zA-Z0-9 \\-\\(\\)])+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^aws.([a-z0-9\\-])+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([a-z]{1,2})-([a-z]{1,15}-)+([0-9])$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]{3,10}:notifications::[0-9]{12}:configuration\\/[a-z0-9]{27}\\/rule\\/[a-z0-9]{27}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]{3,10}:events:[a-z-\\d]{2,25}:\\d{12}:rule\\/[a-zA-Z-\\d]{1,1024}$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  EventPattern: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(4096)),
  ),
  EventType: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  NotificationConfigurationArn: Schema.String.check(resourcePattern_2),
  Regions: Schema.Array(
    Schema.String.check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(25)),
  ).check(Schema.isMinLength(1)),
  Source: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36),
    resourcePattern_3,
  ),
});

const EventRuleStatus = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
  "CREATING",
  "UPDATING",
  "DELETING",
]).annotate({ identifier: "EventRuleStatus" });

const EventRuleStatusSummary = Schema.Struct({
  Status: EventRuleStatus,
  Reason: Schema.String,
}).annotate({ identifier: "EventRuleStatusSummary" });

const StatusSummaryByRegion = Schema.Record(
  Schema.String.check(resourcePattern_4),
  EventRuleStatusSummary,
).annotate({ identifier: "StatusSummaryByRegion" });

export type AWSEventRuleProps = typeof AWSEventRulePropsSchema.Type;

export const AWSEventRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "notifications",
  resource: "eventrule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["EventType"], ["NotificationConfigurationArn"], ["Source"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSEventRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventRuleResourceSchema,
);

export type AWSEventRuleOutputs = typeof AWSEventRuleOutputsSchema.Type;

export const AWSEventRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ManagedRules: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)),
  ),
  StatusSummaryByRegion: Schema.optionalKey(StatusSummaryByRegion),
});

export type AWSEventRuleRequest = typeof AWSEventRuleRequestSchema.Type;

export const AWSEventRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSEventRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("notifications"),
  resource: Schema.tag("eventrule"),
});

/**
 * The AWSEventRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventRuleResource<
  Props = AWSEventRuleProps,
> extends ResourceDeclaration<
  typeof AWSEventRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEventRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSEventRuleOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ManagedRules getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ManagedRules() {
    return this.readOutput(
      "ManagedRules",
      Schema.requiredKey(AWSEventRuleOutputsSchema.fields.ManagedRules),
    );
  }
  /**
   * The StatusSummaryByRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusSummaryByRegion() {
    return this.readOutput(
      "StatusSummaryByRegion",
      Schema.requiredKey(
        AWSEventRuleOutputsSchema.fields.StatusSummaryByRegion,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventRuleResource(fields);
}

/**
 * The AWSEventRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventRule = Effect.fn("AWSEventRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEventRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventRuleResourceTypeSchema,
    {
      propsSchema: AWSEventRulePropsSchema,
      requestSchema: AWSEventRuleRequestSchema,
      outputsSchema: AWSEventRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventRuleResource = createAWSEventRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
