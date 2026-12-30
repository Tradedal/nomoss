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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("(?:)", "u"));

const ResourceInputProperties = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({ description: "Account ID for owner of detector" }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the CMK to use when encrypting log data.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  DetectorName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of detector" }),
  ),
  LogGroupArnList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
      ),
    )
      .annotate({ description: "List of Arns for the given log group" })
      .check(Schema.isUnique()),
  ),
  EvaluationFrequency: Schema.optionalKey(
    Schema.Literals([
      "FIVE_MIN",
      "TEN_MIN",
      "FIFTEEN_MIN",
      "THIRTY_MIN",
      "ONE_HOUR",
    ]).annotate({ description: "How often log group is evaluated" }),
  ),
  FilterPattern: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_1),
  ),
  AnomalyVisibilityTime: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
});

export type AWSLogAnomalyDetectorProps =
  typeof AWSLogAnomalyDetectorPropsSchema.Type;

export const AWSLogAnomalyDetectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "loganomalydetector",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AnomalyDetectorArn"],
  });

export const AWSLogAnomalyDetectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLogAnomalyDetectorResourceSchema,
);

export type AWSLogAnomalyDetectorOutputs =
  typeof AWSLogAnomalyDetectorOutputsSchema.Type;

export const AWSLogAnomalyDetectorOutputsSchema = Schema.Struct({
  AnomalyDetectorArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of LogAnomalyDetector" }),
  ),
  CreationTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({ description: "When detector was created." }).check(
      Schema.isFinite(),
    ),
  ),
  LastModifiedTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({
      description: "When detector was lsat modified.",
    }).check(Schema.isFinite()),
  ),
  AnomalyDetectorStatus: Schema.optionalKey(
    Schema.String.annotate({ description: "Current status of detector." }),
  ),
});

export type AWSLogAnomalyDetectorRequest =
  typeof AWSLogAnomalyDetectorRequestSchema.Type;

export const AWSLogAnomalyDetectorRequestSchema = ResourceInputProperties;

/**
 * The AWSLogAnomalyDetectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLogAnomalyDetectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("loganomalydetector"),
});

/**
 * The AWSLogAnomalyDetectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLogAnomalyDetectorResource<
  Props = AWSLogAnomalyDetectorProps,
> extends ResourceDeclaration<
  typeof AWSLogAnomalyDetectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The AnomalyDetectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AnomalyDetectorArn() {
    return this.readOutput(
      "AnomalyDetectorArn",
      Schema.requiredKey(
        AWSLogAnomalyDetectorOutputsSchema.fields.AnomalyDetectorArn,
      ),
    );
  }
  /**
   * The CreationTimeStamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTimeStamp() {
    return this.readOutput(
      "CreationTimeStamp",
      Schema.requiredKey(
        AWSLogAnomalyDetectorOutputsSchema.fields.CreationTimeStamp,
      ),
    );
  }
  /**
   * The LastModifiedTimeStamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTimeStamp() {
    return this.readOutput(
      "LastModifiedTimeStamp",
      Schema.requiredKey(
        AWSLogAnomalyDetectorOutputsSchema.fields.LastModifiedTimeStamp,
      ),
    );
  }
  /**
   * The AnomalyDetectorStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AnomalyDetectorStatus() {
    return this.readOutput(
      "AnomalyDetectorStatus",
      Schema.requiredKey(
        AWSLogAnomalyDetectorOutputsSchema.fields.AnomalyDetectorStatus,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLogAnomalyDetectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSLogAnomalyDetectorOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLogAnomalyDetectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLogAnomalyDetectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLogAnomalyDetectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogAnomalyDetectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLogAnomalyDetectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLogAnomalyDetectorResource(fields);
}

/**
 * The AWSLogAnomalyDetector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogAnomalyDetector = Effect.fn("AWSLogAnomalyDetector")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLogAnomalyDetectorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLogAnomalyDetectorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLogAnomalyDetectorResourceTypeSchema,
      {
        propsSchema: AWSLogAnomalyDetectorPropsSchema,
        requestSchema: AWSLogAnomalyDetectorRequestSchema,
        outputsSchema: AWSLogAnomalyDetectorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLogAnomalyDetectorResource =
      createAWSLogAnomalyDetectorDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
