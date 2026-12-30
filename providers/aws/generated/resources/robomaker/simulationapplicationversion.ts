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

export type AWSSimulationApplicationVersionProps =
  typeof AWSSimulationApplicationVersionPropsSchema.Type;

export const AWSSimulationApplicationVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "robomaker",
    resource: "simulationapplicationversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Application"], ["CurrentRevisionId"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSimulationApplicationVersionPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      Application: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("robomaker"),
              resource: Schema.Literal("simulationapplication"),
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
    AWSSimulationApplicationVersionResourceSchema,
  );

export type AWSSimulationApplicationVersionOutputs =
  typeof AWSSimulationApplicationVersionOutputsSchema.Type;

export const AWSSimulationApplicationVersionOutputsSchema = Schema.Struct({
  ApplicationVersion: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Arn),
});

export type AWSSimulationApplicationVersionRequest =
  typeof AWSSimulationApplicationVersionRequestSchema.Type;

export const AWSSimulationApplicationVersionRequestSchema = Schema.Struct({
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
 * The AWSSimulationApplicationVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSimulationApplicationVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("robomaker"),
  resource: Schema.tag("simulationapplicationversion"),
});

/**
 * The AWSSimulationApplicationVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSimulationApplicationVersionResource<
  Props = AWSSimulationApplicationVersionProps,
> extends ResourceDeclaration<
  typeof AWSSimulationApplicationVersionResourceTypeSchema.Type,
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
        AWSSimulationApplicationVersionOutputsSchema.fields.ApplicationVersion,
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
      Schema.requiredKey(
        AWSSimulationApplicationVersionOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSimulationApplicationVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSimulationApplicationVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSimulationApplicationVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSimulationApplicationVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSimulationApplicationVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSimulationApplicationVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSimulationApplicationVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSimulationApplicationVersionResource(fields);
}

/**
 * The AWSSimulationApplicationVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSimulationApplicationVersion = Effect.fn(
  "AWSSimulationApplicationVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSimulationApplicationVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSimulationApplicationVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSimulationApplicationVersionResourceTypeSchema,
    {
      propsSchema: AWSSimulationApplicationVersionPropsSchema,
      requestSchema: AWSSimulationApplicationVersionRequestSchema,
      outputsSchema: AWSSimulationApplicationVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSimulationApplicationVersionResource =
    createAWSSimulationApplicationVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
