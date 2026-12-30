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
  new globalThis.RegExp("[a-zA-Z0-9_\\-]{3,63}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\-]{1,2048}$", "u"),
);

const S3Location = Schema.Struct({
  BucketName: Schema.String.annotate({
    description: "The Schema S3 bucket name.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  ObjectKey: Schema.String.annotate({
    description:
      'This is the schema S3 object key, which includes the full path of "folders" from the bucket root to the schema.',
  }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
}).annotate({ identifier: "S3Location" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the simulation.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  RoleArn: Schema.String.annotate({ description: "Role ARN." }),
  SchemaS3Location: Schema.optionalKey(S3Location),
  MaximumDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: "The maximum running time of the simulation.",
    }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(6)),
  ),
  SnapshotS3Location: Schema.optionalKey(S3Location),
});

export type AWSSimulationProps = typeof AWSSimulationPropsSchema.Type;

export const AWSSimulationResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "simspaceweaver",
  resource: "simulation",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["RoleArn"],
      ["SchemaS3Location"],
      ["SnapshotS3Location"],
      ["MaximumDuration"],
    ],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSSimulationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSimulationResourceSchema,
);

export type AWSSimulationOutputs = typeof AWSSimulationOutputsSchema.Type;

export const AWSSimulationOutputsSchema = Schema.Struct({
  DescribePayload: Schema.optionalKey(
    Schema.String.annotate({
      description: "Json object with all simulation details",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the simulation.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
});

export type AWSSimulationRequest = typeof AWSSimulationRequestSchema.Type;

export const AWSSimulationRequestSchema = ResourceInputProperties;

/**
 * The AWSSimulationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSimulationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("simspaceweaver"),
  resource: Schema.tag("simulation"),
});

/**
 * The AWSSimulationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSimulationResource<
  Props = AWSSimulationProps,
> extends ResourceDeclaration<
  typeof AWSSimulationResourceTypeSchema.Type,
  Props
> {
  /**
   * The DescribePayload getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DescribePayload() {
    return this.readOutput(
      "DescribePayload",
      Schema.requiredKey(AWSSimulationOutputsSchema.fields.DescribePayload),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSSimulationOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSimulationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSimulationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSimulationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSimulationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSimulationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSimulationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSimulationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSimulationResource(fields);
}

/**
 * The AWSSimulation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSimulation = Effect.fn("AWSSimulation")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSimulationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSimulationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSimulationResourceTypeSchema,
    {
      propsSchema: AWSSimulationPropsSchema,
      requestSchema: AWSSimulationRequestSchema,
      outputsSchema: AWSSimulationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSimulationResource = createAWSSimulationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
