// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-cn)?:billingconductor::[0-9]{12}:billinggroup\\/)?[a-zA-Z0-9]{10,12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-cn)?:billingconductor::(aws|[0-9]{12}):pricingplan\\/)?(BasicPricingPlan|Passthrough|[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-cn)?:billingconductor::[0-9]{12}:pricingrule\\/)?[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-cn)?:billingconductor::[0-9]{12}:customlineitem\\/)?[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-cn)?:billingconductor::[0-9]{12}:(customlineitem|billinggroup)\\/)?[a-zA-Z0-9]{10,12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\+=\\.\\-@]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9() ]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:transfer\\/o-[a-z0-9]{10,32}\\/(billing)\\/(inbound|outbound)\\/rt-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{4}-(0?[1-9]|1[012])$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn)?:billingconductor::[0-9]{12}:billinggroup\\/?[0-9]{12}$|^arn:aws(-cn)?:billingconductor::[0-9]{12}:pricingplan\\/[a-zA-Z0-9]{10}$|^arn:aws(-cn)?:billingconductor::[0-9]{12}:pricingrule\\/[a-zA-Z0-9]{10}$|^(arn:aws(-cn)?:billingconductor::[0-9]{12}:customlineitem\\/)?[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn)?:billingconductor::[0-9]{12}:billinggroup\\/[a-zA-Z0-9]{10,12}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn)?:billingconductor::(aws|[0-9]{12}):pricingplan\\/(BasicPricingPlan|Passthrough|[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((arn:aws(-cn)?:billingconductor::[0-9]{12}:billinggroup\\/)?[a-zA-Z0-9]{10,12}|MONITORED|UNMONITORED)$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\+=\\.\\-@ ]+$", "u")),
);

export const AssociateAccountsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern),
    AccountIds: Schema_Array(Schema_String.check(schemaPattern_2)).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(30),
    ),
  }),
);

export type AssociateAccountsInput = typeof AssociateAccountsInput.Type;

export const AssociateAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type AssociateAccountsResponseContent =
  typeof AssociateAccountsResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    RetryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String,
      ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LimitCode: Schema_String,
      ServiceCode: Schema_String,
    }),
);

export type ServiceLimitExceededException =
  typeof ServiceLimitExceededException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociatePricingRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_3),
    PricingRuleArns: Schema_Array(Schema_String.check(schemaPattern_4)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(30),
    ),
  }),
);

export type AssociatePricingRulesInput = typeof AssociatePricingRulesInput.Type;

export const AssociatePricingRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type AssociatePricingRulesResponseContent =
  typeof AssociatePricingRulesResponseContent.Type;

export const CreateBillingGroupResponseContent =
  AssociateAccountsResponseContent;

export type CreateBillingGroupResponseContent =
  typeof CreateBillingGroupResponseContent.Type;

export const CreateCustomLineItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
  );

export type CreateCustomLineItemResponseContent =
  typeof CreateCustomLineItemResponseContent.Type;

export const CreatePricingPlanResponseContent =
  AssociatePricingRulesResponseContent;

export type CreatePricingPlanResponseContent =
  typeof CreatePricingPlanResponseContent.Type;

export const CreatePricingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
  );

export type CreatePricingRuleResponseContent =
  typeof CreatePricingRuleResponseContent.Type;

export const DeleteBillingGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteBillingGroupInput = typeof DeleteBillingGroupInput.Type;

export const DeleteBillingGroupResponseContent =
  AssociateAccountsResponseContent;

export type DeleteBillingGroupResponseContent =
  typeof DeleteBillingGroupResponseContent.Type;

export const DeleteCustomLineItemResponseContent =
  CreateCustomLineItemResponseContent;

export type DeleteCustomLineItemResponseContent =
  typeof DeleteCustomLineItemResponseContent.Type;

export const DeletePricingPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_3),
  }),
);

export type DeletePricingPlanInput = typeof DeletePricingPlanInput.Type;

export const DeletePricingPlanResponseContent =
  AssociatePricingRulesResponseContent;

export type DeletePricingPlanResponseContent =
  typeof DeletePricingPlanResponseContent.Type;

export const DeletePricingRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_4),
  }),
);

export type DeletePricingRuleInput = typeof DeletePricingRuleInput.Type;

export const DeletePricingRuleResponseContent =
  CreatePricingRuleResponseContent;

export type DeletePricingRuleResponseContent =
  typeof DeletePricingRuleResponseContent.Type;

export const DisassociateAccountsInput = AssociateAccountsInput;

export type DisassociateAccountsInput = typeof DisassociateAccountsInput.Type;

export const DisassociateAccountsResponseContent =
  AssociateAccountsResponseContent;

export type DisassociateAccountsResponseContent =
  typeof DisassociateAccountsResponseContent.Type;

export const DisassociatePricingRulesInput = AssociatePricingRulesInput;

export type DisassociatePricingRulesInput =
  typeof DisassociatePricingRulesInput.Type;

export const DisassociatePricingRulesResponseContent =
  AssociatePricingRulesResponseContent;

export type DisassociatePricingRulesResponseContent =
  typeof DisassociatePricingRulesResponseContent.Type;

export const GetBillingTransferPreferenceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResponsibilityTransferArn: Schema_String.check(schemaPattern_12),
    }),
  );

export type GetBillingTransferPreferenceInput =
  typeof GetBillingTransferPreferenceInput.Type;

export const ListPricingPlansAssociatedWithPricingRuleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      PricingRuleArn: Schema_String.check(schemaPattern_4),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPricingPlansAssociatedWithPricingRuleInput =
  typeof ListPricingPlansAssociatedWithPricingRuleInput.Type;

export const ListPricingPlansAssociatedWithPricingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      PricingRuleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      PricingPlanArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPricingPlansAssociatedWithPricingRuleResponseContent =
  typeof ListPricingPlansAssociatedWithPricingRuleResponseContent.Type;

export const ListPricingRulesAssociatedToPricingPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      PricingPlanArn: Schema_String.check(schemaPattern_3),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPricingRulesAssociatedToPricingPlanInput =
  typeof ListPricingRulesAssociatedToPricingPlanInput.Type;

export const ListPricingRulesAssociatedToPricingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      PricingPlanArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      PricingRuleArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPricingRulesAssociatedToPricingPlanResponseContent =
  typeof ListPricingRulesAssociatedToPricingPlanResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdatePricingPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_3),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type UpdatePricingPlanInput = typeof UpdatePricingPlanInput.Type;

export const UpdatePricingPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Size: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdatePricingPlanResponseContent =
  typeof UpdatePricingPlanResponseContent.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const CustomLineItemBillingPeriodRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InclusiveStartBillingPeriod: Schema_String.check(schemaPattern_13),
      ExclusiveEndBillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }).annotate({ identifier: "CustomLineItemBillingPeriodRange" }),
  );

export type CustomLineItemBillingPeriodRange =
  typeof CustomLineItemBillingPeriodRange.Type;

export const AccountGrouping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LinkedAccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2))
          .annotate({ default: [] })
          .check(Schema_isMinLength(0), Schema_isMaxLength(30)),
      ),
    ),
    AutoAssociate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ResponsibilityTransferArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "AccountGrouping" }),
);

export type AccountGrouping = typeof AccountGrouping.Type;

export const ComputationPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PricingPlanArn: Schema_String.check(schemaPattern_16),
  }).annotate({ identifier: "ComputationPreference" }),
);

export type ComputationPreference = typeof ComputationPreference.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ComputationRuleEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComputationRuleEnum" }),
);

export type ComputationRuleEnum = typeof ComputationRuleEnum.Type;

export const PresentationObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "PresentationObject" }),
);

export type PresentationObject = typeof PresentationObject.Type;

export const PricingRuleScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingRuleScope" }),
);

export type PricingRuleScope = typeof PricingRuleScope.Type;

export const PricingRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingRuleType" }),
);

export type PricingRuleType = typeof PricingRuleType.Type;

export const BillingPeriodRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InclusiveStartBillingPeriod: Schema_String.check(schemaPattern_13),
    ExclusiveEndBillingPeriod: Schema_String.check(schemaPattern_13),
  }).annotate({ identifier: "BillingPeriodRange" }),
);

export type BillingPeriodRange = typeof BillingPeriodRange.Type;

export const GroupByAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupByAttributeName" }),
);

export type GroupByAttributeName = typeof GroupByAttributeName.Type;

export const AutoTransferBillingGroupCreationPreference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_Boolean,
      PricingPlanArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }).annotate({ identifier: "AutoTransferBillingGroupCreationPreference" }),
  );

export type AutoTransferBillingGroupCreationPreference =
  typeof AutoTransferBillingGroupCreationPreference.Type;

export const ListAccountAssociationsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Association: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      AccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(30),
          ),
        ),
      ),
    }).annotate({ identifier: "ListAccountAssociationsFilter" }),
);

export type ListAccountAssociationsFilter =
  typeof ListAccountAssociationsFilter.Type;

export const AccountAssociationsListElement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      BillingGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AccountName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      AccountEmail: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "AccountAssociationsListElement" }),
);

export type AccountAssociationsListElement =
  typeof AccountAssociationsListElement.Type;

export const ListBillingGroupCostReportsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingGroupArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "ListBillingGroupCostReportsFilter" }),
  );

export type ListBillingGroupCostReportsFilter =
  typeof ListBillingGroupCostReportsFilter.Type;

export const BillingGroupCostReportElement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AWSCost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ProformaCost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Margin: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MarginPercentage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Currency: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BillingGroupCostReportElement" }),
);

export type BillingGroupCostReportElement =
  typeof BillingGroupCostReportElement.Type;

export const ListCustomLineItemsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Names: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    BillingGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    Arns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_5)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    AccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
    ),
  }).annotate({ identifier: "ListCustomLineItemsFilter" }),
);

export type ListCustomLineItemsFilter = typeof ListCustomLineItemsFilter.Type;

export const ListPricingPlansFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "ListPricingPlansFilter" }),
);

export type ListPricingPlansFilter = typeof ListPricingPlansFilter.Type;

export const PricingPlanListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PricingPlanListElement" }),
);

export type PricingPlanListElement = typeof PricingPlanListElement.Type;

export const ListPricingRulesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "ListPricingRulesFilter" }),
);

export type ListPricingRulesFilter = typeof ListPricingRulesFilter.Type;

export const BillingGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BillingGroupStatus" }),
);

export type BillingGroupStatus = typeof BillingGroupStatus.Type;

export const UpdateBillingGroupAccountGrouping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoAssociate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ResponsibilityTransferArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "UpdateBillingGroupAccountGrouping" }),
  );

export type UpdateBillingGroupAccountGrouping =
  typeof UpdateBillingGroupAccountGrouping.Type;

export const CustomLineItemFlatChargeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChargeValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    }).annotate({ identifier: "CustomLineItemFlatChargeDetails" }),
);

export type CustomLineItemFlatChargeDetails =
  typeof CustomLineItemFlatChargeDetails.Type;

export const CustomLineItemPercentageChargeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PercentageValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      AssociatedValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)).check(
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "CustomLineItemPercentageChargeDetails" }),
  );

export type CustomLineItemPercentageChargeDetails =
  typeof CustomLineItemPercentageChargeDetails.Type;

export const CustomLineItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomLineItemType" }),
);

export type CustomLineItemType = typeof CustomLineItemType.Type;

export const CreateFreeTierConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Activated: Schema_Boolean,
  }).annotate({ identifier: "CreateFreeTierConfig" }),
);

export type CreateFreeTierConfig = typeof CreateFreeTierConfig.Type;

export const CustomTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginRangeInclusive: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    EndRangeExclusive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    RateValue: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CustomTier" }),
);

export type CustomTier = typeof CustomTier.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const BillingGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BillingGroupType" }),
);

export type BillingGroupType = typeof BillingGroupType.Type;

export const ListBillingGroupAccountGrouping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AutoAssociate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ResponsibilityTransferArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }).annotate({ identifier: "ListBillingGroupAccountGrouping" }),
);

export type ListBillingGroupAccountGrouping =
  typeof ListBillingGroupAccountGrouping.Type;

export const ListCustomLineItemVersionsBillingPeriodRangeFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartBillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      EndBillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }).annotate({
      identifier: "ListCustomLineItemVersionsBillingPeriodRangeFilter",
    }),
  );

export type ListCustomLineItemVersionsBillingPeriodRangeFilter =
  typeof ListCustomLineItemVersionsBillingPeriodRangeFilter.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const CustomLineItemRelationship = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomLineItemRelationship" }),
);

export type CustomLineItemRelationship = typeof CustomLineItemRelationship.Type;

export const UpdateCustomLineItemFlatChargeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChargeValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    }).annotate({ identifier: "UpdateCustomLineItemFlatChargeDetails" }),
  );

export type UpdateCustomLineItemFlatChargeDetails =
  typeof UpdateCustomLineItemFlatChargeDetails.Type;

export const UpdateCustomLineItemPercentageChargeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PercentageValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    }).annotate({ identifier: "UpdateCustomLineItemPercentageChargeDetails" }),
  );

export type UpdateCustomLineItemPercentageChargeDetails =
  typeof UpdateCustomLineItemPercentageChargeDetails.Type;

export const ListCustomLineItemFlatChargeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChargeValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    }).annotate({ identifier: "ListCustomLineItemFlatChargeDetails" }),
  );

export type ListCustomLineItemFlatChargeDetails =
  typeof ListCustomLineItemFlatChargeDetails.Type;

export const ListCustomLineItemPercentageChargeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PercentageValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    }).annotate({ identifier: "ListCustomLineItemPercentageChargeDetails" }),
  );

export type ListCustomLineItemPercentageChargeDetails =
  typeof ListCustomLineItemPercentageChargeDetails.Type;

export const UpdateFreeTierConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Activated: Schema_Boolean,
  }).annotate({ identifier: "UpdateFreeTierConfig" }),
);

export type UpdateFreeTierConfig = typeof UpdateFreeTierConfig.Type;

export const AssociateResourceErrorReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AssociateResourceErrorReason" }),
);

export type AssociateResourceErrorReason =
  typeof AssociateResourceErrorReason.Type;

export const LineItemFilterAttributeName = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LineItemFilterAttributeName" }),
);

export type LineItemFilterAttributeName =
  typeof LineItemFilterAttributeName.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MatchOption" }),
);

export type MatchOption = typeof MatchOption.Type;

export const LineItemFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineItemFilterValue" }),
);

export type LineItemFilterValue = typeof LineItemFilterValue.Type;

export const SearchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchOption" }),
);

export type SearchOption = typeof SearchOption.Type;

export const FreeTierConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Activated: Schema_Boolean,
  }).annotate({ identifier: "FreeTierConfig" }),
);

export type FreeTierConfig = typeof FreeTierConfig.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    ResourceId: Schema_String,
    ResourceType: Schema_String,
    Reason: Schema_optionalKey(optionalRestJsonMember(ConflictExceptionReason)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const BatchAssociateResourcesToCustomLineItemInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetArn: Schema_String.check(schemaPattern_5),
      ResourceArns: Schema_Array(Schema_String.check(schemaPattern_6)).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
      BillingPeriodRange: Schema_optionalKey(
        optionalRestJsonMember(CustomLineItemBillingPeriodRange),
      ),
    }),
  );

export type BatchAssociateResourcesToCustomLineItemInput =
  typeof BatchAssociateResourcesToCustomLineItemInput.Type;

export const BatchDisassociateResourcesFromCustomLineItemInput =
  BatchAssociateResourcesToCustomLineItemInput;

export type BatchDisassociateResourcesFromCustomLineItemInput =
  typeof BatchDisassociateResourcesFromCustomLineItemInput.Type;

export const DeleteCustomLineItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_5),
    BillingPeriodRange: Schema_optionalKey(
      optionalRestJsonMember(CustomLineItemBillingPeriodRange),
    ),
  }),
);

export type DeleteCustomLineItemInput = typeof DeleteCustomLineItemInput.Type;

export const CreateBillingGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    AccountGrouping: AccountGrouping,
    ComputationPreference: ComputationPreference,
    PrimaryAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateBillingGroupInput = typeof CreateBillingGroupInput.Type;

export const CreatePricingPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    PricingRuleArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePricingPlanInput = typeof CreatePricingPlanInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetBillingGroupCostReportInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern),
      BillingPeriodRange: Schema_optionalKey(
        optionalRestJsonMember(BillingPeriodRange),
      ),
      GroupBy: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupByAttributeName)),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(200).annotate({
              expected: "a value greater than or equal to 200",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetBillingGroupCostReportInput =
  typeof GetBillingGroupCostReportInput.Type;

export const GetBillingTransferPreferenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResponsibilityTransferArn: Schema_String.check(schemaPattern_12),
      AutoBillingTransferBillingGroupCreation:
        AutoTransferBillingGroupCreationPreference,
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetBillingTransferPreferenceResponseContent =
  typeof GetBillingTransferPreferenceResponseContent.Type;

export const UpdateBillingTransferPreferenceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_7,
          ),
        ),
      ),
      ResponsibilityTransferArn: Schema_String.check(schemaPattern_12),
      AutoBillingTransferBillingGroupCreation:
        AutoTransferBillingGroupCreationPreference,
    }),
  );

export type UpdateBillingTransferPreferenceInput =
  typeof UpdateBillingTransferPreferenceInput.Type;

export const UpdateBillingTransferPreferenceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResponsibilityTransferArn: Schema_String.check(schemaPattern_12),
      AutoBillingTransferBillingGroupCreation:
        AutoTransferBillingGroupCreationPreference,
      LastModifiedTime: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateBillingTransferPreferenceResponseContent =
  typeof UpdateBillingTransferPreferenceResponseContent.Type;

export const ListAccountAssociationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ListAccountAssociationsFilter),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAccountAssociationsInput =
  typeof ListAccountAssociationsInput.Type;

export const ListAccountAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LinkedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccountAssociationsListElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAccountAssociationsResponseContent =
  typeof ListAccountAssociationsResponseContent.Type;

export const ListBillingGroupCostReportsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ListBillingGroupCostReportsFilter),
      ),
    }),
  );

export type ListBillingGroupCostReportsInput =
  typeof ListBillingGroupCostReportsInput.Type;

export const ListBillingGroupCostReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingGroupCostReports: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BillingGroupCostReportElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBillingGroupCostReportsResponseContent =
  typeof ListBillingGroupCostReportsResponseContent.Type;

export const ListCustomLineItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BillingPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(ListCustomLineItemsFilter),
    ),
  }),
);

export type ListCustomLineItemsInput = typeof ListCustomLineItemsInput.Type;

export const ListPricingPlansInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BillingPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(ListPricingPlansFilter)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPricingPlansInput = typeof ListPricingPlansInput.Type;

export const ListPricingPlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      PricingPlans: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PricingPlanListElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPricingPlansResponseContent =
  typeof ListPricingPlansResponseContent.Type;

export const ListPricingRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BillingPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    Filters: Schema_optionalKey(optionalRestJsonMember(ListPricingRulesFilter)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPricingRulesInput = typeof ListPricingRulesInput.Type;

export const UpdateBillingGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(BillingGroupStatus)),
    ComputationPreference: Schema_optionalKey(
      optionalRestJsonMember(ComputationPreference),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    AccountGrouping: Schema_optionalKey(
      optionalRestJsonMember(UpdateBillingGroupAccountGrouping),
    ),
  }),
);

export type UpdateBillingGroupInput = typeof UpdateBillingGroupInput.Type;

export const UpdateBillingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      PrimaryAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      PricingPlanArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      Size: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(BillingGroupStatus)),
      StatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AccountGrouping: Schema_optionalKey(
        optionalRestJsonMember(UpdateBillingGroupAccountGrouping),
      ),
    }),
  );

export type UpdateBillingGroupResponseContent =
  typeof UpdateBillingGroupResponseContent.Type;

export const CreateTieringInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FreeTier: Schema_optionalKey(optionalRestJsonMember(CreateFreeTierConfig)),
    CustomTiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomTier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "CreateTieringInput" }),
);

export type CreateTieringInput = typeof CreateTieringInput.Type;

export const BillingGroupCostReportResultElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      AWSCost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ProformaCost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Margin: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MarginPercentage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Currency: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Attributes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attribute)),
      ),
    }).annotate({ identifier: "BillingGroupCostReportResultElement" }),
  );

export type BillingGroupCostReportResultElement =
  typeof BillingGroupCostReportResultElement.Type;

export const BillingGroupListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    PrimaryAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ComputationPreference: Schema_optionalKey(
      optionalRestJsonMember(ComputationPreference),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(BillingGroupStatus)),
    StatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AccountGrouping: Schema_optionalKey(
      optionalRestJsonMember(ListBillingGroupAccountGrouping),
    ),
    BillingGroupType: Schema_optionalKey(
      optionalRestJsonMember(BillingGroupType),
    ),
  }).annotate({ identifier: "BillingGroupListElement" }),
);

export type BillingGroupListElement = typeof BillingGroupListElement.Type;

export const ListCustomLineItemVersionsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriodRange: Schema_optionalKey(
        optionalRestJsonMember(
          ListCustomLineItemVersionsBillingPeriodRangeFilter,
        ),
      ),
    }).annotate({ identifier: "ListCustomLineItemVersionsFilter" }),
  );

export type ListCustomLineItemVersionsFilter =
  typeof ListCustomLineItemVersionsFilter.Type;

export const ListResourcesAssociatedToCustomLineItemFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Relationship: Schema_optionalKey(
        optionalRestJsonMember(CustomLineItemRelationship),
      ),
    }).annotate({
      identifier: "ListResourcesAssociatedToCustomLineItemFilter",
    }),
  );

export type ListResourcesAssociatedToCustomLineItemFilter =
  typeof ListResourcesAssociatedToCustomLineItemFilter.Type;

export const ListResourcesAssociatedToCustomLineItemResponseElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Relationship: Schema_optionalKey(
        optionalRestJsonMember(CustomLineItemRelationship),
      ),
      EndBillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }).annotate({
      identifier: "ListResourcesAssociatedToCustomLineItemResponseElement",
    }),
  );

export type ListResourcesAssociatedToCustomLineItemResponseElement =
  typeof ListResourcesAssociatedToCustomLineItemResponseElement.Type;

export const UpdateTieringInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FreeTier: Schema_optionalKey(optionalRestJsonMember(UpdateFreeTierConfig)),
    CustomTiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomTier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateTieringInput" }),
);

export type UpdateTieringInput = typeof UpdateTieringInput.Type;

export const AssociateResourceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(AssociateResourceErrorReason),
    ),
  }).annotate({ identifier: "AssociateResourceError" }),
);

export type AssociateResourceError = typeof AssociateResourceError.Type;

export const LineItemFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: LineItemFilterAttributeName,
    MatchOption: MatchOption,
    Values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LineItemFilterValue)
          .annotate({ default: [] })
          .check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
    AttributeValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "LineItemFilter" }),
);

export type LineItemFilter = typeof LineItemFilter.Type;

export const StringSearch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SearchOption: SearchOption,
    SearchValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "StringSearch" }),
);

export type StringSearch = typeof StringSearch.Type;

export const Tiering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FreeTier: Schema_optionalKey(optionalRestJsonMember(FreeTierConfig)),
    CustomTiers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomTier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "Tiering" }),
);

export type Tiering = typeof Tiering.Type;

export const CreatePricingRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Scope: PricingRuleScope,
    Type: PricingRuleType,
    ModifierPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Service: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    BillingEntity: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Tiering: Schema_optionalKey(optionalRestJsonMember(CreateTieringInput)),
    UsageType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    Operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type CreatePricingRuleInput = typeof CreatePricingRuleInput.Type;

export const GetBillingGroupCostReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingGroupCostReportResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BillingGroupCostReportResultElement),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBillingGroupCostReportResponseContent =
  typeof GetBillingGroupCostReportResponseContent.Type;

export const ListBillingGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BillingGroupListElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBillingGroupsResponseContent =
  typeof ListBillingGroupsResponseContent.Type;

export const ListCustomLineItemVersionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(schemaPattern_5),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ListCustomLineItemVersionsFilter),
      ),
    }),
);

export type ListCustomLineItemVersionsInput =
  typeof ListCustomLineItemVersionsInput.Type;

export const ListResourcesAssociatedToCustomLineItemInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      Arn: Schema_String.check(schemaPattern_5),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(ListResourcesAssociatedToCustomLineItemFilter),
      ),
    }),
  );

export type ListResourcesAssociatedToCustomLineItemInput =
  typeof ListResourcesAssociatedToCustomLineItemInput.Type;

export const ListResourcesAssociatedToCustomLineItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      AssociatedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListResourcesAssociatedToCustomLineItemResponseElement),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListResourcesAssociatedToCustomLineItemResponseContent =
  typeof ListResourcesAssociatedToCustomLineItemResponseContent.Type;

export const UpdatePricingRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_4),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(PricingRuleType)),
    ModifierPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Tiering: Schema_optionalKey(optionalRestJsonMember(UpdateTieringInput)),
  }),
);

export type UpdatePricingRuleInput = typeof UpdatePricingRuleInput.Type;

export const UpdatePricingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Scope: Schema_optionalKey(optionalRestJsonMember(PricingRuleScope)),
      Type: Schema_optionalKey(optionalRestJsonMember(PricingRuleType)),
      ModifierPercentage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      Service: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
      AssociatedPricingPlanCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      BillingEntity: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      Tiering: Schema_optionalKey(optionalRestJsonMember(UpdateTieringInput)),
      UsageType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
      Operation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type UpdatePricingRuleResponseContent =
  typeof UpdatePricingRuleResponseContent.Type;

export const AssociateResourceResponseElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Error: Schema_optionalKey(optionalRestJsonMember(AssociateResourceError)),
    }).annotate({ identifier: "AssociateResourceResponseElement" }),
  );

export type AssociateResourceResponseElement =
  typeof AssociateResourceResponseElement.Type;

export const DisassociateResourceResponseElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      Error: Schema_optionalKey(optionalRestJsonMember(AssociateResourceError)),
    }).annotate({ identifier: "DisassociateResourceResponseElement" }),
  );

export type DisassociateResourceResponseElement =
  typeof DisassociateResourceResponseElement.Type;

export const CustomLineItemChargeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Flat: Schema_optionalKey(
        optionalRestJsonMember(CustomLineItemFlatChargeDetails),
      ),
      Percentage: Schema_optionalKey(
        optionalRestJsonMember(CustomLineItemPercentageChargeDetails),
      ),
      Type: CustomLineItemType,
      LineItemFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LineItemFilter).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "CustomLineItemChargeDetails" }),
);

export type CustomLineItemChargeDetails =
  typeof CustomLineItemChargeDetails.Type;

export const UpdateCustomLineItemChargeDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Flat: Schema_optionalKey(
        optionalRestJsonMember(UpdateCustomLineItemFlatChargeDetails),
      ),
      Percentage: Schema_optionalKey(
        optionalRestJsonMember(UpdateCustomLineItemPercentageChargeDetails),
      ),
      LineItemFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LineItemFilter).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateCustomLineItemChargeDetails" }),
  );

export type UpdateCustomLineItemChargeDetails =
  typeof UpdateCustomLineItemChargeDetails.Type;

export const ListCustomLineItemChargeDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Flat: Schema_optionalKey(
        optionalRestJsonMember(ListCustomLineItemFlatChargeDetails),
      ),
      Percentage: Schema_optionalKey(
        optionalRestJsonMember(ListCustomLineItemPercentageChargeDetails),
      ),
      Type: CustomLineItemType,
      LineItemFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LineItemFilter).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "ListCustomLineItemChargeDetails" }),
);

export type ListCustomLineItemChargeDetails =
  typeof ListCustomLineItemChargeDetails.Type;

export const ListBillingGroupsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    PricingPlan: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
    Statuses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BillingGroupStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    AutoAssociate: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PrimaryAccountIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_2)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    BillingGroupTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BillingGroupType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    Names: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StringSearch).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    ResponsibilityTransferArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_12)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
    ),
  }).annotate({ identifier: "ListBillingGroupsFilter" }),
);

export type ListBillingGroupsFilter = typeof ListBillingGroupsFilter.Type;

export const PricingRuleListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Scope: Schema_optionalKey(optionalRestJsonMember(PricingRuleScope)),
    Type: Schema_optionalKey(optionalRestJsonMember(PricingRuleType)),
    ModifierPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Service: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    AssociatedPricingPlanCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    BillingEntity: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Tiering: Schema_optionalKey(optionalRestJsonMember(Tiering)),
    UsageType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    Operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "PricingRuleListElement" }),
);

export type PricingRuleListElement = typeof PricingRuleListElement.Type;

export const BatchAssociateResourcesToCustomLineItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuccessfullyAssociatedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociateResourceResponseElement)),
      ),
      FailedAssociatedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssociateResourceResponseElement)),
      ),
    }),
  );

export type BatchAssociateResourcesToCustomLineItemResponseContent =
  typeof BatchAssociateResourcesToCustomLineItemResponseContent.Type;

export const BatchDisassociateResourcesFromCustomLineItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuccessfullyDisassociatedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DisassociateResourceResponseElement),
        ),
      ),
      FailedDisassociatedResources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DisassociateResourceResponseElement),
        ),
      ),
    }),
  );

export type BatchDisassociateResourcesFromCustomLineItemResponseContent =
  typeof BatchDisassociateResourcesFromCustomLineItemResponseContent.Type;

export const CreateCustomLineItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    Name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    Description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    BillingGroupArn: Schema_String.check(schemaPattern),
    BillingPeriodRange: Schema_optionalKey(
      optionalRestJsonMember(CustomLineItemBillingPeriodRange),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ChargeDetails: CustomLineItemChargeDetails,
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ComputationRule: Schema_optionalKey(
      optionalRestJsonMember(ComputationRuleEnum),
    ),
    PresentationDetails: Schema_optionalKey(
      optionalRestJsonMember(PresentationObject),
    ),
  }),
);

export type CreateCustomLineItemInput = typeof CreateCustomLineItemInput.Type;

export const UpdateCustomLineItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(schemaPattern_5),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    ChargeDetails: Schema_optionalKey(
      optionalRestJsonMember(UpdateCustomLineItemChargeDetails),
    ),
    BillingPeriodRange: Schema_optionalKey(
      optionalRestJsonMember(CustomLineItemBillingPeriodRange),
    ),
  }),
);

export type UpdateCustomLineItemInput = typeof UpdateCustomLineItemInput.Type;

export const UpdateCustomLineItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      BillingGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ChargeDetails: Schema_optionalKey(
        optionalRestJsonMember(ListCustomLineItemChargeDetails),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      AssociationSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateCustomLineItemResponseContent =
  typeof UpdateCustomLineItemResponseContent.Type;

export const CustomLineItemVersionListElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      ChargeDetails: Schema_optionalKey(
        optionalRestJsonMember(ListCustomLineItemChargeDetails),
      ),
      CurrencyCode: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ProductCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(29),
          ),
        ),
      ),
      BillingGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      AssociationSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      StartBillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      EndBillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      ComputationRule: Schema_optionalKey(
        optionalRestJsonMember(ComputationRuleEnum),
      ),
      PresentationDetails: Schema_optionalKey(
        optionalRestJsonMember(PresentationObject),
      ),
    }).annotate({ identifier: "CustomLineItemVersionListElement" }),
  );

export type CustomLineItemVersionListElement =
  typeof CustomLineItemVersionListElement.Type;

export const CustomLineItemListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    ChargeDetails: Schema_optionalKey(
      optionalRestJsonMember(ListCustomLineItemChargeDetails),
    ),
    CurrencyCode: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    ProductCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(29)),
      ),
    ),
    BillingGroupArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    AssociationSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    ComputationRule: Schema_optionalKey(
      optionalRestJsonMember(ComputationRuleEnum),
    ),
    PresentationDetails: Schema_optionalKey(
      optionalRestJsonMember(PresentationObject),
    ),
  }).annotate({ identifier: "CustomLineItemListElement" }),
);

export type CustomLineItemListElement = typeof CustomLineItemListElement.Type;

export const ListBillingGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BillingPeriod: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(ListBillingGroupsFilter),
    ),
  }),
);

export type ListBillingGroupsInput = typeof ListBillingGroupsInput.Type;

export const ListPricingRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BillingPeriod: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      PricingRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PricingRuleListElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPricingRulesResponseContent =
  typeof ListPricingRulesResponseContent.Type;

export const ListCustomLineItemVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomLineItemVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomLineItemVersionListElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomLineItemVersionsResponseContent =
  typeof ListCustomLineItemVersionsResponseContent.Type;

export const ListCustomLineItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomLineItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomLineItemListElement)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomLineItemsResponseContent =
  typeof ListCustomLineItemsResponseContent.Type;
