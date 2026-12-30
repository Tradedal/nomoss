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
  ResourceReferenceSchema,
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

const ResourceInputAlternatives = Schema.Literals([
  "X86_64",
  "ARM64",
  "ARMHF",
]).annotate({ description: "The target architecture of the robot." });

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

export type AWSRobotProps = typeof AWSRobotPropsSchema.Type;

export const AWSRobotResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "robomaker",
  resource: "robot",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GreengrassGroupId"], ["Name"], ["Architecture"], ["Fleet"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRobotPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Fleet: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("robomaker"),
              resource: Schema.Literal("fleet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The Amazon Resource Name (ARN) of the fleet.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1224)),
      ]),
    ),
    Architecture: ResourceInputAlternatives,
    GreengrassGroupId: Schema.String.annotate({
      description: "The Greengrass group id.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1224)),
    Tags: Schema.optionalKey(Tags),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name for the robot." }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
      ),
    ),
  }),
  AWSRobotResourceSchema,
);

export type AWSRobotOutputs = typeof AWSRobotOutputsSchema.Type;

export const AWSRobotOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
});

export type AWSRobotRequest = typeof AWSRobotRequestSchema.Type;

export const AWSRobotRequestSchema = Schema.Struct({
  Fleet: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the fleet.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1224)),
  ),
  Architecture: ResourceInputAlternatives,
  GreengrassGroupId: Schema.String.annotate({
    description: "The Greengrass group id.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1224)),
  Tags: Schema.optionalKey(Tags_1),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name for the robot." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
  ),
});

/**
 * The AWSRobotResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRobotResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("robomaker"),
  resource: Schema.tag("robot"),
});

/**
 * The AWSRobotResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRobotResource<
  Props = AWSRobotProps,
> extends ResourceDeclaration<typeof AWSRobotResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRobotOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRobotOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRobotOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRobotDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRobotDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRobotResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRobotResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRobotResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRobotResource(fields);
}

/**
 * The AWSRobot function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRobot = Effect.fn("AWSRobot")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRobotProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRobotPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRobotResourceTypeSchema, {
    propsSchema: AWSRobotPropsSchema,
    requestSchema: AWSRobotRequestSchema,
    outputsSchema: AWSRobotOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRobotResource = createAWSRobotDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
