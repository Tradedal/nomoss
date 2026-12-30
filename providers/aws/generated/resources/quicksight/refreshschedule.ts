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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const RefreshScheduleMap = Schema.Struct({
  ScheduleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>An unique identifier for the refresh schedule.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ScheduleFrequency: Schema.optionalKey(
    Schema.Struct({
      Interval: Schema.optionalKey(
        Schema.Literals([
          "MINUTE15",
          "MINUTE30",
          "HOURLY",
          "DAILY",
          "WEEKLY",
          "MONTHLY",
        ]),
      ),
      RefreshOnDay: Schema.optionalKey(
        Schema.Struct({
          DayOfWeek: Schema.optionalKey(
            Schema.Literals([
              "SUNDAY",
              "MONDAY",
              "TUESDAY",
              "WEDNESDAY",
              "THURSDAY",
              "FRIDAY",
              "SATURDAY",
            ]),
          ),
          DayOfMonth: Schema.optionalKey(
            Schema.String.annotate({
              description: "<p>The Day Of Month for scheduled refresh.</p>",
            }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
          ),
        }).annotate({ description: "<p>The day scheduled for refresh.</p>" }),
      ),
      TimeZone: Schema.optionalKey(
        Schema.String.annotate({
          description: "<p>The timezone for scheduled refresh.</p>",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
      ),
      TimeOfTheDay: Schema.optionalKey(
        Schema.String.annotate({
          description: "<p>The time of the day for scheduled refresh.</p>",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
      ),
    }).annotate({
      description: "<p>Information about the schedule frequency.</p>",
    }),
  ),
  StartAfterDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The date time after which refresh is to be scheduled</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  RefreshType: Schema.optionalKey(
    Schema.Literals(["FULL_REFRESH", "INCREMENTAL_REFRESH"]),
  ),
}).annotate({ identifier: "RefreshScheduleMap" });

const ResourceInputProperties = Schema.Struct({
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_1,
    ),
  ),
  DataSetId: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(RefreshScheduleMap),
});

const RefreshScheduleMap_1 = Schema.Struct({
  ScheduleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>An unique identifier for the refresh schedule.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "RefreshScheduleMap_1" });

export type AWSRefreshScheduleProps = typeof AWSRefreshSchedulePropsSchema.Type;

export const AWSRefreshScheduleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "quicksight",
    resource: "refreshschedule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AwsAccountId"], ["DataSetId"], ["Schedule", "ScheduleId"]],
    },
    primaryIdentifier: [
      "/properties/AwsAccountId",
      "/properties/DataSetId",
      "/properties/Schedule/ScheduleId",
    ],
  });

export const AWSRefreshSchedulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRefreshScheduleResourceSchema,
);

export type AWSRefreshScheduleOutputs =
  typeof AWSRefreshScheduleOutputsSchema.Type;

export const AWSRefreshScheduleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the data source.</p>",
    }),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_1,
    ),
  ),
  DataSetId: Schema.optionalKey(Schema.String),
  Schedule: Schema.optionalKey(RefreshScheduleMap_1),
});

export type AWSRefreshScheduleRequest =
  typeof AWSRefreshScheduleRequestSchema.Type;

export const AWSRefreshScheduleRequestSchema = ResourceInputProperties;

/**
 * The AWSRefreshScheduleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRefreshScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("refreshschedule"),
});

/**
 * The AWSRefreshScheduleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRefreshScheduleResource<
  Props = AWSRefreshScheduleProps,
> extends ResourceDeclaration<
  typeof AWSRefreshScheduleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRefreshScheduleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSRefreshScheduleOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The DataSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSetId() {
    return this.readOutput(
      "DataSetId",
      Schema.requiredKey(AWSRefreshScheduleOutputsSchema.fields.DataSetId),
    );
  }
  /**
   * The Schedule getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Schedule() {
    return this.readOutput(
      "Schedule",
      Schema.requiredKey(AWSRefreshScheduleOutputsSchema.fields.Schedule),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRefreshScheduleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRefreshScheduleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRefreshScheduleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRefreshScheduleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRefreshScheduleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRefreshScheduleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRefreshScheduleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRefreshScheduleResource(fields);
}

/**
 * The AWSRefreshSchedule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRefreshSchedule = Effect.fn("AWSRefreshSchedule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRefreshScheduleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRefreshSchedulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRefreshScheduleResourceTypeSchema,
      {
        propsSchema: AWSRefreshSchedulePropsSchema,
        requestSchema: AWSRefreshScheduleRequestSchema,
        outputsSchema: AWSRefreshScheduleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRefreshScheduleResource =
      createAWSRefreshScheduleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
