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
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:iam::[0-9]{12}:role\\/(?:service-role\\/)?[a-zA-Z0-9_+=,.@-]{1,64}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
    "u",
  ),
);

const ExternalBedrockKnowledgeBaseConfig = Schema.Struct({
  BedrockKnowledgeBaseArn: Schema.String.check(resourcePattern_1),
  AccessRoleArn: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "ExternalBedrockKnowledgeBaseConfig" });

const AssociationData = Schema.Union(
  [
    Schema.Struct({ KnowledgeBaseId: Schema.String.check(resourcePattern_3) }),
    Schema.Struct({
      ExternalBedrockKnowledgeBaseConfig: ExternalBedrockKnowledgeBaseConfig,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AssociationData" });

const AssociationType = Schema.Literals([
  "KNOWLEDGE_BASE",
  "EXTERNAL_BEDROCK_KNOWLEDGE_BASE",
]).annotate({ identifier: "AssociationType" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AssistantId: Schema.String.check(resourcePattern_3),
  Association: AssociationData,
  AssociationType: AssociationType,
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSAssistantAssociationProps =
  typeof AWSAssistantAssociationPropsSchema.Type;

export const AWSAssistantAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "assistantassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["Association"],
        ["AssociationType"],
        ["AssistantId"],
        ["Tags"],
      ],
    },
    primaryIdentifier: [
      "/properties/AssistantAssociationId",
      "/properties/AssistantId",
    ],
  });

export const AWSAssistantAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAssistantAssociationResourceSchema,
);

export type AWSAssistantAssociationOutputs =
  typeof AWSAssistantAssociationOutputsSchema.Type;

export const AWSAssistantAssociationOutputsSchema = Schema.Struct({
  AssistantAssociationId: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  AssistantAssociationArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_5),
  ),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  AssistantId: Schema.String.check(resourcePattern_3),
});

export type AWSAssistantAssociationRequest =
  typeof AWSAssistantAssociationRequestSchema.Type;

export const AWSAssistantAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSAssistantAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssistantAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("assistantassociation"),
});

/**
 * The AWSAssistantAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssistantAssociationResource<
  Props = AWSAssistantAssociationProps,
> extends ResourceDeclaration<
  typeof AWSAssistantAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssistantAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantAssociationId() {
    return this.readOutput(
      "AssistantAssociationId",
      Schema.requiredKey(
        AWSAssistantAssociationOutputsSchema.fields.AssistantAssociationId,
      ),
    );
  }
  /**
   * The AssistantAssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantAssociationArn() {
    return this.readOutput(
      "AssistantAssociationArn",
      Schema.requiredKey(
        AWSAssistantAssociationOutputsSchema.fields.AssistantAssociationArn,
      ),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(
        AWSAssistantAssociationOutputsSchema.fields.AssistantArn,
      ),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      AWSAssistantAssociationOutputsSchema.fields.AssistantId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssistantAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAssistantAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAssistantAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssistantAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssistantAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssistantAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssistantAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssistantAssociationResource(fields);
}

/**
 * The AWSAssistantAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssistantAssociation = Effect.fn("AWSAssistantAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAssistantAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAssistantAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAssistantAssociationResourceTypeSchema,
      {
        propsSchema: AWSAssistantAssociationPropsSchema,
        requestSchema: AWSAssistantAssociationRequestSchema,
        outputsSchema: AWSAssistantAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAssistantAssociationResource =
      createAWSAssistantAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
