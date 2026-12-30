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
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\S\\s]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:chatbot:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:custom-action\\/[a-zA-Z0-9_-]{1,64}$",
    "u",
  ),
);

const CustomActionAttachmentCriteriaOperator = Schema.Literals([
  "HAS_VALUE",
  "EQUALS",
]).annotate({ identifier: "CustomActionAttachmentCriteriaOperator" });

const CustomActionAttachmentCriteria = Schema.Struct({
  Operator: CustomActionAttachmentCriteriaOperator,
  VariableName: Schema.String,
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
}).annotate({ identifier: "CustomActionAttachmentCriteria" });

const ResourceInputItems = Schema.Array(CustomActionAttachmentCriteria).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5),
);

const CustomActionAttachmentVariables = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(5).annotate({
    expected: "a value with at most 5 entries",
    identifier: "CustomActionAttachmentVariables",
  }),
);

const CustomActionAttachment = Schema.Struct({
  NotificationType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  ButtonText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
  Criteria: Schema.optionalKey(ResourceInputItems),
  Variables: Schema.optionalKey(CustomActionAttachmentVariables),
}).annotate({ identifier: "CustomActionAttachment" });

const CustomActionDefinition = Schema.Struct({
  CommandText: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(5000),
  ),
}).annotate({ identifier: "CustomActionDefinition" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const CustomActionAttachmentVariables_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(5).annotate({
    expected: "a value with at most 5 entries",
    identifier: "CustomActionAttachmentVariables_1",
  }),
);

const CustomActionAttachment_1 = Schema.Struct({
  NotificationType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
  ButtonText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_3,
    ),
  ),
  Criteria: Schema.optionalKey(ResourceInputItems),
  Variables: Schema.optionalKey(CustomActionAttachmentVariables_1),
}).annotate({ identifier: "CustomActionAttachment_1" });

export type AWSCustomActionProps = typeof AWSCustomActionPropsSchema.Type;

export const AWSCustomActionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "chatbot",
    resource: "customaction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ActionName"]],
    },
    primaryIdentifier: ["/properties/CustomActionArn"],
  });

export const AWSCustomActionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ActionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
    AliasName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_5,
      ),
    ),
    Attachments: Schema.optionalKey(Schema.Array(CustomActionAttachment)),
    Definition: CustomActionDefinition,
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSCustomActionResourceSchema,
);

export type AWSCustomActionOutputs = typeof AWSCustomActionOutputsSchema.Type;

export const AWSCustomActionOutputsSchema = Schema.Struct({
  CustomActionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_6,
    ),
  ),
});

export type AWSCustomActionRequest = typeof AWSCustomActionRequestSchema.Type;

export const AWSCustomActionRequestSchema = Schema.Struct({
  ActionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  AliasName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(30),
      resourcePattern_5,
    ),
  ),
  Attachments: Schema.optionalKey(Schema.Array(CustomActionAttachment_1)),
  Definition: CustomActionDefinition,
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSCustomActionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomActionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("chatbot"),
  resource: Schema.tag("customaction"),
});

/**
 * The AWSCustomActionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomActionResource<
  Props = AWSCustomActionProps,
> extends ResourceDeclaration<
  typeof AWSCustomActionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CustomActionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomActionArn() {
    return this.readOutput(
      "CustomActionArn",
      Schema.requiredKey(AWSCustomActionOutputsSchema.fields.CustomActionArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomActionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomActionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomActionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomActionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomActionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomActionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomActionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomActionResource(fields);
}

/**
 * The AWSCustomAction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomAction = Effect.fn("AWSCustomAction")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCustomActionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCustomActionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCustomActionResourceTypeSchema,
    {
      propsSchema: AWSCustomActionPropsSchema,
      requestSchema: AWSCustomActionRequestSchema,
      outputsSchema: AWSCustomActionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCustomActionResource = createAWSCustomActionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
