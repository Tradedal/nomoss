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
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[-._\\w]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

const PricingPlan = Schema.Literal("RequestBasedUsage").annotate({
  identifier: "PricingPlan",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CalculatorName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
  DataSource: Schema.String,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  PricingPlan: Schema.optionalKey(PricingPlan),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The datetime value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ss.sssZ)",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

export type AWSRouteCalculatorProps = typeof AWSRouteCalculatorPropsSchema.Type;

export const AWSRouteCalculatorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "location",
    resource: "routecalculator",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CalculatorName"], ["DataSource"]],
    },
    primaryIdentifier: ["/properties/CalculatorName"],
  });

export const AWSRouteCalculatorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteCalculatorResourceSchema,
);

export type AWSRouteCalculatorOutputs =
  typeof AWSRouteCalculatorOutputsSchema.Type;

export const AWSRouteCalculatorOutputsSchema = Schema.Struct({
  CalculatorArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_5),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_6),
  ),
  CreateTime: Schema.optionalKey(Iso8601UTC),
  UpdateTime: Schema.optionalKey(Iso8601UTC),
  CalculatorName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
});

export type AWSRouteCalculatorRequest =
  typeof AWSRouteCalculatorRequestSchema.Type;

export const AWSRouteCalculatorRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteCalculatorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteCalculatorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("routecalculator"),
});

/**
 * The AWSRouteCalculatorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteCalculatorResource<
  Props = AWSRouteCalculatorProps,
> extends ResourceDeclaration<
  typeof AWSRouteCalculatorResourceTypeSchema.Type,
  Props
> {
  /**
   * The CalculatorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CalculatorArn() {
    return this.readOutput(
      "CalculatorArn",
      Schema.requiredKey(AWSRouteCalculatorOutputsSchema.fields.CalculatorArn),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouteCalculatorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSRouteCalculatorOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSRouteCalculatorOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The CalculatorName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CalculatorName() {
    return this.readOutput(
      "CalculatorName",
      AWSRouteCalculatorOutputsSchema.fields.CalculatorName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteCalculatorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRouteCalculatorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteCalculatorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteCalculatorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRouteCalculatorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteCalculatorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteCalculatorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteCalculatorResource(fields);
}

/**
 * The AWSRouteCalculator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRouteCalculator = Effect.fn("AWSRouteCalculator")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRouteCalculatorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRouteCalculatorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRouteCalculatorResourceTypeSchema,
      {
        propsSchema: AWSRouteCalculatorPropsSchema,
        requestSchema: AWSRouteCalculatorRequestSchema,
        outputsSchema: AWSRouteCalculatorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRouteCalculatorResource =
      createAWSRouteCalculatorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
