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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\x21-\\x7e\\x20]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Tag key (1-128 chars). No 'aws:' prefix. Allows: [A-Za-z0-9 _.:/=+-]",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "Tag value (1-256 chars). No 'aws:' prefix. Allows: [A-Za-z0-9 _.:/=+-]",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  BillingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  BillingGroupProperties: Schema.optionalKey(
    Schema.Struct({
      BillingGroupDescription: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(2028), resourcePattern_3),
      ),
    }),
  ),
});

export type AWSBillingGroupProps = typeof AWSBillingGroupPropsSchema.Type;

export const AWSBillingGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "billinggroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BillingGroupName"]],
    },
    primaryIdentifier: ["/properties/BillingGroupName"],
  });

export const AWSBillingGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBillingGroupResourceSchema,
);

export type AWSBillingGroupOutputs = typeof AWSBillingGroupOutputsSchema.Type;

export const AWSBillingGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  BillingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSBillingGroupRequest = typeof AWSBillingGroupRequestSchema.Type;

export const AWSBillingGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSBillingGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBillingGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("billinggroup"),
});

/**
 * The AWSBillingGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBillingGroupResource<
  Props = AWSBillingGroupProps,
> extends ResourceDeclaration<
  typeof AWSBillingGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The BillingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingGroupName() {
    return this.readOutput(
      "BillingGroupName",
      Schema.requiredKey(AWSBillingGroupOutputsSchema.fields.BillingGroupName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBillingGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBillingGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBillingGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBillingGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBillingGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBillingGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBillingGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBillingGroupResource(fields);
}

/**
 * The AWSBillingGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBillingGroup = Effect.fn("AWSBillingGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBillingGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBillingGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBillingGroupResourceTypeSchema,
    {
      propsSchema: AWSBillingGroupPropsSchema,
      requestSchema: AWSBillingGroupRequestSchema,
      outputsSchema: AWSBillingGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBillingGroupResource = createAWSBillingGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
