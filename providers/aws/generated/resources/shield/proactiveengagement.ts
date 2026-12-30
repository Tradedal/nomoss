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
  new globalThis.RegExp("^[\\w\\s\\.\\-,:/()+@]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\S+@\\S+\\.\\S+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u"),
);

const EmergencyContact = Schema.Struct({
  ContactNotes: Schema.optionalKey(
    Schema.String.annotate({
      description: "Additional notes regarding the contact.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_1,
    ),
  ),
  EmailAddress: Schema.String.annotate({
    description: "The email address for the contact.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
    resourcePattern_2,
  ),
  PhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The phone number for the contact",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description:
    "An emergency contact is used by Shield Response Team (SRT) to contact you for escalations to the SRT and to initiate proactive customer support. An emergency contact requires an email address.",
  identifier: "EmergencyContact",
});

const ResourceInputProperties = Schema.Struct({
  ProactiveEngagementStatus: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
    description:
      "If `ENABLED`, the Shield Response Team (SRT) will use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.\nIf `DISABLED`, the SRT will not proactively notify contacts about escalations or to initiate proactive customer support.",
  }),
  EmergencyContactList: Schema.Array(EmergencyContact)
    .annotate({
      description:
        "A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you for escalations to the SRT and to initiate proactive customer support.\nTo enable proactive engagement, the contact list must include at least one phone number.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
});

export type AWSProactiveEngagementProps =
  typeof AWSProactiveEngagementPropsSchema.Type;

export const AWSProactiveEngagementResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "shield",
    resource: "proactiveengagement",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSProactiveEngagementPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProactiveEngagementResourceSchema,
);

export type AWSProactiveEngagementOutputs =
  typeof AWSProactiveEngagementOutputsSchema.Type;

export const AWSProactiveEngagementOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(Schema.String),
});

export type AWSProactiveEngagementRequest =
  typeof AWSProactiveEngagementRequestSchema.Type;

export const AWSProactiveEngagementRequestSchema = ResourceInputProperties;

/**
 * The AWSProactiveEngagementResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProactiveEngagementResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("shield"),
  resource: Schema.tag("proactiveengagement"),
});

/**
 * The AWSProactiveEngagementResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProactiveEngagementResource<
  Props = AWSProactiveEngagementProps,
> extends ResourceDeclaration<
  typeof AWSProactiveEngagementResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSProactiveEngagementOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProactiveEngagementOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSProactiveEngagementOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProactiveEngagementDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProactiveEngagementDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProactiveEngagementResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProactiveEngagementResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProactiveEngagementResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProactiveEngagementResource(fields);
}

/**
 * The AWSProactiveEngagement function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProactiveEngagement = Effect.fn("AWSProactiveEngagement")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProactiveEngagementProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProactiveEngagementPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProactiveEngagementResourceTypeSchema,
      {
        propsSchema: AWSProactiveEngagementPropsSchema,
        requestSchema: AWSProactiveEngagementRequestSchema,
        outputsSchema: AWSProactiveEngagementOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProactiveEngagementResource =
      createAWSProactiveEngagementDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
