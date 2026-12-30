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
  new globalThis.RegExp("^[\\S\\s]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!.* {2})[a-zA-Z0-9_-][ a-zA-Z0-9_-]*[a-zA-Z0-9_-]$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!.* {2})[ a-zA-Z0-9.,!?;:@#$%&\\-_/\\\\]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!.* {2})[a-zA-Z][a-zA-Z0-9 _-]{0,48}[a-zA-Z0-9_-]$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:bcm-dashboards::[0-9]{12}:dashboard\\/(\\*|[-a-z0-9]+)$",
    "u",
  ),
);

const MetricName = Schema.Literals([
  "AmortizedCost",
  "BlendedCost",
  "NetAmortizedCost",
  "NetUnblendedCost",
  "NormalizedUsageAmount",
  "UnblendedCost",
  "UsageQuantity",
  "SpendCoveredBySavingsPlans",
  "Hour",
  "Unit",
  "Cost",
]).annotate({ identifier: "MetricName" });

const ResourceInputItems = Schema.Array(MetricName);

const DateTimeType = Schema.Literals(["ABSOLUTE", "RELATIVE"]).annotate({
  identifier: "DateTimeType",
});

const DateTimeValue = Schema.Struct({
  Type: DateTimeType,
  Value: Schema.String,
}).annotate({ identifier: "DateTimeValue" });

const DateTimeRange = Schema.Struct({
  StartTime: DateTimeValue,
  EndTime: DateTimeValue,
}).annotate({ identifier: "DateTimeRange" });

const Granularity = Schema.Literals(["HOURLY", "DAILY", "MONTHLY"]).annotate({
  identifier: "Granularity",
});

const GroupDefinitionType = Schema.Literals([
  "DIMENSION",
  "TAG",
  "COST_CATEGORY",
]).annotate({ identifier: "GroupDefinitionType" });

const GroupDefinition = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_1,
  ),
  Type: Schema.optionalKey(GroupDefinitionType),
}).annotate({ identifier: "GroupDefinition" });

const ResourceInputItems_1 = Schema.Array(GroupDefinition);

const Suspend_ = Schema.suspend(
  (): Schema.Codec<CostAndUsageExpression_1> => CostAndUsageExpression_1,
);

const ResourceInputItems_3 = Schema.Array(Suspend_);

const Dimension = Schema.Literals([
  "AZ",
  "INSTANCE_TYPE",
  "LINKED_ACCOUNT",
  "OPERATION",
  "PURCHASE_TYPE",
  "REGION",
  "SERVICE",
  "USAGE_TYPE",
  "USAGE_TYPE_GROUP",
  "RECORD_TYPE",
  "OPERATING_SYSTEM",
  "TENANCY",
  "SCOPE",
  "PLATFORM",
  "SUBSCRIPTION_ID",
  "LEGAL_ENTITY_NAME",
  "DEPLOYMENT_OPTION",
  "DATABASE_ENGINE",
  "CACHE_ENGINE",
  "INSTANCE_TYPE_FAMILY",
  "BILLING_ENTITY",
  "RESERVATION_ID",
  "RESOURCE_ID",
  "SAVINGS_PLANS_TYPE",
  "TAG_KEY",
  "COST_CATEGORY_NAME",
]).annotate({ identifier: "Dimension" });

const MatchOption = Schema.Literals([
  "EQUALS",
  "ABSENT",
  "STARTS_WITH",
  "ENDS_WITH",
  "CONTAINS",
  "GREATER_THAN_OR_EQUAL",
  "CASE_SENSITIVE",
  "CASE_INSENSITIVE",
]).annotate({ identifier: "MatchOption" });

const DimensionValues = Schema.Struct({
  Key: Dimension,
  Values: Schema.Array(Schema.String),
  MatchOptions: Schema.optionalKey(Schema.Array(MatchOption)),
}).annotate({ identifier: "DimensionValues" });

const TagValues = Schema.Struct({
  Key: Schema.String,
  Values: Schema.Array(Schema.String),
  MatchOptions: Schema.optionalKey(Schema.Array(MatchOption)),
}).annotate({ identifier: "TagValues" });

const CostCategoryValues = Schema.Struct({
  Key: Schema.String,
  Values: Schema.Array(Schema.String),
  MatchOptions: Schema.optionalKey(Schema.Array(MatchOption)),
}).annotate({ identifier: "CostCategoryValues" });

const ResourceInputItems_2 = Schema.Array(Suspend_);

const CostAndUsageExpression_1 = Schema.Struct({
  Or: Schema.optionalKey(ResourceInputItems_2),
  And: Schema.optionalKey(ResourceInputItems_3),
  Not: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<CostAndUsageExpression_1> => CostAndUsageExpression_1,
    ),
  ),
  Dimensions: Schema.optionalKey(DimensionValues),
  Tags: Schema.optionalKey(TagValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
}).annotate({ identifier: "CostAndUsageExpression_1" });

const CostAndUsageExpression = Schema.Struct({
  Or: Schema.optionalKey(ResourceInputItems_2),
  And: Schema.optionalKey(ResourceInputItems_3),
  Not: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<CostAndUsageExpression_1> => CostAndUsageExpression_1,
    ),
  ),
  Dimensions: Schema.optionalKey(DimensionValues),
  Tags: Schema.optionalKey(TagValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
}).annotate({ identifier: "CostAndUsageExpression" });

const CostAndUsageQuery = Schema.Struct({
  Metrics: ResourceInputItems,
  TimeRange: DateTimeRange,
  Granularity: Granularity,
  GroupBy: Schema.optionalKey(ResourceInputItems_1),
  Filter: Schema.optionalKey(CostAndUsageExpression),
}).annotate({ identifier: "CostAndUsageQuery" });

const ResourceInputItems_4 = Schema.Array(MetricName);

const ResourceInputItems_5 = Schema.Array(GroupDefinition);

const ResourceInputItems_6 = Schema.Array(
  Schema.suspend((): Schema.Codec<Expression_1> => Expression_1),
);

const Expression_1 = Schema.Struct({
  And: Schema.optionalKey(ResourceInputItems_6),
  Not: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Expression_1> => Expression_1),
  ),
  Dimensions: Schema.optionalKey(DimensionValues),
  Tags: Schema.optionalKey(TagValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
}).annotate({ identifier: "Expression_1" });

const Expression = Schema.Struct({
  And: Schema.optionalKey(ResourceInputItems_6),
  Not: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Expression_1> => Expression_1),
  ),
  Dimensions: Schema.optionalKey(DimensionValues),
  Tags: Schema.optionalKey(TagValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
}).annotate({ identifier: "Expression" });

const SavingsPlansCoverageQuery = Schema.Struct({
  TimeRange: DateTimeRange,
  Metrics: Schema.optionalKey(ResourceInputItems_4),
  Granularity: Schema.optionalKey(Granularity),
  GroupBy: Schema.optionalKey(ResourceInputItems_5),
  Filter: Schema.optionalKey(Expression),
}).annotate({ identifier: "SavingsPlansCoverageQuery" });

const SavingsPlansUtilizationQuery = Schema.Struct({
  TimeRange: DateTimeRange,
  Granularity: Schema.optionalKey(Granularity),
  Filter: Schema.optionalKey(Expression),
}).annotate({ identifier: "SavingsPlansUtilizationQuery" });

const ResourceInputItems_7 = Schema.Array(GroupDefinition);

const ResourceInputItems_8 = Schema.Array(MetricName);

const ReservationCoverageQuery = Schema.Struct({
  TimeRange: DateTimeRange,
  GroupBy: Schema.optionalKey(ResourceInputItems_7),
  Granularity: Schema.optionalKey(Granularity),
  Filter: Schema.optionalKey(Expression),
  Metrics: Schema.optionalKey(ResourceInputItems_8),
}).annotate({ identifier: "ReservationCoverageQuery" });

const ResourceInputItems_9 = Schema.Array(GroupDefinition);

const ReservationUtilizationQuery = Schema.Struct({
  TimeRange: DateTimeRange,
  GroupBy: Schema.optionalKey(ResourceInputItems_9),
  Granularity: Schema.optionalKey(Granularity),
  Filter: Schema.optionalKey(Expression),
}).annotate({ identifier: "ReservationUtilizationQuery" });

const QueryParameters = Schema.Struct({
  CostAndUsage: Schema.optionalKey(CostAndUsageQuery),
  SavingsPlansCoverage: Schema.optionalKey(SavingsPlansCoverageQuery),
  SavingsPlansUtilization: Schema.optionalKey(SavingsPlansUtilizationQuery),
  ReservationCoverage: Schema.optionalKey(ReservationCoverageQuery),
  ReservationUtilization: Schema.optionalKey(ReservationUtilizationQuery),
}).annotate({ identifier: "QueryParameters" });

const VisualType = Schema.Literals(["LINE", "BAR", "STACK"]).annotate({
  identifier: "VisualType",
});

const GraphDisplayConfig = Schema.Struct({ VisualType: VisualType }).annotate({
  identifier: "GraphDisplayConfig",
});

const GraphDisplayConfigMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  GraphDisplayConfig,
).annotate({ identifier: "GraphDisplayConfigMap" });

const TableDisplayConfigStruct = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "TableDisplayConfigStruct" });

const DisplayConfig = Schema.Struct({
  Graph: Schema.optionalKey(GraphDisplayConfigMap),
  Table: Schema.optionalKey(TableDisplayConfigStruct),
}).annotate({ identifier: "DisplayConfig" });

const WidgetConfig = Schema.Struct({
  QueryParameters: QueryParameters,
  DisplayConfig: DisplayConfig,
}).annotate({ identifier: "WidgetConfig" });

const Widget = Schema.Struct({
  Title: Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(50),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
  ),
  Width: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(6),
    ),
  ),
  Height: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(4),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  HorizontalOffset: Schema.optionalKey(Schema.Int),
  Configs: Schema.Array(WidgetConfig).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "Widget" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_10 = Schema.Array(Tag).check(Schema.isMaxLength(200));

const DashboardType = Schema.Literal("CUSTOM").annotate({
  identifier: "DashboardType",
});

const CostAndUsageExpression_2 = Schema.Struct({
  Or: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<CostAndUsageExpression_2> => CostAndUsageExpression_2,
      ),
    ),
  ),
  And: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<CostAndUsageExpression_2> => CostAndUsageExpression_2,
      ),
    ),
  ),
  Not: Schema.optionalKey(
    Schema.suspend(
      (): Schema.Codec<CostAndUsageExpression_2> => CostAndUsageExpression_2,
    ),
  ),
  Dimensions: Schema.optionalKey(DimensionValues),
  Tags: Schema.optionalKey(TagValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
}).annotate({ identifier: "CostAndUsageExpression_2" });

const CostAndUsageQuery_1 = Schema.Struct({
  Metrics: ResourceInputItems,
  TimeRange: DateTimeRange,
  Granularity: Granularity,
  GroupBy: Schema.optionalKey(ResourceInputItems_1),
  Filter: Schema.optionalKey(CostAndUsageExpression_2),
}).annotate({ identifier: "CostAndUsageQuery_1" });

const Expression_2 = Schema.Struct({
  And: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Expression_2> => Expression_2),
    ),
  ),
  Not: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Expression_2> => Expression_2),
  ),
  Dimensions: Schema.optionalKey(DimensionValues),
  Tags: Schema.optionalKey(TagValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
}).annotate({ identifier: "Expression_2" });

const SavingsPlansCoverageQuery_1 = Schema.Struct({
  TimeRange: DateTimeRange,
  Metrics: Schema.optionalKey(ResourceInputItems_4),
  Granularity: Schema.optionalKey(Granularity),
  GroupBy: Schema.optionalKey(ResourceInputItems_5),
  Filter: Schema.optionalKey(Expression_2),
}).annotate({ identifier: "SavingsPlansCoverageQuery_1" });

const SavingsPlansUtilizationQuery_1 = Schema.Struct({
  TimeRange: DateTimeRange,
  Granularity: Schema.optionalKey(Granularity),
  Filter: Schema.optionalKey(Expression_2),
}).annotate({ identifier: "SavingsPlansUtilizationQuery_1" });

const ReservationCoverageQuery_1 = Schema.Struct({
  TimeRange: DateTimeRange,
  GroupBy: Schema.optionalKey(ResourceInputItems_7),
  Granularity: Schema.optionalKey(Granularity),
  Filter: Schema.optionalKey(Expression_2),
  Metrics: Schema.optionalKey(ResourceInputItems_8),
}).annotate({ identifier: "ReservationCoverageQuery_1" });

const ReservationUtilizationQuery_1 = Schema.Struct({
  TimeRange: DateTimeRange,
  GroupBy: Schema.optionalKey(ResourceInputItems_9),
  Granularity: Schema.optionalKey(Granularity),
  Filter: Schema.optionalKey(Expression_2),
}).annotate({ identifier: "ReservationUtilizationQuery_1" });

const QueryParameters_1 = Schema.Struct({
  CostAndUsage: Schema.optionalKey(CostAndUsageQuery_1),
  SavingsPlansCoverage: Schema.optionalKey(SavingsPlansCoverageQuery_1),
  SavingsPlansUtilization: Schema.optionalKey(SavingsPlansUtilizationQuery_1),
  ReservationCoverage: Schema.optionalKey(ReservationCoverageQuery_1),
  ReservationUtilization: Schema.optionalKey(ReservationUtilizationQuery_1),
}).annotate({ identifier: "QueryParameters_1" });

const WidgetConfig_1 = Schema.Struct({
  QueryParameters: QueryParameters_1,
  DisplayConfig: DisplayConfig,
}).annotate({ identifier: "WidgetConfig_1" });

const Widget_1 = Schema.Struct({
  Title: Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(50),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
  ),
  Width: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(6),
    ),
  ),
  Height: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(4),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  HorizontalOffset: Schema.optionalKey(Schema.Int),
  Configs: Schema.Array(WidgetConfig_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "Widget_1" });

export type AWSDashboardProps = typeof AWSDashboardPropsSchema.Type;

export const AWSDashboardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bcm",
  resource: "dashboard",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDashboardPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(50),
      resourcePattern_5,
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(200),
        resourcePattern_4,
      ),
    ),
    Widgets: Schema.Array(Widget).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_10),
  }),
  AWSDashboardResourceSchema,
);

export type AWSDashboardOutputs = typeof AWSDashboardOutputsSchema.Type;

export const AWSDashboardOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  Type: Schema.optionalKey(DashboardType),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type AWSDashboardRequest = typeof AWSDashboardRequestSchema.Type;

export const AWSDashboardRequestSchema = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(50),
    resourcePattern_5,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
  ),
  Widgets: Schema.Array(Widget_1).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(20),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_10),
});

/**
 * The AWSDashboardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDashboardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bcm"),
  resource: Schema.tag("dashboard"),
});

/**
 * The AWSDashboardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDashboardResource<
  Props = AWSDashboardProps,
> extends ResourceDeclaration<
  typeof AWSDashboardResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.Type),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDashboardOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDashboardOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDashboardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDashboardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDashboardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDashboardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDashboardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDashboardResource(fields);
}

/**
 * The AWSDashboard function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDashboard = Effect.fn("AWSDashboard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDashboardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDashboardPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDashboardResourceTypeSchema,
    {
      propsSchema: AWSDashboardPropsSchema,
      requestSchema: AWSDashboardRequestSchema,
      outputsSchema: AWSDashboardOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDashboardResource = createAWSDashboardDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type MetricName =
  | "AmortizedCost"
  | "BlendedCost"
  | "NetAmortizedCost"
  | "NetUnblendedCost"
  | "NormalizedUsageAmount"
  | "UnblendedCost"
  | "UsageQuantity"
  | "SpendCoveredBySavingsPlans"
  | "Hour"
  | "Unit"
  | "Cost";

type ResourceInputItems = globalThis.ReadonlyArray<MetricName>;

type DateTimeType = "ABSOLUTE" | "RELATIVE";

type DateTimeValue = {
  readonly Type: DateTimeType;
  readonly Value: string;
};

type DateTimeRange = {
  readonly StartTime: DateTimeValue;
  readonly EndTime: DateTimeValue;
};

type Granularity = "HOURLY" | "DAILY" | "MONTHLY";

type GroupDefinitionType = "DIMENSION" | "TAG" | "COST_CATEGORY";

type GroupDefinition = {
  readonly Key: string;
  readonly Type?: GroupDefinitionType;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<GroupDefinition>;

type Suspend_ = CostAndUsageExpression_1;

type ResourceInputItems_3 = globalThis.ReadonlyArray<Suspend_>;

type Dimension =
  | "AZ"
  | "INSTANCE_TYPE"
  | "LINKED_ACCOUNT"
  | "OPERATION"
  | "PURCHASE_TYPE"
  | "REGION"
  | "SERVICE"
  | "USAGE_TYPE"
  | "USAGE_TYPE_GROUP"
  | "RECORD_TYPE"
  | "OPERATING_SYSTEM"
  | "TENANCY"
  | "SCOPE"
  | "PLATFORM"
  | "SUBSCRIPTION_ID"
  | "LEGAL_ENTITY_NAME"
  | "DEPLOYMENT_OPTION"
  | "DATABASE_ENGINE"
  | "CACHE_ENGINE"
  | "INSTANCE_TYPE_FAMILY"
  | "BILLING_ENTITY"
  | "RESERVATION_ID"
  | "RESOURCE_ID"
  | "SAVINGS_PLANS_TYPE"
  | "TAG_KEY"
  | "COST_CATEGORY_NAME";

type MatchOption =
  | "EQUALS"
  | "ABSENT"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "GREATER_THAN_OR_EQUAL"
  | "CASE_SENSITIVE"
  | "CASE_INSENSITIVE";

type DimensionValues = {
  readonly Key: Dimension;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly MatchOptions?: globalThis.ReadonlyArray<MatchOption>;
};

type TagValues = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly MatchOptions?: globalThis.ReadonlyArray<MatchOption>;
};

type CostCategoryValues = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly MatchOptions?: globalThis.ReadonlyArray<MatchOption>;
};

type ResourceInputItems_2 = globalThis.ReadonlyArray<Suspend_>;

type CostAndUsageExpression_1 = {
  readonly Or?: ResourceInputItems_2;
  readonly And?: ResourceInputItems_3;
  readonly Not?: CostAndUsageExpression_1;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
};

type CostAndUsageExpression = {
  readonly Or?: ResourceInputItems_2;
  readonly And?: ResourceInputItems_3;
  readonly Not?: CostAndUsageExpression_1;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
};

type CostAndUsageQuery = {
  readonly Metrics: ResourceInputItems;
  readonly TimeRange: DateTimeRange;
  readonly Granularity: Granularity;
  readonly GroupBy?: ResourceInputItems_1;
  readonly Filter?: CostAndUsageExpression;
};

type ResourceInputItems_4 = globalThis.ReadonlyArray<MetricName>;

type ResourceInputItems_5 = globalThis.ReadonlyArray<GroupDefinition>;

type ResourceInputItems_6 = globalThis.ReadonlyArray<Expression_1>;

type Expression_1 = {
  readonly And?: ResourceInputItems_6;
  readonly Not?: Expression_1;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
};

type Expression = {
  readonly And?: ResourceInputItems_6;
  readonly Not?: Expression_1;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
};

type SavingsPlansCoverageQuery = {
  readonly TimeRange: DateTimeRange;
  readonly Metrics?: ResourceInputItems_4;
  readonly Granularity?: Granularity;
  readonly GroupBy?: ResourceInputItems_5;
  readonly Filter?: Expression;
};

type SavingsPlansUtilizationQuery = {
  readonly TimeRange: DateTimeRange;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
};

type ResourceInputItems_7 = globalThis.ReadonlyArray<GroupDefinition>;

type ResourceInputItems_8 = globalThis.ReadonlyArray<MetricName>;

type ReservationCoverageQuery = {
  readonly TimeRange: DateTimeRange;
  readonly GroupBy?: ResourceInputItems_7;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
  readonly Metrics?: ResourceInputItems_8;
};

type ResourceInputItems_9 = globalThis.ReadonlyArray<GroupDefinition>;

type ReservationUtilizationQuery = {
  readonly TimeRange: DateTimeRange;
  readonly GroupBy?: ResourceInputItems_9;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
};

type QueryParameters = {
  readonly CostAndUsage?: CostAndUsageQuery;
  readonly SavingsPlansCoverage?: SavingsPlansCoverageQuery;
  readonly SavingsPlansUtilization?: SavingsPlansUtilizationQuery;
  readonly ReservationCoverage?: ReservationCoverageQuery;
  readonly ReservationUtilization?: ReservationUtilizationQuery;
};

type VisualType = "LINE" | "BAR" | "STACK";

type GraphDisplayConfig = {
  readonly VisualType: VisualType;
};

type GraphDisplayConfigMap = {
  readonly [x: string]: GraphDisplayConfig;
};

type TableDisplayConfigStruct = {
  readonly [x: string]: never;
};

type DisplayConfig = {
  readonly Graph?: GraphDisplayConfigMap;
  readonly Table?: TableDisplayConfigStruct;
};

type WidgetConfig = {
  readonly QueryParameters: QueryParameters;
  readonly DisplayConfig: DisplayConfig;
};

type Widget = {
  readonly Title: string;
  readonly Description?: string;
  readonly Width?: number;
  readonly Height?: number;
  readonly HorizontalOffset?: number;
  readonly Configs: globalThis.ReadonlyArray<WidgetConfig>;
};

type Tag = {
  readonly Key: string;
  readonly Value: string;
};

type ResourceInputItems_10 = globalThis.ReadonlyArray<Tag>;

type DashboardType = "CUSTOM";

type CostAndUsageExpression_2 = {
  readonly Or?: globalThis.ReadonlyArray<CostAndUsageExpression_2>;
  readonly And?: globalThis.ReadonlyArray<CostAndUsageExpression_2>;
  readonly Not?: CostAndUsageExpression_2;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
};

type CostAndUsageQuery_1 = {
  readonly Metrics: ResourceInputItems;
  readonly TimeRange: DateTimeRange;
  readonly Granularity: Granularity;
  readonly GroupBy?: ResourceInputItems_1;
  readonly Filter?: CostAndUsageExpression_2;
};

type Expression_2 = {
  readonly And?: globalThis.ReadonlyArray<Expression_2>;
  readonly Not?: Expression_2;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
};

type SavingsPlansCoverageQuery_1 = {
  readonly TimeRange: DateTimeRange;
  readonly Metrics?: ResourceInputItems_4;
  readonly Granularity?: Granularity;
  readonly GroupBy?: ResourceInputItems_5;
  readonly Filter?: Expression_2;
};

type SavingsPlansUtilizationQuery_1 = {
  readonly TimeRange: DateTimeRange;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression_2;
};

type ReservationCoverageQuery_1 = {
  readonly TimeRange: DateTimeRange;
  readonly GroupBy?: ResourceInputItems_7;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression_2;
  readonly Metrics?: ResourceInputItems_8;
};

type ReservationUtilizationQuery_1 = {
  readonly TimeRange: DateTimeRange;
  readonly GroupBy?: ResourceInputItems_9;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression_2;
};

type QueryParameters_1 = {
  readonly CostAndUsage?: CostAndUsageQuery_1;
  readonly SavingsPlansCoverage?: SavingsPlansCoverageQuery_1;
  readonly SavingsPlansUtilization?: SavingsPlansUtilizationQuery_1;
  readonly ReservationCoverage?: ReservationCoverageQuery_1;
  readonly ReservationUtilization?: ReservationUtilizationQuery_1;
};

type WidgetConfig_1 = {
  readonly QueryParameters: QueryParameters_1;
  readonly DisplayConfig: DisplayConfig;
};

type Widget_1 = {
  readonly Title: string;
  readonly Description?: string;
  readonly Width?: number;
  readonly Height?: number;
  readonly HorizontalOffset?: number;
  readonly Configs: globalThis.ReadonlyArray<WidgetConfig_1>;
};
