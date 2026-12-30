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

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^ai-[a-zA-Z0-9]{1,64}$", "u"),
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
  AddonSubscriptionId: Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(67),
    resourcePattern_3,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSMailManagerAddonInstanceProps =
  typeof AWSMailManagerAddonInstancePropsSchema.Type;

export const AWSMailManagerAddonInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanageraddoninstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AddonSubscriptionId"]],
    },
    primaryIdentifier: ["/properties/AddonInstanceId"],
  });

export const AWSMailManagerAddonInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerAddonInstanceResourceSchema,
);

export type AWSMailManagerAddonInstanceOutputs =
  typeof AWSMailManagerAddonInstanceOutputsSchema.Type;

export const AWSMailManagerAddonInstanceOutputsSchema = Schema.Struct({
  AddonInstanceArn: Schema.optionalKey(Schema.String),
  AddonInstanceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(67),
      resourcePattern_4,
    ),
  ),
  AddonName: Schema.optionalKey(Schema.String),
});

export type AWSMailManagerAddonInstanceRequest =
  typeof AWSMailManagerAddonInstanceRequestSchema.Type;

export const AWSMailManagerAddonInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerAddonInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerAddonInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanageraddoninstance"),
});

/**
 * The AWSMailManagerAddonInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerAddonInstanceResource<
  Props = AWSMailManagerAddonInstanceProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerAddonInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The AddonInstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddonInstanceArn() {
    return this.readOutput(
      "AddonInstanceArn",
      Schema.requiredKey(
        AWSMailManagerAddonInstanceOutputsSchema.fields.AddonInstanceArn,
      ),
    );
  }
  /**
   * The AddonInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddonInstanceId() {
    return this.readOutput(
      "AddonInstanceId",
      Schema.requiredKey(
        AWSMailManagerAddonInstanceOutputsSchema.fields.AddonInstanceId,
      ),
    );
  }
  /**
   * The AddonName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddonName() {
    return this.readOutput(
      "AddonName",
      Schema.requiredKey(
        AWSMailManagerAddonInstanceOutputsSchema.fields.AddonName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMailManagerAddonInstanceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMailManagerAddonInstanceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerAddonInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerAddonInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerAddonInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerAddonInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerAddonInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerAddonInstanceResource(fields);
}

/**
 * The AWSMailManagerAddonInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerAddonInstance = Effect.fn(
  "AWSMailManagerAddonInstance",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMailManagerAddonInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMailManagerAddonInstancePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMailManagerAddonInstanceResourceTypeSchema,
    {
      propsSchema: AWSMailManagerAddonInstancePropsSchema,
      requestSchema: AWSMailManagerAddonInstanceRequestSchema,
      outputsSchema: AWSMailManagerAddonInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMailManagerAddonInstanceResource =
    createAWSMailManagerAddonInstanceDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
