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
  new globalThis.RegExp("arn:aws\\S*:securityhub:\\S*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:aws\\S*:securityhub:\\S", "u"),
);

const StandardsControl = Schema.Struct({
  StandardsControlArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the control.",
  }).check(resourcePattern_1),
  Reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-defined reason for changing a control's enablement status in a specified standard. If you are disabling a control, then this property is required.",
    }),
  ),
}).annotate({
  description:
    "Provides details about an individual security control. For a list of ASH controls, see [controls reference](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-controls-reference.html) in the *User Guide*.",
  identifier: "StandardsControl",
});

const ResourceInputProperties = Schema.Struct({
  StandardsArn: Schema.String.annotate({
    description:
      "The ARN of the standard that you want to enable. To view a list of available ASH standards and their ARNs, use the [DescribeStandards](https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html) API operation.",
  }).check(resourcePattern_2),
  DisabledStandardsControls: Schema.optionalKey(
    Schema.Array(StandardsControl)
      .annotate({
        description:
          "Specifies which controls are to be disabled in a standard.\n *Maximum*: ``100``",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
  ),
});

export type AWSStandardProps = typeof AWSStandardPropsSchema.Type;

export const AWSStandardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securityhub",
  resource: "standard",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["StandardsArn"]],
  },
  primaryIdentifier: ["/properties/StandardsSubscriptionArn"],
});

export const AWSStandardPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStandardResourceSchema,
);

export type AWSStandardOutputs = typeof AWSStandardOutputsSchema.Type;

export const AWSStandardOutputsSchema = Schema.Struct({
  StandardsSubscriptionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_1),
  ),
});

export type AWSStandardRequest = typeof AWSStandardRequestSchema.Type;

export const AWSStandardRequestSchema = ResourceInputProperties;

/**
 * The AWSStandardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStandardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("standard"),
});

/**
 * The AWSStandardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStandardResource<
  Props = AWSStandardProps,
> extends ResourceDeclaration<
  typeof AWSStandardResourceTypeSchema.Type,
  Props
> {
  /**
   * The StandardsSubscriptionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StandardsSubscriptionArn() {
    return this.readOutput(
      "StandardsSubscriptionArn",
      Schema.requiredKey(
        AWSStandardOutputsSchema.fields.StandardsSubscriptionArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStandardOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStandardOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStandardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStandardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStandardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStandardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStandardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStandardResource(fields);
}

/**
 * The AWSStandard function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStandard = Effect.fn("AWSStandard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStandardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStandardPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStandardResourceTypeSchema,
    {
      propsSchema: AWSStandardPropsSchema,
      requestSchema: AWSStandardRequestSchema,
      outputsSchema: AWSStandardOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStandardResource = createAWSStandardDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
