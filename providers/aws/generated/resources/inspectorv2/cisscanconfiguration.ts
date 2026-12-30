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
  new globalThis.RegExp("^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}|ALL_ACCOUNTS|SELF$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^.{2,127}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^.{1,255}$", "u"),
);

const CisSecurityLevel = Schema.Literals(["LEVEL_1", "LEVEL_2"]).annotate({
  identifier: "CisSecurityLevel",
});

const OneTimeSchedule = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({ identifier: "OneTimeSchedule" });

const Time = Schema.Struct({
  TimeOfDay: Schema.String.check(resourcePattern_1),
  TimeZone: Schema.String,
}).annotate({ identifier: "Time" });

const DailySchedule = Schema.Struct({ StartTime: Time }).annotate({
  identifier: "DailySchedule",
});

const Day = Schema.Literals([
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
  "SUN",
]).annotate({ identifier: "Day" });

const DaysList = Schema.Array(Day).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(7),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "DaysList",
  }),
);

const WeeklySchedule = Schema.Struct({
  StartTime: Time,
  Days: DaysList,
}).annotate({ identifier: "WeeklySchedule" });

const MonthlySchedule = Schema.Struct({ StartTime: Time, Day: Day }).annotate({
  identifier: "MonthlySchedule",
});

const ResourceInputItems = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const Schedule = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.StructWithRest(
    Schema.Struct({
      OneTime: Schema.optionalKey(OneTimeSchedule),
      Daily: Schema.optionalKey(DailySchedule),
      Weekly: Schema.optionalKey(WeeklySchedule),
      Monthly: Schema.optionalKey(MonthlySchedule),
    }),
    [Schema.Record(Schema.String, ResourceInputJsonSchema)],
  ),
  ResourceInputItems,
]).annotate({
  description: "Choose a Schedule cadence",
  identifier: "Schedule",
});

const TagValueList = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "TagValueList",
  }),
);

const TargetResourceTags = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_2), TagValueList).check(
    Schema.isMaxProperties(5),
  ),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "TargetResourceTags" });

const CisTargets = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    AccountIds: Schema.Array(Schema.String.check(resourcePattern_3)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(10000),
      Schema.isUnique(),
    ),
    TargetResourceTags: TargetResourceTags,
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "CisTargets" });

const CisTagMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.check(resourcePattern_5),
    ResourceOutputSchema(Schema.String.check(resourcePattern_5)).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "CisTagMap" });

const OneTimeSchedule_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "OneTimeSchedule_1" });

const Schedule_1 = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.StructWithRest(
    Schema.Struct({
      OneTime: Schema.optionalKey(OneTimeSchedule_1),
      Daily: Schema.optionalKey(DailySchedule),
      Weekly: Schema.optionalKey(WeeklySchedule),
      Monthly: Schema.optionalKey(MonthlySchedule),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ),
  ResourceInputItems,
]).annotate({
  description: "Choose a Schedule cadence",
  identifier: "Schedule_1",
});

const CisTagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.check(resourcePattern_5),
).annotate({ identifier: "CisTagMap_1" });

export type AWSCisScanConfigurationProps =
  typeof AWSCisScanConfigurationPropsSchema.Type;

export const AWSCisScanConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "inspectorv2",
    resource: "cisscanconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCisScanConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ScanName: Schema.String.annotate({ description: "Name of the scan" }).check(
      Schema.isMinLength(1),
    ),
    SecurityLevel: CisSecurityLevel,
    Schedule: Schedule,
    Targets: CisTargets,
    Tags: Schema.optionalKey(CisTagMap),
  }),
  AWSCisScanConfigurationResourceSchema,
);

export type AWSCisScanConfigurationOutputs =
  typeof AWSCisScanConfigurationOutputsSchema.Type;

export const AWSCisScanConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "CIS Scan configuration unique identifier",
    }),
  ),
});

export type AWSCisScanConfigurationRequest =
  typeof AWSCisScanConfigurationRequestSchema.Type;

export const AWSCisScanConfigurationRequestSchema = Schema.Struct({
  ScanName: Schema.String.annotate({ description: "Name of the scan" }).check(
    Schema.isMinLength(1),
  ),
  SecurityLevel: CisSecurityLevel,
  Schedule: Schedule_1,
  Targets: CisTargets,
  Tags: Schema.optionalKey(CisTagMap_1),
});

/**
 * The AWSCisScanConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCisScanConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("inspectorv2"),
  resource: Schema.tag("cisscanconfiguration"),
});

/**
 * The AWSCisScanConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCisScanConfigurationResource<
  Props = AWSCisScanConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSCisScanConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCisScanConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCisScanConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSCisScanConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCisScanConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCisScanConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCisScanConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCisScanConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCisScanConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCisScanConfigurationResource(fields);
}

/**
 * The AWSCisScanConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCisScanConfiguration = Effect.fn("AWSCisScanConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCisScanConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCisScanConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCisScanConfigurationResourceTypeSchema,
      {
        propsSchema: AWSCisScanConfigurationPropsSchema,
        requestSchema: AWSCisScanConfigurationRequestSchema,
        outputsSchema: AWSCisScanConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCisScanConfigurationResource =
      createAWSCisScanConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
