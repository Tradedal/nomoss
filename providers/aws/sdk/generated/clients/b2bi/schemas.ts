// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\.\\-]+@[\\w\\.\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\+?([0-9 \\t\\-()\\/]{7,})(?:\\s*(?:#|x\\.?|ext\\.?|extension) \\t*(\\d+))?$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,512}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 ]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[!&'()*+,\\-./:;?=%@\\[\\]_{}|<>~^`\"]$", "u"),
  ),
);

export const CreateStarterMappingTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      mappingTemplate: Schema_String,
    }),
  );

export type CreateStarterMappingTemplateResponse = {
  readonly mappingTemplate: typeof Schema_String.Type;
};

export const GenerateMappingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mappingTemplate: Schema_String,
    mappingAccuracy: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }),
);

export type GenerateMappingResponse = {
  readonly mappingTemplate: typeof Schema_String.Type;
  readonly mappingAccuracy?: typeof Schema_Number.Type;
};

export const TestConversionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    convertedFileContent: Schema_String,
    validationMessages: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type TestConversionResponse = {
  readonly convertedFileContent: typeof Schema_String.Type;
  readonly validationMessages?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TestMappingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mappedFileContent: Schema_String,
  }),
);

export type TestMappingResponse = {
  readonly mappedFileContent: typeof Schema_String.Type;
};

export const TestParsingResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parsedFileContent: Schema_String,
    parsedSplitFileContents: Schema_optionalKey(Schema_Array(Schema_String)),
    validationMessages: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type TestParsingResponse = {
  readonly parsedFileContent: typeof Schema_String.Type;
  readonly parsedSplitFileContents?: ReadonlyArray<typeof Schema_String.Type>;
  readonly validationMessages?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CapabilityName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(254).annotate({ identifier: "CapabilityName" }),
  ),
);

export type CapabilityName = typeof Schema_String.Type;

export const CapabilityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("edi").annotate({ identifier: "CapabilityType" }),
);

export type CapabilityType = "edi";

export const CapabilityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "CapabilityId" }),
  ),
);

export type CapabilityId = typeof Schema_String.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof Schema_String.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof Schema_String.Type;

export const ProfileId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ProfileId" }),
  ),
);

export type ProfileId = typeof Schema_String.Type;

export const PartnerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(254).annotate({ identifier: "PartnerName" }),
  ),
);

export type PartnerName = typeof Schema_String.Type;

export const Email = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(254),
    schemaPattern_2.annotate({ identifier: "Email" }),
  ),
);

export type Email = typeof Schema_String.Type;

export const Phone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(22),
    schemaPattern_3.annotate({ identifier: "Phone" }),
  ),
);

export type Phone = typeof Schema_String.Type;

export const PartnershipId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "PartnershipId" }),
  ),
);

export type PartnershipId = typeof Schema_String.Type;

export const TradingPartnerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "TradingPartnerId" }),
  ),
);

export type TradingPartnerId = typeof Schema_String.Type;

export const ProfileName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(254).annotate({ identifier: "ProfileName" }),
  ),
);

export type ProfileName = typeof Schema_String.Type;

export const BusinessName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(254).annotate({ identifier: "BusinessName" }),
  ),
);

export type BusinessName = typeof Schema_String.Type;

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "Logging" }),
);

export type Logging = "ENABLED" | "DISABLED";

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof Schema_String.Type;

export const MappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSONATA"), Schema_Literal("XSLT")]).annotate({
    identifier: "MappingType",
  }),
);

export type MappingType = "JSONATA" | "XSLT";

export const TransformerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(254),
    schemaPattern_4.annotate({ identifier: "TransformerName" }),
  ),
);

export type TransformerName = typeof Schema_String.Type;

export const FileFormat: Schema_Codec<FileFormat> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("XML"),
      Schema_Literal("JSON"),
      Schema_Literal("NOT_USED"),
    ]).annotate({ identifier: "FileFormat" }),
  );

export type FileFormat = "XML" | "JSON" | "NOT_USED";

export const TransformerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "TransformerId" }),
  ),
);

export type TransformerId = typeof Schema_String.Type;

export const TransformerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("active"), Schema_Literal("inactive")]).annotate(
    { identifier: "TransformerStatus" },
  ),
);

export type TransformerStatus = "active" | "inactive";

export const GenerateMappingInputFileContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5000000).annotate({
        identifier: "GenerateMappingInputFileContent",
      }),
    ),
);

export type GenerateMappingInputFileContent = typeof Schema_String.Type;

export const GenerateMappingOutputFileContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5000000).annotate({
        identifier: "GenerateMappingOutputFileContent",
      }),
    ),
  );

export type GenerateMappingOutputFileContent = typeof Schema_String.Type;

export const TransformerJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(25),
    schemaPattern.annotate({ identifier: "TransformerJobId" }),
  ),
);

export type TransformerJobId = typeof Schema_String.Type;

export const TransformerJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("running"),
    Schema_Literal("succeeded"),
    Schema_Literal("failed"),
  ]).annotate({ identifier: "TransformerJobStatus" }),
);

export type TransformerJobStatus = "running" | "succeeded" | "failed";

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof Schema_String.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const TestMappingInputFileContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5000000).annotate({
        identifier: "TestMappingInputFileContent",
      }),
    ),
);

export type TestMappingInputFileContent = typeof Schema_String.Type;

export const MappingTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(350000).annotate({ identifier: "MappingTemplate" }),
  ),
);

export type MappingTemplate = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63).annotate({ identifier: "BucketName" }),
  ),
);

export type BucketName = typeof Schema_String.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const FromFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("X12").annotate({ identifier: "FromFormat" }),
);

export type FromFormat = "X12";

export const MappingTemplateLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("XSLT"), Schema_Literal("JSONATA")]).annotate({
    identifier: "MappingTemplateLanguage",
  }),
);

export type MappingTemplateLanguage = "XSLT" | "JSONATA";

export const ToFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("X12").annotate({ identifier: "ToFormat" }),
);

export type ToFormat = "X12";

export const ConversionSourceFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("JSON"), Schema_Literal("XML")]).annotate({
    identifier: "ConversionSourceFormat",
  }),
);

export type ConversionSourceFormat = "JSON" | "XML";

export const InputFileSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fileContent: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5000000),
        ),
      }).annotate({ title: "fileContent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InputFileSource" }),
);

export type InputFileSource = {
  readonly fileContent: typeof Schema_String.Type;
};

export const ConversionTargetFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("X12").annotate({ identifier: "ConversionTargetFormat" }),
);

export type ConversionTargetFormat = "X12";

export const CapabilityDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INBOUND"),
    Schema_Literal("OUTBOUND"),
  ]).annotate({ identifier: "CapabilityDirection" }),
);

export type CapabilityDirection = "INBOUND" | "OUTBOUND";

export const X12TransactionSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("X12_100"),
    Schema_Literal("X12_101"),
    Schema_Literal("X12_102"),
    Schema_Literal("X12_103"),
    Schema_Literal("X12_104"),
    Schema_Literal("X12_105"),
    Schema_Literal("X12_106"),
    Schema_Literal("X12_107"),
    Schema_Literal("X12_108"),
    Schema_Literal("X12_109"),
    Schema_Literal("X12_110"),
    Schema_Literal("X12_111"),
    Schema_Literal("X12_112"),
    Schema_Literal("X12_113"),
    Schema_Literal("X12_120"),
    Schema_Literal("X12_121"),
    Schema_Literal("X12_124"),
    Schema_Literal("X12_125"),
    Schema_Literal("X12_126"),
    Schema_Literal("X12_127"),
    Schema_Literal("X12_128"),
    Schema_Literal("X12_129"),
    Schema_Literal("X12_130"),
    Schema_Literal("X12_131"),
    Schema_Literal("X12_132"),
    Schema_Literal("X12_133"),
    Schema_Literal("X12_135"),
    Schema_Literal("X12_138"),
    Schema_Literal("X12_139"),
    Schema_Literal("X12_140"),
    Schema_Literal("X12_141"),
    Schema_Literal("X12_142"),
    Schema_Literal("X12_143"),
    Schema_Literal("X12_144"),
    Schema_Literal("X12_146"),
    Schema_Literal("X12_147"),
    Schema_Literal("X12_148"),
    Schema_Literal("X12_149"),
    Schema_Literal("X12_150"),
    Schema_Literal("X12_151"),
    Schema_Literal("X12_152"),
    Schema_Literal("X12_153"),
    Schema_Literal("X12_154"),
    Schema_Literal("X12_155"),
    Schema_Literal("X12_157"),
    Schema_Literal("X12_158"),
    Schema_Literal("X12_159"),
    Schema_Literal("X12_160"),
    Schema_Literal("X12_161"),
    Schema_Literal("X12_163"),
    Schema_Literal("X12_170"),
    Schema_Literal("X12_175"),
    Schema_Literal("X12_176"),
    Schema_Literal("X12_179"),
    Schema_Literal("X12_180"),
    Schema_Literal("X12_185"),
    Schema_Literal("X12_186"),
    Schema_Literal("X12_187"),
    Schema_Literal("X12_188"),
    Schema_Literal("X12_189"),
    Schema_Literal("X12_190"),
    Schema_Literal("X12_191"),
    Schema_Literal("X12_194"),
    Schema_Literal("X12_195"),
    Schema_Literal("X12_196"),
    Schema_Literal("X12_197"),
    Schema_Literal("X12_198"),
    Schema_Literal("X12_199"),
    Schema_Literal("X12_200"),
    Schema_Literal("X12_201"),
    Schema_Literal("X12_202"),
    Schema_Literal("X12_203"),
    Schema_Literal("X12_204"),
    Schema_Literal("X12_205"),
    Schema_Literal("X12_206"),
    Schema_Literal("X12_210"),
    Schema_Literal("X12_211"),
    Schema_Literal("X12_212"),
    Schema_Literal("X12_213"),
    Schema_Literal("X12_214"),
    Schema_Literal("X12_215"),
    Schema_Literal("X12_216"),
    Schema_Literal("X12_217"),
    Schema_Literal("X12_218"),
    Schema_Literal("X12_219"),
    Schema_Literal("X12_220"),
    Schema_Literal("X12_222"),
    Schema_Literal("X12_223"),
    Schema_Literal("X12_224"),
    Schema_Literal("X12_225"),
    Schema_Literal("X12_227"),
    Schema_Literal("X12_228"),
    Schema_Literal("X12_240"),
    Schema_Literal("X12_242"),
    Schema_Literal("X12_244"),
    Schema_Literal("X12_245"),
    Schema_Literal("X12_248"),
    Schema_Literal("X12_249"),
    Schema_Literal("X12_250"),
    Schema_Literal("X12_251"),
    Schema_Literal("X12_252"),
    Schema_Literal("X12_255"),
    Schema_Literal("X12_256"),
    Schema_Literal("X12_259"),
    Schema_Literal("X12_260"),
    Schema_Literal("X12_261"),
    Schema_Literal("X12_262"),
    Schema_Literal("X12_263"),
    Schema_Literal("X12_264"),
    Schema_Literal("X12_265"),
    Schema_Literal("X12_266"),
    Schema_Literal("X12_267"),
    Schema_Literal("X12_268"),
    Schema_Literal("X12_269"),
    Schema_Literal("X12_270"),
    Schema_Literal("X12_271"),
    Schema_Literal("X12_272"),
    Schema_Literal("X12_273"),
    Schema_Literal("X12_274"),
    Schema_Literal("X12_275"),
    Schema_Literal("X12_276"),
    Schema_Literal("X12_277"),
    Schema_Literal("X12_278"),
    Schema_Literal("X12_280"),
    Schema_Literal("X12_283"),
    Schema_Literal("X12_284"),
    Schema_Literal("X12_285"),
    Schema_Literal("X12_286"),
    Schema_Literal("X12_288"),
    Schema_Literal("X12_290"),
    Schema_Literal("X12_300"),
    Schema_Literal("X12_301"),
    Schema_Literal("X12_303"),
    Schema_Literal("X12_304"),
    Schema_Literal("X12_309"),
    Schema_Literal("X12_310"),
    Schema_Literal("X12_311"),
    Schema_Literal("X12_312"),
    Schema_Literal("X12_313"),
    Schema_Literal("X12_315"),
    Schema_Literal("X12_317"),
    Schema_Literal("X12_319"),
    Schema_Literal("X12_322"),
    Schema_Literal("X12_323"),
    Schema_Literal("X12_324"),
    Schema_Literal("X12_325"),
    Schema_Literal("X12_326"),
    Schema_Literal("X12_350"),
    Schema_Literal("X12_352"),
    Schema_Literal("X12_353"),
    Schema_Literal("X12_354"),
    Schema_Literal("X12_355"),
    Schema_Literal("X12_356"),
    Schema_Literal("X12_357"),
    Schema_Literal("X12_358"),
    Schema_Literal("X12_361"),
    Schema_Literal("X12_362"),
    Schema_Literal("X12_404"),
    Schema_Literal("X12_410"),
    Schema_Literal("X12_412"),
    Schema_Literal("X12_414"),
    Schema_Literal("X12_417"),
    Schema_Literal("X12_418"),
    Schema_Literal("X12_419"),
    Schema_Literal("X12_420"),
    Schema_Literal("X12_421"),
    Schema_Literal("X12_422"),
    Schema_Literal("X12_423"),
    Schema_Literal("X12_424"),
    Schema_Literal("X12_425"),
    Schema_Literal("X12_426"),
    Schema_Literal("X12_429"),
    Schema_Literal("X12_431"),
    Schema_Literal("X12_432"),
    Schema_Literal("X12_433"),
    Schema_Literal("X12_434"),
    Schema_Literal("X12_435"),
    Schema_Literal("X12_436"),
    Schema_Literal("X12_437"),
    Schema_Literal("X12_440"),
    Schema_Literal("X12_451"),
    Schema_Literal("X12_452"),
    Schema_Literal("X12_453"),
    Schema_Literal("X12_455"),
    Schema_Literal("X12_456"),
    Schema_Literal("X12_460"),
    Schema_Literal("X12_463"),
    Schema_Literal("X12_466"),
    Schema_Literal("X12_468"),
    Schema_Literal("X12_470"),
    Schema_Literal("X12_475"),
    Schema_Literal("X12_485"),
    Schema_Literal("X12_486"),
    Schema_Literal("X12_490"),
    Schema_Literal("X12_492"),
    Schema_Literal("X12_494"),
    Schema_Literal("X12_500"),
    Schema_Literal("X12_501"),
    Schema_Literal("X12_503"),
    Schema_Literal("X12_504"),
    Schema_Literal("X12_511"),
    Schema_Literal("X12_517"),
    Schema_Literal("X12_521"),
    Schema_Literal("X12_527"),
    Schema_Literal("X12_536"),
    Schema_Literal("X12_540"),
    Schema_Literal("X12_561"),
    Schema_Literal("X12_567"),
    Schema_Literal("X12_568"),
    Schema_Literal("X12_601"),
    Schema_Literal("X12_602"),
    Schema_Literal("X12_620"),
    Schema_Literal("X12_625"),
    Schema_Literal("X12_650"),
    Schema_Literal("X12_715"),
    Schema_Literal("X12_753"),
    Schema_Literal("X12_754"),
    Schema_Literal("X12_805"),
    Schema_Literal("X12_806"),
    Schema_Literal("X12_810"),
    Schema_Literal("X12_811"),
    Schema_Literal("X12_812"),
    Schema_Literal("X12_813"),
    Schema_Literal("X12_814"),
    Schema_Literal("X12_815"),
    Schema_Literal("X12_816"),
    Schema_Literal("X12_818"),
    Schema_Literal("X12_819"),
    Schema_Literal("X12_820"),
    Schema_Literal("X12_821"),
    Schema_Literal("X12_822"),
    Schema_Literal("X12_823"),
    Schema_Literal("X12_824"),
    Schema_Literal("X12_826"),
    Schema_Literal("X12_827"),
    Schema_Literal("X12_828"),
    Schema_Literal("X12_829"),
    Schema_Literal("X12_830"),
    Schema_Literal("X12_831"),
    Schema_Literal("X12_832"),
    Schema_Literal("X12_833"),
    Schema_Literal("X12_834"),
    Schema_Literal("X12_835"),
    Schema_Literal("X12_836"),
    Schema_Literal("X12_837"),
    Schema_Literal("X12_838"),
    Schema_Literal("X12_839"),
    Schema_Literal("X12_840"),
    Schema_Literal("X12_841"),
    Schema_Literal("X12_842"),
    Schema_Literal("X12_843"),
    Schema_Literal("X12_844"),
    Schema_Literal("X12_845"),
    Schema_Literal("X12_846"),
    Schema_Literal("X12_847"),
    Schema_Literal("X12_848"),
    Schema_Literal("X12_849"),
    Schema_Literal("X12_850"),
    Schema_Literal("X12_851"),
    Schema_Literal("X12_852"),
    Schema_Literal("X12_853"),
    Schema_Literal("X12_854"),
    Schema_Literal("X12_855"),
    Schema_Literal("X12_856"),
    Schema_Literal("X12_857"),
    Schema_Literal("X12_858"),
    Schema_Literal("X12_859"),
    Schema_Literal("X12_860"),
    Schema_Literal("X12_861"),
    Schema_Literal("X12_862"),
    Schema_Literal("X12_863"),
    Schema_Literal("X12_864"),
    Schema_Literal("X12_865"),
    Schema_Literal("X12_866"),
    Schema_Literal("X12_867"),
    Schema_Literal("X12_868"),
    Schema_Literal("X12_869"),
    Schema_Literal("X12_870"),
    Schema_Literal("X12_871"),
    Schema_Literal("X12_872"),
    Schema_Literal("X12_873"),
    Schema_Literal("X12_874"),
    Schema_Literal("X12_875"),
    Schema_Literal("X12_876"),
    Schema_Literal("X12_877"),
    Schema_Literal("X12_878"),
    Schema_Literal("X12_879"),
    Schema_Literal("X12_880"),
    Schema_Literal("X12_881"),
    Schema_Literal("X12_882"),
    Schema_Literal("X12_883"),
    Schema_Literal("X12_884"),
    Schema_Literal("X12_885"),
    Schema_Literal("X12_886"),
    Schema_Literal("X12_887"),
    Schema_Literal("X12_888"),
    Schema_Literal("X12_889"),
    Schema_Literal("X12_891"),
    Schema_Literal("X12_893"),
    Schema_Literal("X12_894"),
    Schema_Literal("X12_895"),
    Schema_Literal("X12_896"),
    Schema_Literal("X12_920"),
    Schema_Literal("X12_924"),
    Schema_Literal("X12_925"),
    Schema_Literal("X12_926"),
    Schema_Literal("X12_928"),
    Schema_Literal("X12_940"),
    Schema_Literal("X12_943"),
    Schema_Literal("X12_944"),
    Schema_Literal("X12_945"),
    Schema_Literal("X12_947"),
    Schema_Literal("X12_980"),
    Schema_Literal("X12_990"),
    Schema_Literal("X12_993"),
    Schema_Literal("X12_996"),
    Schema_Literal("X12_997"),
    Schema_Literal("X12_998"),
    Schema_Literal("X12_999"),
    Schema_Literal("X12_270_X279"),
    Schema_Literal("X12_271_X279"),
    Schema_Literal("X12_275_X210"),
    Schema_Literal("X12_275_X211"),
    Schema_Literal("X12_276_X212"),
    Schema_Literal("X12_277_X212"),
    Schema_Literal("X12_277_X214"),
    Schema_Literal("X12_277_X364"),
    Schema_Literal("X12_278_X217"),
    Schema_Literal("X12_820_X218"),
    Schema_Literal("X12_820_X306"),
    Schema_Literal("X12_824_X186"),
    Schema_Literal("X12_834_X220"),
    Schema_Literal("X12_834_X307"),
    Schema_Literal("X12_834_X318"),
    Schema_Literal("X12_835_X221"),
    Schema_Literal("X12_837_X222"),
    Schema_Literal("X12_837_X223"),
    Schema_Literal("X12_837_X224"),
    Schema_Literal("X12_837_X291"),
    Schema_Literal("X12_837_X292"),
    Schema_Literal("X12_837_X298"),
    Schema_Literal("X12_999_X231"),
  ]).annotate({ identifier: "X12TransactionSet" }),
);

export type X12TransactionSet =
  | "X12_100"
  | "X12_101"
  | "X12_102"
  | "X12_103"
  | "X12_104"
  | "X12_105"
  | "X12_106"
  | "X12_107"
  | "X12_108"
  | "X12_109"
  | "X12_110"
  | "X12_111"
  | "X12_112"
  | "X12_113"
  | "X12_120"
  | "X12_121"
  | "X12_124"
  | "X12_125"
  | "X12_126"
  | "X12_127"
  | "X12_128"
  | "X12_129"
  | "X12_130"
  | "X12_131"
  | "X12_132"
  | "X12_133"
  | "X12_135"
  | "X12_138"
  | "X12_139"
  | "X12_140"
  | "X12_141"
  | "X12_142"
  | "X12_143"
  | "X12_144"
  | "X12_146"
  | "X12_147"
  | "X12_148"
  | "X12_149"
  | "X12_150"
  | "X12_151"
  | "X12_152"
  | "X12_153"
  | "X12_154"
  | "X12_155"
  | "X12_157"
  | "X12_158"
  | "X12_159"
  | "X12_160"
  | "X12_161"
  | "X12_163"
  | "X12_170"
  | "X12_175"
  | "X12_176"
  | "X12_179"
  | "X12_180"
  | "X12_185"
  | "X12_186"
  | "X12_187"
  | "X12_188"
  | "X12_189"
  | "X12_190"
  | "X12_191"
  | "X12_194"
  | "X12_195"
  | "X12_196"
  | "X12_197"
  | "X12_198"
  | "X12_199"
  | "X12_200"
  | "X12_201"
  | "X12_202"
  | "X12_203"
  | "X12_204"
  | "X12_205"
  | "X12_206"
  | "X12_210"
  | "X12_211"
  | "X12_212"
  | "X12_213"
  | "X12_214"
  | "X12_215"
  | "X12_216"
  | "X12_217"
  | "X12_218"
  | "X12_219"
  | "X12_220"
  | "X12_222"
  | "X12_223"
  | "X12_224"
  | "X12_225"
  | "X12_227"
  | "X12_228"
  | "X12_240"
  | "X12_242"
  | "X12_244"
  | "X12_245"
  | "X12_248"
  | "X12_249"
  | "X12_250"
  | "X12_251"
  | "X12_252"
  | "X12_255"
  | "X12_256"
  | "X12_259"
  | "X12_260"
  | "X12_261"
  | "X12_262"
  | "X12_263"
  | "X12_264"
  | "X12_265"
  | "X12_266"
  | "X12_267"
  | "X12_268"
  | "X12_269"
  | "X12_270"
  | "X12_271"
  | "X12_272"
  | "X12_273"
  | "X12_274"
  | "X12_275"
  | "X12_276"
  | "X12_277"
  | "X12_278"
  | "X12_280"
  | "X12_283"
  | "X12_284"
  | "X12_285"
  | "X12_286"
  | "X12_288"
  | "X12_290"
  | "X12_300"
  | "X12_301"
  | "X12_303"
  | "X12_304"
  | "X12_309"
  | "X12_310"
  | "X12_311"
  | "X12_312"
  | "X12_313"
  | "X12_315"
  | "X12_317"
  | "X12_319"
  | "X12_322"
  | "X12_323"
  | "X12_324"
  | "X12_325"
  | "X12_326"
  | "X12_350"
  | "X12_352"
  | "X12_353"
  | "X12_354"
  | "X12_355"
  | "X12_356"
  | "X12_357"
  | "X12_358"
  | "X12_361"
  | "X12_362"
  | "X12_404"
  | "X12_410"
  | "X12_412"
  | "X12_414"
  | "X12_417"
  | "X12_418"
  | "X12_419"
  | "X12_420"
  | "X12_421"
  | "X12_422"
  | "X12_423"
  | "X12_424"
  | "X12_425"
  | "X12_426"
  | "X12_429"
  | "X12_431"
  | "X12_432"
  | "X12_433"
  | "X12_434"
  | "X12_435"
  | "X12_436"
  | "X12_437"
  | "X12_440"
  | "X12_451"
  | "X12_452"
  | "X12_453"
  | "X12_455"
  | "X12_456"
  | "X12_460"
  | "X12_463"
  | "X12_466"
  | "X12_468"
  | "X12_470"
  | "X12_475"
  | "X12_485"
  | "X12_486"
  | "X12_490"
  | "X12_492"
  | "X12_494"
  | "X12_500"
  | "X12_501"
  | "X12_503"
  | "X12_504"
  | "X12_511"
  | "X12_517"
  | "X12_521"
  | "X12_527"
  | "X12_536"
  | "X12_540"
  | "X12_561"
  | "X12_567"
  | "X12_568"
  | "X12_601"
  | "X12_602"
  | "X12_620"
  | "X12_625"
  | "X12_650"
  | "X12_715"
  | "X12_753"
  | "X12_754"
  | "X12_805"
  | "X12_806"
  | "X12_810"
  | "X12_811"
  | "X12_812"
  | "X12_813"
  | "X12_814"
  | "X12_815"
  | "X12_816"
  | "X12_818"
  | "X12_819"
  | "X12_820"
  | "X12_821"
  | "X12_822"
  | "X12_823"
  | "X12_824"
  | "X12_826"
  | "X12_827"
  | "X12_828"
  | "X12_829"
  | "X12_830"
  | "X12_831"
  | "X12_832"
  | "X12_833"
  | "X12_834"
  | "X12_835"
  | "X12_836"
  | "X12_837"
  | "X12_838"
  | "X12_839"
  | "X12_840"
  | "X12_841"
  | "X12_842"
  | "X12_843"
  | "X12_844"
  | "X12_845"
  | "X12_846"
  | "X12_847"
  | "X12_848"
  | "X12_849"
  | "X12_850"
  | "X12_851"
  | "X12_852"
  | "X12_853"
  | "X12_854"
  | "X12_855"
  | "X12_856"
  | "X12_857"
  | "X12_858"
  | "X12_859"
  | "X12_860"
  | "X12_861"
  | "X12_862"
  | "X12_863"
  | "X12_864"
  | "X12_865"
  | "X12_866"
  | "X12_867"
  | "X12_868"
  | "X12_869"
  | "X12_870"
  | "X12_871"
  | "X12_872"
  | "X12_873"
  | "X12_874"
  | "X12_875"
  | "X12_876"
  | "X12_877"
  | "X12_878"
  | "X12_879"
  | "X12_880"
  | "X12_881"
  | "X12_882"
  | "X12_883"
  | "X12_884"
  | "X12_885"
  | "X12_886"
  | "X12_887"
  | "X12_888"
  | "X12_889"
  | "X12_891"
  | "X12_893"
  | "X12_894"
  | "X12_895"
  | "X12_896"
  | "X12_920"
  | "X12_924"
  | "X12_925"
  | "X12_926"
  | "X12_928"
  | "X12_940"
  | "X12_943"
  | "X12_944"
  | "X12_945"
  | "X12_947"
  | "X12_980"
  | "X12_990"
  | "X12_993"
  | "X12_996"
  | "X12_997"
  | "X12_998"
  | "X12_999"
  | "X12_270_X279"
  | "X12_271_X279"
  | "X12_275_X210"
  | "X12_275_X211"
  | "X12_276_X212"
  | "X12_277_X212"
  | "X12_277_X214"
  | "X12_277_X364"
  | "X12_278_X217"
  | "X12_820_X218"
  | "X12_820_X306"
  | "X12_824_X186"
  | "X12_834_X220"
  | "X12_834_X307"
  | "X12_834_X318"
  | "X12_835_X221"
  | "X12_837_X222"
  | "X12_837_X223"
  | "X12_837_X224"
  | "X12_837_X291"
  | "X12_837_X292"
  | "X12_837_X298"
  | "X12_999_X231";

export const X12Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VERSION_4010"),
    Schema_Literal("VERSION_4030"),
    Schema_Literal("VERSION_4050"),
    Schema_Literal("VERSION_4060"),
    Schema_Literal("VERSION_5010"),
    Schema_Literal("VERSION_5010_HIPAA"),
  ]).annotate({ identifier: "X12Version" }),
);

export type X12Version =
  | "VERSION_4010"
  | "VERSION_4030"
  | "VERSION_4050"
  | "VERSION_4060"
  | "VERSION_5010"
  | "VERSION_5010_HIPAA";

export const X12SplitBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("TRANSACTION"),
  ]).annotate({ identifier: "X12SplitBy" }),
);

export type X12SplitBy = "NONE" | "TRANSACTION";

export const X12ControlNumbers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startingInterchangeControlNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    startingFunctionalGroupControlNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
    startingTransactionSetControlNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(999999999).annotate({
          expected: "a value less than or equal to 999999999",
        }),
      ),
    ),
  }).annotate({ identifier: "X12ControlNumbers" }),
);

export type X12ControlNumbers = {
  readonly startingInterchangeControlNumber?: typeof Schema_Number.Type;
  readonly startingFunctionalGroupControlNumber?: typeof Schema_Number.Type;
  readonly startingTransactionSetControlNumber?: typeof Schema_Number.Type;
};

export const X12GS05TimeFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HHMM"),
    Schema_Literal("HHMMSS"),
    Schema_Literal("HHMMSSDD"),
  ]).annotate({ identifier: "X12GS05TimeFormat" }),
);

export type X12GS05TimeFormat = "HHMM" | "HHMMSS" | "HHMMSSDD";

export const WrapFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SEGMENT"),
    Schema_Literal("ONE_LINE"),
    Schema_Literal("LINE_LENGTH"),
  ]).annotate({ identifier: "WrapFormat" }),
);

export type WrapFormat = "SEGMENT" | "ONE_LINE" | "LINE_LENGTH";

export const LineTerminator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CRLF"),
    Schema_Literal("LF"),
    Schema_Literal("CR"),
  ]).annotate({ identifier: "LineTerminator" }),
);

export type LineTerminator = "CRLF" | "LF" | "CR";

export const X12FunctionalAcknowledgment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DO_NOT_GENERATE"),
      Schema_Literal("GENERATE_ALL_SEGMENTS"),
      Schema_Literal("GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP"),
    ]).annotate({ identifier: "X12FunctionalAcknowledgment" }),
);

export type X12FunctionalAcknowledgment =
  | "DO_NOT_GENERATE"
  | "GENERATE_ALL_SEGMENTS"
  | "GENERATE_WITHOUT_TRANSACTION_SET_RESPONSE_LOOP";

export const X12TechnicalAcknowledgment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DO_NOT_GENERATE"),
    Schema_Literal("GENERATE_ALL_SEGMENTS"),
  ]).annotate({ identifier: "X12TechnicalAcknowledgment" }),
);

export type X12TechnicalAcknowledgment =
  | "DO_NOT_GENERATE"
  | "GENERATE_ALL_SEGMENTS";

export const X12CodeListValidationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    elementId: Schema_String,
    codesToAdd: Schema_optionalKey(Schema_Array(Schema_String)),
    codesToRemove: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "X12CodeListValidationRule" }),
);

export type X12CodeListValidationRule = {
  readonly elementId: typeof Schema_String.Type;
  readonly codesToAdd?: ReadonlyArray<typeof Schema_String.Type>;
  readonly codesToRemove?: ReadonlyArray<typeof Schema_String.Type>;
};

export const X12ElementLengthValidationRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      elementId: Schema_String,
      maxLength: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
      minLength: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    }).annotate({ identifier: "X12ElementLengthValidationRule" }),
);

export type X12ElementLengthValidationRule = {
  readonly elementId: typeof Schema_String.Type;
  readonly maxLength: typeof Schema_Number.Type;
  readonly minLength: typeof Schema_Number.Type;
};

export const X12IdQualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2),
    schemaPattern_5.annotate({ identifier: "X12IdQualifier" }),
  ),
);

export type X12IdQualifier = typeof Schema_String.Type;

export const X12SenderId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(15),
    schemaPattern_6.annotate({ identifier: "X12SenderId" }),
  ),
);

export type X12SenderId = typeof Schema_String.Type;

export const X12ReceiverId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(15),
    Schema_isMaxCodePoints(15),
    schemaPattern_6.annotate({ identifier: "X12ReceiverId" }),
  ),
);

export type X12ReceiverId = typeof Schema_String.Type;

export const X12RepetitionSeparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1).annotate({
      identifier: "X12RepetitionSeparator",
    }),
  ),
);

export type X12RepetitionSeparator = typeof Schema_String.Type;

export const X12AcknowledgmentRequestedCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1),
      schemaPattern_5.annotate({
        identifier: "X12AcknowledgmentRequestedCode",
      }),
    ),
);

export type X12AcknowledgmentRequestedCode = typeof Schema_String.Type;

export const X12UsageIndicatorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_5.annotate({ identifier: "X12UsageIndicatorCode" }),
  ),
);

export type X12UsageIndicatorCode = typeof Schema_String.Type;

export const X12ApplicationSenderCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(15),
    schemaPattern_6.annotate({ identifier: "X12ApplicationSenderCode" }),
  ),
);

export type X12ApplicationSenderCode = typeof Schema_String.Type;

export const X12ApplicationReceiverCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(15),
    schemaPattern_6.annotate({ identifier: "X12ApplicationReceiverCode" }),
  ),
);

export type X12ApplicationReceiverCode = typeof Schema_String.Type;

export const X12ResponsibleAgencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2),
    schemaPattern_5.annotate({ identifier: "X12ResponsibleAgencyCode" }),
  ),
);

export type X12ResponsibleAgencyCode = typeof Schema_String.Type;

export const X12ComponentSeparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_7.annotate({ identifier: "X12ComponentSeparator" }),
  ),
);

export type X12ComponentSeparator = typeof Schema_String.Type;

export const X12DataElementSeparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_7.annotate({ identifier: "X12DataElementSeparator" }),
  ),
);

export type X12DataElementSeparator = typeof Schema_String.Type;

export const X12SegmentTerminator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_7.annotate({ identifier: "X12SegmentTerminator" }),
  ),
);

export type X12SegmentTerminator = typeof Schema_String.Type;

export const ElementRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OPTIONAL"),
    Schema_Literal("MANDATORY"),
  ]).annotate({ identifier: "ElementRequirement" }),
);

export type ElementRequirement = "OPTIONAL" | "MANDATORY";

export const DeleteCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityId: CapabilityId,
  }),
);

export type DeleteCapabilityRequest = {
  readonly capabilityId: CapabilityId;
};

export const GetCapabilityRequest = DeleteCapabilityRequest;

export type GetCapabilityRequest = {
  readonly capabilityId: CapabilityId;
};

export const CapabilitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityId: CapabilityId,
    name: CapabilityName,
    type: CapabilityType,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "CapabilitySummary" }),
);

export type CapabilitySummary = {
  readonly capabilityId: CapabilityId;
  readonly name: CapabilityName;
  readonly type: CapabilityType;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: ErrorMessage,
  }),
);

export type ValidationException = {
  readonly Message: ErrorMessage;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: ErrorMessage,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: ErrorMessage;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly serviceCode: typeof Schema_String.Type;
  readonly quotaCode: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
  }),
);

export type AccessDeniedException = {
  readonly message: ErrorMessage;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: ErrorMessage;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message: ErrorMessage;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    retryAfterSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: ErrorMessage;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const InternalServerException = ThrottlingException;

export type InternalServerException = {
  readonly message: ErrorMessage;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const DeleteProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
  }),
);

export type DeleteProfileRequest = {
  readonly profileId: ProfileId;
};

export const GetProfileRequest = DeleteProfileRequest;

export type GetProfileRequest = {
  readonly profileId: ProfileId;
};

export const DeletePartnershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partnershipId: PartnershipId,
  }),
);

export type DeletePartnershipRequest = {
  readonly partnershipId: PartnershipId;
};

export const GetPartnershipRequest = DeletePartnershipRequest;

export type GetPartnershipRequest = {
  readonly partnershipId: PartnershipId;
};

export const UpdateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    name: Schema_optionalKey(ProfileName),
    email: Schema_optionalKey(Email),
    phone: Schema_optionalKey(Phone),
    businessName: Schema_optionalKey(BusinessName),
  }),
);

export type UpdateProfileRequest = {
  readonly profileId: ProfileId;
  readonly name?: ProfileName;
  readonly email?: Email;
  readonly phone?: Phone;
  readonly businessName?: BusinessName;
};

export const CreateProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    profileArn: ResourceArn,
    name: ProfileName,
    businessName: BusinessName,
    phone: Phone,
    email: Schema_optionalKey(Email),
    logging: Schema_optionalKey(Logging),
    logGroupName: Schema_optionalKey(LogGroupName),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreateProfileResponse = {
  readonly profileId: ProfileId;
  readonly profileArn: ResourceArn;
  readonly name: ProfileName;
  readonly businessName: BusinessName;
  readonly phone: Phone;
  readonly email?: Email;
  readonly logging?: Logging;
  readonly logGroupName?: LogGroupName;
  readonly createdAt: typeof Schema_String.Type;
};

export const GetProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    profileArn: ResourceArn,
    name: ProfileName,
    email: Schema_optionalKey(Email),
    phone: Phone,
    businessName: BusinessName,
    logging: Schema_optionalKey(Logging),
    logGroupName: Schema_optionalKey(LogGroupName),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetProfileResponse = {
  readonly profileId: ProfileId;
  readonly profileArn: ResourceArn;
  readonly name: ProfileName;
  readonly email?: Email;
  readonly phone: Phone;
  readonly businessName: BusinessName;
  readonly logging?: Logging;
  readonly logGroupName?: LogGroupName;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const UpdateProfileResponse = GetProfileResponse;

export type UpdateProfileResponse = {
  readonly profileId: ProfileId;
  readonly profileArn: ResourceArn;
  readonly name: ProfileName;
  readonly email?: Email;
  readonly phone: Phone;
  readonly businessName: BusinessName;
  readonly logging?: Logging;
  readonly logGroupName?: LogGroupName;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const ProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    name: ProfileName,
    businessName: BusinessName,
    logging: Schema_optionalKey(Logging),
    logGroupName: Schema_optionalKey(LogGroupName),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "ProfileSummary" }),
);

export type ProfileSummary = {
  readonly profileId: ProfileId;
  readonly name: ProfileName;
  readonly businessName: BusinessName;
  readonly logging?: Logging;
  readonly logGroupName?: LogGroupName;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const DeleteTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerId: TransformerId,
  }),
);

export type DeleteTransformerRequest = {
  readonly transformerId: TransformerId;
};

export const GetTransformerRequest = DeleteTransformerRequest;

export type GetTransformerRequest = {
  readonly transformerId: TransformerId;
};

export const GenerateMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputFileContent: GenerateMappingInputFileContent,
    outputFileContent: GenerateMappingOutputFileContent,
    mappingType: MappingType,
  }),
);

export type GenerateMappingRequest = {
  readonly inputFileContent: GenerateMappingInputFileContent;
  readonly outputFileContent: GenerateMappingOutputFileContent;
  readonly mappingType: MappingType;
};

export const GetTransformerJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerJobId: TransformerJobId,
    transformerId: TransformerId,
  }),
);

export type GetTransformerJobRequest = {
  readonly transformerJobId: TransformerJobId;
  readonly transformerId: TransformerId;
};

export const StartTransformerJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      transformerJobId: TransformerJobId,
    }),
);

export type StartTransformerJobResponse = {
  readonly transformerJobId: TransformerJobId;
};

export const ListCapabilitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(PageToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListCapabilitiesRequest = {
  readonly nextToken?: PageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPartnershipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_optionalKey(ProfileId),
    nextToken: Schema_optionalKey(PageToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListPartnershipsRequest = {
  readonly profileId?: ProfileId;
  readonly nextToken?: PageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListProfilesRequest = ListCapabilitiesRequest;

export type ListProfilesRequest = {
  readonly nextToken?: PageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTransformersRequest = ListCapabilitiesRequest;

export type ListTransformersRequest = {
  readonly nextToken?: PageToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
};

export const TestMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputFileContent: TestMappingInputFileContent,
    mappingTemplate: MappingTemplate,
    fileFormat: FileFormat,
  }),
);

export type TestMappingRequest = {
  readonly inputFileContent: TestMappingInputFileContent;
  readonly mappingTemplate: MappingTemplate;
  readonly fileFormat: FileFormat;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_optionalKey(BucketName),
    key: Schema_optionalKey(S3Key),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly bucketName?: BucketName;
  readonly key?: S3Key;
};

export const SampleDocumentKeys = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    input: Schema_optionalKey(S3Key),
    output: Schema_optionalKey(S3Key),
  }).annotate({ identifier: "SampleDocumentKeys" }),
);

export type SampleDocumentKeys = {
  readonly input?: S3Key;
  readonly output?: S3Key;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const Mapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateLanguage: MappingTemplateLanguage,
    template: Schema_optionalKey(MappingTemplate),
  }).annotate({ identifier: "Mapping" }),
);

export type Mapping = {
  readonly templateLanguage: MappingTemplateLanguage;
  readonly template?: MappingTemplate;
};

export const ConversionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileFormat: ConversionSourceFormat,
    inputFile: InputFileSource,
  }).annotate({ identifier: "ConversionSource" }),
);

export type ConversionSource = {
  readonly fileFormat: ConversionSourceFormat;
  readonly inputFile: InputFileSource;
};

export const X12Details = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transactionSet: Schema_optionalKey(X12TransactionSet),
    version: Schema_optionalKey(X12Version),
  }).annotate({ identifier: "X12Details" }),
);

export type X12Details = {
  readonly transactionSet?: X12TransactionSet;
  readonly version?: X12Version;
};

export const X12SplitOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    splitBy: X12SplitBy,
  }).annotate({ identifier: "X12SplitOptions" }),
);

export type X12SplitOptions = {
  readonly splitBy: X12SplitBy;
};

export const WrapOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    wrapBy: WrapFormat,
    lineTerminator: Schema_optionalKey(LineTerminator),
    lineLength: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "WrapOptions" }),
);

export type WrapOptions = {
  readonly wrapBy: WrapFormat;
  readonly lineTerminator?: LineTerminator;
  readonly lineLength?: typeof Schema_Number.Type;
};

export const X12AcknowledgmentOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionalAcknowledgment: X12FunctionalAcknowledgment,
    technicalAcknowledgment: X12TechnicalAcknowledgment,
  }).annotate({ identifier: "X12AcknowledgmentOptions" }),
);

export type X12AcknowledgmentOptions = {
  readonly functionalAcknowledgment: X12FunctionalAcknowledgment;
  readonly technicalAcknowledgment: X12TechnicalAcknowledgment;
};

export const X12InterchangeControlHeaders = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      senderIdQualifier: Schema_optionalKey(X12IdQualifier),
      senderId: Schema_optionalKey(X12SenderId),
      receiverIdQualifier: Schema_optionalKey(X12IdQualifier),
      receiverId: Schema_optionalKey(X12ReceiverId),
      repetitionSeparator: Schema_optionalKey(X12RepetitionSeparator),
      acknowledgmentRequestedCode: Schema_optionalKey(
        X12AcknowledgmentRequestedCode,
      ),
      usageIndicatorCode: Schema_optionalKey(X12UsageIndicatorCode),
    }).annotate({ identifier: "X12InterchangeControlHeaders" }),
);

export type X12InterchangeControlHeaders = {
  readonly senderIdQualifier?: X12IdQualifier;
  readonly senderId?: X12SenderId;
  readonly receiverIdQualifier?: X12IdQualifier;
  readonly receiverId?: X12ReceiverId;
  readonly repetitionSeparator?: X12RepetitionSeparator;
  readonly acknowledgmentRequestedCode?: X12AcknowledgmentRequestedCode;
  readonly usageIndicatorCode?: X12UsageIndicatorCode;
};

export const X12FunctionalGroupHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationSenderCode: Schema_optionalKey(X12ApplicationSenderCode),
    applicationReceiverCode: Schema_optionalKey(X12ApplicationReceiverCode),
    responsibleAgencyCode: Schema_optionalKey(X12ResponsibleAgencyCode),
  }).annotate({ identifier: "X12FunctionalGroupHeaders" }),
);

export type X12FunctionalGroupHeaders = {
  readonly applicationSenderCode?: X12ApplicationSenderCode;
  readonly applicationReceiverCode?: X12ApplicationReceiverCode;
  readonly responsibleAgencyCode?: X12ResponsibleAgencyCode;
};

export const X12Delimiters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentSeparator: Schema_optionalKey(X12ComponentSeparator),
    dataElementSeparator: Schema_optionalKey(X12DataElementSeparator),
    segmentTerminator: Schema_optionalKey(X12SegmentTerminator),
  }).annotate({ identifier: "X12Delimiters" }),
);

export type X12Delimiters = {
  readonly componentSeparator?: X12ComponentSeparator;
  readonly dataElementSeparator?: X12DataElementSeparator;
  readonly segmentTerminator?: X12SegmentTerminator;
};

export const X12ElementRequirementValidationRule =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      elementPosition: Schema_String,
      requirement: ElementRequirement,
    }).annotate({ identifier: "X12ElementRequirementValidationRule" }),
  );

export type X12ElementRequirementValidationRule = {
  readonly elementPosition: typeof Schema_String.Type;
  readonly requirement: ElementRequirement;
};

export const ListCapabilitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilities: Schema_Array(CapabilitySummary),
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListCapabilitiesResponse = {
  readonly capabilities: ReadonlyArray<CapabilitySummary>;
  readonly nextToken?: PageToken;
};

export const ListProfilesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profiles: Schema_Array(ProfileSummary),
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListProfilesResponse = {
  readonly profiles: ReadonlyArray<ProfileSummary>;
  readonly nextToken?: PageToken;
};

export const GetTransformerJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: TransformerJobStatus,
    outputFiles: Schema_optionalKey(Schema_Array(S3Location)),
    message: Schema_optionalKey(Schema_String),
  }),
);

export type GetTransformerJobResponse = {
  readonly status: TransformerJobStatus;
  readonly outputFiles?: ReadonlyArray<S3Location>;
  readonly message?: typeof Schema_String.Type;
};

export const StartTransformerJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputFile: S3Location,
    outputLocation: S3Location,
    transformerId: TransformerId,
    clientToken: Schema_optionalKey(Schema_String),
  }),
);

export type StartTransformerJobRequest = {
  readonly inputFile: S3Location;
  readonly outputLocation: S3Location;
  readonly transformerId: TransformerId;
  readonly clientToken?: typeof Schema_String.Type;
};

export const OutputSampleFileSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fileLocation: S3Location,
      }).annotate({ title: "fileLocation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputSampleFileSource" }),
);

export type OutputSampleFileSource = {
  readonly fileLocation: S3Location;
};

export const SampleDocuments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: BucketName,
    keys: Schema_Array(SampleDocumentKeys),
  }).annotate({ identifier: "SampleDocuments" }),
);

export type SampleDocuments = {
  readonly bucketName: BucketName;
  readonly keys: ReadonlyArray<SampleDocumentKeys>;
};

export const CreateProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ProfileName,
    email: Schema_optionalKey(Email),
    phone: Phone,
    businessName: BusinessName,
    logging: Logging,
    clientToken: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateProfileRequest = {
  readonly name: ProfileName;
  readonly email?: Email;
  readonly phone: Phone;
  readonly businessName: BusinessName;
  readonly logging: Logging;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly Tags: ReadonlyArray<Tag>;
};

export const TemplateDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        x12: X12Details,
      }).annotate({ title: "x12" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TemplateDetails" }),
);

export type TemplateDetails = {
  readonly x12: X12Details;
};

export const EdiType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        x12Details: X12Details,
      }).annotate({ title: "x12Details" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EdiType" }),
);

export type EdiType = {
  readonly x12Details: X12Details;
};

export const FormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        x12: X12Details,
      }).annotate({ title: "x12" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FormatOptions" }),
);

export type FormatOptions = {
  readonly x12: X12Details;
};

export const ConversionTargetFormatDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          x12: X12Details,
        }).annotate({ title: "x12" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ConversionTargetFormatDetails" }),
);

export type ConversionTargetFormatDetails = {
  readonly x12: X12Details;
};

export const X12InboundEdiOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    acknowledgmentOptions: Schema_optionalKey(X12AcknowledgmentOptions),
  }).annotate({ identifier: "X12InboundEdiOptions" }),
);

export type X12InboundEdiOptions = {
  readonly acknowledgmentOptions?: X12AcknowledgmentOptions;
};

export const X12OutboundEdiHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    interchangeControlHeaders: Schema_optionalKey(X12InterchangeControlHeaders),
    functionalGroupHeaders: Schema_optionalKey(X12FunctionalGroupHeaders),
    delimiters: Schema_optionalKey(X12Delimiters),
    validateEdi: Schema_optionalKey(Schema_Boolean),
    controlNumbers: Schema_optionalKey(X12ControlNumbers),
    gs05TimeFormat: Schema_optionalKey(X12GS05TimeFormat),
  }).annotate({ identifier: "X12OutboundEdiHeaders" }),
);

export type X12OutboundEdiHeaders = {
  readonly interchangeControlHeaders?: X12InterchangeControlHeaders;
  readonly functionalGroupHeaders?: X12FunctionalGroupHeaders;
  readonly delimiters?: X12Delimiters;
  readonly validateEdi?: typeof Schema_Boolean.Type;
  readonly controlNumbers?: X12ControlNumbers;
  readonly gs05TimeFormat?: X12GS05TimeFormat;
};

export const X12ValidationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        codeListValidationRule: X12CodeListValidationRule,
      }).annotate({ title: "codeListValidationRule" }),
      Schema_Struct({
        elementLengthValidationRule: X12ElementLengthValidationRule,
      }).annotate({ title: "elementLengthValidationRule" }),
      Schema_Struct({
        elementRequirementValidationRule: X12ElementRequirementValidationRule,
      }).annotate({ title: "elementRequirementValidationRule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "X12ValidationRule" }),
);

export type X12ValidationRule =
  | {
      readonly codeListValidationRule: X12CodeListValidationRule;
    }
  | {
      readonly elementLengthValidationRule: X12ElementLengthValidationRule;
    }
  | {
      readonly elementRequirementValidationRule: X12ElementRequirementValidationRule;
    };

export const CreateStarterMappingTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputSampleLocation: Schema_optionalKey(S3Location),
      mappingType: MappingType,
      templateDetails: TemplateDetails,
    }),
  );

export type CreateStarterMappingTemplateRequest = {
  readonly outputSampleLocation?: S3Location;
  readonly mappingType: MappingType;
  readonly templateDetails: TemplateDetails;
};

export const EdiConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityDirection: Schema_optionalKey(CapabilityDirection),
    type: EdiType,
    inputLocation: S3Location,
    outputLocation: S3Location,
    transformerId: TransformerId,
  }).annotate({ identifier: "EdiConfiguration" }),
);

export type EdiConfiguration = {
  readonly capabilityDirection?: CapabilityDirection;
  readonly type: EdiType;
  readonly inputLocation: S3Location;
  readonly outputLocation: S3Location;
  readonly transformerId: TransformerId;
};

export const InboundEdiOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    x12: Schema_optionalKey(X12InboundEdiOptions),
  }).annotate({ identifier: "InboundEdiOptions" }),
);

export type InboundEdiOptions = {
  readonly x12?: X12InboundEdiOptions;
};

export const X12Envelope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    common: Schema_optionalKey(X12OutboundEdiHeaders),
    wrapOptions: Schema_optionalKey(WrapOptions),
  }).annotate({ identifier: "X12Envelope" }),
);

export type X12Envelope = {
  readonly common?: X12OutboundEdiHeaders;
  readonly wrapOptions?: WrapOptions;
};

export const X12ValidationOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    validationRules: Schema_optionalKey(Schema_Array(X12ValidationRule)),
  }).annotate({ identifier: "X12ValidationOptions" }),
);

export type X12ValidationOptions = {
  readonly validationRules?: ReadonlyArray<X12ValidationRule>;
};

export const CapabilityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        edi: EdiConfiguration,
      }).annotate({ title: "edi" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CapabilityConfiguration" }),
);

export type CapabilityConfiguration = {
  readonly edi: EdiConfiguration;
};

export const OutboundEdiOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        x12: X12Envelope,
      }).annotate({ title: "x12" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutboundEdiOptions" }),
);

export type OutboundEdiOptions = {
  readonly x12: X12Envelope;
};

export const X12AdvancedOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    splitOptions: Schema_optionalKey(X12SplitOptions),
    validationOptions: Schema_optionalKey(X12ValidationOptions),
  }).annotate({ identifier: "X12AdvancedOptions" }),
);

export type X12AdvancedOptions = {
  readonly splitOptions?: X12SplitOptions;
  readonly validationOptions?: X12ValidationOptions;
};

export const CreateCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CapabilityName,
    type: CapabilityType,
    configuration: CapabilityConfiguration,
    instructionsDocuments: Schema_optionalKey(
      Schema_Array(S3Location).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    clientToken: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateCapabilityRequest = {
  readonly name: CapabilityName;
  readonly type: CapabilityType;
  readonly configuration: CapabilityConfiguration;
  readonly instructionsDocuments?: ReadonlyArray<S3Location>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreateCapabilityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityId: CapabilityId,
    capabilityArn: ResourceArn,
    name: CapabilityName,
    type: CapabilityType,
    configuration: CapabilityConfiguration,
    instructionsDocuments: Schema_optionalKey(
      Schema_Array(S3Location).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreateCapabilityResponse = {
  readonly capabilityId: CapabilityId;
  readonly capabilityArn: ResourceArn;
  readonly name: CapabilityName;
  readonly type: CapabilityType;
  readonly configuration: CapabilityConfiguration;
  readonly instructionsDocuments?: ReadonlyArray<S3Location>;
  readonly createdAt: typeof Schema_String.Type;
};

export const GetCapabilityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityId: CapabilityId,
    capabilityArn: ResourceArn,
    name: CapabilityName,
    type: CapabilityType,
    configuration: CapabilityConfiguration,
    instructionsDocuments: Schema_optionalKey(
      Schema_Array(S3Location).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetCapabilityResponse = {
  readonly capabilityId: CapabilityId;
  readonly capabilityArn: ResourceArn;
  readonly name: CapabilityName;
  readonly type: CapabilityType;
  readonly configuration: CapabilityConfiguration;
  readonly instructionsDocuments?: ReadonlyArray<S3Location>;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const UpdateCapabilityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capabilityId: CapabilityId,
    name: Schema_optionalKey(CapabilityName),
    configuration: Schema_optionalKey(CapabilityConfiguration),
    instructionsDocuments: Schema_optionalKey(
      Schema_Array(S3Location).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
  }),
);

export type UpdateCapabilityRequest = {
  readonly capabilityId: CapabilityId;
  readonly name?: CapabilityName;
  readonly configuration?: CapabilityConfiguration;
  readonly instructionsDocuments?: ReadonlyArray<S3Location>;
};

export const UpdateCapabilityResponse = GetCapabilityResponse;

export type UpdateCapabilityResponse = {
  readonly capabilityId: CapabilityId;
  readonly capabilityArn: ResourceArn;
  readonly name: CapabilityName;
  readonly type: CapabilityType;
  readonly configuration: CapabilityConfiguration;
  readonly instructionsDocuments?: ReadonlyArray<S3Location>;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const CapabilityOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outboundEdi: Schema_optionalKey(OutboundEdiOptions),
    inboundEdi: Schema_optionalKey(InboundEdiOptions),
  }).annotate({ identifier: "CapabilityOptions" }),
);

export type CapabilityOptions = {
  readonly outboundEdi?: OutboundEdiOptions;
  readonly inboundEdi?: InboundEdiOptions;
};

export const AdvancedOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    x12: Schema_optionalKey(X12AdvancedOptions),
  }).annotate({ identifier: "AdvancedOptions" }),
);

export type AdvancedOptions = {
  readonly x12?: X12AdvancedOptions;
};

export const CreatePartnershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    name: PartnerName,
    email: Email,
    phone: Schema_optionalKey(Phone),
    capabilities: Schema_Array(CapabilityId),
    capabilityOptions: Schema_optionalKey(CapabilityOptions),
    clientToken: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreatePartnershipRequest = {
  readonly profileId: ProfileId;
  readonly name: PartnerName;
  readonly email: Email;
  readonly phone?: Phone;
  readonly capabilities: ReadonlyArray<CapabilityId>;
  readonly capabilityOptions?: CapabilityOptions;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
};

export const CreatePartnershipResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    partnershipId: PartnershipId,
    partnershipArn: ResourceArn,
    name: Schema_optionalKey(PartnerName),
    email: Schema_optionalKey(Email),
    phone: Schema_optionalKey(Phone),
    capabilities: Schema_optionalKey(Schema_Array(CapabilityId)),
    capabilityOptions: Schema_optionalKey(CapabilityOptions),
    tradingPartnerId: Schema_optionalKey(TradingPartnerId),
    createdAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreatePartnershipResponse = {
  readonly profileId: ProfileId;
  readonly partnershipId: PartnershipId;
  readonly partnershipArn: ResourceArn;
  readonly name?: PartnerName;
  readonly email?: Email;
  readonly phone?: Phone;
  readonly capabilities?: ReadonlyArray<CapabilityId>;
  readonly capabilityOptions?: CapabilityOptions;
  readonly tradingPartnerId?: TradingPartnerId;
  readonly createdAt: typeof Schema_String.Type;
};

export const GetPartnershipResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    partnershipId: PartnershipId,
    partnershipArn: ResourceArn,
    name: Schema_optionalKey(PartnerName),
    email: Schema_optionalKey(Email),
    phone: Schema_optionalKey(Phone),
    capabilities: Schema_optionalKey(Schema_Array(CapabilityId)),
    capabilityOptions: Schema_optionalKey(CapabilityOptions),
    tradingPartnerId: Schema_optionalKey(TradingPartnerId),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetPartnershipResponse = {
  readonly profileId: ProfileId;
  readonly partnershipId: PartnershipId;
  readonly partnershipArn: ResourceArn;
  readonly name?: PartnerName;
  readonly email?: Email;
  readonly phone?: Phone;
  readonly capabilities?: ReadonlyArray<CapabilityId>;
  readonly capabilityOptions?: CapabilityOptions;
  readonly tradingPartnerId?: TradingPartnerId;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const UpdatePartnershipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partnershipId: PartnershipId,
    name: Schema_optionalKey(PartnerName),
    capabilities: Schema_optionalKey(Schema_Array(CapabilityId)),
    capabilityOptions: Schema_optionalKey(CapabilityOptions),
  }),
);

export type UpdatePartnershipRequest = {
  readonly partnershipId: PartnershipId;
  readonly name?: PartnerName;
  readonly capabilities?: ReadonlyArray<CapabilityId>;
  readonly capabilityOptions?: CapabilityOptions;
};

export const UpdatePartnershipResponse = GetPartnershipResponse;

export type UpdatePartnershipResponse = {
  readonly profileId: ProfileId;
  readonly partnershipId: PartnershipId;
  readonly partnershipArn: ResourceArn;
  readonly name?: PartnerName;
  readonly email?: Email;
  readonly phone?: Phone;
  readonly capabilities?: ReadonlyArray<CapabilityId>;
  readonly capabilityOptions?: CapabilityOptions;
  readonly tradingPartnerId?: TradingPartnerId;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const PartnershipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: ProfileId,
    partnershipId: PartnershipId,
    name: Schema_optionalKey(PartnerName),
    capabilities: Schema_optionalKey(Schema_Array(CapabilityId)),
    capabilityOptions: Schema_optionalKey(CapabilityOptions),
    tradingPartnerId: Schema_optionalKey(TradingPartnerId),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "PartnershipSummary" }),
);

export type PartnershipSummary = {
  readonly profileId: ProfileId;
  readonly partnershipId: PartnershipId;
  readonly name?: PartnerName;
  readonly capabilities?: ReadonlyArray<CapabilityId>;
  readonly capabilityOptions?: CapabilityOptions;
  readonly tradingPartnerId?: TradingPartnerId;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const TestParsingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputFile: S3Location,
    fileFormat: FileFormat,
    ediType: EdiType,
    advancedOptions: Schema_optionalKey(AdvancedOptions),
  }),
);

export type TestParsingRequest = {
  readonly inputFile: S3Location;
  readonly fileFormat: FileFormat;
  readonly ediType: EdiType;
  readonly advancedOptions?: AdvancedOptions;
};

export const InputConversion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fromFormat: FromFormat,
    formatOptions: Schema_optionalKey(FormatOptions),
    advancedOptions: Schema_optionalKey(AdvancedOptions),
  }).annotate({ identifier: "InputConversion" }),
);

export type InputConversion = {
  readonly fromFormat: FromFormat;
  readonly formatOptions?: FormatOptions;
  readonly advancedOptions?: AdvancedOptions;
};

export const OutputConversion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toFormat: ToFormat,
    formatOptions: Schema_optionalKey(FormatOptions),
    advancedOptions: Schema_optionalKey(AdvancedOptions),
  }).annotate({ identifier: "OutputConversion" }),
);

export type OutputConversion = {
  readonly toFormat: ToFormat;
  readonly formatOptions?: FormatOptions;
  readonly advancedOptions?: AdvancedOptions;
};

export const ConversionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileFormat: ConversionTargetFormat,
    formatDetails: Schema_optionalKey(ConversionTargetFormatDetails),
    outputSampleFile: Schema_optionalKey(OutputSampleFileSource),
    advancedOptions: Schema_optionalKey(AdvancedOptions),
  }).annotate({ identifier: "ConversionTarget" }),
);

export type ConversionTarget = {
  readonly fileFormat: ConversionTargetFormat;
  readonly formatDetails?: ConversionTargetFormatDetails;
  readonly outputSampleFile?: OutputSampleFileSource;
  readonly advancedOptions?: AdvancedOptions;
};

export const ListPartnershipsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    partnerships: Schema_Array(PartnershipSummary),
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListPartnershipsResponse = {
  readonly partnerships: ReadonlyArray<PartnershipSummary>;
  readonly nextToken?: PageToken;
};

export const CreateTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: TransformerName,
    clientToken: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    fileFormat: Schema_optionalKey(FileFormat),
    mappingTemplate: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350000),
      ),
    ),
    ediType: Schema_optionalKey(EdiType),
    sampleDocument: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    inputConversion: Schema_optionalKey(InputConversion),
    mapping: Schema_optionalKey(Mapping),
    outputConversion: Schema_optionalKey(OutputConversion),
    sampleDocuments: Schema_optionalKey(SampleDocuments),
  }),
);

export type CreateTransformerRequest = {
  readonly name: TransformerName;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: ReadonlyArray<Tag>;
  readonly fileFormat?: FileFormat;
  readonly mappingTemplate?: typeof Schema_String.Type;
  readonly ediType?: EdiType;
  readonly sampleDocument?: typeof Schema_String.Type;
  readonly inputConversion?: InputConversion;
  readonly mapping?: Mapping;
  readonly outputConversion?: OutputConversion;
  readonly sampleDocuments?: SampleDocuments;
};

export const CreateTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerId: TransformerId,
    transformerArn: ResourceArn,
    name: TransformerName,
    status: TransformerStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    fileFormat: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<FileFormat> => FileFormat).annotate({
        default: "NOT_USED",
      }),
    ),
    mappingTemplate: Schema_optionalKey(
      Schema_String.annotate({ default: "NOT_USED" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350000),
      ),
    ),
    ediType: Schema_optionalKey(EdiType),
    sampleDocument: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    inputConversion: Schema_optionalKey(InputConversion),
    mapping: Schema_optionalKey(Mapping),
    outputConversion: Schema_optionalKey(OutputConversion),
    sampleDocuments: Schema_optionalKey(SampleDocuments),
  }),
);

export type CreateTransformerResponse = {
  readonly transformerId: TransformerId;
  readonly transformerArn: ResourceArn;
  readonly name: TransformerName;
  readonly status: TransformerStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly fileFormat?: FileFormat;
  readonly mappingTemplate?: typeof Schema_String.Type;
  readonly ediType?: EdiType;
  readonly sampleDocument?: typeof Schema_String.Type;
  readonly inputConversion?: InputConversion;
  readonly mapping?: Mapping;
  readonly outputConversion?: OutputConversion;
  readonly sampleDocuments?: SampleDocuments;
};

export const GetTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerId: TransformerId,
    transformerArn: ResourceArn,
    name: TransformerName,
    status: TransformerStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    fileFormat: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<FileFormat> => FileFormat).annotate({
        default: "NOT_USED",
      }),
    ),
    mappingTemplate: Schema_optionalKey(
      Schema_String.annotate({ default: "NOT_USED" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350000),
      ),
    ),
    ediType: Schema_optionalKey(EdiType),
    sampleDocument: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    inputConversion: Schema_optionalKey(InputConversion),
    mapping: Schema_optionalKey(Mapping),
    outputConversion: Schema_optionalKey(OutputConversion),
    sampleDocuments: Schema_optionalKey(SampleDocuments),
  }),
);

export type GetTransformerResponse = {
  readonly transformerId: TransformerId;
  readonly transformerArn: ResourceArn;
  readonly name: TransformerName;
  readonly status: TransformerStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly fileFormat?: FileFormat;
  readonly mappingTemplate?: typeof Schema_String.Type;
  readonly ediType?: EdiType;
  readonly sampleDocument?: typeof Schema_String.Type;
  readonly inputConversion?: InputConversion;
  readonly mapping?: Mapping;
  readonly outputConversion?: OutputConversion;
  readonly sampleDocuments?: SampleDocuments;
};

export const UpdateTransformerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerId: TransformerId,
    name: Schema_optionalKey(TransformerName),
    status: Schema_optionalKey(TransformerStatus),
    fileFormat: Schema_optionalKey(FileFormat),
    mappingTemplate: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350000),
      ),
    ),
    ediType: Schema_optionalKey(EdiType),
    sampleDocument: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    inputConversion: Schema_optionalKey(InputConversion),
    mapping: Schema_optionalKey(Mapping),
    outputConversion: Schema_optionalKey(OutputConversion),
    sampleDocuments: Schema_optionalKey(SampleDocuments),
  }),
);

export type UpdateTransformerRequest = {
  readonly transformerId: TransformerId;
  readonly name?: TransformerName;
  readonly status?: TransformerStatus;
  readonly fileFormat?: FileFormat;
  readonly mappingTemplate?: typeof Schema_String.Type;
  readonly ediType?: EdiType;
  readonly sampleDocument?: typeof Schema_String.Type;
  readonly inputConversion?: InputConversion;
  readonly mapping?: Mapping;
  readonly outputConversion?: OutputConversion;
  readonly sampleDocuments?: SampleDocuments;
};

export const UpdateTransformerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerId: TransformerId,
    transformerArn: ResourceArn,
    name: TransformerName,
    status: TransformerStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_String.annotate({ format: "date-time" }),
    fileFormat: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<FileFormat> => FileFormat).annotate({
        default: "NOT_USED",
      }),
    ),
    mappingTemplate: Schema_optionalKey(
      Schema_String.annotate({ default: "NOT_USED" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350000),
      ),
    ),
    ediType: Schema_optionalKey(EdiType),
    sampleDocument: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    inputConversion: Schema_optionalKey(InputConversion),
    mapping: Schema_optionalKey(Mapping),
    outputConversion: Schema_optionalKey(OutputConversion),
    sampleDocuments: Schema_optionalKey(SampleDocuments),
  }),
);

export type UpdateTransformerResponse = {
  readonly transformerId: TransformerId;
  readonly transformerArn: ResourceArn;
  readonly name: TransformerName;
  readonly status: TransformerStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt: typeof Schema_String.Type;
  readonly fileFormat?: FileFormat;
  readonly mappingTemplate?: typeof Schema_String.Type;
  readonly ediType?: EdiType;
  readonly sampleDocument?: typeof Schema_String.Type;
  readonly inputConversion?: InputConversion;
  readonly mapping?: Mapping;
  readonly outputConversion?: OutputConversion;
  readonly sampleDocuments?: SampleDocuments;
};

export const TransformerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformerId: TransformerId,
    name: TransformerName,
    status: TransformerStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    fileFormat: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<FileFormat> => FileFormat).annotate({
        default: "NOT_USED",
      }),
    ),
    mappingTemplate: Schema_optionalKey(
      Schema_String.annotate({ default: "NOT_USED" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(350000),
      ),
    ),
    ediType: Schema_optionalKey(EdiType),
    sampleDocument: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
    ),
    inputConversion: Schema_optionalKey(InputConversion),
    mapping: Schema_optionalKey(Mapping),
    outputConversion: Schema_optionalKey(OutputConversion),
    sampleDocuments: Schema_optionalKey(SampleDocuments),
  }).annotate({ identifier: "TransformerSummary" }),
);

export type TransformerSummary = {
  readonly transformerId: TransformerId;
  readonly name: TransformerName;
  readonly status: TransformerStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly fileFormat?: FileFormat;
  readonly mappingTemplate?: typeof Schema_String.Type;
  readonly ediType?: EdiType;
  readonly sampleDocument?: typeof Schema_String.Type;
  readonly inputConversion?: InputConversion;
  readonly mapping?: Mapping;
  readonly outputConversion?: OutputConversion;
  readonly sampleDocuments?: SampleDocuments;
};

export const TestConversionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: ConversionSource,
    target: ConversionTarget,
  }),
);

export type TestConversionRequest = {
  readonly source: ConversionSource;
  readonly target: ConversionTarget;
};

export const ListTransformersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transformers: Schema_Array(TransformerSummary),
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListTransformersResponse = {
  readonly transformers: ReadonlyArray<TransformerSummary>;
  readonly nextToken?: PageToken;
};
