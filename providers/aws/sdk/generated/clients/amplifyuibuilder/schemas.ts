// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d[a-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^boolean|string|number$", "u")),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidParameterException = InternalServerException;

export type InvalidParameterException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceConflictException = InternalServerException;

export type ResourceConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
  }),
);

export type DeleteComponentRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const DeleteFormRequest = DeleteComponentRequest;

export type DeleteFormRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const DeleteThemeRequest = DeleteComponentRequest;

export type DeleteThemeRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const ExchangeCodeForTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessToken: Schema_String.annotate({ format: "password" }),
      expiresIn: Schema_Number.check(Schema_isFinite()),
      refreshToken: Schema_String.annotate({ format: "password" }),
    }),
  );

export type ExchangeCodeForTokenResponseContent = {
  readonly accessToken: typeof Schema_String.Type;
  readonly expiresIn: typeof Schema_Number.Type;
  readonly refreshToken: typeof Schema_String.Type;
};

export const ExportComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ExportComponentsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ExportFormsRequest = ExportComponentsRequest;

export type ExportFormsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ExportThemesRequest = ExportComponentsRequest;

export type ExportThemesRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetCodegenJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern,
    ),
    environmentName: Schema_String,
    id: Schema_String,
  }),
);

export type GetCodegenJobRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const ThrottlingException = InternalServerException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetComponentRequest = DeleteComponentRequest;

export type GetComponentRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const GetFormRequest = DeleteComponentRequest;

export type GetFormRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const GetMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
  }),
);

export type GetMetadataRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
};

export const UnauthorizedException = InternalServerException;

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetThemeRequest = DeleteComponentRequest;

export type GetThemeRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const ListCodegenJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern,
    ),
    environmentName: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
  }),
);

export type ListCodegenJobsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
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
  }),
);

export type ListComponentsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListFormsRequest = ListComponentsRequest;

export type ListFormsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListThemesRequest = ListComponentsRequest;

export type ListThemesRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const RefreshTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessToken: Schema_String.annotate({ format: "password" }),
      expiresIn: Schema_Number.check(Schema_isFinite()),
    }),
);

export type RefreshTokenResponseContent = {
  readonly accessToken: typeof Schema_String.Type;
  readonly expiresIn: typeof Schema_Number.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const FormActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FormActionType" }),
);

export type FormActionType = typeof Schema_String.Type;

export const LabelDecorator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LabelDecorator" }),
);

export type LabelDecorator = typeof Schema_String.Type;

export const TokenProviders = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TokenProviders" }),
);

export type TokenProviders = typeof Schema_String.Type;

export const ExchangeCodeForTokenRequestBody = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      code: Schema_String.annotate({ format: "password" }),
      redirectUri: Schema_String,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }).annotate({ identifier: "ExchangeCodeForTokenRequestBody" }),
);

export type ExchangeCodeForTokenRequestBody = {
  readonly code: typeof Schema_String.Type;
  readonly redirectUri: typeof Schema_String.Type;
  readonly clientId?: typeof Schema_String.Type;
};

export const CodegenFeatureFlags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isRelationshipSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    isNonModelSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "CodegenFeatureFlags" }),
);

export type CodegenFeatureFlags = {
  readonly isRelationshipSupported?: typeof Schema_Boolean.Type;
  readonly isNonModelSupported?: typeof Schema_Boolean.Type;
};

export const CodegenJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodegenJobStatus" }),
);

export type CodegenJobStatus = typeof Schema_String.Type;

export const CodegenJobAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    downloadUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CodegenJobAsset" }),
);

export type CodegenJobAsset = {
  readonly downloadUrl?: typeof Schema_String.Type;
};

export const CodegenDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    supportedVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isSemVer: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CodegenDependency" }),
);

export type CodegenDependency = {
  readonly name?: typeof Schema_String.Type;
  readonly supportedVersion?: typeof Schema_String.Type;
  readonly isSemVer?: typeof Schema_Boolean.Type;
  readonly reason?: typeof Schema_String.Type;
};

export const FeaturesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FeaturesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FeaturesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CodegenJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern,
    ),
    environmentName: Schema_String,
    id: Schema_String,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodegenJobSummary" }),
);

export type CodegenJobSummary = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
};

export const ComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    componentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "ComponentSummary" }),
);

export type ComponentSummary = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly componentType: typeof Schema_String.Type;
};

export const ThemeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "ThemeSummary" }),
);

export type ThemeSummary = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const PutMetadataFlagBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    newValue: Schema_String,
  }).annotate({ identifier: "PutMetadataFlagBody" }),
);

export type PutMetadataFlagBody = {
  readonly newValue: typeof Schema_String.Type;
};

export const RefreshTokenRequestBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    token: Schema_String.annotate({ format: "password" }),
    clientId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "RefreshTokenRequestBody" }),
);

export type RefreshTokenRequestBody = {
  readonly token: typeof Schema_String.Type;
  readonly clientId?: typeof Schema_String.Type;
};

export const ComponentVariantValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ComponentVariantValues",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentVariantValues = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ComponentOverridesValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ComponentOverridesValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentOverridesValue = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const FormStyleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        tokenReference: Schema_String,
      }).annotate({ title: "tokenReference" }),
      Schema_Struct({
        value: Schema_String,
      }).annotate({ title: "value" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FormStyleConfig" }),
);

export type FormStyleConfig =
  | {
      readonly tokenReference: typeof Schema_String.Type;
    }
  | {
      readonly value: typeof Schema_String.Type;
    };

export const FormDataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FormDataSourceType" }),
);

export type FormDataSourceType = typeof Schema_String.Type;

export const FormButtonsPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FormButtonsPosition" }),
);

export type FormButtonsPosition = typeof Schema_String.Type;

export const ThemeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    children: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_suspend((): Schema_Codec<ThemeValues> => ThemeValues),
        ),
      ),
    ),
  }).annotate({ identifier: "ThemeValue" }),
);

export type ThemeValue = {
  readonly value?: typeof Schema_String.Type;
  readonly children?: ReadonlyArray<ThemeValues>;
};

export const CodegenJobGenericDataSourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CodegenJobGenericDataSourceType" }),
);

export type CodegenJobGenericDataSourceType = typeof Schema_String.Type;

export const ComponentPropertyBindingProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      property: Schema_String,
      field: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ComponentPropertyBindingProperties" }),
  );

export type ComponentPropertyBindingProperties = {
  readonly property: typeof Schema_String.Type;
  readonly field?: typeof Schema_String.Type;
};

export const ComponentConditionProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    property: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    field: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operator: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    operand: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    // biome-ignore lint/suspicious/noThenProperty: The modeled field holds a schema, which is not callable.
    then: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<ComponentProperty> => ComponentProperty,
        ),
      ),
    ),
    else: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<ComponentProperty> => ComponentProperty,
        ),
      ),
    ),
    operandType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ComponentConditionProperty" }),
);

export type ComponentConditionProperty = {
  readonly property?: typeof Schema_String.Type;
  readonly field?: typeof Schema_String.Type;
  readonly operator?: typeof Schema_String.Type;
  readonly operand?: typeof Schema_String.Type;
  readonly then?: ComponentProperty;
  readonly else?: ComponentProperty;
  readonly operandType?: typeof Schema_String.Type;
};

export const Predicate: Schema_Codec<Predicate> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      or: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend((): Schema_Codec<Predicate> => Predicate),
          ),
        ),
      ),
      and: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend((): Schema_Codec<Predicate> => Predicate),
          ),
        ),
      ),
      field: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      operator: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      operand: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      operandType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }).annotate({ identifier: "Predicate" }),
  );

export type Predicate = {
  readonly or?: ReadonlyArray<Predicate>;
  readonly and?: ReadonlyArray<Predicate>;
  readonly field?: typeof Schema_String.Type;
  readonly operator?: typeof Schema_String.Type;
  readonly operand?: typeof Schema_String.Type;
  readonly operandType?: typeof Schema_String.Type;
};

export const FieldValidationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_String,
      strValues: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      numValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_Number.check(Schema_isFinite())),
        ),
      ),
      validationMessage: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "FieldValidationConfiguration" }),
);

export type FieldValidationConfiguration = {
  readonly type: typeof Schema_String.Type;
  readonly strValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly numValues?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly validationMessage?: typeof Schema_String.Type;
};

export const JSModule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JSModule" }),
);

export type JSModule = typeof Schema_String.Type;

export const JSTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JSTarget" }),
);

export type JSTarget = typeof Schema_String.Type;

export const JSScript = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JSScript" }),
);

export type JSScript = typeof Schema_String.Type;

export const ReactCodegenDependencies = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ReactCodegenDependencies",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReactCodegenDependencies = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CodegenGenericDataEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    values: Schema_Array(Schema_String),
  }).annotate({ identifier: "CodegenGenericDataEnum" }),
);

export type CodegenGenericDataEnum = {
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const FormBindingElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    element: Schema_String,
    property: Schema_String,
  }).annotate({ identifier: "FormBindingElement" }),
);

export type FormBindingElement = {
  readonly element: typeof Schema_String.Type;
  readonly property: typeof Schema_String.Type;
};

export const SortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortDirection" }),
);

export type SortDirection = typeof Schema_String.Type;

export const FixedPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FixedPosition" }),
);

export type FixedPosition = typeof Schema_String.Type;

export const GraphQLRenderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    typesFilePath: Schema_String,
    queriesFilePath: Schema_String,
    mutationsFilePath: Schema_String,
    subscriptionsFilePath: Schema_String,
    fragmentsFilePath: Schema_String,
  }).annotate({ identifier: "GraphQLRenderConfig" }),
);

export type GraphQLRenderConfig = {
  readonly typesFilePath: typeof Schema_String.Type;
  readonly queriesFilePath: typeof Schema_String.Type;
  readonly mutationsFilePath: typeof Schema_String.Type;
  readonly subscriptionsFilePath: typeof Schema_String.Type;
  readonly fragmentsFilePath: typeof Schema_String.Type;
};

export const DataStoreRenderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DataStoreRenderConfig" }),
);

export type DataStoreRenderConfig = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const NoApiRenderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoApiRenderConfig" }),
);

export type NoApiRenderConfig = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const StorageAccessLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StorageAccessLevel" }),
);

export type StorageAccessLevel = typeof Schema_String.Type;

export const CodegenGenericDataFieldDataType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CodegenGenericDataFieldDataType" }),
);

export type CodegenGenericDataFieldDataType = typeof Schema_String.Type;

export const FormInputValuePropertyBindingProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      property: Schema_String,
      field: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FormInputValuePropertyBindingProperties" }),
  );

export type FormInputValuePropertyBindingProperties = {
  readonly property: typeof Schema_String.Type;
  readonly field?: typeof Schema_String.Type;
};

export const FormInputBindingPropertiesValueProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FormInputBindingPropertiesValueProperties" }),
  );

export type FormInputBindingPropertiesValueProperties = {
  readonly model?: typeof Schema_String.Type;
};

export const GenericDataRelationshipType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "GenericDataRelationshipType" }),
);

export type GenericDataRelationshipType = typeof Schema_String.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Tags,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const ExchangeCodeForTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      provider: TokenProviders,
      request: ExchangeCodeForTokenRequestBody,
    }),
);

export type ExchangeCodeForTokenRequest = {
  readonly provider: TokenProviders;
  readonly request: ExchangeCodeForTokenRequestBody;
};

export const GetMetadataResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    features: FeaturesMap,
  }),
);

export type GetMetadataResponseContent = {
  readonly features: FeaturesMap;
};

export const ListCodegenJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entities: Schema_Array(CodegenJobSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCodegenJobsResponseContent = {
  readonly entities: ReadonlyArray<CodegenJobSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entities: Schema_Array(ComponentSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListComponentsResponseContent = {
  readonly entities: ReadonlyArray<ComponentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListThemesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entities: Schema_Array(ThemeSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThemesResponseContent = {
  readonly entities: ReadonlyArray<ThemeSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PutMetadataFlagRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    featureName: Schema_String,
    body: PutMetadataFlagBody,
  }),
);

export type PutMetadataFlagRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly featureName: typeof Schema_String.Type;
  readonly body: PutMetadataFlagBody;
};

export const RefreshTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: TokenProviders,
    refreshTokenBody: RefreshTokenRequestBody,
  }),
);

export type RefreshTokenRequest = {
  readonly provider: TokenProviders;
  readonly refreshTokenBody: RefreshTokenRequestBody;
};

export const ComponentOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentOverridesValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ComponentOverrides",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentOverrides = Readonly<
  Record<typeof Schema_String.Type, ComponentOverridesValue>
>;

export const FormStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    horizontalGap: Schema_optionalKey(optionalRestJsonMember(FormStyleConfig)),
    verticalGap: Schema_optionalKey(optionalRestJsonMember(FormStyleConfig)),
    outerPadding: Schema_optionalKey(optionalRestJsonMember(FormStyleConfig)),
  }).annotate({ identifier: "FormStyle" }),
);

export type FormStyle = {
  readonly horizontalGap?: FormStyleConfig;
  readonly verticalGap?: FormStyleConfig;
  readonly outerPadding?: FormStyleConfig;
};

export const FormDataTypeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataSourceType: FormDataSourceType,
    dataTypeName: Schema_String,
  }).annotate({ identifier: "FormDataTypeConfig" }),
);

export type FormDataTypeConfig = {
  readonly dataSourceType: FormDataSourceType;
  readonly dataTypeName: typeof Schema_String.Type;
};

export const ThemeValues: Schema_Codec<ThemeValues> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      value: Schema_optionalKey(optionalRestJsonMember(ThemeValue)),
    }).annotate({ identifier: "ThemeValues" }),
  );

export type ThemeValues = {
  readonly key?: typeof Schema_String.Type;
  readonly value?: ThemeValue;
};

export const ComponentBindingPropertiesValueProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      field: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      predicates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Predicate)),
      ),
      userAttribute: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bucket: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      defaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      slotName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ComponentBindingPropertiesValueProperties" }),
  );

export type ComponentBindingPropertiesValueProperties = {
  readonly model?: typeof Schema_String.Type;
  readonly field?: typeof Schema_String.Type;
  readonly predicates?: ReadonlyArray<Predicate>;
  readonly userAttribute?: typeof Schema_String.Type;
  readonly bucket?: typeof Schema_String.Type;
  readonly key?: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
  readonly slotName?: typeof Schema_String.Type;
};

export const CodegenGenericDataEnums = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CodegenGenericDataEnum).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CodegenGenericDataEnums",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CodegenGenericDataEnums = Readonly<
  Record<typeof Schema_String.Type, CodegenGenericDataEnum>
>;

export const FormBindings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FormBindingElement).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FormBindings",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormBindings = Readonly<
  Record<typeof Schema_String.Type, FormBindingElement>
>;

export const SortProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: Schema_String,
    direction: SortDirection,
  }).annotate({ identifier: "SortProperty" }),
);

export type SortProperty = {
  readonly field: typeof Schema_String.Type;
  readonly direction: SortDirection;
};

export const FieldPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fixed: FixedPosition,
      }).annotate({ title: "fixed" }),
      Schema_Struct({
        rightOf: Schema_String,
      }).annotate({ title: "rightOf" }),
      Schema_Struct({
        below: Schema_String,
      }).annotate({ title: "below" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FieldPosition" }),
);

export type FieldPosition =
  | {
      readonly fixed: FixedPosition;
    }
  | {
      readonly rightOf: typeof Schema_String.Type;
    }
  | {
      readonly below: typeof Schema_String.Type;
    };

export const ApiConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        graphQLConfig: GraphQLRenderConfig,
      }).annotate({ title: "graphQLConfig" }),
      Schema_Struct({
        dataStoreConfig: DataStoreRenderConfig,
      }).annotate({ title: "dataStoreConfig" }),
      Schema_Struct({
        noApiConfig: NoApiRenderConfig,
      }).annotate({ title: "noApiConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApiConfiguration" }),
);

export type ApiConfiguration =
  | {
      readonly graphQLConfig: GraphQLRenderConfig;
    }
  | {
      readonly dataStoreConfig: DataStoreRenderConfig;
    }
  | {
      readonly noApiConfig: NoApiRenderConfig;
    };

export const FileUploaderFieldConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessLevel: StorageAccessLevel,
    acceptedFileTypes: Schema_Array(Schema_String),
    showThumbnails: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    isResumable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    maxFileCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FileUploaderFieldConfig" }),
);

export type FileUploaderFieldConfig = {
  readonly accessLevel: StorageAccessLevel;
  readonly acceptedFileTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly showThumbnails?: typeof Schema_Boolean.Type;
  readonly isResumable?: typeof Schema_Boolean.Type;
  readonly maxFileCount?: typeof Schema_Number.Type;
  readonly maxSize?: typeof Schema_Number.Type;
};

export const FormInputValueProperty: Schema_Codec<FormInputValueProperty> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bindingProperties: Schema_optionalKey(
        optionalRestJsonMember(FormInputValuePropertyBindingProperties),
      ),
      concat: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<FormInputValueProperty> =>
                FormInputValueProperty,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "FormInputValueProperty" }),
  );

export type FormInputValueProperty = {
  readonly value?: typeof Schema_String.Type;
  readonly bindingProperties?: FormInputValuePropertyBindingProperties;
  readonly concat?: ReadonlyArray<FormInputValueProperty>;
};

export const FormInputBindingPropertiesValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bindingProperties: Schema_optionalKey(
        optionalRestJsonMember(FormInputBindingPropertiesValueProperties),
      ),
    }).annotate({ identifier: "FormInputBindingPropertiesValue" }),
);

export type FormInputBindingPropertiesValue = {
  readonly type?: typeof Schema_String.Type;
  readonly bindingProperties?: FormInputBindingPropertiesValueProperties;
};

export const CodegenGenericDataRelationshipType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: GenericDataRelationshipType,
      relatedModelName: Schema_String,
      relatedModelFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      canUnlinkAssociatedModel: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      relatedJoinFieldName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      relatedJoinTableName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      belongsToFieldOnRelatedModel: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      associatedFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      isHasManyIndex: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "CodegenGenericDataRelationshipType" }),
  );

export type CodegenGenericDataRelationshipType = {
  readonly type: GenericDataRelationshipType;
  readonly relatedModelName: typeof Schema_String.Type;
  readonly relatedModelFields?: ReadonlyArray<typeof Schema_String.Type>;
  readonly canUnlinkAssociatedModel?: typeof Schema_Boolean.Type;
  readonly relatedJoinFieldName?: typeof Schema_String.Type;
  readonly relatedJoinTableName?: typeof Schema_String.Type;
  readonly belongsToFieldOnRelatedModel?: typeof Schema_String.Type;
  readonly associatedFields?: ReadonlyArray<typeof Schema_String.Type>;
  readonly isHasManyIndex?: typeof Schema_Boolean.Type;
};

export const ComponentVariant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variantValues: Schema_optionalKey(
      optionalRestJsonMember(ComponentVariantValues),
    ),
    overrides: Schema_optionalKey(optionalRestJsonMember(ComponentOverrides)),
  }).annotate({ identifier: "ComponentVariant" }),
);

export type ComponentVariant = {
  readonly variantValues?: ComponentVariantValues;
  readonly overrides?: ComponentOverrides;
};

export const FormSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    dataType: FormDataTypeConfig,
    environmentName: Schema_String,
    formActionType: FormActionType,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "FormSummary" }),
);

export type FormSummary = {
  readonly appId: typeof Schema_String.Type;
  readonly dataType: FormDataTypeConfig;
  readonly environmentName: typeof Schema_String.Type;
  readonly formActionType: FormActionType;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const Theme1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    values: Schema_Array(ThemeValues),
    overrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThemeValues)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type Theme1 = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly values: ReadonlyArray<ThemeValues>;
  readonly overrides?: ReadonlyArray<ThemeValues>;
  readonly tags?: Tags;
};

export const CreateThemeData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    values: Schema_Array(ThemeValues),
    overrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThemeValues)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "CreateThemeData" }),
);

export type CreateThemeData = {
  readonly name: typeof Schema_String.Type;
  readonly values: ReadonlyArray<ThemeValues>;
  readonly overrides?: ReadonlyArray<ThemeValues>;
  readonly tags?: Tags;
};

export const Theme = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    values: Schema_Array(ThemeValues),
    overrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThemeValues)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "Theme" }),
);

export type Theme = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly values: ReadonlyArray<ThemeValues>;
  readonly overrides?: ReadonlyArray<ThemeValues>;
  readonly tags?: Tags;
};

export const UpdateThemeData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    values: Schema_Array(ThemeValues),
    overrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThemeValues)),
    ),
  }).annotate({ identifier: "UpdateThemeData" }),
);

export type UpdateThemeData = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly values: ReadonlyArray<ThemeValues>;
  readonly overrides?: ReadonlyArray<ThemeValues>;
};

export const ComponentBindingPropertiesValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bindingProperties: Schema_optionalKey(
        optionalRestJsonMember(ComponentBindingPropertiesValueProperties),
      ),
      defaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ComponentBindingPropertiesValue" }),
);

export type ComponentBindingPropertiesValue = {
  readonly type?: typeof Schema_String.Type;
  readonly bindingProperties?: ComponentBindingPropertiesValueProperties;
  readonly defaultValue?: typeof Schema_String.Type;
};

export const ComponentProperty: Schema_Codec<ComponentProperty> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bindingProperties: Schema_optionalKey(
        optionalRestJsonMember(ComponentPropertyBindingProperties),
      ),
      collectionBindingProperties: Schema_optionalKey(
        optionalRestJsonMember(ComponentPropertyBindingProperties),
      ),
      defaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bindings: Schema_optionalKey(optionalRestJsonMember(FormBindings)),
      event: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      userAttribute: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      concat: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend(
              (): Schema_Codec<ComponentProperty> => ComponentProperty,
            ),
          ),
        ),
      ),
      condition: Schema_optionalKey(
        optionalRestJsonMember(ComponentConditionProperty),
      ),
      configured: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      importedValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      componentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      property: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ComponentProperty" }),
  );

export type ComponentProperty = {
  readonly value?: typeof Schema_String.Type;
  readonly bindingProperties?: ComponentPropertyBindingProperties;
  readonly collectionBindingProperties?: ComponentPropertyBindingProperties;
  readonly defaultValue?: typeof Schema_String.Type;
  readonly model?: typeof Schema_String.Type;
  readonly bindings?: FormBindings;
  readonly event?: typeof Schema_String.Type;
  readonly userAttribute?: typeof Schema_String.Type;
  readonly concat?: ReadonlyArray<ComponentProperty>;
  readonly condition?: ComponentConditionProperty;
  readonly configured?: typeof Schema_Boolean.Type;
  readonly type?: typeof Schema_String.Type;
  readonly importedValue?: typeof Schema_String.Type;
  readonly componentName?: typeof Schema_String.Type;
  readonly property?: typeof Schema_String.Type;
};

export const ComponentDataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    model: Schema_String,
    sort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SortProperty)),
    ),
    predicate: Schema_optionalKey(optionalRestJsonMember(Predicate)),
    identifiers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ComponentDataConfiguration" }),
);

export type ComponentDataConfiguration = {
  readonly model: typeof Schema_String.Type;
  readonly sort?: ReadonlyArray<SortProperty>;
  readonly predicate?: Predicate;
  readonly identifiers?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SectionalElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_String,
    position: Schema_optionalKey(optionalRestJsonMember(FieldPosition)),
    text: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    level: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    orientation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SectionalElement" }),
);

export type SectionalElement = {
  readonly type: typeof Schema_String.Type;
  readonly position?: FieldPosition;
  readonly text?: typeof Schema_String.Type;
  readonly level?: typeof Schema_Number.Type;
  readonly orientation?: typeof Schema_String.Type;
  readonly excluded?: typeof Schema_Boolean.Type;
};

export const FormButton = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    children: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    position: Schema_optionalKey(optionalRestJsonMember(FieldPosition)),
  }).annotate({ identifier: "FormButton" }),
);

export type FormButton = {
  readonly excluded?: typeof Schema_Boolean.Type;
  readonly children?: typeof Schema_String.Type;
  readonly position?: FieldPosition;
};

export const ReactStartCodegenJobData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    module: Schema_optionalKey(optionalRestJsonMember(JSModule)),
    target: Schema_optionalKey(optionalRestJsonMember(JSTarget)),
    script: Schema_optionalKey(optionalRestJsonMember(JSScript)),
    renderTypeDeclarations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    inlineSourceMap: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    apiConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ApiConfiguration),
    ),
    dependencies: Schema_optionalKey(
      optionalRestJsonMember(ReactCodegenDependencies),
    ),
  }).annotate({ identifier: "ReactStartCodegenJobData" }),
);

export type ReactStartCodegenJobData = {
  readonly module?: JSModule;
  readonly target?: JSTarget;
  readonly script?: JSScript;
  readonly renderTypeDeclarations?: typeof Schema_Boolean.Type;
  readonly inlineSourceMap?: typeof Schema_Boolean.Type;
  readonly apiConfiguration?: ApiConfiguration;
  readonly dependencies?: ReactCodegenDependencies;
};

export const ValueMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayValue: Schema_optionalKey(
      optionalRestJsonMember(FormInputValueProperty),
    ),
    value: FormInputValueProperty,
  }).annotate({ identifier: "ValueMapping" }),
);

export type ValueMapping = {
  readonly displayValue?: FormInputValueProperty;
  readonly value: FormInputValueProperty;
};

export const FormInputBindingProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FormInputBindingPropertiesValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FormInputBindingProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormInputBindingProperties = Readonly<
  Record<typeof Schema_String.Type, FormInputBindingPropertiesValue>
>;

export const CodegenGenericDataField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataType: CodegenGenericDataFieldDataType,
    dataTypeValue: Schema_String,
    required: Schema_Boolean,
    readOnly: Schema_Boolean,
    isArray: Schema_Boolean,
    relationship: Schema_optionalKey(
      optionalRestJsonMember(CodegenGenericDataRelationshipType),
    ),
  }).annotate({ identifier: "CodegenGenericDataField" }),
);

export type CodegenGenericDataField = {
  readonly dataType: CodegenGenericDataFieldDataType;
  readonly dataTypeValue: typeof Schema_String.Type;
  readonly required: typeof Schema_Boolean.Type;
  readonly readOnly: typeof Schema_Boolean.Type;
  readonly isArray: typeof Schema_Boolean.Type;
  readonly relationship?: CodegenGenericDataRelationshipType;
};

export const ListFormsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entities: Schema_Array(FormSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListFormsResponseContent = {
  readonly entities: ReadonlyArray<FormSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    themeToCreate: CreateThemeData,
  }),
);

export type CreateThemeRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly themeToCreate: CreateThemeData;
};

export const ExportThemesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entities: Schema_Array(Theme),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ExportThemesResponseContent = {
  readonly entities: ReadonlyArray<Theme>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateThemeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedTheme: UpdateThemeData,
  }),
);

export type UpdateThemeRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly updatedTheme: UpdateThemeData;
};

export const ComponentBindingProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentBindingPropertiesValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ComponentBindingProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentBindingProperties = Readonly<
  Record<typeof Schema_String.Type, ComponentBindingPropertiesValue>
>;

export const ComponentProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentProperty).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ComponentProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentProperties = Readonly<
  Record<typeof Schema_String.Type, ComponentProperty>
>;

export const MutationActionSetStateParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      componentName: Schema_String,
      property: Schema_String,
      set: ComponentProperty,
    }).annotate({ identifier: "MutationActionSetStateParameter" }),
);

export type MutationActionSetStateParameter = {
  readonly componentName: typeof Schema_String.Type;
  readonly property: typeof Schema_String.Type;
  readonly set: ComponentProperty;
};

export const ComponentCollectionProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ComponentDataConfiguration).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ComponentCollectionProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ComponentCollectionProperties = Readonly<
  Record<typeof Schema_String.Type, ComponentDataConfiguration>
>;

export const SectionalElementMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SectionalElement).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SectionalElementMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SectionalElementMap = Readonly<
  Record<typeof Schema_String.Type, SectionalElement>
>;

export const FormCTA = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    position: Schema_optionalKey(optionalRestJsonMember(FormButtonsPosition)),
    clear: Schema_optionalKey(optionalRestJsonMember(FormButton)),
    cancel: Schema_optionalKey(optionalRestJsonMember(FormButton)),
    submit: Schema_optionalKey(optionalRestJsonMember(FormButton)),
  }).annotate({ identifier: "FormCTA" }),
);

export type FormCTA = {
  readonly position?: FormButtonsPosition;
  readonly clear?: FormButton;
  readonly cancel?: FormButton;
  readonly submit?: FormButton;
};

export const CodegenJobRenderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        react: ReactStartCodegenJobData,
      }).annotate({ title: "react" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CodegenJobRenderConfig" }),
);

export type CodegenJobRenderConfig = {
  readonly react: ReactStartCodegenJobData;
};

export const ValueMappings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    values: Schema_Array(ValueMapping),
    bindingProperties: Schema_optionalKey(
      optionalRestJsonMember(FormInputBindingProperties),
    ),
  }).annotate({ identifier: "ValueMappings" }),
);

export type ValueMappings = {
  readonly values: ReadonlyArray<ValueMapping>;
  readonly bindingProperties?: FormInputBindingProperties;
};

export const CodegenGenericDataFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CodegenGenericDataField).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CodegenGenericDataFields",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CodegenGenericDataFields = Readonly<
  Record<typeof Schema_String.Type, CodegenGenericDataField>
>;

export const CodegenGenericDataNonModelFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CodegenGenericDataField).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "CodegenGenericDataNonModelFields",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CodegenGenericDataNonModelFields = Readonly<
  Record<typeof Schema_String.Type, CodegenGenericDataField>
>;

export const ActionParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(ComponentProperty)),
    url: Schema_optionalKey(optionalRestJsonMember(ComponentProperty)),
    anchor: Schema_optionalKey(optionalRestJsonMember(ComponentProperty)),
    target: Schema_optionalKey(optionalRestJsonMember(ComponentProperty)),
    global: Schema_optionalKey(optionalRestJsonMember(ComponentProperty)),
    model: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(ComponentProperty)),
    fields: Schema_optionalKey(optionalRestJsonMember(ComponentProperties)),
    state: Schema_optionalKey(
      optionalRestJsonMember(MutationActionSetStateParameter),
    ),
  }).annotate({ identifier: "ActionParameters" }),
);

export type ActionParameters = {
  readonly type?: ComponentProperty;
  readonly url?: ComponentProperty;
  readonly anchor?: ComponentProperty;
  readonly target?: ComponentProperty;
  readonly global?: ComponentProperty;
  readonly model?: typeof Schema_String.Type;
  readonly id?: ComponentProperty;
  readonly fields?: ComponentProperties;
  readonly state?: MutationActionSetStateParameter;
};

export const FieldInputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_String,
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    readOnly: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    placeholder: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    defaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    descriptiveText: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    defaultChecked: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    defaultCountryCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    valueMappings: Schema_optionalKey(optionalRestJsonMember(ValueMappings)),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    minValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    maxValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    step: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    isArray: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    fileUploaderConfig: Schema_optionalKey(
      optionalRestJsonMember(FileUploaderFieldConfig),
    ),
  }).annotate({ identifier: "FieldInputConfig" }),
);

export type FieldInputConfig = {
  readonly type: typeof Schema_String.Type;
  readonly required?: typeof Schema_Boolean.Type;
  readonly readOnly?: typeof Schema_Boolean.Type;
  readonly placeholder?: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
  readonly descriptiveText?: typeof Schema_String.Type;
  readonly defaultChecked?: typeof Schema_Boolean.Type;
  readonly defaultCountryCode?: typeof Schema_String.Type;
  readonly valueMappings?: ValueMappings;
  readonly name?: typeof Schema_String.Type;
  readonly minValue?: typeof Schema_Number.Type;
  readonly maxValue?: typeof Schema_Number.Type;
  readonly step?: typeof Schema_Number.Type;
  readonly value?: typeof Schema_String.Type;
  readonly isArray?: typeof Schema_Boolean.Type;
  readonly fileUploaderConfig?: FileUploaderFieldConfig;
};

export const CodegenGenericDataModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fields: CodegenGenericDataFields,
    isJoinTable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    primaryKeys: Schema_Array(Schema_String),
  }).annotate({ identifier: "CodegenGenericDataModel" }),
);

export type CodegenGenericDataModel = {
  readonly fields: CodegenGenericDataFields;
  readonly isJoinTable?: typeof Schema_Boolean.Type;
  readonly primaryKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const CodegenGenericDataNonModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fields: CodegenGenericDataNonModelFields,
  }).annotate({ identifier: "CodegenGenericDataNonModel" }),
);

export type CodegenGenericDataNonModel = {
  readonly fields: CodegenGenericDataNonModelFields;
};

export const ComponentEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parameters: Schema_optionalKey(optionalRestJsonMember(ActionParameters)),
    bindingEvent: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ComponentEvent" }),
);

export type ComponentEvent = {
  readonly action?: typeof Schema_String.Type;
  readonly parameters?: ActionParameters;
  readonly bindingEvent?: typeof Schema_String.Type;
};

export const FieldConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    position: Schema_optionalKey(optionalRestJsonMember(FieldPosition)),
    excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    inputType: Schema_optionalKey(optionalRestJsonMember(FieldInputConfig)),
    validations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FieldValidationConfiguration)),
    ),
  }).annotate({ identifier: "FieldConfig" }),
);

export type FieldConfig = {
  readonly label?: typeof Schema_String.Type;
  readonly position?: FieldPosition;
  readonly excluded?: typeof Schema_Boolean.Type;
  readonly inputType?: FieldInputConfig;
  readonly validations?: ReadonlyArray<FieldValidationConfiguration>;
};

export const CodegenGenericDataModels = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CodegenGenericDataModel).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CodegenGenericDataModels",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CodegenGenericDataModels = Readonly<
  Record<typeof Schema_String.Type, CodegenGenericDataModel>
>;

export const CodegenGenericDataNonModels = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, CodegenGenericDataNonModel).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "CodegenGenericDataNonModels",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CodegenGenericDataNonModels = Readonly<
  Record<typeof Schema_String.Type, CodegenGenericDataNonModel>
>;

export const ComponentEvents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentEvent).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ComponentEvents",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentEvents = Readonly<
  Record<typeof Schema_String.Type, ComponentEvent>
>;

export const FieldsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FieldConfig).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FieldsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldsMap = Readonly<
  Record<typeof Schema_String.Type, FieldConfig>
>;

export const CodegenJobGenericDataSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataSourceType: CodegenJobGenericDataSourceType,
      models: CodegenGenericDataModels,
      enums: CodegenGenericDataEnums,
      nonModels: CodegenGenericDataNonModels,
    }).annotate({ identifier: "CodegenJobGenericDataSchema" }),
);

export type CodegenJobGenericDataSchema = {
  readonly dataSourceType: CodegenJobGenericDataSourceType;
  readonly models: CodegenGenericDataModels;
  readonly enums: CodegenGenericDataEnums;
  readonly nonModels: CodegenGenericDataNonModels;
};

export const ComponentChild: Schema_Codec<ComponentChild> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentType: Schema_String,
      name: Schema_String,
      properties: ComponentProperties,
      children: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_suspend((): Schema_Codec<ComponentChild> => ComponentChild),
          ),
        ),
      ),
      events: Schema_optionalKey(optionalRestJsonMember(ComponentEvents)),
      sourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ComponentChild" }),
  );

export type ComponentChild = {
  readonly componentType: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly properties: ComponentProperties;
  readonly children?: ReadonlyArray<ComponentChild>;
  readonly events?: ComponentEvents;
  readonly sourceId?: typeof Schema_String.Type;
};

export const Form1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    formActionType: FormActionType,
    style: FormStyle,
    dataType: FormDataTypeConfig,
    fields: FieldsMap,
    sectionalElements: SectionalElementMap,
    schemaVersion: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    cta: Schema_optionalKey(optionalRestJsonMember(FormCTA)),
    labelDecorator: Schema_optionalKey(optionalRestJsonMember(LabelDecorator)),
  }),
);

export type Form1 = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly formActionType: FormActionType;
  readonly style: FormStyle;
  readonly dataType: FormDataTypeConfig;
  readonly fields: FieldsMap;
  readonly sectionalElements: SectionalElementMap;
  readonly schemaVersion: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly cta?: FormCTA;
  readonly labelDecorator?: LabelDecorator;
};

export const CreateFormData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    dataType: FormDataTypeConfig,
    formActionType: FormActionType,
    fields: FieldsMap,
    style: FormStyle,
    sectionalElements: SectionalElementMap,
    schemaVersion: Schema_String,
    cta: Schema_optionalKey(optionalRestJsonMember(FormCTA)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    labelDecorator: Schema_optionalKey(optionalRestJsonMember(LabelDecorator)),
  }).annotate({ identifier: "CreateFormData" }),
);

export type CreateFormData = {
  readonly name: typeof Schema_String.Type;
  readonly dataType: FormDataTypeConfig;
  readonly formActionType: FormActionType;
  readonly fields: FieldsMap;
  readonly style: FormStyle;
  readonly sectionalElements: SectionalElementMap;
  readonly schemaVersion: typeof Schema_String.Type;
  readonly cta?: FormCTA;
  readonly tags?: Tags;
  readonly labelDecorator?: LabelDecorator;
};

export const Form = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    formActionType: FormActionType,
    style: FormStyle,
    dataType: FormDataTypeConfig,
    fields: FieldsMap,
    sectionalElements: SectionalElementMap,
    schemaVersion: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    cta: Schema_optionalKey(optionalRestJsonMember(FormCTA)),
    labelDecorator: Schema_optionalKey(optionalRestJsonMember(LabelDecorator)),
  }).annotate({ identifier: "Form" }),
);

export type Form = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly formActionType: FormActionType;
  readonly style: FormStyle;
  readonly dataType: FormDataTypeConfig;
  readonly fields: FieldsMap;
  readonly sectionalElements: SectionalElementMap;
  readonly schemaVersion: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly cta?: FormCTA;
  readonly labelDecorator?: LabelDecorator;
};

export const UpdateFormData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    dataType: Schema_optionalKey(optionalRestJsonMember(FormDataTypeConfig)),
    formActionType: Schema_optionalKey(optionalRestJsonMember(FormActionType)),
    fields: Schema_optionalKey(optionalRestJsonMember(FieldsMap)),
    style: Schema_optionalKey(optionalRestJsonMember(FormStyle)),
    sectionalElements: Schema_optionalKey(
      optionalRestJsonMember(SectionalElementMap),
    ),
    schemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cta: Schema_optionalKey(optionalRestJsonMember(FormCTA)),
    labelDecorator: Schema_optionalKey(optionalRestJsonMember(LabelDecorator)),
  }).annotate({ identifier: "UpdateFormData" }),
);

export type UpdateFormData = {
  readonly name?: typeof Schema_String.Type;
  readonly dataType?: FormDataTypeConfig;
  readonly formActionType?: FormActionType;
  readonly fields?: FieldsMap;
  readonly style?: FormStyle;
  readonly sectionalElements?: SectionalElementMap;
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly cta?: FormCTA;
  readonly labelDecorator?: LabelDecorator;
};

export const CodegenJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern,
    ),
    environmentName: Schema_String,
    renderConfig: Schema_optionalKey(
      optionalRestJsonMember(CodegenJobRenderConfig),
    ),
    genericDataSchema: Schema_optionalKey(
      optionalRestJsonMember(CodegenJobGenericDataSchema),
    ),
    autoGenerateForms: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    features: Schema_optionalKey(optionalRestJsonMember(CodegenFeatureFlags)),
    status: Schema_optionalKey(optionalRestJsonMember(CodegenJobStatus)),
    statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    asset: Schema_optionalKey(optionalRestJsonMember(CodegenJobAsset)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dependencies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CodegenDependency)),
    ),
  }),
);

export type CodegenJob = {
  readonly id: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly renderConfig?: CodegenJobRenderConfig;
  readonly genericDataSchema?: CodegenJobGenericDataSchema;
  readonly autoGenerateForms?: typeof Schema_Boolean.Type;
  readonly features?: CodegenFeatureFlags;
  readonly status?: CodegenJobStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly asset?: CodegenJobAsset;
  readonly tags?: Tags;
  readonly createdAt?: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly dependencies?: ReadonlyArray<CodegenDependency>;
};

export const StartCodegenJobData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    renderConfig: CodegenJobRenderConfig,
    genericDataSchema: Schema_optionalKey(
      optionalRestJsonMember(CodegenJobGenericDataSchema),
    ),
    autoGenerateForms: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    features: Schema_optionalKey(optionalRestJsonMember(CodegenFeatureFlags)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "StartCodegenJobData" }),
);

export type StartCodegenJobData = {
  readonly renderConfig: CodegenJobRenderConfig;
  readonly genericDataSchema?: CodegenJobGenericDataSchema;
  readonly autoGenerateForms?: typeof Schema_Boolean.Type;
  readonly features?: CodegenFeatureFlags;
  readonly tags?: Tags;
};

export const Component1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    sourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    componentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    properties: ComponentProperties,
    children: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentChild)),
    ),
    variants: Schema_Array(ComponentVariant),
    overrides: ComponentOverrides,
    bindingProperties: ComponentBindingProperties,
    collectionProperties: Schema_optionalKey(
      optionalRestJsonMember(ComponentCollectionProperties),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    events: Schema_optionalKey(optionalRestJsonMember(ComponentEvents)),
    schemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type Component1 = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly sourceId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly componentType: typeof Schema_String.Type;
  readonly properties: ComponentProperties;
  readonly children?: ReadonlyArray<ComponentChild>;
  readonly variants: ReadonlyArray<ComponentVariant>;
  readonly overrides: ComponentOverrides;
  readonly bindingProperties: ComponentBindingProperties;
  readonly collectionProperties?: ComponentCollectionProperties;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly events?: ComponentEvents;
  readonly schemaVersion?: typeof Schema_String.Type;
};

export const CreateComponentData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    sourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    componentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    properties: ComponentProperties,
    children: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentChild)),
    ),
    variants: Schema_Array(ComponentVariant),
    overrides: ComponentOverrides,
    bindingProperties: ComponentBindingProperties,
    collectionProperties: Schema_optionalKey(
      optionalRestJsonMember(ComponentCollectionProperties),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    events: Schema_optionalKey(optionalRestJsonMember(ComponentEvents)),
    schemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CreateComponentData" }),
);

export type CreateComponentData = {
  readonly name: typeof Schema_String.Type;
  readonly sourceId?: typeof Schema_String.Type;
  readonly componentType: typeof Schema_String.Type;
  readonly properties: ComponentProperties;
  readonly children?: ReadonlyArray<ComponentChild>;
  readonly variants: ReadonlyArray<ComponentVariant>;
  readonly overrides: ComponentOverrides;
  readonly bindingProperties: ComponentBindingProperties;
  readonly collectionProperties?: ComponentCollectionProperties;
  readonly tags?: Tags;
  readonly events?: ComponentEvents;
  readonly schemaVersion?: typeof Schema_String.Type;
};

export const Component = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    sourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    componentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    properties: ComponentProperties,
    children: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentChild)),
    ),
    variants: Schema_Array(ComponentVariant),
    overrides: ComponentOverrides,
    bindingProperties: ComponentBindingProperties,
    collectionProperties: Schema_optionalKey(
      optionalRestJsonMember(ComponentCollectionProperties),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    modifiedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    events: Schema_optionalKey(optionalRestJsonMember(ComponentEvents)),
    schemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Component" }),
);

export type Component = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly sourceId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly componentType: typeof Schema_String.Type;
  readonly properties: ComponentProperties;
  readonly children?: ReadonlyArray<ComponentChild>;
  readonly variants: ReadonlyArray<ComponentVariant>;
  readonly overrides: ComponentOverrides;
  readonly bindingProperties: ComponentBindingProperties;
  readonly collectionProperties?: ComponentCollectionProperties;
  readonly createdAt: typeof Schema_String.Type;
  readonly modifiedAt?: typeof Schema_String.Type;
  readonly tags?: Tags;
  readonly events?: ComponentEvents;
  readonly schemaVersion?: typeof Schema_String.Type;
};

export const UpdateComponentData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    sourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    componentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    properties: Schema_optionalKey(optionalRestJsonMember(ComponentProperties)),
    children: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentChild)),
    ),
    variants: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentVariant)),
    ),
    overrides: Schema_optionalKey(optionalRestJsonMember(ComponentOverrides)),
    bindingProperties: Schema_optionalKey(
      optionalRestJsonMember(ComponentBindingProperties),
    ),
    collectionProperties: Schema_optionalKey(
      optionalRestJsonMember(ComponentCollectionProperties),
    ),
    events: Schema_optionalKey(optionalRestJsonMember(ComponentEvents)),
    schemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UpdateComponentData" }),
);

export type UpdateComponentData = {
  readonly id?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly sourceId?: typeof Schema_String.Type;
  readonly componentType?: typeof Schema_String.Type;
  readonly properties?: ComponentProperties;
  readonly children?: ReadonlyArray<ComponentChild>;
  readonly variants?: ReadonlyArray<ComponentVariant>;
  readonly overrides?: ComponentOverrides;
  readonly bindingProperties?: ComponentBindingProperties;
  readonly collectionProperties?: ComponentCollectionProperties;
  readonly events?: ComponentEvents;
  readonly schemaVersion?: typeof Schema_String.Type;
};

export const CreateFormRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    formToCreate: CreateFormData,
  }),
);

export type CreateFormRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly formToCreate: CreateFormData;
};

export const ExportFormsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entities: Schema_Array(Form),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ExportFormsResponseContent = {
  readonly entities: ReadonlyArray<Form>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateFormRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedForm: UpdateFormData,
  }),
);

export type UpdateFormRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly updatedForm: UpdateFormData;
};

export const StartCodegenJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern,
    ),
    environmentName: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    codegenJobToCreate: StartCodegenJobData,
  }),
);

export type StartCodegenJobRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly codegenJobToCreate: StartCodegenJobData;
};

export const CreateComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    componentToCreate: CreateComponentData,
  }),
);

export type CreateComponentRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly componentToCreate: CreateComponentData;
};

export const ExportComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entities: Schema_Array(Component),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ExportComponentsResponseContent = {
  readonly entities: ReadonlyArray<Component>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appId: Schema_String,
    environmentName: Schema_String,
    id: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedComponent: UpdateComponentData,
  }),
);

export type UpdateComponentRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly environmentName: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly updatedComponent: UpdateComponentData;
};
