// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const RestoreTestingRecoveryPointSelectionAlgorithm = Schema.Literals([
  "LATEST_WITHIN_WINDOW",
  "RANDOM_WITHIN_WINDOW",
]).annotate({ identifier: "RestoreTestingRecoveryPointSelectionAlgorithm" });

const RestoreTestingRecoveryPointType = Schema.Literals([
  "SNAPSHOT",
  "CONTINUOUS",
]).annotate({ identifier: "RestoreTestingRecoveryPointType" });

const RestoreTestingRecoveryPointSelection = Schema.Struct({
  Algorithm: RestoreTestingRecoveryPointSelectionAlgorithm,
  SelectionWindowDays: Schema.optionalKey(Schema.Int),
  RecoveryPointTypes: Schema.Array(RestoreTestingRecoveryPointType),
  IncludeVaults: Schema.Array(Schema.String),
  ExcludeVaults: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "RestoreTestingRecoveryPointSelection" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  RecoveryPointSelection: RestoreTestingRecoveryPointSelection,
  RestoreTestingPlanName: Schema.String,
  ScheduleExpression: Schema.String,
  ScheduleExpressionTimezone: Schema.optionalKey(Schema.String),
  StartWindowHours: Schema.optionalKey(Schema.Int),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSRestoreTestingPlanProps =
  typeof AWSRestoreTestingPlanPropsSchema.Type;

export const AWSRestoreTestingPlanResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "backup",
    resource: "restoretestingplan",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RestoreTestingPlanName"]],
    },
    primaryIdentifier: ["/properties/RestoreTestingPlanName"],
  });

export const AWSRestoreTestingPlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRestoreTestingPlanResourceSchema,
);

export type AWSRestoreTestingPlanOutputs =
  typeof AWSRestoreTestingPlanOutputsSchema.Type;

export const AWSRestoreTestingPlanOutputsSchema = Schema.Struct({
  RestoreTestingPlanArn: Schema.optionalKey(Schema.String),
  RestoreTestingPlanName: Schema.String,
});

export type AWSRestoreTestingPlanRequest =
  typeof AWSRestoreTestingPlanRequestSchema.Type;

export const AWSRestoreTestingPlanRequestSchema = ResourceInputProperties;

/**
 * The AWSRestoreTestingPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRestoreTestingPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("restoretestingplan"),
});

/**
 * The AWSRestoreTestingPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRestoreTestingPlanResource<
  Props = AWSRestoreTestingPlanProps,
> extends ResourceDeclaration<
  typeof AWSRestoreTestingPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The RestoreTestingPlanArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestoreTestingPlanArn() {
    return this.readOutput(
      "RestoreTestingPlanArn",
      Schema.requiredKey(
        AWSRestoreTestingPlanOutputsSchema.fields.RestoreTestingPlanArn,
      ),
    );
  }
  /**
   * The RestoreTestingPlanName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestoreTestingPlanName() {
    return this.readOutput(
      "RestoreTestingPlanName",
      AWSRestoreTestingPlanOutputsSchema.fields.RestoreTestingPlanName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRestoreTestingPlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSRestoreTestingPlanOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRestoreTestingPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRestoreTestingPlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRestoreTestingPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRestoreTestingPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRestoreTestingPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRestoreTestingPlanResource(fields);
}

/**
 * The AWSRestoreTestingPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRestoreTestingPlan = Effect.fn("AWSRestoreTestingPlan")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRestoreTestingPlanProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRestoreTestingPlanPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRestoreTestingPlanResourceTypeSchema,
      {
        propsSchema: AWSRestoreTestingPlanPropsSchema,
        requestSchema: AWSRestoreTestingPlanRequestSchema,
        outputsSchema: AWSRestoreTestingPlanOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRestoreTestingPlanResource =
      createAWSRestoreTestingPlanDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
