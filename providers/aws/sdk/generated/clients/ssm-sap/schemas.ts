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
  isMaxProperties as Schema_isMaxProperties,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:(.+:){2,4}.+$|^arn:(.+:){1,3}.+\\/.+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\d\\.-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:servicecatalog:[a-z0-9:\\/-]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\d-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[{]?[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}[}]?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[\\w\\d]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.{16,2048}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^i-[\\w\\d]{8}$|^i-[\\w\\d]{17}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{2}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9]{2}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w]+::[\\w]+::[\\w]+$", "u")),
);

export const DeleteResourcePermissionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DeleteResourcePermissionResponseContent = {
  readonly Policy?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ValidationException = InternalServerException;

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DeregisterApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(60),
      schemaPattern_2,
    ),
  }),
);

export type DeregisterApplicationInput = {
  readonly ApplicationId: typeof Schema_String.Type;
};

export const UnauthorizedException = InternalServerException;

export type UnauthorizedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AppRegistryArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetApplicationInput = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ApplicationArn?: typeof Schema_String.Type;
  readonly AppRegistryArn?: typeof Schema_String.Type;
};

export const GetComponentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(60),
      schemaPattern_2,
    ),
    ComponentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
  }),
);

export type GetComponentInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly ComponentId: typeof Schema_String.Type;
};

export const GetConfigurationCheckOperationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OperationId: Schema_String.check(schemaPattern_5),
    }),
  );

export type GetConfigurationCheckOperationInput = {
  readonly OperationId: typeof Schema_String.Type;
};

export const GetDatabaseInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ComponentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    DatabaseId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_6,
        ),
      ),
    ),
    DatabaseArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type GetDatabaseInput = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ComponentId?: typeof Schema_String.Type;
  readonly DatabaseId?: typeof Schema_String.Type;
  readonly DatabaseArn?: typeof Schema_String.Type;
};

export const GetOperationInput = GetConfigurationCheckOperationInput;

export type GetOperationInput = {
  readonly OperationId: typeof Schema_String.Type;
};

export const GetResourcePermissionResponseContent =
  DeleteResourcePermissionResponseContent;

export type GetResourcePermissionResponseContent = {
  readonly Policy?: typeof Schema_String.Type;
};

export const ListComponentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListComponentsInput = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListConfigurationCheckDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListConfigurationCheckDefinitionsInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListDatabasesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ComponentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }),
);

export type ListDatabasesInput = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ComponentId?: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListSubCheckResultsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationId: Schema_String.check(schemaPattern_5),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }),
);

export type ListSubCheckResultsInput = {
  readonly OperationId: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSubCheckRuleResultsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubCheckResultId: Schema_String.check(schemaPattern_5),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type ListSubCheckRuleResultsInput = {
  readonly SubCheckResultId: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ConflictException = InternalServerException;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const PutResourcePermissionResponseContent =
  DeleteResourcePermissionResponseContent;

export type PutResourcePermissionResponseContent = {
  readonly Policy?: typeof Schema_String.Type;
};

export const StartApplicationInput = DeregisterApplicationInput;

export type StartApplicationInput = {
  readonly ApplicationId: typeof Schema_String.Type;
};

export const StartApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OperationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type StartApplicationResponseContent = {
  readonly OperationId?: typeof Schema_String.Type;
};

export const StartApplicationRefreshInput = DeregisterApplicationInput;

export type StartApplicationRefreshInput = {
  readonly ApplicationId: typeof Schema_String.Type;
};

export const StartApplicationRefreshResponseContent =
  StartApplicationResponseContent;

export type StartApplicationRefreshResponseContent = {
  readonly OperationId?: typeof Schema_String.Type;
};

export const StopApplicationResponseContent = StartApplicationResponseContent;

export type StopApplicationResponseContent = {
  readonly OperationId?: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tagKeys: Schema_Array(Schema_String.check(schemaPattern_11)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateApplicationSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      OperationIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_5)),
        ),
      ),
    }),
  );

export type UpdateApplicationSettingsResponseContent = {
  readonly Message?: typeof Schema_String.Type;
  readonly OperationIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PermissionActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionActionType" }),
);

export type PermissionActionType = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_11)).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ConfigurationCheckOperationListingMode: Schema_Codec<ConfigurationCheckOperationListingMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ConfigurationCheckOperationListingMode",
    }),
  );

export type ConfigurationCheckOperationListingMode = typeof Schema_String.Type;

export const SubCheckResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    References: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SubCheckResult" }),
);

export type SubCheckResult = {
  readonly Id?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly References?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof Schema_String.Type;

export const ConfigurationCheckType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationCheckType" }),
);

export type ConfigurationCheckType = typeof Schema_String.Type;

export const ConnectedEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectedEntityType" }),
);

export type ConnectedEntityType = typeof Schema_String.Type;

export const ApplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationStatus" }),
);

export type ApplicationStatus = typeof Schema_String.Type;

export const ApplicationDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationDiscoveryStatus" }),
);

export type ApplicationDiscoveryStatus = typeof Schema_String.Type;

export const ComponentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentType" }),
);

export type ComponentType = typeof Schema_String.Type;

export const ComponentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentStatus" }),
);

export type ComponentStatus = typeof Schema_String.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof Schema_String.Type;

export const RuleStatusCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Failed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Warning: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Info: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Passed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Unknown: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RuleStatusCounts" }),
);

export type RuleStatusCounts = {
  readonly Failed?: typeof Schema_Number.Type;
  readonly Warning?: typeof Schema_Number.Type;
  readonly Info?: typeof Schema_Number.Type;
  readonly Passed?: typeof Schema_Number.Type;
  readonly Unknown?: typeof Schema_Number.Type;
};

export const DatabaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatabaseType" }),
);

export type DatabaseType = typeof Schema_String.Type;

export const DatabaseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatabaseStatus" }),
);

export type DatabaseStatus = typeof Schema_String.Type;

export const OperationProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "OperationProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OperationProperties = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof Schema_String.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly ResourceArn?: typeof Schema_String.Type;
  readonly ResourceType?: typeof Schema_String.Type;
};

export const OperationEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationEventStatus" }),
);

export type OperationEventStatus = typeof Schema_String.Type;

export const RuleResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleResultStatus" }),
);

export type RuleResultStatus = typeof Schema_String.Type;

export const RuleResultMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1000)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ).annotate({
      identifier: "RuleResultMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuleResultMetadata = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CredentialType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CredentialType" }),
);

export type CredentialType = typeof Schema_String.Type;

export const BackintMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BackintMode" }),
);

export type BackintMode = typeof Schema_String.Type;

export const ReplicationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationMode" }),
);

export type ReplicationMode = typeof Schema_String.Type;

export const OperationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperationMode" }),
);

export type OperationMode = typeof Schema_String.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof Schema_String.Type;

export const HostRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HostRole" }),
);

export type HostRole = typeof Schema_String.Type;

export const DatabaseConnectionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatabaseConnectionMethod" }),
);

export type DatabaseConnectionMethod = typeof Schema_String.Type;

export const AllocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AllocationType" }),
);

export type AllocationType = typeof Schema_String.Type;

export const DeleteResourcePermissionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ActionType: Schema_optionalKey(
        optionalRestJsonMember(PermissionActionType),
      ),
      SourceResourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ResourceArn: Schema_String.check(schemaPattern),
    }),
);

export type DeleteResourcePermissionInput = {
  readonly ActionType?: PermissionActionType;
  readonly SourceResourceArn?: typeof Schema_String.Type;
  readonly ResourceArn: typeof Schema_String.Type;
};

export const GetResourcePermissionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionType: Schema_optionalKey(
      optionalRestJsonMember(PermissionActionType),
    ),
    ResourceArn: Schema_String.check(schemaPattern),
  }),
);

export type GetResourcePermissionInput = {
  readonly ActionType?: PermissionActionType;
  readonly ResourceArn: typeof Schema_String.Type;
};

export const PutResourcePermissionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionType: PermissionActionType,
    SourceResourceArn: Schema_String.check(schemaPattern),
    ResourceArn: Schema_String.check(schemaPattern),
  }),
);

export type PutResourcePermissionInput = {
  readonly ActionType: PermissionActionType;
  readonly SourceResourceArn: typeof Schema_String.Type;
  readonly ResourceArn: typeof Schema_String.Type;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const ListSubCheckResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SubCheckResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SubCheckResult)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListSubCheckResultsResponseContent = {
  readonly SubCheckResults?: ReadonlyArray<SubCheckResult>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartConfigurationChecksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(60),
        schemaPattern_2,
      ),
      ConfigurationCheckIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationCheckType)),
      ),
    }),
);

export type StartConfigurationChecksInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly ConfigurationCheckIds?: ReadonlyArray<ConfigurationCheckType>;
};

export const ConfigurationCheckDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(optionalRestJsonMember(ConfigurationCheckType)),
      Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ApplicableApplicationTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationType)),
      ),
    }).annotate({ identifier: "ConfigurationCheckDefinition" }),
);

export type ConfigurationCheckDefinition = {
  readonly Id?: ConfigurationCheckType;
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ApplicableApplicationTypes?: ReadonlyArray<ApplicationType>;
};

export const StopApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(60),
      schemaPattern_2,
    ),
    StopConnectedEntity: Schema_optionalKey(
      optionalRestJsonMember(ConnectedEntityType),
    ),
    IncludeEc2InstanceShutdown: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type StopApplicationInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly StopConnectedEntity?: ConnectedEntityType;
  readonly IncludeEc2InstanceShutdown?: typeof Schema_Boolean.Type;
};

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ApplicationType)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AppRegistryArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ApplicationStatus)),
    DiscoveryStatus: Schema_optionalKey(
      optionalRestJsonMember(ApplicationDiscoveryStatus),
    ),
    Components: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
    ),
    LastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AssociatedApplicationArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = {
  readonly Id?: typeof Schema_String.Type;
  readonly Type?: ApplicationType;
  readonly Arn?: typeof Schema_String.Type;
  readonly AppRegistryArn?: typeof Schema_String.Type;
  readonly Status?: ApplicationStatus;
  readonly DiscoveryStatus?: ApplicationDiscoveryStatus;
  readonly Components?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly AssociatedApplicationArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    DiscoveryStatus: Schema_optionalKey(
      optionalRestJsonMember(ApplicationDiscoveryStatus),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ApplicationType)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = {
  readonly Id?: typeof Schema_String.Type;
  readonly DiscoveryStatus?: ApplicationDiscoveryStatus;
  readonly Type?: ApplicationType;
  readonly Arn?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const ComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ComponentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    ComponentType: Schema_optionalKey(optionalRestJsonMember(ComponentType)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ComponentSummary" }),
);

export type ComponentSummary = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ComponentId?: typeof Schema_String.Type;
  readonly ComponentType?: ComponentType;
  readonly Tags?: TagMap;
  readonly Arn?: typeof Schema_String.Type;
};

export const ComponentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComponentType: ComponentType,
    Sid: Schema_String.check(schemaPattern_10),
    Ec2InstanceId: Schema_String.check(schemaPattern_8),
  }).annotate({ identifier: "ComponentInfo" }),
);

export type ComponentInfo = {
  readonly ComponentType: ComponentType;
  readonly Sid: typeof Schema_String.Type;
  readonly Ec2InstanceId: typeof Schema_String.Type;
};

export const ConfigurationCheckOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(60),
            schemaPattern_2,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(OperationStatus)),
      StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ConfigurationCheckId: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationCheckType),
      ),
      ConfigurationCheckName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ConfigurationCheckDescription: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RuleStatusCounts: Schema_optionalKey(
        optionalRestJsonMember(RuleStatusCounts),
      ),
    }).annotate({ identifier: "ConfigurationCheckOperation" }),
);

export type ConfigurationCheckOperation = {
  readonly Id?: typeof Schema_String.Type;
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly Status?: OperationStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly ConfigurationCheckId?: ConfigurationCheckType;
  readonly ConfigurationCheckName?: typeof Schema_String.Type;
  readonly ConfigurationCheckDescription?: typeof Schema_String.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly RuleStatusCounts?: RuleStatusCounts;
};

export const DatabaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ComponentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    DatabaseId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_6,
        ),
      ),
    ),
    DatabaseType: Schema_optionalKey(optionalRestJsonMember(DatabaseType)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DatabaseSummary" }),
);

export type DatabaseSummary = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ComponentId?: typeof Schema_String.Type;
  readonly DatabaseId?: typeof Schema_String.Type;
  readonly DatabaseType?: DatabaseType;
  readonly Arn?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
};

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(OperationStatus)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Properties: Schema_optionalKey(optionalRestJsonMember(OperationProperties)),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Operation" }),
);

export type Operation = {
  readonly Id?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly Status?: OperationStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly Properties?: OperationProperties;
  readonly ResourceType?: typeof Schema_String.Type;
  readonly ResourceId?: typeof Schema_String.Type;
  readonly ResourceArn?: typeof Schema_String.Type;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    Value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Operator: FilterOperator,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Name: typeof Schema_String.Type;
  readonly Value: typeof Schema_String.Type;
  readonly Operator: FilterOperator;
};

export const OperationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Resource: Schema_optionalKey(optionalRestJsonMember(Resource)),
    Status: Schema_optionalKey(optionalRestJsonMember(OperationEventStatus)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "OperationEvent" }),
);

export type OperationEvent = {
  readonly Description?: typeof Schema_String.Type;
  readonly Resource?: Resource;
  readonly Status?: OperationEventStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly Timestamp?: typeof Schema_Number.Type;
};

export const RuleResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(RuleResultStatus)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Metadata: Schema_optionalKey(optionalRestJsonMember(RuleResultMetadata)),
  }).annotate({ identifier: "RuleResult" }),
);

export type RuleResult = {
  readonly Id?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: RuleResultStatus;
  readonly Message?: typeof Schema_String.Type;
  readonly Metadata?: RuleResultMetadata;
};

export const ApplicationCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
    CredentialType: CredentialType,
    SecretId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "ApplicationCredential" }),
);

export type ApplicationCredential = {
  readonly DatabaseName: typeof Schema_String.Type;
  readonly CredentialType: CredentialType;
  readonly SecretId: typeof Schema_String.Type;
};

export const BackintConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BackintMode: BackintMode,
    EnsureNoBackupInProcess: Schema_Boolean,
  }).annotate({ identifier: "BackintConfig" }),
);

export type BackintConfig = {
  readonly BackintMode: BackintMode;
  readonly EnsureNoBackupInProcess: typeof Schema_Boolean.Type;
};

export const Resilience = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HsrTier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HsrReplicationMode: Schema_optionalKey(
      optionalRestJsonMember(ReplicationMode),
    ),
    HsrOperationMode: Schema_optionalKey(optionalRestJsonMember(OperationMode)),
    ClusterStatus: Schema_optionalKey(optionalRestJsonMember(ClusterStatus)),
    EnqueueReplication: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "Resilience" }),
);

export type Resilience = {
  readonly HsrTier?: typeof Schema_String.Type;
  readonly HsrReplicationMode?: ReplicationMode;
  readonly HsrOperationMode?: OperationMode;
  readonly ClusterStatus?: ClusterStatus;
  readonly EnqueueReplication?: typeof Schema_Boolean.Type;
};

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HostIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EC2InstanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HostRole: Schema_optionalKey(optionalRestJsonMember(HostRole)),
    OsVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Host" }),
);

export type Host = {
  readonly HostName?: typeof Schema_String.Type;
  readonly HostIp?: typeof Schema_String.Type;
  readonly EC2InstanceId?: typeof Schema_String.Type;
  readonly InstanceId?: typeof Schema_String.Type;
  readonly HostRole?: HostRole;
  readonly OsVersion?: typeof Schema_String.Type;
};

export const DatabaseConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseConnectionMethod: Schema_optionalKey(
      optionalRestJsonMember(DatabaseConnectionMethod),
    ),
    DatabaseArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ConnectionIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DatabaseConnection" }),
);

export type DatabaseConnection = {
  readonly DatabaseConnectionMethod?: DatabaseConnectionMethod;
  readonly DatabaseArn?: typeof Schema_String.Type;
  readonly ConnectionIp?: typeof Schema_String.Type;
};

export const IpAddressMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Primary: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    AllocationType: Schema_optionalKey(optionalRestJsonMember(AllocationType)),
  }).annotate({ identifier: "IpAddressMember" }),
);

export type IpAddressMember = {
  readonly IpAddress?: typeof Schema_String.Type;
  readonly Primary?: typeof Schema_Boolean.Type;
  readonly AllocationType?: AllocationType;
};

export const ListConfigurationCheckDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationChecks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationCheckDefinition)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListConfigurationCheckDefinitionsResponseContent = {
  readonly ConfigurationChecks?: ReadonlyArray<ConfigurationCheckDefinition>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetApplicationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Application: Schema_optionalKey(optionalRestJsonMember(Application)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetApplicationResponseContent = {
  readonly Application?: Application;
  readonly Tags?: TagMap;
};

export const RegisterApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Application: Schema_optionalKey(optionalRestJsonMember(Application)),
      OperationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
  );

export type RegisterApplicationResponseContent = {
  readonly Application?: Application;
  readonly OperationId?: typeof Schema_String.Type;
};

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Applications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type ListApplicationsResponseContent = {
  readonly Applications?: ReadonlyArray<ApplicationSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Components: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type ListComponentsResponseContent = {
  readonly Components?: ReadonlyArray<ComponentSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetConfigurationCheckOperationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationCheckOperation: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationCheckOperation),
      ),
    }),
  );

export type GetConfigurationCheckOperationResponseContent = {
  readonly ConfigurationCheckOperation?: ConfigurationCheckOperation;
};

export const ListConfigurationCheckOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationCheckOperations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationCheckOperation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListConfigurationCheckOperationsResponseContent = {
  readonly ConfigurationCheckOperations?: ReadonlyArray<ConfigurationCheckOperation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartConfigurationChecksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationCheckOperations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationCheckOperation)),
      ),
    }),
  );

export type StartConfigurationChecksResponseContent = {
  readonly ConfigurationCheckOperations?: ReadonlyArray<ConfigurationCheckOperation>;
};

export const ListDatabasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Databases: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DatabaseSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type ListDatabasesResponseContent = {
  readonly Databases?: ReadonlyArray<DatabaseSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetOperationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Operation: Schema_optionalKey(optionalRestJsonMember(Operation)),
    }),
);

export type GetOperationResponseContent = {
  readonly Operation?: Operation;
};

export const ListOperationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Operations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Operation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
);

export type ListOperationsResponseContent = {
  readonly Operations?: ReadonlyArray<Operation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListApplicationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type ListApplicationsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly Filters?: ReadonlyArray<Filter>;
};

export const ListConfigurationCheckOperationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(60),
        schemaPattern_2,
      ),
      ListMode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<ConfigurationCheckOperationListingMode> =>
              ConfigurationCheckOperationListingMode,
          ).annotate({ default: "LATEST_PER_CHECK" }),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type ListConfigurationCheckOperationsInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly ListMode?: ConfigurationCheckOperationListingMode;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<Filter>;
};

export const ListOperationEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationId: Schema_String.check(schemaPattern_5),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type ListOperationEventsInput = {
  readonly OperationId: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<Filter>;
};

export const ListOperationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(60),
      schemaPattern_2,
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    Filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type ListOperationsInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly Filters?: ReadonlyArray<Filter>;
};

export const ListOperationEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OperationEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OperationEvent)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListOperationEventsResponseContent = {
  readonly OperationEvents?: ReadonlyArray<OperationEvent>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSubCheckRuleResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RuleResult)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type ListSubCheckRuleResultsResponseContent = {
  readonly RuleResults?: ReadonlyArray<RuleResult>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const RegisterApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(60),
      schemaPattern_2,
    ),
    ApplicationType: ApplicationType,
    Instances: Schema_Array(Schema_String.check(schemaPattern_8)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    SapInstanceNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    Sid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    Credentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApplicationCredential)
          .annotate({ default: [] })
          .check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
    DatabaseArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ComponentsInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentInfo).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type RegisterApplicationInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly ApplicationType: ApplicationType;
  readonly Instances: ReadonlyArray<typeof Schema_String.Type>;
  readonly SapInstanceNumber?: typeof Schema_String.Type;
  readonly Sid?: typeof Schema_String.Type;
  readonly Tags?: TagMap;
  readonly Credentials?: ReadonlyArray<ApplicationCredential>;
  readonly DatabaseArn?: typeof Schema_String.Type;
  readonly ComponentsInfo?: ReadonlyArray<ComponentInfo>;
};

export const Database = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ComponentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    Credentials: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApplicationCredential).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    DatabaseId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(300),
          schemaPattern_6,
        ),
      ),
    ),
    DatabaseName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DatabaseType: Schema_optionalKey(optionalRestJsonMember(DatabaseType)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(DatabaseStatus)),
    PrimaryHost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SQLPort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ConnectedComponentArns: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(schemaPattern))),
    ),
  }).annotate({ identifier: "Database" }),
);

export type Database = {
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ComponentId?: typeof Schema_String.Type;
  readonly Credentials?: ReadonlyArray<ApplicationCredential>;
  readonly DatabaseId?: typeof Schema_String.Type;
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly DatabaseType?: DatabaseType;
  readonly Arn?: typeof Schema_String.Type;
  readonly Status?: DatabaseStatus;
  readonly PrimaryHost?: typeof Schema_String.Type;
  readonly SQLPort?: typeof Schema_Number.Type;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly ConnectedComponentArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateApplicationSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(60),
        schemaPattern_2,
      ),
      CredentialsToAddOrUpdate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApplicationCredential).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      CredentialsToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ApplicationCredential).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
      Backint: Schema_optionalKey(optionalRestJsonMember(BackintConfig)),
      DatabaseArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type UpdateApplicationSettingsInput = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly CredentialsToAddOrUpdate?: ReadonlyArray<ApplicationCredential>;
  readonly CredentialsToRemove?: ReadonlyArray<ApplicationCredential>;
  readonly Backint?: BackintConfig;
  readonly DatabaseArn?: typeof Schema_String.Type;
};

export const AssociatedHost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Hostname: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Ec2InstanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IpAddresses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IpAddressMember)),
    ),
    OsVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssociatedHost" }),
);

export type AssociatedHost = {
  readonly Hostname?: typeof Schema_String.Type;
  readonly Ec2InstanceId?: typeof Schema_String.Type;
  readonly IpAddresses?: ReadonlyArray<IpAddressMember>;
  readonly OsVersion?: typeof Schema_String.Type;
};

export const GetDatabaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(optionalRestJsonMember(Database)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetDatabaseResponseContent = {
  readonly Database?: Database;
  readonly Tags?: TagMap;
};

export const Component = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComponentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    Sid: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    SystemNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    ParentComponent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_4,
        ),
      ),
    ),
    ChildComponents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ),
      ),
    ),
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(60),
          schemaPattern_2,
        ),
      ),
    ),
    ComponentType: Schema_optionalKey(optionalRestJsonMember(ComponentType)),
    Status: Schema_optionalKey(optionalRestJsonMember(ComponentStatus)),
    SapHostname: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SapFeature: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SapKernelVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HdbVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Resilience: Schema_optionalKey(optionalRestJsonMember(Resilience)),
    AssociatedHost: Schema_optionalKey(optionalRestJsonMember(AssociatedHost)),
    Databases: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_6,
          ),
        ),
      ),
    ),
    Hosts: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Host))),
    PrimaryHost: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DatabaseConnection: Schema_optionalKey(
      optionalRestJsonMember(DatabaseConnection),
    ),
    LastUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "Component" }),
);

export type Component = {
  readonly ComponentId?: typeof Schema_String.Type;
  readonly Sid?: typeof Schema_String.Type;
  readonly SystemNumber?: typeof Schema_String.Type;
  readonly ParentComponent?: typeof Schema_String.Type;
  readonly ChildComponents?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ApplicationId?: typeof Schema_String.Type;
  readonly ComponentType?: ComponentType;
  readonly Status?: ComponentStatus;
  readonly SapHostname?: typeof Schema_String.Type;
  readonly SapFeature?: typeof Schema_String.Type;
  readonly SapKernelVersion?: typeof Schema_String.Type;
  readonly HdbVersion?: typeof Schema_String.Type;
  readonly Resilience?: Resilience;
  readonly AssociatedHost?: AssociatedHost;
  readonly Databases?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Hosts?: ReadonlyArray<Host>;
  readonly PrimaryHost?: typeof Schema_String.Type;
  readonly DatabaseConnection?: DatabaseConnection;
  readonly LastUpdated?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
};

export const GetComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Component: Schema_optionalKey(optionalRestJsonMember(Component)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetComponentResponseContent = {
  readonly Component?: Component;
  readonly Tags?: TagMap;
};
