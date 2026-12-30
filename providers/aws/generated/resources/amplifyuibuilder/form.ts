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
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const FormButtonsPosition = Schema.Literals([
  "top",
  "bottom",
  "top_and_bottom",
]).annotate({ identifier: "FormButtonsPosition" });

const FixedPosition = Schema.Literal("first").annotate({
  identifier: "FixedPosition",
});

const FieldPosition = Schema.Union(
  [
    Schema.Struct({ Fixed: FixedPosition }).annotate({ title: "Fixed" }),
    Schema.Struct({ RightOf: Schema.String }).annotate({ title: "RightOf" }),
    Schema.Struct({ Below: Schema.String }).annotate({ title: "Below" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FieldPosition" });

const FormButton = Schema.Struct({
  Excluded: Schema.optionalKey(Schema.Boolean),
  Children: Schema.optionalKey(Schema.String),
  Position: Schema.optionalKey(FieldPosition),
}).annotate({ identifier: "FormButton" });

const FormCTA = Schema.Struct({
  Position: Schema.optionalKey(FormButtonsPosition),
  Clear: Schema.optionalKey(FormButton),
  Cancel: Schema.optionalKey(FormButton),
  Submit: Schema.optionalKey(FormButton),
}).annotate({ identifier: "FormCTA" });

const FormDataSourceType = Schema.Literals(["DataStore", "Custom"]).annotate({
  identifier: "FormDataSourceType",
});

const FormDataTypeConfig = Schema.Struct({
  DataSourceType: FormDataSourceType,
  DataTypeName: Schema.String,
}).annotate({ identifier: "FormDataTypeConfig" });

const FormInputValuePropertyBindingProperties = Schema.Struct({
  Property: Schema.String,
  Field: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FormInputValuePropertyBindingProperties" });

const FormInputValueProperty = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  BindingProperties: Schema.optionalKey(
    FormInputValuePropertyBindingProperties,
  ),
  Concat: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<FormInputValueProperty> => FormInputValueProperty,
      ),
    ),
  ),
}).annotate({ identifier: "FormInputValueProperty" });

const ValueMapping = Schema.Struct({
  DisplayValue: Schema.optionalKey(FormInputValueProperty),
  Value: FormInputValueProperty,
}).annotate({ identifier: "ValueMapping" });

const FormInputBindingPropertiesValueProperties = Schema.Struct({
  Model: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FormInputBindingPropertiesValueProperties" });

const FormInputBindingPropertiesValue = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  BindingProperties: Schema.optionalKey(
    FormInputBindingPropertiesValueProperties,
  ),
}).annotate({ identifier: "FormInputBindingPropertiesValue" });

const FormInputBindingProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  FormInputBindingPropertiesValue,
).annotate({ identifier: "FormInputBindingProperties" });

const ValueMappings = Schema.Struct({
  Values: Schema.Array(ValueMapping),
  BindingProperties: Schema.optionalKey(FormInputBindingProperties),
}).annotate({ identifier: "ValueMappings" });

const StorageAccessLevel = Schema.Literals([
  "public",
  "protected",
  "private",
]).annotate({ identifier: "StorageAccessLevel" });

const FileUploaderFieldConfig = Schema.Struct({
  AccessLevel: StorageAccessLevel,
  AcceptedFileTypes: Schema.Array(Schema.String),
  ShowThumbnails: Schema.optionalKey(Schema.Boolean),
  IsResumable: Schema.optionalKey(Schema.Boolean),
  MaxFileCount: Schema.optionalKey(Schema.Finite),
  MaxSize: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "FileUploaderFieldConfig" });

const FieldInputConfig = Schema.Struct({
  Type: Schema.String,
  Required: Schema.optionalKey(Schema.Boolean),
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  Placeholder: Schema.optionalKey(Schema.String),
  DefaultValue: Schema.optionalKey(Schema.String),
  DescriptiveText: Schema.optionalKey(Schema.String),
  DefaultChecked: Schema.optionalKey(Schema.Boolean),
  DefaultCountryCode: Schema.optionalKey(Schema.String),
  ValueMappings: Schema.optionalKey(ValueMappings),
  Name: Schema.optionalKey(Schema.String),
  MinValue: Schema.optionalKey(Schema.Finite),
  MaxValue: Schema.optionalKey(Schema.Finite),
  Step: Schema.optionalKey(Schema.Finite),
  Value: Schema.optionalKey(Schema.String),
  IsArray: Schema.optionalKey(Schema.Boolean),
  FileUploaderConfig: Schema.optionalKey(FileUploaderFieldConfig),
}).annotate({ identifier: "FieldInputConfig" });

const FieldValidationConfiguration = Schema.Struct({
  Type: Schema.String,
  StrValues: Schema.optionalKey(Schema.Array(Schema.String)),
  NumValues: Schema.optionalKey(Schema.Array(Schema.Finite)),
  ValidationMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FieldValidationConfiguration" });

const FieldConfig = Schema.Struct({
  Label: Schema.optionalKey(Schema.String),
  Position: Schema.optionalKey(FieldPosition),
  Excluded: Schema.optionalKey(Schema.Boolean),
  InputType: Schema.optionalKey(FieldInputConfig),
  Validations: Schema.optionalKey(Schema.Array(FieldValidationConfiguration)),
}).annotate({ identifier: "FieldConfig" });

const FieldsMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  FieldConfig,
).annotate({ identifier: "FieldsMap" });

const FormActionType = Schema.Literals(["create", "update"]).annotate({
  identifier: "FormActionType",
});

const LabelDecorator = Schema.Literals([
  "required",
  "optional",
  "none",
]).annotate({ identifier: "LabelDecorator" });

const SectionalElement = Schema.Struct({
  Type: Schema.String,
  Position: Schema.optionalKey(FieldPosition),
  Text: Schema.optionalKey(Schema.String),
  Level: Schema.optionalKey(Schema.Finite),
  Orientation: Schema.optionalKey(Schema.String),
  Excluded: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SectionalElement" });

const SectionalElementMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  SectionalElement,
).annotate({ identifier: "SectionalElementMap" });

const FormStyleConfig = Schema.Union(
  [
    Schema.Struct({ TokenReference: Schema.String }).annotate({
      title: "TokenReference",
    }),
    Schema.Struct({ Value: Schema.String }).annotate({ title: "Value" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FormStyleConfig" });

const FormStyle = Schema.Struct({
  HorizontalGap: Schema.optionalKey(FormStyleConfig),
  VerticalGap: Schema.optionalKey(FormStyleConfig),
  OuterPadding: Schema.optionalKey(FormStyleConfig),
}).annotate({ identifier: "FormStyle" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "Tags" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({ identifier: "Tags_1" });

export type AWSFormProps = typeof AWSFormPropsSchema.Type;

export const AWSFormResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplifyuibuilder",
  resource: "form",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AppId"], ["EnvironmentName"]],
  },
  primaryIdentifier: [
    "/properties/AppId",
    "/properties/EnvironmentName",
    "/properties/Id",
  ],
});

export const AWSFormPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.optionalKey(Schema.String),
    Cta: Schema.optionalKey(FormCTA),
    DataType: Schema.optionalKey(FormDataTypeConfig),
    EnvironmentName: Schema.optionalKey(Schema.String),
    Fields: Schema.optionalKey(FieldsMap),
    FormActionType: Schema.optionalKey(FormActionType),
    LabelDecorator: Schema.optionalKey(LabelDecorator),
    Name: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    SchemaVersion: Schema.optionalKey(Schema.String),
    SectionalElements: Schema.optionalKey(SectionalElementMap),
    Style: Schema.optionalKey(FormStyle),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSFormResourceSchema,
);

export type AWSFormOutputs = typeof AWSFormOutputsSchema.Type;

export const AWSFormOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  AppId: Schema.optionalKey(Schema.String),
  EnvironmentName: Schema.optionalKey(Schema.String),
});

export type AWSFormRequest = typeof AWSFormRequestSchema.Type;

export const AWSFormRequestSchema = Schema.Struct({
  AppId: Schema.optionalKey(Schema.String),
  Cta: Schema.optionalKey(FormCTA),
  DataType: Schema.optionalKey(FormDataTypeConfig),
  EnvironmentName: Schema.optionalKey(Schema.String),
  Fields: Schema.optionalKey(FieldsMap),
  FormActionType: Schema.optionalKey(FormActionType),
  LabelDecorator: Schema.optionalKey(LabelDecorator),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  SchemaVersion: Schema.optionalKey(Schema.String),
  SectionalElements: Schema.optionalKey(SectionalElementMap),
  Style: Schema.optionalKey(FormStyle),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSFormResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFormResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplifyuibuilder"),
  resource: Schema.tag("form"),
});

/**
 * The AWSFormResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFormResource<Props = AWSFormProps> extends ResourceDeclaration<
  typeof AWSFormResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFormOutputsSchema.fields.Id),
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput(
      "AppId",
      Schema.requiredKey(AWSFormOutputsSchema.fields.AppId),
    );
  }
  /**
   * The EnvironmentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentName() {
    return this.readOutput(
      "EnvironmentName",
      Schema.requiredKey(AWSFormOutputsSchema.fields.EnvironmentName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFormOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFormOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFormDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFormDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFormResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFormResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFormResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFormResource(fields);
}

/**
 * The AWSForm function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSForm = Effect.fn("AWSForm")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFormProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFormPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFormResourceTypeSchema, {
    propsSchema: AWSFormPropsSchema,
    requestSchema: AWSFormRequestSchema,
    outputsSchema: AWSFormOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFormResource = createAWSFormDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type FormButtonsPosition = "top" | "bottom" | "top_and_bottom";

type FixedPosition = "first";

type FieldPosition =
  | {
      readonly Fixed: FixedPosition;
    }
  | {
      readonly RightOf: string;
    }
  | {
      readonly Below: string;
    };

type FormButton = {
  readonly Excluded?: boolean;
  readonly Children?: string;
  readonly Position?: FieldPosition;
};

type FormCTA = {
  readonly Position?: FormButtonsPosition;
  readonly Clear?: FormButton;
  readonly Cancel?: FormButton;
  readonly Submit?: FormButton;
};

type FormDataSourceType = "DataStore" | "Custom";

type FormDataTypeConfig = {
  readonly DataSourceType: FormDataSourceType;
  readonly DataTypeName: string;
};

type FormInputValuePropertyBindingProperties = {
  readonly Property: string;
  readonly Field?: string;
};

type FormInputValueProperty = {
  readonly Value?: string;
  readonly BindingProperties?: FormInputValuePropertyBindingProperties;
  readonly Concat?: globalThis.ReadonlyArray<FormInputValueProperty>;
};

type ValueMapping = {
  readonly DisplayValue?: FormInputValueProperty;
  readonly Value: FormInputValueProperty;
};

type FormInputBindingPropertiesValueProperties = {
  readonly Model?: string;
};

type FormInputBindingPropertiesValue = {
  readonly Type?: string;
  readonly BindingProperties?: FormInputBindingPropertiesValueProperties;
};

type FormInputBindingProperties = {
  readonly [x: string]: FormInputBindingPropertiesValue;
};

type ValueMappings = {
  readonly Values: globalThis.ReadonlyArray<ValueMapping>;
  readonly BindingProperties?: FormInputBindingProperties;
};

type StorageAccessLevel = "public" | "protected" | "private";

type FileUploaderFieldConfig = {
  readonly AccessLevel: StorageAccessLevel;
  readonly AcceptedFileTypes: globalThis.ReadonlyArray<string>;
  readonly ShowThumbnails?: boolean;
  readonly IsResumable?: boolean;
  readonly MaxFileCount?: number;
  readonly MaxSize?: number;
};

type FieldInputConfig = {
  readonly Type: string;
  readonly Required?: boolean;
  readonly ReadOnly?: boolean;
  readonly Placeholder?: string;
  readonly DefaultValue?: string;
  readonly DescriptiveText?: string;
  readonly DefaultChecked?: boolean;
  readonly DefaultCountryCode?: string;
  readonly ValueMappings?: ValueMappings;
  readonly Name?: string;
  readonly MinValue?: number;
  readonly MaxValue?: number;
  readonly Step?: number;
  readonly Value?: string;
  readonly IsArray?: boolean;
  readonly FileUploaderConfig?: FileUploaderFieldConfig;
};

type FieldValidationConfiguration = {
  readonly Type: string;
  readonly StrValues?: globalThis.ReadonlyArray<string>;
  readonly NumValues?: globalThis.ReadonlyArray<number>;
  readonly ValidationMessage?: string;
};

type FieldConfig = {
  readonly Label?: string;
  readonly Position?: FieldPosition;
  readonly Excluded?: boolean;
  readonly InputType?: FieldInputConfig;
  readonly Validations?: globalThis.ReadonlyArray<FieldValidationConfiguration>;
};

type FieldsMap = {
  readonly [x: string]: FieldConfig;
};

type FormActionType = "create" | "update";

type LabelDecorator = "required" | "optional" | "none";

type SectionalElement = {
  readonly Type: string;
  readonly Position?: FieldPosition;
  readonly Text?: string;
  readonly Level?: number;
  readonly Orientation?: string;
  readonly Excluded?: boolean;
};

type SectionalElementMap = {
  readonly [x: string]: SectionalElement;
};

type FormStyleConfig =
  | {
      readonly TokenReference: string;
    }
  | {
      readonly Value: string;
    };

type FormStyle = {
  readonly HorizontalGap?: FormStyleConfig;
  readonly VerticalGap?: FormStyleConfig;
  readonly OuterPadding?: FormStyleConfig;
};

type Tags = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type Tags_1 = {
  readonly [x: string]: string;
};
