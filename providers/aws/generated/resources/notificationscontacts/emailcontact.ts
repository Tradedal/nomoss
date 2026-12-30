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
  new globalThis.RegExp("^(.+)@(.+)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w\\-.~]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:notifications-contacts::[0-9]{12}:emailcontact\\/[a-z0-9]{27}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const TagMap = Schema.Array(Tag).annotate({
  description: "A list of tags that are attached to the role.",
  identifier: "TagMap",
});

const ResourceInputProperties = Schema.Struct({
  EmailAddress: Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(254),
    resourcePattern_1,
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(TagMap),
});

const EmailContactStatus = Schema.Literals(["inactive", "active"]).annotate({
  identifier: "EmailContactStatus",
});

const EmailContact = Schema.Struct({
  Arn: Schema.String.check(resourcePattern_3),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Address: Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(254),
    resourcePattern_1,
  ),
  Status: EmailContactStatus,
  CreationTime: Schema.String.annotate({ format: "date-time" }),
  UpdateTime: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "EmailContact" });

export type AWSEmailContactProps = typeof AWSEmailContactPropsSchema.Type;

export const AWSEmailContactResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "notificationscontacts",
    resource: "emailcontact",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EmailAddress"], ["Name"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSEmailContactPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEmailContactResourceSchema,
);

export type AWSEmailContactOutputs = typeof AWSEmailContactOutputsSchema.Type;

export const AWSEmailContactOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  EmailContact: Schema.optionalKey(EmailContact),
});

export type AWSEmailContactRequest = typeof AWSEmailContactRequestSchema.Type;

export const AWSEmailContactRequestSchema = ResourceInputProperties;

/**
 * The AWSEmailContactResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEmailContactResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("notificationscontacts"),
  resource: Schema.tag("emailcontact"),
});

/**
 * The AWSEmailContactResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEmailContactResource<
  Props = AWSEmailContactProps,
> extends ResourceDeclaration<
  typeof AWSEmailContactResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEmailContactOutputsSchema.fields.Arn),
    );
  }
  /**
   * The EmailContact getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EmailContact() {
    return this.readOutput(
      "EmailContact",
      Schema.requiredKey(AWSEmailContactOutputsSchema.fields.EmailContact),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEmailContactOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEmailContactOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEmailContactDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEmailContactDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEmailContactResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEmailContactResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEmailContactResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEmailContactResource(fields);
}

/**
 * The AWSEmailContact function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEmailContact = Effect.fn("AWSEmailContact")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEmailContactProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEmailContactPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEmailContactResourceTypeSchema,
    {
      propsSchema: AWSEmailContactPropsSchema,
      requestSchema: AWSEmailContactRequestSchema,
      outputsSchema: AWSEmailContactOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEmailContactResource = createAWSEmailContactDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
