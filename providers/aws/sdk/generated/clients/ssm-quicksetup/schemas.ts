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
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ A-Za-z0-9._-]{0,120}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{0,512}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:ssm-quicksetup:([^:]+):(\\d{12}):configuration-manager\\/[0-9a-fA-F]{8}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{4}\\b-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_/:]{1,100}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+=@_\\/\\s-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+=@_|\\/\\s-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]{1,20}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{1,3}(\\.\\d{1,3})?$|^LATEST$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]{1,64}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+=@_\\/\\s-]+$", "u")),
);

export const CreateConfigurationManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagerArn: Schema_String,
    }),
  );

export type CreateConfigurationManagerResponseContent =
  typeof CreateConfigurationManagerResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteConfigurationManagerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagerArn: Schema_String.check(schemaPattern_3),
    }),
);

export type DeleteConfigurationManagerInput =
  typeof DeleteConfigurationManagerInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationId: Schema_String.check(schemaPattern_4),
  }),
);

export type GetConfigurationInput = typeof GetConfigurationInput.Type;

export const GetConfigurationManagerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagerArn: Schema_String.check(Schema_isMinLength(1), schemaPattern_3),
    }),
);

export type GetConfigurationManagerInput =
  typeof GetConfigurationManagerInput.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateConfigurationManagerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagerArn: Schema_String.check(schemaPattern_3),
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
);

export type UpdateConfigurationManagerInput =
  typeof UpdateConfigurationManagerInput.Type;

export const UpdateServiceSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExplorerEnablingRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }),
);

export type UpdateServiceSettingsInput = typeof UpdateServiceSettingsInput.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_11),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = typeof TagsMap.Type;

export const ConfigurationParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(40960)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "ConfigurationParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConfigurationParametersMap = typeof ConfigurationParametersMap.Type;

export const ServiceSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExplorerEnablingRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ServiceSettings" }),
);

export type ServiceSettings = typeof ServiceSettings.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_5),
    Values: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_5),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const QuickSetupTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LatestVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QuickSetupTypeOutput" }),
);

export type QuickSetupTypeOutput = typeof QuickSetupTypeOutput.Type;

export const TagEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_11),
      ),
    ),
  }).annotate({ identifier: "TagEntry", format: "password" }),
);

export type TagEntry = typeof TagEntry.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusType" }),
);

export type StatusType = typeof StatusType.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const StatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StatusDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StatusDetails = typeof StatusDetails.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: TagsMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const UpdateConfigurationDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagerArn: Schema_String.check(schemaPattern_3),
      Id: Schema_String.check(schemaPattern_7),
      TypeVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      Parameters: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationParametersMap),
      ),
      LocalDeploymentExecutionRoleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      LocalDeploymentAdministrationRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type UpdateConfigurationDefinitionInput =
  typeof UpdateConfigurationDefinitionInput.Type;

export const ConfigurationDefinitionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: Schema_String.check(schemaPattern_10),
      Parameters: ConfigurationParametersMap,
      TypeVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      LocalDeploymentExecutionRoleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
      LocalDeploymentAdministrationRoleArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "ConfigurationDefinitionInput" }),
);

export type ConfigurationDefinitionInput =
  typeof ConfigurationDefinitionInput.Type;

export const ConfigurationDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String.check(schemaPattern_10),
    Parameters: ConfigurationParametersMap,
    TypeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    LocalDeploymentExecutionRoleName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    LocalDeploymentAdministrationRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfigurationDefinition" }),
);

export type ConfigurationDefinition = typeof ConfigurationDefinition.Type;

export const ConfigurationDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TypeVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FirstClassParameters: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationParametersMap),
      ),
    }).annotate({ identifier: "ConfigurationDefinitionSummary" }),
);

export type ConfigurationDefinitionSummary =
  typeof ConfigurationDefinitionSummary.Type;

export const GetServiceSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceSettings: Schema_optionalKey(
        optionalRestJsonMember(ServiceSettings),
      ),
    }),
  );

export type GetServiceSettingsResponseContent =
  typeof GetServiceSettingsResponseContent.Type;

export const ListConfigurationManagersInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StartingToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_5),
        ),
      ),
      MaxItems: Schema_optionalKey(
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
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
    }),
);

export type ListConfigurationManagersInput =
  typeof ListConfigurationManagersInput.Type;

export const ListConfigurationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartingToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(1024), schemaPattern_6),
      ),
    ),
    MaxItems: Schema_optionalKey(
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
    Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
    ManagerArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    ConfigurationDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }),
);

export type ListConfigurationsInput = typeof ListConfigurationsInput.Type;

export const ListQuickSetupTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QuickSetupTypeList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(QuickSetupTypeOutput)),
      ),
    }),
  );

export type ListQuickSetupTypesResponseContent =
  typeof ListQuickSetupTypesResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TagEntry).annotate({ format: "password" }),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StatusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusType: StatusType,
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    StatusDetails: Schema_optionalKey(optionalRestJsonMember(StatusDetails)),
  }).annotate({ identifier: "StatusSummary" }),
);

export type StatusSummary = typeof StatusSummary.Type;

export const CreateConfigurationManagerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      ConfigurationDefinitions: Schema_Array(ConfigurationDefinitionInput),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateConfigurationManagerInput =
  typeof CreateConfigurationManagerInput.Type;

export const GetConfigurationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ManagerArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ConfigurationDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TypeVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Account: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      LastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      StatusSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StatusSummary)),
      ),
      Parameters: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationParametersMap),
      ),
    }),
);

export type GetConfigurationResponseContent =
  typeof GetConfigurationResponseContent.Type;

export const GetConfigurationManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagerArn: Schema_String,
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      LastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      StatusSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StatusSummary)),
      ),
      ConfigurationDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationDefinition)),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetConfigurationManagerResponseContent =
  typeof GetConfigurationManagerResponseContent.Type;

export const ConfigurationManagerSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagerArn: Schema_String,
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      StatusSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(StatusSummary)),
      ),
      ConfigurationDefinitionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationDefinitionSummary)),
      ),
    }).annotate({ identifier: "ConfigurationManagerSummary" }),
);

export type ConfigurationManagerSummary =
  typeof ConfigurationManagerSummary.Type;

export const ConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ManagerArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ConfigurationDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TypeVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Account: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    FirstClassParameters: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationParametersMap),
    ),
    StatusSummaries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StatusSummary)),
    ),
  }).annotate({ identifier: "ConfigurationSummary" }),
);

export type ConfigurationSummary = typeof ConfigurationSummary.Type;

export const ListConfigurationManagersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationManagersList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationManagerSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationManagersResponseContent =
  typeof ListConfigurationManagersResponseContent.Type;

export const ListConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationsResponseContent =
  typeof ListConfigurationsResponseContent.Type;
