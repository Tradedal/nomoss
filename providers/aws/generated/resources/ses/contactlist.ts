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
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u"),
);

const Topic = Schema.Struct({
  TopicName: Schema.String.annotate({
    description: "The name of the topic.",
  }).check(resourcePattern_1),
  DisplayName: Schema.String.annotate({
    description: "The display name of the topic.",
  }).check(Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the topic.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  DefaultSubscriptionStatus: Schema.String,
}).annotate({ identifier: "Topic" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ContactListName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the contact list.",
    }).check(resourcePattern_1),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the contact list.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  Topics: Schema.optionalKey(
    Schema.Array(Topic)
      .annotate({ description: "The topics associated with the contact list." })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the contact list.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSContactListProps = typeof AWSContactListPropsSchema.Type;

export const AWSContactListResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "ses",
    resource: "contactlist",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ContactListName"]],
    },
    primaryIdentifier: ["/properties/ContactListName"],
  },
);

export const AWSContactListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContactListResourceSchema,
);

export type AWSContactListOutputs = typeof AWSContactListOutputsSchema.Type;

export const AWSContactListOutputsSchema = Schema.Struct({
  ContactListName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the contact list.",
    }).check(resourcePattern_1),
  ),
});

export type AWSContactListRequest = typeof AWSContactListRequestSchema.Type;

export const AWSContactListRequestSchema = ResourceInputProperties;

/**
 * The AWSContactListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("contactlist"),
});

/**
 * The AWSContactListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactListResource<
  Props = AWSContactListProps,
> extends ResourceDeclaration<
  typeof AWSContactListResourceTypeSchema.Type,
  Props
> {
  /**
   * The ContactListName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ContactListName() {
    return this.readOutput(
      "ContactListName",
      Schema.requiredKey(AWSContactListOutputsSchema.fields.ContactListName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContactListOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContactListOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContactListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactListResource(fields);
}

/**
 * The AWSContactList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactList = Effect.fn("AWSContactList")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContactListProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSContactListPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContactListResourceTypeSchema,
    {
      propsSchema: AWSContactListPropsSchema,
      requestSchema: AWSContactListRequestSchema,
      outputsSchema: AWSContactListOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContactListResource = createAWSContactListDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
