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
    "^arn:aws[^:\\s]*:[^:\\s]*:[^:\\s]*:[0-9]{12}:[^\\s]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9\\-_ ]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
);

const ResourceInputAlternatives = Schema.Literals(["ENABLED", "DISABLED"]);

const ResourceInputAlternatives_1 = Schema.Literals(["BASIC", "FULL"]);

const Target = Schema.Struct({
  TargetType: Schema.String,
  TargetAddress: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
}).annotate({ identifier: "Target" });

const Target_1 = Schema.Struct({
  TargetType: Schema.String,
  TargetAddress: Schema.String,
}).annotate({ identifier: "Target_1" });

export type AWSNotificationRuleProps =
  typeof AWSNotificationRulePropsSchema.Type;

export const AWSNotificationRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codestarnotifications",
    resource: "notificationrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Resource"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSNotificationRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    EventTypeId: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    CreatedBy: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    TargetAddress: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    EventTypeIds: ResourceInputItems,
    Status: Schema.optionalKey(ResourceInputAlternatives),
    DetailType: ResourceInputAlternatives_1,
    Resource: Schema.String.check(resourcePattern_1),
    Targets: Schema.Array(Target).check(Schema.isMaxLength(10)),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  }),
  AWSNotificationRuleResourceSchema,
);

export type AWSNotificationRuleOutputs =
  typeof AWSNotificationRuleOutputsSchema.Type;

export const AWSNotificationRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
});

export type AWSNotificationRuleRequest =
  typeof AWSNotificationRuleRequestSchema.Type;

export const AWSNotificationRuleRequestSchema = Schema.Struct({
  EventTypeId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  TargetAddress: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  EventTypeIds: ResourceInputItems,
  Status: Schema.optionalKey(ResourceInputAlternatives),
  DetailType: ResourceInputAlternatives_1,
  Resource: Schema.String.check(resourcePattern_1),
  Targets: Schema.Array(Target_1).check(Schema.isMaxLength(10)),
  Tags: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_2), Schema.String),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
});

/**
 * The AWSNotificationRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNotificationRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codestarnotifications"),
  resource: Schema.tag("notificationrule"),
});

/**
 * The AWSNotificationRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNotificationRuleResource<
  Props = AWSNotificationRuleProps,
> extends ResourceDeclaration<
  typeof AWSNotificationRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNotificationRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNotificationRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNotificationRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNotificationRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNotificationRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNotificationRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNotificationRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNotificationRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNotificationRuleResource(fields);
}

/**
 * The AWSNotificationRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNotificationRule = Effect.fn("AWSNotificationRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNotificationRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNotificationRulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNotificationRuleResourceTypeSchema,
      {
        propsSchema: AWSNotificationRulePropsSchema,
        requestSchema: AWSNotificationRuleRequestSchema,
        outputsSchema: AWSNotificationRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNotificationRuleResource =
      createAWSNotificationRuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
