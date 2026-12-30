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
  new globalThis.RegExp(
    "(arn:aws(-cn)?:billingconductor::[0-9]{12}:(customlineitem|billinggroup)\\/)?[a-zA-Z0-9]{10,12}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("\\d{4}-(0?[1-9]|1[012])", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\+=\\.\\-@]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-cn)?:billingconductor::[0-9]{12}:billinggroup\\/?[a-zA-Z0-9]{10,12}",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{12}", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "(arn:aws(-cn)?:billingconductor::[0-9]{12}:customlineitem\\/)?[a-zA-Z0-9]{10}",
    "u",
  ),
);

const CustomLineItemFlatChargeDetails = Schema.Struct({
  ChargeValue: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1000000),
  ),
}).annotate({ identifier: "CustomLineItemFlatChargeDetails" });

const CustomLineItemPercentageChargeDetails = Schema.Struct({
  ChildAssociatedResources: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1)).check(
      Schema.isUnique(),
    ),
  ),
  PercentageValue: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(10000),
  ),
}).annotate({ identifier: "CustomLineItemPercentageChargeDetails" });

const Type = Schema.Literals(["FEE", "CREDIT"]).annotate({
  identifier: "Type",
});

const LineItemFilterValue = Schema.Literal("SAVINGS_PLAN_NEGATION").annotate({
  identifier: "LineItemFilterValue",
});

const AttributeValue = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9]+$",
    identifier: "AttributeValue",
  }),
);

const LineItemFilter = Schema.Struct({
  Attribute: Schema.Literals(["LINE_ITEM_TYPE", "SERVICE"]),
  MatchOption: Schema.Literals(["NOT_EQUAL", "EQUAL"]),
  Values: Schema.optionalKey(
    Schema.Array(LineItemFilterValue).check(Schema.isUnique()),
  ),
  AttributeValues: Schema.optionalKey(
    Schema.Array(AttributeValue).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "LineItemFilter" });

const LineItemFilters = Schema.Array(LineItemFilter).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "LineItemFilters",
  }),
);

const CustomLineItemChargeDetails = Schema.Struct({
  Flat: Schema.optionalKey(CustomLineItemFlatChargeDetails),
  Percentage: Schema.optionalKey(CustomLineItemPercentageChargeDetails),
  Type: Type,
  LineItemFilters: Schema.optionalKey(LineItemFilters),
}).annotate({ identifier: "CustomLineItemChargeDetails" });

const InclusiveStartBillingPeriod = Schema.String.check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp \\d{4}-(0?[1-9]|1[012])",
    identifier: "InclusiveStartBillingPeriod",
  }),
);

const ExclusiveEndBillingPeriod = Schema.String.check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp \\d{4}-(0?[1-9]|1[012])",
    identifier: "ExclusiveEndBillingPeriod",
  }),
);

const BillingPeriodRange = Schema.Struct({
  InclusiveStartBillingPeriod: Schema.optionalKey(InclusiveStartBillingPeriod),
  ExclusiveEndBillingPeriod: Schema.optionalKey(ExclusiveEndBillingPeriod),
}).annotate({ identifier: "BillingPeriodRange" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  ComputationRule: Schema.optionalKey(
    Schema.Literals(["CONSOLIDATED", "ITEMIZED"]).annotate({
      description: "The display settings of the Custom Line Item.",
    }),
  ),
  PresentationDetails: Schema.optionalKey(
    Schema.Struct({ Service: Schema.String.check(resourcePattern_2) }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
  CustomLineItemChargeDetails: Schema.optionalKey(CustomLineItemChargeDetails),
  BillingGroupArn: Schema.String.annotate({
    description: "Billing Group ARN",
  }).check(resourcePattern_5),
  BillingPeriodRange: Schema.optionalKey(BillingPeriodRange),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account which this custom line item will be charged to",
    }).check(resourcePattern_6),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSCustomLineItemProps = typeof AWSCustomLineItemPropsSchema.Type;

export const AWSCustomLineItemResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "billingconductor",
    resource: "customlineitem",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["BillingGroupArn"],
        ["AccountId"],
        ["ComputationRule"],
        ["PresentationDetails"],
        ["BillingPeriodRange", "InclusiveStartBillingPeriod"],
        ["BillingPeriodRange", "ExclusiveEndBillingPeriod"],
        ["CustomLineItemChargeDetails", "Type"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCustomLineItemPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomLineItemResourceSchema,
);

export type AWSCustomLineItemOutputs =
  typeof AWSCustomLineItemOutputsSchema.Type;

export const AWSCustomLineItemOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN" }).check(resourcePattern_7),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Creation timestamp in UNIX epoch time format",
    }).check(Schema.isInt()),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Latest modified timestamp in UNIX epoch time format",
    }).check(Schema.isInt()),
  ),
  AssociationSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Number of source values associated to this custom line item",
    }).check(Schema.isInt()),
  ),
  CurrencyCode: Schema.optionalKey(Schema.Literals(["USD", "CNY"])),
  ProductCode: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(29)),
  ),
});

export type AWSCustomLineItemRequest =
  typeof AWSCustomLineItemRequestSchema.Type;

export const AWSCustomLineItemRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomLineItemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomLineItemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("billingconductor"),
  resource: Schema.tag("customlineitem"),
});

/**
 * The AWSCustomLineItemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomLineItemResource<
  Props = AWSCustomLineItemProps,
> extends ResourceDeclaration<
  typeof AWSCustomLineItemResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCustomLineItemOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSCustomLineItemOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSCustomLineItemOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The AssociationSize getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationSize() {
    return this.readOutput(
      "AssociationSize",
      Schema.requiredKey(AWSCustomLineItemOutputsSchema.fields.AssociationSize),
    );
  }
  /**
   * The CurrencyCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CurrencyCode() {
    return this.readOutput(
      "CurrencyCode",
      Schema.requiredKey(AWSCustomLineItemOutputsSchema.fields.CurrencyCode),
    );
  }
  /**
   * The ProductCode getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductCode() {
    return this.readOutput(
      "ProductCode",
      Schema.requiredKey(AWSCustomLineItemOutputsSchema.fields.ProductCode),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomLineItemOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomLineItemOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomLineItemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomLineItemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomLineItemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomLineItemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomLineItemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomLineItemResource(fields);
}

/**
 * The AWSCustomLineItem function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomLineItem = Effect.fn("AWSCustomLineItem")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomLineItemProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCustomLineItemPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomLineItemResourceTypeSchema,
      {
        propsSchema: AWSCustomLineItemPropsSchema,
        requestSchema: AWSCustomLineItemRequestSchema,
        outputsSchema: AWSCustomLineItemOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomLineItemResource =
      createAWSCustomLineItemDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
