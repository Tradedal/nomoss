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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
    "u",
  ),
);

const AssistantType = Schema.Literal("AGENT").annotate({
  identifier: "AssistantType",
});

const ServerSideEncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
}).annotate({ identifier: "ServerSideEncryptionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Type: AssistantType,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  ServerSideEncryptionConfiguration: Schema.optionalKey(
    ServerSideEncryptionConfiguration,
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
});

export type AWSAssistantProps = typeof AWSAssistantPropsSchema.Type;

export const AWSAssistantResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "wisdom",
  resource: "assistant",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["Description"],
      ["Name"],
      ["ServerSideEncryptionConfiguration"],
      ["Tags"],
      ["Type"],
    ],
  },
  primaryIdentifier: ["/properties/AssistantId"],
});

export const AWSAssistantPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAssistantResourceSchema,
);

export type AWSAssistantOutputs = typeof AWSAssistantOutputsSchema.Type;

export const AWSAssistantOutputsSchema = Schema.Struct({
  AssistantId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
});

export type AWSAssistantRequest = typeof AWSAssistantRequestSchema.Type;

export const AWSAssistantRequestSchema = ResourceInputProperties;

/**
 * The AWSAssistantResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssistantResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("assistant"),
});

/**
 * The AWSAssistantResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssistantResource<
  Props = AWSAssistantProps,
> extends ResourceDeclaration<
  typeof AWSAssistantResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      Schema.requiredKey(AWSAssistantOutputsSchema.fields.AssistantId),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(AWSAssistantOutputsSchema.fields.AssistantArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssistantOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAssistantOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssistantDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssistantDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssistantResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssistantResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssistantResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssistantResource(fields);
}

/**
 * The AWSAssistant function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssistant = Effect.fn("AWSAssistant")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssistantProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssistantPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAssistantResourceTypeSchema,
    {
      propsSchema: AWSAssistantPropsSchema,
      requestSchema: AWSAssistantRequestSchema,
      outputsSchema: AWSAssistantOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAssistantResource = createAWSAssistantDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
