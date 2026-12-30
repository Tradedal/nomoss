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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_.\\-]*", "u"),
);

const Arn = Schema.String.check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    identifier: "Arn",
  }),
);

export type AWSRobotApplicationVersionProps =
  typeof AWSRobotApplicationVersionPropsSchema.Type;

export const AWSRobotApplicationVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "robomaker",
    resource: "robotapplicationversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Application"], ["CurrentRevisionId"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRobotApplicationVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Application: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("robomaker"),
            resource: Schema.Literal("robotapplication"),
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
      Arn,
    ]),
    CurrentRevisionId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The revision ID of robot application.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(40),
        resourcePattern_2,
      ),
    ),
  }),
  AWSRobotApplicationVersionResourceSchema,
);

export type AWSRobotApplicationVersionOutputs =
  typeof AWSRobotApplicationVersionOutputsSchema.Type;

export const AWSRobotApplicationVersionOutputsSchema = Schema.Struct({
  ApplicationVersion: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Arn),
});

export type AWSRobotApplicationVersionRequest =
  typeof AWSRobotApplicationVersionRequestSchema.Type;

export const AWSRobotApplicationVersionRequestSchema = Schema.Struct({
  Application: Arn,
  CurrentRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The revision ID of robot application.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(40),
      resourcePattern_2,
    ),
  ),
});

/**
 * The AWSRobotApplicationVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRobotApplicationVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("robomaker"),
  resource: Schema.tag("robotapplicationversion"),
});

/**
 * The AWSRobotApplicationVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRobotApplicationVersionResource<
  Props = AWSRobotApplicationVersionProps,
> extends ResourceDeclaration<
  typeof AWSRobotApplicationVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationVersion() {
    return this.readOutput(
      "ApplicationVersion",
      Schema.requiredKey(
        AWSRobotApplicationVersionOutputsSchema.fields.ApplicationVersion,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRobotApplicationVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSRobotApplicationVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRobotApplicationVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRobotApplicationVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRobotApplicationVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRobotApplicationVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRobotApplicationVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRobotApplicationVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRobotApplicationVersionResource(fields);
}

/**
 * The AWSRobotApplicationVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRobotApplicationVersion = Effect.fn(
  "AWSRobotApplicationVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRobotApplicationVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSRobotApplicationVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRobotApplicationVersionResourceTypeSchema,
    {
      propsSchema: AWSRobotApplicationVersionPropsSchema,
      requestSchema: AWSRobotApplicationVersionRequestSchema,
      outputsSchema: AWSRobotApplicationVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRobotApplicationVersionResource =
    createAWSRobotApplicationVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
