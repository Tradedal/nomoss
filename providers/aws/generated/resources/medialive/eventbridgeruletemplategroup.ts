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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^\\s]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.+:medialive:.+:eventbridge-rule-template-group:.+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(aws-)?[0-9]{7}$", "u"),
);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap",
});

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap_1",
});

export type AWSEventBridgeRuleTemplateGroupProps =
  typeof AWSEventBridgeRuleTemplateGroupPropsSchema.Type;

export const AWSEventBridgeRuleTemplateGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "medialive",
    resource: "eventbridgeruletemplategroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Identifier"],
  });

export const AWSEventBridgeRuleTemplateGroupPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      Description: Schema.optionalKey(
        Schema.String.annotate({
          description: "A resource's optional description.",
        }).check(Schema.isMaxCodePoints(1024)),
      ),
      Name: Schema.String.annotate({
        description:
          "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
      Tags: Schema.optionalKey(TagMap),
    }),
    AWSEventBridgeRuleTemplateGroupResourceSchema,
  );

export type AWSEventBridgeRuleTemplateGroupOutputs =
  typeof AWSEventBridgeRuleTemplateGroupOutputsSchema.Type;

export const AWSEventBridgeRuleTemplateGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An eventbridge rule template group's ARN (Amazon Resource Name)",
    }).check(resourcePattern_3),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An eventbridge rule template group's id. AWS provided template groups have ids that start with `aws-`",
    }).check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(11),
      resourcePattern_4,
    ),
  ),
  Identifier: Schema.optionalKey(Schema.String),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type AWSEventBridgeRuleTemplateGroupRequest =
  typeof AWSEventBridgeRuleTemplateGroupRequestSchema.Type;

export const AWSEventBridgeRuleTemplateGroupRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A resource's optional description.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Name: Schema.String.annotate({
    description:
      "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSEventBridgeRuleTemplateGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventBridgeRuleTemplateGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("eventbridgeruletemplategroup"),
});

/**
 * The AWSEventBridgeRuleTemplateGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventBridgeRuleTemplateGroupResource<
  Props = AWSEventBridgeRuleTemplateGroupProps,
> extends ResourceDeclaration<
  typeof AWSEventBridgeRuleTemplateGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateGroupOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateGroupOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateGroupOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateGroupOutputsSchema.fields.Identifier,
      ),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(
        AWSEventBridgeRuleTemplateGroupOutputsSchema.fields.ModifiedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSEventBridgeRuleTemplateGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEventBridgeRuleTemplateGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEventBridgeRuleTemplateGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventBridgeRuleTemplateGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSEventBridgeRuleTemplateGroupResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventBridgeRuleTemplateGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventBridgeRuleTemplateGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventBridgeRuleTemplateGroupResource(fields);
}

/**
 * The AWSEventBridgeRuleTemplateGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventBridgeRuleTemplateGroup = Effect.fn(
  "AWSEventBridgeRuleTemplateGroup",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventBridgeRuleTemplateGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEventBridgeRuleTemplateGroupPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventBridgeRuleTemplateGroupResourceTypeSchema,
    {
      propsSchema: AWSEventBridgeRuleTemplateGroupPropsSchema,
      requestSchema: AWSEventBridgeRuleTemplateGroupRequestSchema,
      outputsSchema: AWSEventBridgeRuleTemplateGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventBridgeRuleTemplateGroupResource =
    createAWSEventBridgeRuleTemplateGroupDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
