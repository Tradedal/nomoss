// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const TimePeriod = Schema.Struct({
  Start: Schema.optionalKey(Schema.String),
  End: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TimePeriod" });

const CostTypes = Schema.Struct({
  IncludeSupport: Schema.optionalKey(Schema.Boolean),
  IncludeOtherSubscription: Schema.optionalKey(Schema.Boolean),
  IncludeTax: Schema.optionalKey(Schema.Boolean),
  IncludeSubscription: Schema.optionalKey(Schema.Boolean),
  UseBlended: Schema.optionalKey(Schema.Boolean),
  IncludeUpfront: Schema.optionalKey(Schema.Boolean),
  IncludeDiscount: Schema.optionalKey(Schema.Boolean),
  IncludeCredit: Schema.optionalKey(Schema.Boolean),
  IncludeRecurring: Schema.optionalKey(Schema.Boolean),
  UseAmortized: Schema.optionalKey(Schema.Boolean),
  IncludeRefund: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "CostTypes" });

const ResourceInputItems = Schema.Array(Schema.String);

const Spend = Schema.Struct({
  Unit: Schema.String,
  Amount: Schema.Finite,
}).annotate({ identifier: "Spend" });

const HistoricalOptions = Schema.Struct({
  BudgetAdjustmentPeriod: Schema.Int,
}).annotate({ identifier: "HistoricalOptions" });

const AutoAdjustData = Schema.Struct({
  AutoAdjustType: Schema.String,
  HistoricalOptions: Schema.optionalKey(HistoricalOptions),
}).annotate({ identifier: "AutoAdjustData" });

const ResourceInputItems_1 = Schema.Array(
  Schema.suspend((): Schema.Codec<Expression_1> => Expression_1),
);

const ResourceInputItems_2 = Schema.Array(
  Schema.suspend((): Schema.Codec<Expression_1> => Expression_1),
);

const ExpressionDimensionValues = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  Key: Schema.optionalKey(Schema.String),
  MatchOptions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ExpressionDimensionValues" });

const CostCategoryValues = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  Key: Schema.optionalKey(Schema.String),
  MatchOptions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CostCategoryValues" });

const TagValues = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  Key: Schema.optionalKey(Schema.String),
  MatchOptions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "TagValues" });

const Suspend_ = Schema.suspend((): Schema.Codec<Expression_1> => Expression_1);

const Expression_1 = Schema.Struct({
  Not: Schema.optionalKey(Suspend_),
  Or: Schema.optionalKey(ResourceInputItems_1),
  And: Schema.optionalKey(ResourceInputItems_2),
  Dimensions: Schema.optionalKey(ExpressionDimensionValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
  Tags: Schema.optionalKey(TagValues),
}).annotate({ identifier: "Expression_1" });

const Expression = Schema.Struct({
  Not: Schema.optionalKey(Suspend_),
  Or: Schema.optionalKey(ResourceInputItems_1),
  And: Schema.optionalKey(ResourceInputItems_2),
  Dimensions: Schema.optionalKey(ExpressionDimensionValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
  Tags: Schema.optionalKey(TagValues),
}).annotate({ identifier: "Expression" });

const BudgetData = Schema.Struct({
  TimePeriod: Schema.optionalKey(TimePeriod),
  PlannedBudgetLimits: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  CostFilters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  CostTypes: Schema.optionalKey(CostTypes),
  BudgetType: Schema.String,
  Metrics: Schema.optionalKey(ResourceInputItems),
  BudgetLimit: Schema.optionalKey(Spend),
  BillingViewArn: Schema.optionalKey(Schema.String),
  AutoAdjustData: Schema.optionalKey(AutoAdjustData),
  TimeUnit: Schema.String,
  FilterExpression: Schema.optionalKey(Expression),
  BudgetName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BudgetData" });

const Subscriber = Schema.Struct({
  Address: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  SubscriptionType: Schema.String,
}).annotate({ identifier: "Subscriber" });

const Notification = Schema.Struct({
  ComparisonOperator: Schema.String,
  NotificationType: Schema.String,
  Threshold: Schema.Finite,
  ThresholdType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Notification" });

const NotificationWithSubscribers = Schema.Struct({
  Subscribers: Schema.Array(Subscriber),
  Notification: Notification,
}).annotate({ identifier: "NotificationWithSubscribers" });

const ResourceTag = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.String,
}).annotate({ identifier: "ResourceTag" });

const ResourceInputItems_3 = Schema.Array(ResourceTag);

const Expression_2 = Schema.Struct({
  Not: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Expression_2> => Expression_2),
  ),
  Or: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Expression_2> => Expression_2),
    ),
  ),
  And: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<Expression_2> => Expression_2),
    ),
  ),
  Dimensions: Schema.optionalKey(ExpressionDimensionValues),
  CostCategories: Schema.optionalKey(CostCategoryValues),
  Tags: Schema.optionalKey(TagValues),
}).annotate({ identifier: "Expression_2" });

const BudgetData_1 = Schema.Struct({
  TimePeriod: Schema.optionalKey(TimePeriod),
  PlannedBudgetLimits: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  CostFilters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  CostTypes: Schema.optionalKey(CostTypes),
  BudgetType: Schema.String,
  Metrics: Schema.optionalKey(ResourceInputItems),
  BudgetLimit: Schema.optionalKey(Spend),
  BillingViewArn: Schema.optionalKey(Schema.String),
  AutoAdjustData: Schema.optionalKey(AutoAdjustData),
  TimeUnit: Schema.String,
  FilterExpression: Schema.optionalKey(Expression_2),
  BudgetName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BudgetData_1" });

const Subscriber_1 = Schema.Struct({
  Address: Schema.String,
  SubscriptionType: Schema.String,
}).annotate({ identifier: "Subscriber_1" });

const NotificationWithSubscribers_1 = Schema.Struct({
  Subscribers: Schema.Array(Subscriber_1),
  Notification: Notification,
}).annotate({ identifier: "NotificationWithSubscribers_1" });

export type AWSBudgetProps = typeof AWSBudgetPropsSchema.Type;

export const AWSBudgetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "budgets",
  resource: "budget",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["NotificationsWithSubscribers"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSBudgetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Budget: BudgetData,
    NotificationsWithSubscribers: Schema.optionalKey(
      Schema.Array(NotificationWithSubscribers),
    ),
    ResourceTags: Schema.optionalKey(ResourceInputItems_3),
  }),
  AWSBudgetResourceSchema,
);

export type AWSBudgetOutputs = typeof AWSBudgetOutputsSchema.Type;

export const AWSBudgetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSBudgetRequest = typeof AWSBudgetRequestSchema.Type;

export const AWSBudgetRequestSchema = Schema.Struct({
  Budget: BudgetData_1,
  NotificationsWithSubscribers: Schema.optionalKey(
    Schema.Array(NotificationWithSubscribers_1),
  ),
  ResourceTags: Schema.optionalKey(ResourceInputItems_3),
});

/**
 * The AWSBudgetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBudgetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("budgets"),
  resource: Schema.tag("budget"),
});

/**
 * The AWSBudgetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBudgetResource<
  Props = AWSBudgetProps,
> extends ResourceDeclaration<typeof AWSBudgetResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSBudgetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBudgetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBudgetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBudgetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBudgetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSBudgetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBudgetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBudgetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBudgetResource(fields);
}

/**
 * The AWSBudget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBudget = Effect.fn("AWSBudget")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBudgetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBudgetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBudgetResourceTypeSchema,
    {
      propsSchema: AWSBudgetPropsSchema,
      requestSchema: AWSBudgetRequestSchema,
      outputsSchema: AWSBudgetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBudgetResource = createAWSBudgetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type TimePeriod = {
  readonly Start?: string;
  readonly End?: string;
};

type CostTypes = {
  readonly IncludeSupport?: boolean;
  readonly IncludeOtherSubscription?: boolean;
  readonly IncludeTax?: boolean;
  readonly IncludeSubscription?: boolean;
  readonly UseBlended?: boolean;
  readonly IncludeUpfront?: boolean;
  readonly IncludeDiscount?: boolean;
  readonly IncludeCredit?: boolean;
  readonly IncludeRecurring?: boolean;
  readonly UseAmortized?: boolean;
  readonly IncludeRefund?: boolean;
};

type ResourceInputItems = globalThis.ReadonlyArray<string>;

type Spend = {
  readonly Unit: string;
  readonly Amount: number;
};

type HistoricalOptions = {
  readonly BudgetAdjustmentPeriod: number;
};

type AutoAdjustData = {
  readonly AutoAdjustType: string;
  readonly HistoricalOptions?: HistoricalOptions;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<Expression_1>;

type ResourceInputItems_2 = globalThis.ReadonlyArray<Expression_1>;

type ExpressionDimensionValues = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Key?: string;
  readonly MatchOptions?: globalThis.ReadonlyArray<string>;
};

type CostCategoryValues = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Key?: string;
  readonly MatchOptions?: globalThis.ReadonlyArray<string>;
};

type TagValues = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly Key?: string;
  readonly MatchOptions?: globalThis.ReadonlyArray<string>;
};

type Suspend_ = Expression_1;

type Expression_1 = {
  readonly Not?: Suspend_;
  readonly Or?: ResourceInputItems_1;
  readonly And?: ResourceInputItems_2;
  readonly Dimensions?: ExpressionDimensionValues;
  readonly CostCategories?: CostCategoryValues;
  readonly Tags?: TagValues;
};

type Expression = {
  readonly Not?: Suspend_;
  readonly Or?: ResourceInputItems_1;
  readonly And?: ResourceInputItems_2;
  readonly Dimensions?: ExpressionDimensionValues;
  readonly CostCategories?: CostCategoryValues;
  readonly Tags?: TagValues;
};

type BudgetData = {
  readonly TimePeriod?: TimePeriod;
  readonly PlannedBudgetLimits?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly CostFilters?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly CostTypes?: CostTypes;
  readonly BudgetType: string;
  readonly Metrics?: ResourceInputItems;
  readonly BudgetLimit?: Spend;
  readonly BillingViewArn?: string;
  readonly AutoAdjustData?: AutoAdjustData;
  readonly TimeUnit: string;
  readonly FilterExpression?: Expression;
  readonly BudgetName?: string;
};

type Subscriber = {
  readonly Address:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string;
  readonly SubscriptionType: string;
};

type Notification = {
  readonly ComparisonOperator: string;
  readonly NotificationType: string;
  readonly Threshold: number;
  readonly ThresholdType?: string;
};

type NotificationWithSubscribers = {
  readonly Subscribers: globalThis.ReadonlyArray<Subscriber>;
  readonly Notification: Notification;
};

type ResourceTag = {
  readonly Value?: string;
  readonly Key: string;
};

type ResourceInputItems_3 = globalThis.ReadonlyArray<ResourceTag>;

type Expression_2 = {
  readonly Not?: Expression_2;
  readonly Or?: globalThis.ReadonlyArray<Expression_2>;
  readonly And?: globalThis.ReadonlyArray<Expression_2>;
  readonly Dimensions?: ExpressionDimensionValues;
  readonly CostCategories?: CostCategoryValues;
  readonly Tags?: TagValues;
};

type BudgetData_1 = {
  readonly TimePeriod?: TimePeriod;
  readonly PlannedBudgetLimits?: {
    readonly [x: string]: Schema.Json;
  };
  readonly CostFilters?: {
    readonly [x: string]: Schema.Json;
  };
  readonly CostTypes?: CostTypes;
  readonly BudgetType: string;
  readonly Metrics?: ResourceInputItems;
  readonly BudgetLimit?: Spend;
  readonly BillingViewArn?: string;
  readonly AutoAdjustData?: AutoAdjustData;
  readonly TimeUnit: string;
  readonly FilterExpression?: Expression_2;
  readonly BudgetName?: string;
};

type Subscriber_1 = {
  readonly Address: string;
  readonly SubscriptionType: string;
};

type NotificationWithSubscribers_1 = {
  readonly Subscribers: globalThis.ReadonlyArray<Subscriber_1>;
  readonly Notification: Notification;
};
