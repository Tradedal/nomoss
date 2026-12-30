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
  new globalThis.RegExp("^[\\w\\.\\-]+@[\\w\\.\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^\\+?([0-9 \\t\\-()\\/]{7,})(?:\\s*(?:#|x\\.?|ext\\.?|extension) \\t*(\\d+))?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const Logging = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "Logging",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  BusinessName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
  ),
  Email: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(254),
      resourcePattern_1,
    ),
  ),
  Logging: Logging,
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(254)),
  Phone: Schema.String.check(
    Schema.isMinCodePoints(7),
    Schema.isMaxCodePoints(22),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSProfileProps = typeof AWSProfilePropsSchema.Type;

export const AWSProfileResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "b2bi",
  resource: "profile",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Logging"]],
  },
  primaryIdentifier: ["/properties/ProfileId"],
});

export const AWSProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProfileResourceSchema,
);

export type AWSProfileOutputs = typeof AWSProfileOutputsSchema.Type;

export const AWSProfileOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LogGroupName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ProfileArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  ProfileId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
});

export type AWSProfileRequest = typeof AWSProfileRequestSchema.Type;

export const AWSProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("b2bi"),
  resource: Schema.tag("profile"),
});

/**
 * The AWSProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfileResource<
  Props = AWSProfileProps,
> extends ResourceDeclaration<typeof AWSProfileResourceTypeSchema.Type, Props> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LogGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName() {
    return this.readOutput(
      "LogGroupName",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.LogGroupName),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The ProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileArn() {
    return this.readOutput(
      "ProfileArn",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ProfileArn),
    );
  }
  /**
   * The ProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileId() {
    return this.readOutput(
      "ProfileId",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ProfileId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfileOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfileResource(fields);
}

/**
 * The AWSProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfile = Effect.fn("AWSProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProfilePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProfileResourceTypeSchema,
    {
      propsSchema: AWSProfilePropsSchema,
      requestSchema: AWSProfileRequestSchema,
      outputsSchema: AWSProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProfileResource = createAWSProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
