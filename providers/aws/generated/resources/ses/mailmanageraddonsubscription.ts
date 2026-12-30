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
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^as-[a-zA-Z0-9]{1,64}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AddonName: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSMailManagerAddonSubscriptionProps =
  typeof AWSMailManagerAddonSubscriptionPropsSchema.Type;

export const AWSMailManagerAddonSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanageraddonsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AddonName"]],
    },
    primaryIdentifier: ["/properties/AddonSubscriptionId"],
  });

export const AWSMailManagerAddonSubscriptionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSMailManagerAddonSubscriptionResourceSchema,
  );

export type AWSMailManagerAddonSubscriptionOutputs =
  typeof AWSMailManagerAddonSubscriptionOutputsSchema.Type;

export const AWSMailManagerAddonSubscriptionOutputsSchema = Schema.Struct({
  AddonSubscriptionArn: Schema.optionalKey(Schema.String),
  AddonSubscriptionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(67),
      resourcePattern_3,
    ),
  ),
});

export type AWSMailManagerAddonSubscriptionRequest =
  typeof AWSMailManagerAddonSubscriptionRequestSchema.Type;

export const AWSMailManagerAddonSubscriptionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSMailManagerAddonSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerAddonSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanageraddonsubscription"),
});

/**
 * The AWSMailManagerAddonSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerAddonSubscriptionResource<
  Props = AWSMailManagerAddonSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerAddonSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The AddonSubscriptionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddonSubscriptionArn() {
    return this.readOutput(
      "AddonSubscriptionArn",
      Schema.requiredKey(
        AWSMailManagerAddonSubscriptionOutputsSchema.fields
          .AddonSubscriptionArn,
      ),
    );
  }
  /**
   * The AddonSubscriptionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddonSubscriptionId() {
    return this.readOutput(
      "AddonSubscriptionId",
      Schema.requiredKey(
        AWSMailManagerAddonSubscriptionOutputsSchema.fields.AddonSubscriptionId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSMailManagerAddonSubscriptionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMailManagerAddonSubscriptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerAddonSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerAddonSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSMailManagerAddonSubscriptionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerAddonSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerAddonSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerAddonSubscriptionResource(fields);
}

/**
 * The AWSMailManagerAddonSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerAddonSubscription = Effect.fn(
  "AWSMailManagerAddonSubscription",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMailManagerAddonSubscriptionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMailManagerAddonSubscriptionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMailManagerAddonSubscriptionResourceTypeSchema,
    {
      propsSchema: AWSMailManagerAddonSubscriptionPropsSchema,
      requestSchema: AWSMailManagerAddonSubscriptionRequestSchema,
      outputsSchema: AWSMailManagerAddonSubscriptionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMailManagerAddonSubscriptionResource =
    createAWSMailManagerAddonSubscriptionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
