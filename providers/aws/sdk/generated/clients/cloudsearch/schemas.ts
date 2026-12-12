// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9_]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-z][a-z0-9_]*\\*?|\\*[a-z0-9_]*)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\s*[a-z*][a-z0-9_]*\\*?\\s*(,\\s*[a-z*][a-z0-9_]*\\*?\\s*)*$",
      "u",
    ),
  ),
);

export const BaseException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Code: Schema_optionalKey(Schema_String),
      Message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type BaseException = typeof BaseException.Type;

export const InternalException = BaseException;

export type InternalException = typeof InternalException.Type;

export const ResourceNotFoundException = BaseException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = BaseException;

export type ValidationException = typeof ValidationException.Type;

export const LimitExceededException = BaseException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceAlreadyExistsException = BaseException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const InvalidTypeException = BaseException;

export type InvalidTypeException = typeof InvalidTypeException.Type;

export const DisabledOperationException = BaseException;

export type DisabledOperationException = typeof DisabledOperationException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(28),
    schemaPattern.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const FieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "FieldName" }),
  ),
);

export type FieldName = typeof FieldName.Type;

export const StandardName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "StandardName" }),
  ),
);

export type StandardName = typeof StandardName.Type;

export const DynamicFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "DynamicFieldName" }),
  ),
);

export type DynamicFieldName = typeof DynamicFieldName.Type;

export const DomainNameMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(28),
        schemaPattern,
      ),
    ).annotate({
      identifier: "DomainNameMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DomainNameMap = typeof DomainNameMap.Type;

export const DomainId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "DomainId" }),
  ),
);

export type DomainId = typeof DomainId.Type;

export const ServiceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Endpoint: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ServiceEndpoint" }),
  ),
);

export type ServiceEndpoint = typeof ServiceEndpoint.Type;

export const Limits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaximumReplicationCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    MaximumPartitionCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "Limits" }),
);

export type Limits = typeof Limits.Type;

export const AnalysisSchemeLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ar"),
    Schema_Literal("bg"),
    Schema_Literal("ca"),
    Schema_Literal("cs"),
    Schema_Literal("da"),
    Schema_Literal("de"),
    Schema_Literal("el"),
    Schema_Literal("en"),
    Schema_Literal("es"),
    Schema_Literal("eu"),
    Schema_Literal("fa"),
    Schema_Literal("fi"),
    Schema_Literal("fr"),
    Schema_Literal("ga"),
    Schema_Literal("gl"),
    Schema_Literal("he"),
    Schema_Literal("hi"),
    Schema_Literal("hu"),
    Schema_Literal("hy"),
    Schema_Literal("id"),
    Schema_Literal("it"),
    Schema_Literal("ja"),
    Schema_Literal("ko"),
    Schema_Literal("lv"),
    Schema_Literal("mul"),
    Schema_Literal("nl"),
    Schema_Literal("no"),
    Schema_Literal("pt"),
    Schema_Literal("ro"),
    Schema_Literal("ru"),
    Schema_Literal("sv"),
    Schema_Literal("th"),
    Schema_Literal("tr"),
    Schema_Literal("zh-Hans"),
    Schema_Literal("zh-Hant"),
  ]).annotate({ identifier: "AnalysisSchemeLanguage" }),
);

export type AnalysisSchemeLanguage = typeof AnalysisSchemeLanguage.Type;

export const ExpressionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10240).annotate({ identifier: "ExpressionValue" }),
  ),
);

export type ExpressionValue = typeof ExpressionValue.Type;

export const IndexFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("int"),
    Schema_Literal("double"),
    Schema_Literal("literal"),
    Schema_Literal("text"),
    Schema_Literal("date"),
    Schema_Literal("latlon"),
    Schema_Literal("int-array"),
    Schema_Literal("double-array"),
    Schema_Literal("literal-array"),
    Schema_Literal("text-array"),
    Schema_Literal("date-array"),
  ]).annotate({ identifier: "IndexFieldType" }),
);

export type IndexFieldType = typeof IndexFieldType.Type;

export const TLSSecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Policy-Min-TLS-1-0-2019-07"),
    Schema_Literal("Policy-Min-TLS-1-2-2019-07"),
  ]).annotate({ identifier: "TLSSecurityPolicy" }),
);

export type TLSSecurityPolicy = typeof TLSSecurityPolicy.Type;

export const PartitionInstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("search.m1.small"),
    Schema_Literal("search.m1.large"),
    Schema_Literal("search.m2.xlarge"),
    Schema_Literal("search.m2.2xlarge"),
    Schema_Literal("search.m3.medium"),
    Schema_Literal("search.m3.large"),
    Schema_Literal("search.m3.xlarge"),
    Schema_Literal("search.m3.2xlarge"),
    Schema_Literal("search.small"),
    Schema_Literal("search.medium"),
    Schema_Literal("search.large"),
    Schema_Literal("search.xlarge"),
    Schema_Literal("search.2xlarge"),
    Schema_Literal("search.previousgeneration.small"),
    Schema_Literal("search.previousgeneration.large"),
    Schema_Literal("search.previousgeneration.xlarge"),
    Schema_Literal("search.previousgeneration.2xlarge"),
  ]).annotate({ identifier: "PartitionInstanceType" }),
);

export type PartitionInstanceType = typeof PartitionInstanceType.Type;

export const AlgorithmicStemming = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("minimal"),
    Schema_Literal("light"),
    Schema_Literal("full"),
  ]).annotate({ identifier: "AlgorithmicStemming" }),
);

export type AlgorithmicStemming = typeof AlgorithmicStemming.Type;

export const OptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RequiresIndexDocuments"),
    Schema_Literal("Processing"),
    Schema_Literal("Active"),
    Schema_Literal("FailedToValidate"),
  ]).annotate({ identifier: "OptionState" }),
);

export type OptionState = typeof OptionState.Type;

export const FieldValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "FieldValue" }),
  ),
);

export type FieldValue = typeof FieldValue.Type;

export const Word = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_4.annotate({ identifier: "Word" })),
);

export type Word = typeof Word.Type;

export const FieldNameCommaList = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "FieldNameCommaList" }),
  ),
);

export type FieldNameCommaList = typeof FieldNameCommaList.Type;

export const SuggesterFuzzyMatching = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("none"),
    Schema_Literal("low"),
    Schema_Literal("high"),
  ]).annotate({ identifier: "SuggesterFuzzyMatching" }),
);

export type SuggesterFuzzyMatching = typeof SuggesterFuzzyMatching.Type;

export const BuildSuggestersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
  }),
);

export type BuildSuggestersRequest = typeof BuildSuggestersRequest.Type;

export const CreateDomainRequest = BuildSuggestersRequest;

export type CreateDomainRequest = typeof CreateDomainRequest.Type;

export const DeleteDomainRequest = BuildSuggestersRequest;

export type DeleteDomainRequest = typeof DeleteDomainRequest.Type;

export const DescribeAvailabilityOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: DomainName,
      Deployed: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type DescribeAvailabilityOptionsRequest =
  typeof DescribeAvailabilityOptionsRequest.Type;

export const DescribeDomainEndpointOptionsRequest =
  DescribeAvailabilityOptionsRequest;

export type DescribeDomainEndpointOptionsRequest =
  typeof DescribeDomainEndpointOptionsRequest.Type;

export const DescribeDomainsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DomainNames: Schema_optionalKey(
        awsXmlList(Schema_Array(DomainName), "member", true),
      ),
    }),
  ),
);

export type DescribeDomainsRequest = typeof DescribeDomainsRequest.Type;

export const DescribeScalingParametersRequest = BuildSuggestersRequest;

export type DescribeScalingParametersRequest =
  typeof DescribeScalingParametersRequest.Type;

export const DescribeServiceAccessPoliciesRequest =
  DescribeAvailabilityOptionsRequest;

export type DescribeServiceAccessPoliciesRequest =
  typeof DescribeServiceAccessPoliciesRequest.Type;

export const IndexDocumentsRequest = BuildSuggestersRequest;

export type IndexDocumentsRequest = typeof IndexDocumentsRequest.Type;

export const UpdateAvailabilityOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: DomainName,
      MultiAZ: Schema_Boolean,
    }),
  );

export type UpdateAvailabilityOptionsRequest =
  typeof UpdateAvailabilityOptionsRequest.Type;

export const UpdateServiceAccessPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: DomainName,
      AccessPolicies: Schema_String,
    }),
  );

export type UpdateServiceAccessPoliciesRequest =
  typeof UpdateServiceAccessPoliciesRequest.Type;

export const BuildSuggestersResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      FieldNames: Schema_optionalKey(
        awsXmlList(Schema_Array(FieldName), "member", true),
      ),
    }),
  ),
);

export type BuildSuggestersResponse = typeof BuildSuggestersResponse.Type;

export const IndexDocumentsResponse = BuildSuggestersResponse;

export type IndexDocumentsResponse = typeof IndexDocumentsResponse.Type;

export const IntOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      SourceField: Schema_optionalKey(FieldName),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      SortEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "IntOptions" }),
  ),
);

export type IntOptions = typeof IntOptions.Type;

export const DoubleOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SourceField: Schema_optionalKey(FieldName),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      SortEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DoubleOptions" }),
  ),
);

export type DoubleOptions = typeof DoubleOptions.Type;

export const DeleteAnalysisSchemeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: DomainName,
      AnalysisSchemeName: StandardName,
    }),
);

export type DeleteAnalysisSchemeRequest =
  typeof DeleteAnalysisSchemeRequest.Type;

export const DeleteExpressionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    ExpressionName: StandardName,
  }),
);

export type DeleteExpressionRequest = typeof DeleteExpressionRequest.Type;

export const DeleteSuggesterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    SuggesterName: StandardName,
  }),
);

export type DeleteSuggesterRequest = typeof DeleteSuggesterRequest.Type;

export const DescribeAnalysisSchemesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: DomainName,
      AnalysisSchemeNames: Schema_optionalKey(
        awsXmlList(Schema_Array(StandardName), "member", true),
      ),
      Deployed: Schema_optionalKey(Schema_Boolean),
    }),
);

export type DescribeAnalysisSchemesRequest =
  typeof DescribeAnalysisSchemesRequest.Type;

export const DescribeExpressionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    ExpressionNames: Schema_optionalKey(
      awsXmlList(Schema_Array(StandardName), "member", true),
    ),
    Deployed: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeExpressionsRequest = typeof DescribeExpressionsRequest.Type;

export const DescribeSuggestersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    SuggesterNames: Schema_optionalKey(
      awsXmlList(Schema_Array(StandardName), "member", true),
    ),
    Deployed: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeSuggestersRequest = typeof DescribeSuggestersRequest.Type;

export const DeleteIndexFieldRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    IndexFieldName: DynamicFieldName,
  }),
);

export type DeleteIndexFieldRequest = typeof DeleteIndexFieldRequest.Type;

export const DescribeIndexFieldsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    FieldNames: Schema_optionalKey(
      awsXmlList(Schema_Array(DynamicFieldName), "member", true),
    ),
    Deployed: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeIndexFieldsRequest = typeof DescribeIndexFieldsRequest.Type;

export const ListDomainNamesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DomainNames: Schema_optionalKey(
        awsXmlMap(DomainNameMap, "key", "value", false, true),
      ),
    }),
  ),
);

export type ListDomainNamesResponse = typeof ListDomainNamesResponse.Type;

export const DomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainId: DomainId,
    DomainName: DomainName,
    ARN: Schema_optionalKey(Schema_String),
    Created: Schema_optionalKey(Schema_Boolean),
    Deleted: Schema_optionalKey(Schema_Boolean),
    DocService: Schema_optionalKey(ServiceEndpoint),
    SearchService: Schema_optionalKey(ServiceEndpoint),
    RequiresIndexDocuments: Schema_Boolean,
    Processing: Schema_optionalKey(Schema_Boolean),
    SearchInstanceType: Schema_optionalKey(Schema_String),
    SearchPartitionCount: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    SearchInstanceCount: Schema_optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Limits: Schema_optionalKey(Limits),
  }).annotate({ identifier: "DomainStatus" }),
);

export type DomainStatus = typeof DomainStatus.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExpressionName: StandardName,
    ExpressionValue: ExpressionValue,
  }).annotate({ identifier: "Expression" }),
);

export type Expression = typeof Expression.Type;

export const DomainEndpointOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      EnforceHTTPS: Schema_optionalKey(Schema_Boolean),
      TLSSecurityPolicy: Schema_optionalKey(TLSSecurityPolicy),
    }).annotate({ identifier: "DomainEndpointOptions" }),
  ),
);

export type DomainEndpointOptions = typeof DomainEndpointOptions.Type;

export const ScalingParameters = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DesiredInstanceType: Schema_optionalKey(PartitionInstanceType),
      DesiredReplicationCount: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      DesiredPartitionCount: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ScalingParameters" }),
  ),
);

export type ScalingParameters = typeof ScalingParameters.Type;

export const AnalysisOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Synonyms: Schema_optionalKey(Schema_String),
      Stopwords: Schema_optionalKey(Schema_String),
      StemmingDictionary: Schema_optionalKey(Schema_String),
      JapaneseTokenizationDictionary: Schema_optionalKey(Schema_String),
      AlgorithmicStemming: Schema_optionalKey(AlgorithmicStemming),
    }).annotate({ identifier: "AnalysisOptions" }),
  ),
);

export type AnalysisOptions = typeof AnalysisOptions.Type;

export const OptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationDate: Schema_String.annotate({ format: "date-time" }),
    UpdateDate: Schema_String.annotate({ format: "date-time" }),
    UpdateVersion: Schema_optionalKey(
      Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    State: OptionState,
    PendingDeletion: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "OptionStatus" }),
);

export type OptionStatus = typeof OptionStatus.Type;

export const LiteralOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceField: Schema_optionalKey(FieldName),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      SortEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LiteralOptions" }),
  ),
);

export type LiteralOptions = typeof LiteralOptions.Type;

export const DateOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceField: Schema_optionalKey(FieldName),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      SortEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DateOptions" }),
  ),
);

export type DateOptions = typeof DateOptions.Type;

export const LatLonOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceField: Schema_optionalKey(FieldName),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      SortEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LatLonOptions" }),
  ),
);

export type LatLonOptions = typeof LatLonOptions.Type;

export const TextOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceField: Schema_optionalKey(FieldName),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      SortEnabled: Schema_optionalKey(Schema_Boolean),
      HighlightEnabled: Schema_optionalKey(Schema_Boolean),
      AnalysisScheme: Schema_optionalKey(Word),
    }).annotate({ identifier: "TextOptions" }),
  ),
);

export type TextOptions = typeof TextOptions.Type;

export const IntArrayOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      SourceFields: Schema_optionalKey(FieldNameCommaList),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "IntArrayOptions" }),
  ),
);

export type IntArrayOptions = typeof IntArrayOptions.Type;

export const DoubleArrayOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SourceFields: Schema_optionalKey(FieldNameCommaList),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DoubleArrayOptions" }),
  ),
);

export type DoubleArrayOptions = typeof DoubleArrayOptions.Type;

export const LiteralArrayOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceFields: Schema_optionalKey(FieldNameCommaList),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LiteralArrayOptions" }),
  ),
);

export type LiteralArrayOptions = typeof LiteralArrayOptions.Type;

export const TextArrayOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceFields: Schema_optionalKey(FieldNameCommaList),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
      HighlightEnabled: Schema_optionalKey(Schema_Boolean),
      AnalysisScheme: Schema_optionalKey(Word),
    }).annotate({ identifier: "TextArrayOptions" }),
  ),
);

export type TextArrayOptions = typeof TextArrayOptions.Type;

export const DateArrayOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DefaultValue: Schema_optionalKey(FieldValue),
      SourceFields: Schema_optionalKey(FieldNameCommaList),
      FacetEnabled: Schema_optionalKey(Schema_Boolean),
      SearchEnabled: Schema_optionalKey(Schema_Boolean),
      ReturnEnabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DateArrayOptions" }),
  ),
);

export type DateArrayOptions = typeof DateArrayOptions.Type;

export const DocumentSuggesterOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceField: FieldName,
    FuzzyMatching: Schema_optionalKey(SuggesterFuzzyMatching),
    SortExpression: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DocumentSuggesterOptions" }),
);

export type DocumentSuggesterOptions = typeof DocumentSuggesterOptions.Type;

export const CreateDomainResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DomainStatus: Schema_optionalKey(DomainStatus),
    }),
  ),
);

export type CreateDomainResponse = typeof CreateDomainResponse.Type;

export const DeleteDomainResponse = CreateDomainResponse;

export type DeleteDomainResponse = typeof DeleteDomainResponse.Type;

export const DescribeDomainsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainStatusList: awsXmlList(Schema_Array(DomainStatus), "member", true),
  }),
);

export type DescribeDomainsResponse = typeof DescribeDomainsResponse.Type;

export const DefineExpressionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    Expression: Expression,
  }),
);

export type DefineExpressionRequest = typeof DefineExpressionRequest.Type;

export const UpdateDomainEndpointOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DomainName: DomainName,
      DomainEndpointOptions: DomainEndpointOptions,
    }),
  );

export type UpdateDomainEndpointOptionsRequest =
  typeof UpdateDomainEndpointOptionsRequest.Type;

export const UpdateScalingParametersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: DomainName,
      ScalingParameters: ScalingParameters,
    }),
);

export type UpdateScalingParametersRequest =
  typeof UpdateScalingParametersRequest.Type;

export const AnalysisScheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnalysisSchemeName: StandardName,
    AnalysisSchemeLanguage: AnalysisSchemeLanguage,
    AnalysisOptions: Schema_optionalKey(AnalysisOptions),
  }).annotate({ identifier: "AnalysisScheme" }),
);

export type AnalysisScheme = typeof AnalysisScheme.Type;

export const ExpressionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Expression,
    Status: OptionStatus,
  }).annotate({ identifier: "ExpressionStatus" }),
);

export type ExpressionStatus = typeof ExpressionStatus.Type;

export const AvailabilityOptionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_Boolean.annotate({ default: false }),
    Status: OptionStatus,
  }).annotate({ identifier: "AvailabilityOptionsStatus" }),
);

export type AvailabilityOptionsStatus = typeof AvailabilityOptionsStatus.Type;

export const DomainEndpointOptionsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Options: DomainEndpointOptions,
      Status: OptionStatus,
    }).annotate({ identifier: "DomainEndpointOptionsStatus" }),
);

export type DomainEndpointOptionsStatus =
  typeof DomainEndpointOptionsStatus.Type;

export const ScalingParametersStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: ScalingParameters,
    Status: OptionStatus,
  }).annotate({ identifier: "ScalingParametersStatus" }),
);

export type ScalingParametersStatus = typeof ScalingParametersStatus.Type;

export const AccessPoliciesStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Schema_String,
    Status: OptionStatus,
  }).annotate({ identifier: "AccessPoliciesStatus" }),
);

export type AccessPoliciesStatus = typeof AccessPoliciesStatus.Type;

export const IndexField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexFieldName: DynamicFieldName,
    IndexFieldType: IndexFieldType,
    IntOptions: Schema_optionalKey(IntOptions),
    DoubleOptions: Schema_optionalKey(DoubleOptions),
    LiteralOptions: Schema_optionalKey(LiteralOptions),
    TextOptions: Schema_optionalKey(TextOptions),
    DateOptions: Schema_optionalKey(DateOptions),
    LatLonOptions: Schema_optionalKey(LatLonOptions),
    IntArrayOptions: Schema_optionalKey(IntArrayOptions),
    DoubleArrayOptions: Schema_optionalKey(DoubleArrayOptions),
    LiteralArrayOptions: Schema_optionalKey(LiteralArrayOptions),
    TextArrayOptions: Schema_optionalKey(TextArrayOptions),
    DateArrayOptions: Schema_optionalKey(DateArrayOptions),
  }).annotate({ identifier: "IndexField" }),
);

export type IndexField = typeof IndexField.Type;

export const Suggester = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuggesterName: StandardName,
    DocumentSuggesterOptions: DocumentSuggesterOptions,
  }).annotate({ identifier: "Suggester" }),
);

export type Suggester = typeof Suggester.Type;

export const DefineAnalysisSchemeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DomainName: DomainName,
      AnalysisScheme: AnalysisScheme,
    }),
);

export type DefineAnalysisSchemeRequest =
  typeof DefineAnalysisSchemeRequest.Type;

export const AnalysisSchemeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: AnalysisScheme,
    Status: OptionStatus,
  }).annotate({ identifier: "AnalysisSchemeStatus" }),
);

export type AnalysisSchemeStatus = typeof AnalysisSchemeStatus.Type;

export const DefineExpressionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: ExpressionStatus,
  }),
);

export type DefineExpressionResponse = typeof DefineExpressionResponse.Type;

export const DeleteExpressionResponse = DefineExpressionResponse;

export type DeleteExpressionResponse = typeof DeleteExpressionResponse.Type;

export const DescribeExpressionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Expressions: awsXmlList(Schema_Array(ExpressionStatus), "member", true),
    }),
);

export type DescribeExpressionsResponse =
  typeof DescribeExpressionsResponse.Type;

export const DescribeAvailabilityOptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        AvailabilityOptions: Schema_optionalKey(AvailabilityOptionsStatus),
      }),
    ),
  );

export type DescribeAvailabilityOptionsResponse =
  typeof DescribeAvailabilityOptionsResponse.Type;

export const UpdateAvailabilityOptionsResponse =
  DescribeAvailabilityOptionsResponse;

export type UpdateAvailabilityOptionsResponse =
  typeof UpdateAvailabilityOptionsResponse.Type;

export const DescribeDomainEndpointOptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        DomainEndpointOptions: Schema_optionalKey(DomainEndpointOptionsStatus),
      }),
    ),
  );

export type DescribeDomainEndpointOptionsResponse =
  typeof DescribeDomainEndpointOptionsResponse.Type;

export const UpdateDomainEndpointOptionsResponse =
  DescribeDomainEndpointOptionsResponse;

export type UpdateDomainEndpointOptionsResponse =
  typeof UpdateDomainEndpointOptionsResponse.Type;

export const DescribeScalingParametersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ScalingParameters: ScalingParametersStatus,
    }),
  );

export type DescribeScalingParametersResponse =
  typeof DescribeScalingParametersResponse.Type;

export const UpdateScalingParametersResponse =
  DescribeScalingParametersResponse;

export type UpdateScalingParametersResponse =
  typeof UpdateScalingParametersResponse.Type;

export const DescribeServiceAccessPoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccessPolicies: AccessPoliciesStatus,
    }),
  );

export type DescribeServiceAccessPoliciesResponse =
  typeof DescribeServiceAccessPoliciesResponse.Type;

export const UpdateServiceAccessPoliciesResponse =
  DescribeServiceAccessPoliciesResponse;

export type UpdateServiceAccessPoliciesResponse =
  typeof UpdateServiceAccessPoliciesResponse.Type;

export const DefineIndexFieldRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    IndexField: IndexField,
  }),
);

export type DefineIndexFieldRequest = typeof DefineIndexFieldRequest.Type;

export const IndexFieldStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: IndexField,
    Status: OptionStatus,
  }).annotate({ identifier: "IndexFieldStatus" }),
);

export type IndexFieldStatus = typeof IndexFieldStatus.Type;

export const DefineSuggesterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    Suggester: Suggester,
  }),
);

export type DefineSuggesterRequest = typeof DefineSuggesterRequest.Type;

export const SuggesterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Options: Suggester,
    Status: OptionStatus,
  }).annotate({ identifier: "SuggesterStatus" }),
);

export type SuggesterStatus = typeof SuggesterStatus.Type;

export const DefineAnalysisSchemeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnalysisScheme: AnalysisSchemeStatus,
    }),
);

export type DefineAnalysisSchemeResponse =
  typeof DefineAnalysisSchemeResponse.Type;

export const DeleteAnalysisSchemeResponse = DefineAnalysisSchemeResponse;

export type DeleteAnalysisSchemeResponse =
  typeof DeleteAnalysisSchemeResponse.Type;

export const DescribeAnalysisSchemesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnalysisSchemes: awsXmlList(
        Schema_Array(AnalysisSchemeStatus),
        "member",
        true,
      ),
    }),
);

export type DescribeAnalysisSchemesResponse =
  typeof DescribeAnalysisSchemesResponse.Type;

export const DefineIndexFieldResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexField: IndexFieldStatus,
  }),
);

export type DefineIndexFieldResponse = typeof DefineIndexFieldResponse.Type;

export const DeleteIndexFieldResponse = DefineIndexFieldResponse;

export type DeleteIndexFieldResponse = typeof DeleteIndexFieldResponse.Type;

export const DescribeIndexFieldsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexFields: awsXmlList(Schema_Array(IndexFieldStatus), "member", true),
    }),
);

export type DescribeIndexFieldsResponse =
  typeof DescribeIndexFieldsResponse.Type;

export const DefineSuggesterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Suggester: SuggesterStatus,
  }),
);

export type DefineSuggesterResponse = typeof DefineSuggesterResponse.Type;

export const DeleteSuggesterResponse = DefineSuggesterResponse;

export type DeleteSuggesterResponse = typeof DeleteSuggesterResponse.Type;

export const DescribeSuggestersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Suggesters: awsXmlList(Schema_Array(SuggesterStatus), "member", true),
  }),
);

export type DescribeSuggestersResponse = typeof DescribeSuggestersResponse.Type;
