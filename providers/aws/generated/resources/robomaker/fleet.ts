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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\-]{1,255}$", "u"),
);

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const Arn = Schema.String.check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    identifier: "Arn",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSFleetProps = typeof AWSFleetPropsSchema.Type;

export const AWSFleetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "robomaker",
  resource: "fleet",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFleetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Tags: Schema.optionalKey(Tags),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the fleet." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ),
  }),
  AWSFleetResourceSchema,
);

export type AWSFleetOutputs = typeof AWSFleetOutputsSchema.Type;

export const AWSFleetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
});

export type AWSFleetRequest = typeof AWSFleetRequestSchema.Type;

export const AWSFleetRequestSchema = Schema.Struct({
  Tags: Schema.optionalKey(Tags_1),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the fleet." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
});

/**
 * The AWSFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("robomaker"),
  resource: Schema.tag("fleet"),
});

/**
 * The AWSFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFleetResource<
  Props = AWSFleetProps,
> extends ResourceDeclaration<typeof AWSFleetResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFleetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFleetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFleetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFleetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFleetResource(fields);
}

/**
 * The AWSFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFleet = Effect.fn("AWSFleet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFleetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFleetResourceTypeSchema, {
    propsSchema: AWSFleetPropsSchema,
    requestSchema: AWSFleetRequestSchema,
    outputsSchema: AWSFleetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFleetResource = createAWSFleetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
