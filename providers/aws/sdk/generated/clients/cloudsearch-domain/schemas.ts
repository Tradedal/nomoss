// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const SearchException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchException = typeof SearchException.Type;

export const SuggestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    query: Schema_String,
    suggester: Schema_String,
    size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type SuggestRequest = typeof SuggestRequest.Type;

export const DocumentServiceException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DocumentServiceException = typeof DocumentServiceException.Type;

export const QueryParser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryParser" }),
);

export type QueryParser = typeof QueryParser.Type;

export const SearchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    rid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SearchStatus" }),
);

export type SearchStatus = typeof SearchStatus.Type;

export const SuggestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    rid: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SuggestStatus" }),
);

export type SuggestStatus = typeof SuggestStatus.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const DocumentServiceWarning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DocumentServiceWarning" }),
);

export type DocumentServiceWarning = typeof DocumentServiceWarning.Type;

export const FieldStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    min: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    max: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    missing: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    sumOfSquares: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    mean: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stddev: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "FieldStats" }),
);

export type FieldStats = typeof FieldStats.Type;

export const SuggestionMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suggestion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SuggestionMatch" }),
);

export type SuggestionMatch = typeof SuggestionMatch.Type;

export const Fields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Fields",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Fields = typeof Fields.Type;

export const Exprs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Exprs",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Exprs = typeof Exprs.Type;

export const Highlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Highlights",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Highlights = typeof Highlights.Type;

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Bucket" }),
);

export type Bucket = typeof Bucket.Type;

export const SearchRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cursor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    expr: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    facet: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filterQuery: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    highlight: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    partial: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    query: Schema_String,
    queryOptions: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queryParser: Schema_optionalKey(optionalRestJsonMember(QueryParser)),
    return: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    sort: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    start: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    stats: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchRequest = typeof SearchRequest.Type;

export const UploadDocumentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documents: AwsUploadBody,
    contentType: ContentType,
  }),
);

export type UploadDocumentsRequest = typeof UploadDocumentsRequest.Type;

export const UploadDocumentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      adds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      deletes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      warnings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentServiceWarning)),
      ),
    }),
);

export type UploadDocumentsResponseContent =
  typeof UploadDocumentsResponseContent.Type;

export const Stats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FieldStats).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Stats",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Stats = typeof Stats.Type;

export const SuggestModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    query: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    found: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    suggestions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SuggestionMatch)),
    ),
  }).annotate({ identifier: "SuggestModel" }),
);

export type SuggestModel = typeof SuggestModel.Type;

export const Hit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fields: Schema_optionalKey(optionalRestJsonMember(Fields)),
    exprs: Schema_optionalKey(optionalRestJsonMember(Exprs)),
    highlights: Schema_optionalKey(optionalRestJsonMember(Highlights)),
  }).annotate({ identifier: "Hit" }),
);

export type Hit = typeof Hit.Type;

export const BucketInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    buckets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Bucket))),
  }).annotate({ identifier: "BucketInfo" }),
);

export type BucketInfo = typeof BucketInfo.Type;

export const SuggestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(SuggestStatus)),
    suggest: Schema_optionalKey(optionalRestJsonMember(SuggestModel)),
  }),
);

export type SuggestResponseContent = typeof SuggestResponseContent.Type;

export const Hits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    found: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    start: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    cursor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hit: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Hit))),
  }).annotate({ identifier: "Hits" }),
);

export type Hits = typeof Hits.Type;

export const Facets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, BucketInfo).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Facets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Facets = typeof Facets.Type;

export const SearchResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(SearchStatus)),
    hits: Schema_optionalKey(optionalRestJsonMember(Hits)),
    facets: Schema_optionalKey(optionalRestJsonMember(Facets)),
    stats: Schema_optionalKey(optionalRestJsonMember(Stats)),
  }),
);

export type SearchResponseContent = typeof SearchResponseContent.Type;
