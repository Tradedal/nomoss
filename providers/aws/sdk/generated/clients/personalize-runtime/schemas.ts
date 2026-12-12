// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
    new globalThis.RegExp("^arn:([a-z\\d-]+):personalize:.*:.*:.+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z\\d_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-_]*$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const FilterValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "FilterValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FilterValues = typeof FilterValues.Type;

export const PredictedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PredictedAction" }),
);

export type PredictedAction = typeof PredictedAction.Type;

export const Context = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(150).annotate({
      expected: "a value with at most 150 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(150),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "Context",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Context = typeof Context.Type;

export const MetadataColumns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(150),
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(99)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "MetadataColumns",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataColumns = typeof MetadataColumns.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(20000),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(150),
        ),
      ).annotate({
        identifier: "Metadata",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Metadata = typeof Metadata.Type;

export const GetActionRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      numResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      filterArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      filterValues: Schema_optionalKey(optionalRestJsonMember(FilterValues)),
    }),
);

export type GetActionRecommendationsRequest =
  typeof GetActionRecommendationsRequest.Type;

export const Promotion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    percentPromotedItems: Schema_optionalKey(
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
    filterArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    filterValues: Schema_optionalKey(optionalRestJsonMember(FilterValues)),
  }).annotate({ identifier: "Promotion" }),
);

export type Promotion = typeof Promotion.Type;

export const GetActionRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PredictedAction)),
      ),
      recommendationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetActionRecommendationsResponseContent =
  typeof GetActionRecommendationsResponseContent.Type;

export const GetPersonalizedRankingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      campaignArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      inputList: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
      userId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
      context: Schema_optionalKey(optionalRestJsonMember(Context)),
      filterArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      filterValues: Schema_optionalKey(optionalRestJsonMember(FilterValues)),
      metadataColumns: Schema_optionalKey(
        optionalRestJsonMember(MetadataColumns),
      ),
    }),
);

export type GetPersonalizedRankingRequest =
  typeof GetPersonalizedRankingRequest.Type;

export const PredictedItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    itemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    promotionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_4,
        ),
      ),
    ),
    metadata: Schema_optionalKey(optionalRestJsonMember(Metadata)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "PredictedItem" }),
);

export type PredictedItem = typeof PredictedItem.Type;

export const GetRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    campaignArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    itemId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    numResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    context: Schema_optionalKey(optionalRestJsonMember(Context)),
    filterArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    filterValues: Schema_optionalKey(optionalRestJsonMember(FilterValues)),
    recommenderArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    promotions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Promotion).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    metadataColumns: Schema_optionalKey(
      optionalRestJsonMember(MetadataColumns),
    ),
  }),
);

export type GetRecommendationsRequest = typeof GetRecommendationsRequest.Type;

export const GetPersonalizedRankingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      personalizedRanking: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PredictedItem)),
      ),
      recommendationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetPersonalizedRankingResponseContent =
  typeof GetPersonalizedRankingResponseContent.Type;

export const GetRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      itemList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PredictedItem)),
      ),
      recommendationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetRecommendationsResponseContent =
  typeof GetRecommendationsResponseContent.Type;
