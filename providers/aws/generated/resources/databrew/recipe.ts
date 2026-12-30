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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9]{1,128}$", "u"),
);

const S3Location = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.optionalKey(Schema.String),
}).annotate({ description: "Input location", identifier: "S3Location" });

const DataCatalogInputDefinition = Schema.Struct({
  CatalogId: Schema.optionalKey(
    Schema.String.annotate({ description: "Catalog id" }),
  ),
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({ description: "Database name" }),
  ),
  TableName: Schema.optionalKey(
    Schema.String.annotate({ description: "Table name" }),
  ),
  TempDirectory: Schema.optionalKey(S3Location),
}).annotate({ identifier: "DataCatalogInputDefinition" });

const SecondaryInput = Schema.Union(
  [
    Schema.Struct({
      S3InputDefinition: S3Location,
      DataCatalogInputDefinition: Schema.optionalKey(
        DataCatalogInputDefinition,
      ),
    }).annotate({ description: "Secondary input" }),
    Schema.Struct({
      S3InputDefinition: Schema.optionalKey(S3Location),
      DataCatalogInputDefinition: DataCatalogInputDefinition,
    }).annotate({ description: "Secondary input" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SecondaryInput" });

const RecipeParameters = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Struct({
    AggregateFunction: Schema.optionalKey(Schema.String),
    Base: Schema.optionalKey(Schema.String),
    CaseStatement: Schema.optionalKey(Schema.String),
    CategoryMap: Schema.optionalKey(Schema.String),
    CharsToRemove: Schema.optionalKey(Schema.String),
    CollapseConsecutiveWhitespace: Schema.optionalKey(Schema.String),
    ColumnDataType: Schema.optionalKey(Schema.String),
    ColumnRange: Schema.optionalKey(Schema.String),
    Count: Schema.optionalKey(Schema.String),
    CustomCharacters: Schema.optionalKey(Schema.String),
    CustomStopWords: Schema.optionalKey(Schema.String),
    CustomValue: Schema.optionalKey(Schema.String),
    DatasetsColumns: Schema.optionalKey(Schema.String),
    DateAddValue: Schema.optionalKey(Schema.String),
    DateTimeFormat: Schema.optionalKey(Schema.String),
    DateTimeParameters: Schema.optionalKey(Schema.String),
    DeleteOtherRows: Schema.optionalKey(Schema.String),
    Delimiter: Schema.optionalKey(Schema.String),
    EndPattern: Schema.optionalKey(Schema.String),
    EndPosition: Schema.optionalKey(Schema.String),
    EndValue: Schema.optionalKey(Schema.String),
    ExpandContractions: Schema.optionalKey(Schema.String),
    Exponent: Schema.optionalKey(Schema.String),
    FalseString: Schema.optionalKey(Schema.String),
    GroupByAggFunctionOptions: Schema.optionalKey(Schema.String),
    GroupByColumns: Schema.optionalKey(Schema.String),
    HiddenColumns: Schema.optionalKey(Schema.String),
    IgnoreCase: Schema.optionalKey(Schema.String),
    IncludeInSplit: Schema.optionalKey(Schema.String),
    Interval: Schema.optionalKey(Schema.String),
    IsText: Schema.optionalKey(Schema.String),
    JoinKeys: Schema.optionalKey(Schema.String),
    JoinType: Schema.optionalKey(Schema.String),
    LeftColumns: Schema.optionalKey(Schema.String),
    Limit: Schema.optionalKey(Schema.String),
    LowerBound: Schema.optionalKey(Schema.String),
    MapType: Schema.optionalKey(Schema.String),
    ModeType: Schema.optionalKey(Schema.String),
    MultiLine: Schema.optionalKey(Schema.Boolean),
    NumRows: Schema.optionalKey(Schema.String),
    NumRowsAfter: Schema.optionalKey(Schema.String),
    NumRowsBefore: Schema.optionalKey(Schema.String),
    OrderByColumn: Schema.optionalKey(Schema.String),
    OrderByColumns: Schema.optionalKey(Schema.String),
    Other: Schema.optionalKey(Schema.String),
    Pattern: Schema.optionalKey(Schema.String),
    PatternOption1: Schema.optionalKey(Schema.String),
    PatternOption2: Schema.optionalKey(Schema.String),
    PatternOptions: Schema.optionalKey(Schema.String),
    Period: Schema.optionalKey(Schema.String),
    Position: Schema.optionalKey(Schema.String),
    RemoveAllPunctuation: Schema.optionalKey(Schema.String),
    RemoveAllQuotes: Schema.optionalKey(Schema.String),
    RemoveAllWhitespace: Schema.optionalKey(Schema.String),
    RemoveCustomCharacters: Schema.optionalKey(Schema.String),
    RemoveCustomValue: Schema.optionalKey(Schema.String),
    RemoveLeadingAndTrailingPunctuation: Schema.optionalKey(Schema.String),
    RemoveLeadingAndTrailingQuotes: Schema.optionalKey(Schema.String),
    RemoveLeadingAndTrailingWhitespace: Schema.optionalKey(Schema.String),
    RemoveLetters: Schema.optionalKey(Schema.String),
    RemoveNumbers: Schema.optionalKey(Schema.String),
    RemoveSourceColumn: Schema.optionalKey(Schema.String),
    RemoveSpecialCharacters: Schema.optionalKey(Schema.String),
    RightColumns: Schema.optionalKey(Schema.String),
    SampleSize: Schema.optionalKey(Schema.String),
    SampleType: Schema.optionalKey(Schema.String),
    SecondInput: Schema.optionalKey(Schema.String),
    SecondaryInputs: Schema.optionalKey(Schema.Array(SecondaryInput)),
    SourceColumn: Schema.optionalKey(Schema.String),
    SourceColumn1: Schema.optionalKey(Schema.String),
    SourceColumn2: Schema.optionalKey(Schema.String),
    SourceColumns: Schema.optionalKey(Schema.String),
    StartColumnIndex: Schema.optionalKey(Schema.String),
    StartPattern: Schema.optionalKey(Schema.String),
    StartPosition: Schema.optionalKey(Schema.String),
    StartValue: Schema.optionalKey(Schema.String),
    StemmingMode: Schema.optionalKey(Schema.String),
    StepCount: Schema.optionalKey(Schema.String),
    StepIndex: Schema.optionalKey(Schema.String),
    StopWordsMode: Schema.optionalKey(Schema.String),
    Strategy: Schema.optionalKey(Schema.String),
    SheetNames: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(1),
      ),
    ),
    SheetIndexes: Schema.optionalKey(
      Schema.Array(Schema.Int).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(1),
      ),
    ),
    TargetColumn: Schema.optionalKey(Schema.String),
    TargetColumnNames: Schema.optionalKey(Schema.String),
    TargetDateFormat: Schema.optionalKey(Schema.String),
    TargetIndex: Schema.optionalKey(Schema.String),
    TimeZone: Schema.optionalKey(Schema.String),
    TokenizerPattern: Schema.optionalKey(Schema.String),
    TrueString: Schema.optionalKey(Schema.String),
    UdfLang: Schema.optionalKey(Schema.String),
    Units: Schema.optionalKey(Schema.String),
    UnpivotColumn: Schema.optionalKey(Schema.String),
    UpperBound: Schema.optionalKey(Schema.String),
    UseNewDataFrame: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
    Value1: Schema.optionalKey(Schema.String),
    Value2: Schema.optionalKey(Schema.String),
    ValueColumn: Schema.optionalKey(Schema.String),
    ViewFrame: Schema.optionalKey(Schema.String),
    Input: Schema.optionalKey(
      Schema.Union(
        [
          Schema.Struct({
            S3InputDefinition: S3Location,
            DataCatalogInputDefinition: Schema.optionalKey(
              DataCatalogInputDefinition,
            ),
          }).annotate({ description: "Input" }),
          Schema.Struct({
            S3InputDefinition: Schema.optionalKey(S3Location),
            DataCatalogInputDefinition: DataCatalogInputDefinition,
          }).annotate({ description: "Input" }),
        ],
        { mode: "oneOf" },
      ),
    ),
  }),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]).annotate({ identifier: "RecipeParameters" });

const ParameterMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "ParameterMap" });

const Action = Schema.Struct({
  Operation: Schema.String.annotate({ description: "Step action operation" }),
  Parameters: Schema.optionalKey(
    Schema.Union([RecipeParameters, ParameterMap]),
  ),
}).annotate({ identifier: "Action" });

const ConditionExpression = Schema.Struct({
  Condition: Schema.String.annotate({
    description: "Input condition to be applied to the target column",
  }),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "Value of the condition" }),
  ),
  TargetColumn: Schema.String.annotate({
    description: "Name of the target column",
  }),
}).annotate({
  description: "Condition expressions applied to the step action",
  identifier: "ConditionExpression",
});

const ResourceInputItems = Schema.Array(ConditionExpression).annotate({
  description: "Condition expressions applied to the step action",
});

const RecipeStep = Schema.Struct({
  Action: Action,
  ConditionExpressions: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "RecipeStep" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag);

const ParameterMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({ identifier: "ParameterMap_1" });

const Action_1 = Schema.Struct({
  Operation: Schema.String.annotate({ description: "Step action operation" }),
  Parameters: Schema.optionalKey(
    Schema.Union([RecipeParameters, ParameterMap_1]),
  ),
}).annotate({ identifier: "Action_1" });

const RecipeStep_1 = Schema.Struct({
  Action: Action_1,
  ConditionExpressions: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "RecipeStep_1" });

export type AWSRecipeProps = typeof AWSRecipePropsSchema.Type;

export const AWSRecipeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "databrew",
  resource: "recipe",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSRecipePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the recipe",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    Name: Schema.String.annotate({ description: "Recipe name" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
    ),
    Steps: Schema.Array(RecipeStep),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSRecipeResourceSchema,
);

export type AWSRecipeOutputs = typeof AWSRecipeOutputsSchema.Type;

export const AWSRecipeOutputsSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Recipe name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
});

export type AWSRecipeRequest = typeof AWSRecipeRequestSchema.Type;

export const AWSRecipeRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the recipe" }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  Name: Schema.String.annotate({ description: "Recipe name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Steps: Schema.Array(RecipeStep_1),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSRecipeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRecipeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("databrew"),
  resource: Schema.tag("recipe"),
});

/**
 * The AWSRecipeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRecipeResource<
  Props = AWSRecipeProps,
> extends ResourceDeclaration<typeof AWSRecipeResourceTypeSchema.Type, Props> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSRecipeOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRecipeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRecipeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRecipeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRecipeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRecipeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecipeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRecipeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRecipeResource(fields);
}

/**
 * The AWSRecipe function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRecipe = Effect.fn("AWSRecipe")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRecipeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRecipePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRecipeResourceTypeSchema,
    {
      propsSchema: AWSRecipePropsSchema,
      requestSchema: AWSRecipeRequestSchema,
      outputsSchema: AWSRecipeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRecipeResource = createAWSRecipeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
