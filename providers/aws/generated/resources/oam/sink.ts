// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*).{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:.*).{0,256}$", "u"),
);

export type AWSSinkProps = typeof AWSSinkPropsSchema.Type;

export const AWSSinkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "oam",
  resource: "sink",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSSinkPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the ObservabilityAccessManager Sink.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
    Policy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The policy of this ObservabilityAccessManager Sink.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String.annotate({
            description:
              "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
          }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
          ResourceOutputSchema(
            Schema.String.annotate({
              description:
                "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
            }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ).annotate({ description: "Tags to apply to the sink" }),
    ),
  }),
  AWSSinkResourceSchema,
);

export type AWSSinkOutputs = typeof AWSSinkOutputsSchema.Type;

export const AWSSinkOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon resource name (ARN) of the ObservabilityAccessManager Sink",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSSinkRequest = typeof AWSSinkRequestSchema.Type;

export const AWSSinkRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the ObservabilityAccessManager Sink.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Policy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "The policy of this ObservabilityAccessManager Sink.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
    ).annotate({ description: "Tags to apply to the sink" }),
  ),
});

/**
 * The AWSSinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("oam"),
  resource: Schema.tag("sink"),
});

/**
 * The AWSSinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSinkResource<Props = AWSSinkProps> extends ResourceDeclaration<
  typeof AWSSinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSinkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSinkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSinkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSinkDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSSinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSinkResource(fields);
}

/**
 * The AWSSink function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSink = Effect.fn("AWSSink")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSinkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSinkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSSinkResourceTypeSchema, {
    propsSchema: AWSSinkPropsSchema,
    requestSchema: AWSSinkRequestSchema,
    outputsSchema: AWSSinkOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSSinkResource = createAWSSinkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
