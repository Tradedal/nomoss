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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[0-9a-zA-Z_\\-:\\/]+$", "u"),
);

const EnabledControlParameter = Schema.Struct({
  Value: Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.String,
        Schema.Finite,
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.Boolean,
      ]),
    ).check(Schema.isMinLength(1)),
    Schema.String,
    Schema.Finite,
    Schema.Record(Schema.String, ResourceInputJsonSchema),
    Schema.Boolean,
  ]),
  Key: Schema.String,
}).annotate({ identifier: "EnabledControlParameter" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "A set of tags to assign to the enabled control." })
  .check(Schema.isMinLength(1), Schema.isMaxLength(50));

const EnabledControlParameter_1 = Schema.Struct({
  Value: Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.String,
        Schema.Finite,
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
        Schema.Boolean,
      ]),
    ).check(Schema.isMinLength(1)),
    Schema.String,
    Schema.Finite,
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.Boolean,
  ]),
  Key: Schema.String,
}).annotate({ identifier: "EnabledControlParameter_1" });

export type AWSEnabledControlProps = typeof AWSEnabledControlPropsSchema.Type;

export const AWSEnabledControlResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "controltower",
    resource: "enabledcontrol",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TargetIdentifier"], ["ControlIdentifier"]],
    },
    primaryIdentifier: [
      "/properties/TargetIdentifier",
      "/properties/ControlIdentifier",
    ],
  });

export const AWSEnabledControlPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ControlIdentifier: Schema.String.annotate({
      description: "Arn of the control.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    TargetIdentifier: Schema.String.annotate({
      description:
        "Arn for Organizational unit to which the control needs to be applied",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
    Parameters: Schema.optionalKey(
      Schema.Array(EnabledControlParameter)
        .annotate({
          description: "Parameters to configure the enabled control behavior.",
        })
        .check(Schema.isMinLength(1)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSEnabledControlResourceSchema,
);

export type AWSEnabledControlOutputs =
  typeof AWSEnabledControlOutputsSchema.Type;

export const AWSEnabledControlOutputsSchema = Schema.Struct({
  TargetIdentifier: Schema.String.annotate({
    description:
      "Arn for Organizational unit to which the control needs to be applied",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  ControlIdentifier: Schema.String.annotate({
    description: "Arn of the control.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
});

export type AWSEnabledControlRequest =
  typeof AWSEnabledControlRequestSchema.Type;

export const AWSEnabledControlRequestSchema = Schema.Struct({
  ControlIdentifier: Schema.String.annotate({
    description: "Arn of the control.",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  TargetIdentifier: Schema.String.annotate({
    description:
      "Arn for Organizational unit to which the control needs to be applied",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(EnabledControlParameter_1)
      .annotate({
        description: "Parameters to configure the enabled control behavior.",
      })
      .check(Schema.isMinLength(1)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSEnabledControlResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnabledControlResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("controltower"),
  resource: Schema.tag("enabledcontrol"),
});

/**
 * The AWSEnabledControlResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnabledControlResource<
  Props = AWSEnabledControlProps,
> extends ResourceDeclaration<
  typeof AWSEnabledControlResourceTypeSchema.Type,
  Props
> {
  /**
   * The TargetIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetIdentifier() {
    return this.readOutput(
      "TargetIdentifier",
      AWSEnabledControlOutputsSchema.fields.TargetIdentifier,
    );
  }
  /**
   * The ControlIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ControlIdentifier() {
    return this.readOutput(
      "ControlIdentifier",
      AWSEnabledControlOutputsSchema.fields.ControlIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnabledControlOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnabledControlOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnabledControlDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnabledControlDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnabledControlResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnabledControlResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnabledControlResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnabledControlResource(fields);
}

/**
 * The AWSEnabledControl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnabledControl = Effect.fn("AWSEnabledControl")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEnabledControlProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEnabledControlPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEnabledControlResourceTypeSchema,
      {
        propsSchema: AWSEnabledControlPropsSchema,
        requestSchema: AWSEnabledControlRequestSchema,
        outputsSchema: AWSEnabledControlOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEnabledControlResource =
      createAWSEnabledControlDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
