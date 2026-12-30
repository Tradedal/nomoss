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
  new globalThis.RegExp("^[0-9]{4}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+(?:-\\d{2})(?:-\\d{2})?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,512}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const X12TransactionSet = Schema.Literals([
  "X12_100",
  "X12_101",
  "X12_102",
  "X12_103",
  "X12_104",
  "X12_105",
  "X12_106",
  "X12_107",
  "X12_108",
  "X12_109",
  "X12_110",
  "X12_111",
  "X12_112",
  "X12_113",
  "X12_120",
  "X12_121",
  "X12_124",
  "X12_125",
  "X12_126",
  "X12_127",
  "X12_128",
  "X12_129",
  "X12_130",
  "X12_131",
  "X12_132",
  "X12_133",
  "X12_135",
  "X12_138",
  "X12_139",
  "X12_140",
  "X12_141",
  "X12_142",
  "X12_143",
  "X12_144",
  "X12_146",
  "X12_147",
  "X12_148",
  "X12_149",
  "X12_150",
  "X12_151",
  "X12_152",
  "X12_153",
  "X12_154",
  "X12_155",
  "X12_157",
  "X12_158",
  "X12_159",
  "X12_160",
  "X12_161",
  "X12_163",
  "X12_170",
  "X12_175",
  "X12_176",
  "X12_179",
  "X12_180",
  "X12_185",
  "X12_186",
  "X12_187",
  "X12_188",
  "X12_189",
  "X12_190",
  "X12_191",
  "X12_194",
  "X12_195",
  "X12_196",
  "X12_197",
  "X12_198",
  "X12_199",
  "X12_200",
  "X12_201",
  "X12_202",
  "X12_203",
  "X12_204",
  "X12_205",
  "X12_206",
  "X12_210",
  "X12_211",
  "X12_212",
  "X12_213",
  "X12_214",
  "X12_215",
  "X12_216",
  "X12_217",
  "X12_218",
  "X12_219",
  "X12_220",
  "X12_222",
  "X12_223",
  "X12_224",
  "X12_225",
  "X12_227",
  "X12_228",
  "X12_240",
  "X12_242",
  "X12_244",
  "X12_245",
  "X12_248",
  "X12_249",
  "X12_250",
  "X12_251",
  "X12_252",
  "X12_255",
  "X12_256",
  "X12_259",
  "X12_260",
  "X12_261",
  "X12_262",
  "X12_263",
  "X12_264",
  "X12_265",
  "X12_266",
  "X12_267",
  "X12_268",
  "X12_269",
  "X12_270",
  "X12_271",
  "X12_272",
  "X12_273",
  "X12_274",
  "X12_275",
  "X12_276",
  "X12_277",
  "X12_278",
  "X12_280",
  "X12_283",
  "X12_284",
  "X12_285",
  "X12_286",
  "X12_288",
  "X12_290",
  "X12_300",
  "X12_301",
  "X12_303",
  "X12_304",
  "X12_309",
  "X12_310",
  "X12_311",
  "X12_312",
  "X12_313",
  "X12_315",
  "X12_317",
  "X12_319",
  "X12_322",
  "X12_323",
  "X12_324",
  "X12_325",
  "X12_326",
  "X12_350",
  "X12_352",
  "X12_353",
  "X12_354",
  "X12_355",
  "X12_356",
  "X12_357",
  "X12_358",
  "X12_361",
  "X12_362",
  "X12_404",
  "X12_410",
  "X12_412",
  "X12_414",
  "X12_417",
  "X12_418",
  "X12_419",
  "X12_420",
  "X12_421",
  "X12_422",
  "X12_423",
  "X12_424",
  "X12_425",
  "X12_426",
  "X12_429",
  "X12_431",
  "X12_432",
  "X12_433",
  "X12_434",
  "X12_435",
  "X12_436",
  "X12_437",
  "X12_440",
  "X12_451",
  "X12_452",
  "X12_453",
  "X12_455",
  "X12_456",
  "X12_460",
  "X12_463",
  "X12_466",
  "X12_468",
  "X12_470",
  "X12_475",
  "X12_485",
  "X12_486",
  "X12_490",
  "X12_492",
  "X12_494",
  "X12_500",
  "X12_501",
  "X12_503",
  "X12_504",
  "X12_511",
  "X12_517",
  "X12_521",
  "X12_527",
  "X12_536",
  "X12_540",
  "X12_561",
  "X12_567",
  "X12_568",
  "X12_601",
  "X12_602",
  "X12_620",
  "X12_625",
  "X12_650",
  "X12_715",
  "X12_753",
  "X12_754",
  "X12_805",
  "X12_806",
  "X12_810",
  "X12_811",
  "X12_812",
  "X12_813",
  "X12_814",
  "X12_815",
  "X12_816",
  "X12_818",
  "X12_819",
  "X12_820",
  "X12_821",
  "X12_822",
  "X12_823",
  "X12_824",
  "X12_826",
  "X12_827",
  "X12_828",
  "X12_829",
  "X12_830",
  "X12_831",
  "X12_832",
  "X12_833",
  "X12_834",
  "X12_835",
  "X12_836",
  "X12_837",
  "X12_838",
  "X12_839",
  "X12_840",
  "X12_841",
  "X12_842",
  "X12_843",
  "X12_844",
  "X12_845",
  "X12_846",
  "X12_847",
  "X12_848",
  "X12_849",
  "X12_850",
  "X12_851",
  "X12_852",
  "X12_853",
  "X12_854",
  "X12_855",
  "X12_856",
  "X12_857",
  "X12_858",
  "X12_859",
  "X12_860",
  "X12_861",
  "X12_862",
  "X12_863",
  "X12_864",
  "X12_865",
  "X12_866",
  "X12_867",
  "X12_868",
  "X12_869",
  "X12_870",
  "X12_871",
  "X12_872",
  "X12_873",
  "X12_874",
  "X12_875",
  "X12_876",
  "X12_877",
  "X12_878",
  "X12_879",
  "X12_880",
  "X12_881",
  "X12_882",
  "X12_883",
  "X12_884",
  "X12_885",
  "X12_886",
  "X12_887",
  "X12_888",
  "X12_889",
  "X12_891",
  "X12_893",
  "X12_894",
  "X12_895",
  "X12_896",
  "X12_920",
  "X12_924",
  "X12_925",
  "X12_926",
  "X12_928",
  "X12_940",
  "X12_943",
  "X12_944",
  "X12_945",
  "X12_947",
  "X12_980",
  "X12_990",
  "X12_993",
  "X12_996",
  "X12_997",
  "X12_998",
  "X12_999",
  "X12_270_X279",
  "X12_271_X279",
  "X12_275_X210",
  "X12_275_X211",
  "X12_276_X212",
  "X12_277_X212",
  "X12_277_X214",
  "X12_277_X364",
  "X12_278_X217",
  "X12_820_X218",
  "X12_820_X306",
  "X12_824_X186",
  "X12_834_X220",
  "X12_834_X307",
  "X12_834_X318",
  "X12_835_X221",
  "X12_837_X222",
  "X12_837_X223",
  "X12_837_X224",
  "X12_837_X291",
  "X12_837_X292",
  "X12_837_X298",
  "X12_999_X231",
]).annotate({ identifier: "X12TransactionSet" });

const X12Version = Schema.Literals([
  "VERSION_4010",
  "VERSION_4030",
  "VERSION_4050",
  "VERSION_4060",
  "VERSION_5010",
  "VERSION_5010_HIPAA",
]).annotate({ identifier: "X12Version" });

const X12Details = Schema.Struct({
  TransactionSet: Schema.optionalKey(X12TransactionSet),
  Version: Schema.optionalKey(X12Version),
}).annotate({ identifier: "X12Details" });

const EdiType = Schema.Union(
  [Schema.Struct({ X12Details: X12Details }).annotate({ title: "X12Details" })],
  { mode: "oneOf" },
).annotate({ identifier: "EdiType" });

const FileFormat = Schema.Literals(["XML", "JSON", "NOT_USED"]).annotate({
  identifier: "FileFormat",
});

const FromFormat = Schema.Literal("X12").annotate({ identifier: "FromFormat" });

const FormatOptions = Schema.Union(
  [Schema.Struct({ X12: X12Details }).annotate({ title: "X12" })],
  { mode: "oneOf" },
).annotate({ identifier: "FormatOptions" });

const X12SplitBy = Schema.Literals(["NONE", "TRANSACTION"]).annotate({
  identifier: "X12SplitBy",
});

const X12SplitOptions = Schema.Struct({
  SplitBy: Schema.optionalKey(X12SplitBy),
}).annotate({ identifier: "X12SplitOptions" });

const X12CodeListValidationRule = Schema.Struct({
  ElementId: Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(4),
    resourcePattern_1,
  ),
  CodesToAdd: Schema.optionalKey(Schema.Array(Schema.String)),
  CodesToRemove: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "X12CodeListValidationRule" });

const X12ElementLengthValidationRule = Schema.Struct({
  ElementId: Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(4),
    resourcePattern_1,
  ),
  MaxLength: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000000),
  ),
  MinLength: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000000),
  ),
}).annotate({ identifier: "X12ElementLengthValidationRule" });

const ElementRequirement = Schema.Literals(["OPTIONAL", "MANDATORY"]).annotate({
  identifier: "ElementRequirement",
});

const X12ElementRequirementValidationRule = Schema.Struct({
  ElementPosition: Schema.String.check(resourcePattern_2),
  Requirement: ElementRequirement,
}).annotate({ identifier: "X12ElementRequirementValidationRule" });

const X12ValidationRule = Schema.Union(
  [
    Schema.Struct({
      CodeListValidationRule: X12CodeListValidationRule,
    }).annotate({ title: "CodeListValidationRule" }),
    Schema.Struct({
      ElementLengthValidationRule: X12ElementLengthValidationRule,
    }).annotate({ title: "ElementLengthValidationRule" }),
    Schema.Struct({
      ElementRequirementValidationRule: X12ElementRequirementValidationRule,
    }).annotate({ title: "ElementRequirementValidationRule" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "X12ValidationRule" });

const X12ValidationOptions = Schema.Struct({
  ValidationRules: Schema.optionalKey(Schema.Array(X12ValidationRule)),
}).annotate({ identifier: "X12ValidationOptions" });

const X12AdvancedOptions = Schema.Struct({
  SplitOptions: Schema.optionalKey(X12SplitOptions),
  ValidationOptions: Schema.optionalKey(X12ValidationOptions),
}).annotate({ identifier: "X12AdvancedOptions" });

const AdvancedOptions = Schema.Struct({
  X12: Schema.optionalKey(X12AdvancedOptions),
}).annotate({ identifier: "AdvancedOptions" });

const InputConversion = Schema.Struct({
  FromFormat: FromFormat,
  FormatOptions: Schema.optionalKey(FormatOptions),
  AdvancedOptions: Schema.optionalKey(AdvancedOptions),
}).annotate({ identifier: "InputConversion" });

const MappingTemplateLanguage = Schema.Literals(["XSLT", "JSONATA"]).annotate({
  identifier: "MappingTemplateLanguage",
});

const Mapping = Schema.Struct({
  TemplateLanguage: MappingTemplateLanguage,
  Template: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(350000)),
  ),
}).annotate({ identifier: "Mapping" });

const ToFormat = Schema.Literal("X12").annotate({ identifier: "ToFormat" });

const OutputConversion = Schema.Struct({
  ToFormat: ToFormat,
  FormatOptions: Schema.optionalKey(FormatOptions),
  AdvancedOptions: Schema.optionalKey(AdvancedOptions),
}).annotate({ identifier: "OutputConversion" });

const SampleDocumentKeys = Schema.Struct({
  Input: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
  Output: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(1024))),
}).annotate({ identifier: "SampleDocumentKeys" });

const SampleDocuments = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
  ),
  Keys: Schema.Array(SampleDocumentKeys),
}).annotate({ identifier: "SampleDocuments" });

const TransformerStatus = Schema.Literals(["active", "inactive"]).annotate({
  identifier: "TransformerStatus",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  EdiType: Schema.optionalKey(EdiType),
  FileFormat: Schema.optionalKey(FileFormat),
  InputConversion: Schema.optionalKey(InputConversion),
  Mapping: Schema.optionalKey(Mapping),
  MappingTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This shape is deprecated: This is a legacy trait. Please use input-conversion or output-conversion.",
    }).check(Schema.isMaxCodePoints(350000)),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(254),
    resourcePattern_3,
  ),
  OutputConversion: Schema.optionalKey(OutputConversion),
  SampleDocument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This shape is deprecated: This is a legacy trait. Please use input-conversion or output-conversion.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  SampleDocuments: Schema.optionalKey(SampleDocuments),
  Status: TransformerStatus,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSTransformerProps = typeof AWSTransformerPropsSchema.Type;

export const AWSTransformerResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "b2bi",
    resource: "transformer",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/TransformerId"],
  },
);

export const AWSTransformerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransformerResourceSchema,
);

export type AWSTransformerOutputs = typeof AWSTransformerOutputsSchema.Type;

export const AWSTransformerOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  TransformerArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  TransformerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
});

export type AWSTransformerRequest = typeof AWSTransformerRequestSchema.Type;

export const AWSTransformerRequestSchema = ResourceInputProperties;

/**
 * The AWSTransformerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransformerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("b2bi"),
  resource: Schema.tag("transformer"),
});

/**
 * The AWSTransformerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransformerResource<
  Props = AWSTransformerProps,
> extends ResourceDeclaration<
  typeof AWSTransformerResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSTransformerOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSTransformerOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The TransformerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransformerArn() {
    return this.readOutput(
      "TransformerArn",
      Schema.requiredKey(AWSTransformerOutputsSchema.fields.TransformerArn),
    );
  }
  /**
   * The TransformerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransformerId() {
    return this.readOutput(
      "TransformerId",
      Schema.requiredKey(AWSTransformerOutputsSchema.fields.TransformerId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTransformerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTransformerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTransformerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransformerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransformerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransformerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransformerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransformerResource(fields);
}

/**
 * The AWSTransformer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransformer = Effect.fn("AWSTransformer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransformerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTransformerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransformerResourceTypeSchema,
    {
      propsSchema: AWSTransformerPropsSchema,
      requestSchema: AWSTransformerRequestSchema,
      outputsSchema: AWSTransformerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransformerResource = createAWSTransformerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
