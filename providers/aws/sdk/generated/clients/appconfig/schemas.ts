// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{4,7}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov|aws-eusc):(iam)::\\d{12}:role[/].*)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\.\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:[a-z]+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:[a-zA-Z0-9-_/:.]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!AWS\\.).{1,64}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-zA-Z0-9_-]{1,64}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\/#:\\n]{1,64}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[^0-9]", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^[a-z0-9]{4,7}$|^AppConfig\\.[A-Za-z0-9]{9,40}$)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,8}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([^#\\n]{1,96})#([^\\/#\\n]{1,64})$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!enabled$)[a-z][a-zA-Z0-9_-]{0,63}$", "u"),
  ),
);

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = InternalServerException;

export type ConflictException = typeof ConflictException.Type;

export const CreateHostedConfigurationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Content: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ContentType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      LatestVersionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      VersionLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type CreateHostedConfigurationVersionRequest =
  typeof CreateHostedConfigurationVersionRequest.Type;

export const HostedConfigurationVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ConfigurationProfileId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Content: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ContentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    VersionLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type HostedConfigurationVersion = typeof HostedConfigurationVersion.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const DeleteDeploymentStrategyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeploymentStrategyId: Schema_String.check(schemaPattern_9),
    }),
);

export type DeleteDeploymentStrategyRequest =
  typeof DeleteDeploymentStrategyRequest.Type;

export const DeleteExtensionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtensionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type DeleteExtensionRequest = typeof DeleteExtensionRequest.Type;

export const DeleteExtensionAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExtensionAssociationId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteExtensionAssociationRequest =
  typeof DeleteExtensionAssociationRequest.Type;

export const DeleteHostedConfigurationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      VersionNumber: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DeleteHostedConfigurationVersionRequest =
  typeof DeleteHostedConfigurationVersionRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetApplicationRequest = DeleteApplicationRequest;

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetApplicationResponseContent = CreateApplicationResponseContent;

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const GetConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Application: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Environment: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Configuration: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    ClientId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    ClientConfigurationVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type GetConfigurationRequest = typeof GetConfigurationRequest.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ConfigurationVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type Configuration = typeof Configuration.Type;

export const GetConfigurationProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }),
);

export type GetConfigurationProfileRequest =
  typeof GetConfigurationProfileRequest.Type;

export const GetDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    DeploymentNumber: Schema_Number.check(Schema_isFinite()),
  }),
);

export type GetDeploymentRequest = typeof GetDeploymentRequest.Type;

export const GetDeploymentStrategyRequest = DeleteDeploymentStrategyRequest;

export type GetDeploymentStrategyRequest =
  typeof GetDeploymentStrategyRequest.Type;

export const GetEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type GetEnvironmentRequest = typeof GetEnvironmentRequest.Type;

export const GetExperimentDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      ExperimentDefinitionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
);

export type GetExperimentDefinitionRequest =
  typeof GetExperimentDefinitionRequest.Type;

export const GetExperimentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    ExperimentDefinitionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Run: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type GetExperimentRunRequest = typeof GetExperimentRunRequest.Type;

export const GetExtensionRequest = DeleteExtensionRequest;

export type GetExtensionRequest = typeof GetExtensionRequest.Type;

export const GetExtensionAssociationRequest = DeleteExtensionAssociationRequest;

export type GetExtensionAssociationRequest =
  typeof GetExtensionAssociationRequest.Type;

export const GetHostedConfigurationVersionRequest =
  DeleteHostedConfigurationVersionRequest;

export type GetHostedConfigurationVersionRequest =
  typeof GetHostedConfigurationVersionRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const ListConfigurationProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type ListConfigurationProfilesRequest =
  typeof ListConfigurationProfilesRequest.Type;

export const ListDeploymentStrategiesRequest = ListApplicationsRequest;

export type ListDeploymentStrategiesRequest =
  typeof ListDeploymentStrategiesRequest.Type;

export const ListDeploymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListDeploymentsRequest = typeof ListDeploymentsRequest.Type;

export const ListEnvironmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListEnvironmentsRequest = typeof ListEnvironmentsRequest.Type;

export const ListExperimentRunEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      ExperimentDefinitionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      Run: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListExperimentRunEventsRequest =
  typeof ListExperimentRunEventsRequest.Type;

export const ListExtensionAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ExtensionIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ExtensionVersionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExtensionAssociationsRequest =
  typeof ListExtensionAssociationsRequest.Type;

export const ListExtensionsRequest = /* @__PURE__ */ initializeSchema(() =>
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type ListExtensionsRequest = typeof ListExtensionsRequest.Type;

export const ListHostedConfigurationVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      VersionLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type ListHostedConfigurationVersionsRequest =
  typeof ListHostedConfigurationVersionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StopDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    DeploymentNumber: Schema_Number.check(Schema_isFinite()),
    AllowRevert: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type StopDeploymentRequest = typeof StopDeploymentRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const UpdateApplicationResponseContent =
  CreateApplicationResponseContent;

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const ValidateConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      ConfigurationVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
    }),
);

export type ValidateConfigurationRequest =
  typeof ValidateConfigurationRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const BadRequestReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BadRequestReason" }),
);

export type BadRequestReason = typeof BadRequestReason.Type;

export const GrowthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GrowthType" }),
);

export type GrowthType = typeof GrowthType.Type;

export const ReplicateTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicateTo" }),
);

export type ReplicateTo = typeof ReplicateTo.Type;

export const Monitor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlarmArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    AlarmRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Monitor" }),
);

export type Monitor = typeof Monitor.Type;

export const EnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentState" }),
);

export type EnvironmentState = typeof EnvironmentState.Type;

export const ExperimentDefinitionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExperimentDefinitionStatus" }),
);

export type ExperimentDefinitionStatus = typeof ExperimentDefinitionStatus.Type;

export const ParameterValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_7)).annotate({
      identifier: "ParameterValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParameterValueMap = typeof ParameterValueMap.Type;

export const BytesMeasure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BytesMeasure" }),
);

export type BytesMeasure = typeof BytesMeasure.Type;

export const DeletionProtectionCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeletionProtectionCheck" }),
);

export type DeletionProtectionCheck = typeof DeletionProtectionCheck.Type;

export const DeleteType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeleteType" }),
);

export type DeleteType = typeof DeleteType.Type;

export const DeletionProtectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ProtectionPeriodInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(15).annotate({
            expected: "a value greater than or equal to 15",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DeletionProtectionSettings" }),
);

export type DeletionProtectionSettings = typeof DeletionProtectionSettings.Type;

export const VendedMetricsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VendedMetricsSettings" }),
);

export type VendedMetricsSettings = typeof VendedMetricsSettings.Type;

export const DeploymentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentState" }),
);

export type DeploymentState = typeof DeploymentState.Type;

export const ExperimentRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExperimentRunStatus" }),
);

export type ExperimentRunStatus = typeof ExperimentRunStatus.Type;

export const ExperimentRunResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutiveSummary: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ReasonsToLaunch: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ReasonsNotToLaunch: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ExperimentRunResult" }),
);

export type ExperimentRunResult = typeof ExperimentRunResult.Type;

export const Application = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "Application" }),
);

export type Application = typeof Application.Type;

export const ExtensionAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ExtensionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "ExtensionAssociationSummary" }),
);

export type ExtensionAssociationSummary =
  typeof ExtensionAssociationSummary.Type;

export const ExtensionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ExtensionSummary" }),
);

export type ExtensionSummary = typeof ExtensionSummary.Type;

export const HostedConfigurationVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConfigurationProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      VersionNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      ContentType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      VersionLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "HostedConfigurationVersionSummary" }),
  );

export type HostedConfigurationVersionSummary =
  typeof HostedConfigurationVersionSummary.Type;

export const DynamicParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      Schema_isPropertyNames(Schema_String.check(schemaPattern_11)).annotate({
        identifier: "DynamicParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type DynamicParameterMap = typeof DynamicParameterMap.Type;

export const InvalidConfigurationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Constraint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Location: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InvalidConfigurationDetail" }),
);

export type InvalidConfigurationDetail = typeof InvalidConfigurationDetail.Type;

export const ValidatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidatorType" }),
);

export type ValidatorType = typeof ValidatorType.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Uri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Required: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Dynamic: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = typeof Parameter.Type;

export const DeploymentEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentEventType" }),
);

export type DeploymentEventType = typeof DeploymentEventType.Type;

export const TriggeredBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggeredBy" }),
);

export type TriggeredBy = typeof TriggeredBy.Type;

export const ActionInvocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtensionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ActionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Uri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InvocationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "ActionInvocation" }),
);

export type ActionInvocation = typeof ActionInvocation.Type;

export const TreatmentOverrideMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(schemaPattern_10)).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(32).annotate({
      expected: "a value with at most 32 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ).annotate({
      identifier: "TreatmentOverrideMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TreatmentOverrideMap = typeof TreatmentOverrideMap.Type;

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentType" }),
);

export type DeploymentType = typeof DeploymentType.Type;

export const ExperimentRunEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExperimentRunEventType" }),
);

export type ExperimentRunEventType = typeof ExperimentRunEventType.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        StringValue: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "StringValue" }),
      Schema_Struct({
        NumberValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
      }).annotate({ title: "NumberValue" }),
      Schema_Struct({
        BooleanValue: Schema_Boolean.annotate({ default: false }),
      }).annotate({ title: "BooleanValue" }),
      Schema_Struct({
        StringArray: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      }).annotate({ title: "StringArray" }),
      Schema_Struct({
        NumberArray: Schema_Array(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(25)),
      }).annotate({ title: "NumberArray" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AttributeValue" }),
);

export type AttributeValue = typeof AttributeValue.Type;

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateDeploymentStrategyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeploymentStrategyId: Schema_String.check(schemaPattern_9),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      DeploymentDurationInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      FinalBakeTimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      GrowthFactor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      GrowthType: Schema_optionalKey(optionalRestJsonMember(GrowthType)),
    }),
);

export type UpdateDeploymentStrategyRequest =
  typeof UpdateDeploymentStrategyRequest.Type;

export const CreateDeploymentStrategyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      DeploymentDurationInMinutes: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1440).annotate({
          expected: "a value less than or equal to 1440",
        }),
      ),
      FinalBakeTimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      GrowthFactor: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      GrowthType: Schema_optionalKey(optionalRestJsonMember(GrowthType)),
      ReplicateTo: Schema_optionalKey(optionalRestJsonMember(ReplicateTo)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDeploymentStrategyRequest =
  typeof CreateDeploymentStrategyRequest.Type;

export const CreateDeploymentStrategyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      DeploymentDurationInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      GrowthType: Schema_optionalKey(optionalRestJsonMember(GrowthType)),
      GrowthFactor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      FinalBakeTimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      ReplicateTo: Schema_optionalKey(optionalRestJsonMember(ReplicateTo)),
    }),
  );

export type CreateDeploymentStrategyResponseContent =
  typeof CreateDeploymentStrategyResponseContent.Type;

export const GetDeploymentStrategyResponseContent =
  CreateDeploymentStrategyResponseContent;

export type GetDeploymentStrategyResponseContent =
  typeof GetDeploymentStrategyResponseContent.Type;

export const UpdateDeploymentStrategyResponseContent =
  CreateDeploymentStrategyResponseContent;

export type UpdateDeploymentStrategyResponseContent =
  typeof UpdateDeploymentStrategyResponseContent.Type;

export const DeploymentStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    DeploymentDurationInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
    GrowthType: Schema_optionalKey(optionalRestJsonMember(GrowthType)),
    GrowthFactor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    FinalBakeTimeInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
    ReplicateTo: Schema_optionalKey(optionalRestJsonMember(ReplicateTo)),
  }).annotate({ identifier: "DeploymentStrategy" }),
);

export type DeploymentStrategy = typeof DeploymentStrategy.Type;

export const CreateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Monitors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Monitor).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateEnvironmentRequest = typeof CreateEnvironmentRequest.Type;

export const UpdateEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Monitors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Monitor).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type UpdateEnvironmentRequest = typeof UpdateEnvironmentRequest.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(EnvironmentState)),
      Monitors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Monitor).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const GetEnvironmentResponseContent = CreateEnvironmentResponseContent;

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;

export const UpdateEnvironmentResponseContent =
  CreateEnvironmentResponseContent;

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(EnvironmentState)),
    Monitors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Monitor).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const ListExperimentDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ConfigurationProfileIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      EnvironmentIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ExperimentDefinitionStatus),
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
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExperimentDefinitionsRequest =
  typeof ListExperimentDefinitionsRequest.Type;

export const ExperimentDefinitionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Hypothesis: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ExperimentDefinitionStatus),
      ),
      ConfigurationProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FlagKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ExperimentDefinitionSummary" }),
);

export type ExperimentDefinitionSummary =
  typeof ExperimentDefinitionSummary.Type;

export const CreateExtensionAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExtensionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      ExtensionVersionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ResourceIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterValueMap)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateExtensionAssociationRequest =
  typeof CreateExtensionAssociationRequest.Type;

export const CreateExtensionAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ExtensionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterValueMap)),
      ExtensionVersionNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateExtensionAssociationResponseContent =
  typeof CreateExtensionAssociationResponseContent.Type;

export const GetExtensionAssociationResponseContent =
  CreateExtensionAssociationResponseContent;

export type GetExtensionAssociationResponseContent =
  typeof GetExtensionAssociationResponseContent.Type;

export const UpdateExtensionAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExtensionAssociationId: Schema_String.check(schemaPattern),
      Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterValueMap)),
    }),
  );

export type UpdateExtensionAssociationRequest =
  typeof UpdateExtensionAssociationRequest.Type;

export const UpdateExtensionAssociationResponseContent =
  CreateExtensionAssociationResponseContent;

export type UpdateExtensionAssociationResponseContent =
  typeof UpdateExtensionAssociationResponseContent.Type;

export const AppliedExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtensionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ExtensionAssociationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterValueMap)),
  }).annotate({ identifier: "AppliedExtension" }),
);

export type AppliedExtension = typeof AppliedExtension.Type;

export const PayloadTooLargeException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Measure: Schema_optionalKey(optionalRestJsonMember(BytesMeasure)),
    Limit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }),
);

export type PayloadTooLargeException = typeof PayloadTooLargeException.Type;

export const DeleteConfigurationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      DeletionProtectionCheck: Schema_optionalKey(
        optionalRestJsonMember(DeletionProtectionCheck),
      ),
    }),
  );

export type DeleteConfigurationProfileRequest =
  typeof DeleteConfigurationProfileRequest.Type;

export const DeleteEnvironmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    DeletionProtectionCheck: Schema_optionalKey(
      optionalRestJsonMember(DeletionProtectionCheck),
    ),
  }),
);

export type DeleteEnvironmentRequest = typeof DeleteEnvironmentRequest.Type;

export const DeleteExperimentDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      ExperimentDefinitionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      DeleteType: Schema_optionalKey(optionalRestJsonMember(DeleteType)),
    }),
  );

export type DeleteExperimentDefinitionRequest =
  typeof DeleteExperimentDefinitionRequest.Type;

export const GetAccountSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeletionProtection: Schema_optionalKey(
        optionalRestJsonMember(DeletionProtectionSettings),
      ),
      VendedMetrics: Schema_optionalKey(
        optionalRestJsonMember(VendedMetricsSettings),
      ),
    }),
  );

export type GetAccountSettingsResponseContent =
  typeof GetAccountSettingsResponseContent.Type;

export const UpdateAccountSettingsRequest = GetAccountSettingsResponseContent;

export type UpdateAccountSettingsRequest =
  typeof UpdateAccountSettingsRequest.Type;

export const UpdateAccountSettingsResponseContent =
  GetAccountSettingsResponseContent;

export type UpdateAccountSettingsResponseContent =
  typeof UpdateAccountSettingsResponseContent.Type;

export const ListExperimentRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    ExperimentDefinitionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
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
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ExperimentRunStatus)),
  }),
);

export type ListExperimentRunsRequest = typeof ListExperimentRunsRequest.Type;

export const ExperimentRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperimentDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Run: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ExperimentRunStatus)),
    StartedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ExperimentRunSummary" }),
);

export type ExperimentRunSummary = typeof ExperimentRunSummary.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Application)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const ListExtensionAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExtensionAssociationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExtensionAssociationsResponseContent =
  typeof ListExtensionAssociationsResponseContent.Type;

export const ListExtensionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExtensionSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListExtensionsResponseContent =
  typeof ListExtensionsResponseContent.Type;

export const ListHostedConfigurationVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HostedConfigurationVersionSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListHostedConfigurationVersionsResponseContent =
  typeof ListHostedConfigurationVersionsResponseContent.Type;

export const StartDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    EnvironmentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    DeploymentStrategyId: Schema_String.check(schemaPattern_9),
    ConfigurationProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ConfigurationVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    KmsKeyIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    DynamicExtensionParameters: Schema_optionalKey(
      optionalRestJsonMember(DynamicParameterMap),
    ),
    LatestDeploymentNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type StartDeploymentRequest = typeof StartDeploymentRequest.Type;

export const DeploymentParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DynamicExtensionParameters: Schema_optionalKey(
      optionalRestJsonMember(DynamicParameterMap),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DeploymentParameters" }),
);

export type DeploymentParameters = typeof DeploymentParameters.Type;

export const BadRequestDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        InvalidConfiguration: Schema_Array(InvalidConfigurationDetail),
      }).annotate({ title: "InvalidConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BadRequestDetails" }),
);

export type BadRequestDetails = typeof BadRequestDetails.Type;

export const Validator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ValidatorType,
    Content: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(32768),
    ),
  }).annotate({ identifier: "Validator" }),
);

export type Validator = typeof Validator.Type;

export const ConfigurationProfileSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      LocationUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ValidatorTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ValidatorType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }).annotate({ identifier: "ConfigurationProfileSummary" }),
);

export type ConfigurationProfileSummary =
  typeof ConfigurationProfileSummary.Type;

export const ActionsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Action).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ActionsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionsMap = typeof ActionsMap.Type;

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Parameter).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_7)).annotate({
      identifier: "ParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParameterMap = typeof ParameterMap.Type;

export const DeploymentEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventType: Schema_optionalKey(optionalRestJsonMember(DeploymentEventType)),
    TriggeredBy: Schema_optionalKey(optionalRestJsonMember(TriggeredBy)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ActionInvocations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ActionInvocation)),
    ),
    OccurredAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DeploymentEvent" }),
);

export type DeploymentEvent = typeof DeploymentEvent.Type;

export const TreatmentOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Inline: TreatmentOverrideMap,
      }).annotate({ title: "Inline" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TreatmentOverrides" }),
);

export type TreatmentOverrides = typeof TreatmentOverrides.Type;

export const DeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeploymentNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    ConfigurationProfileId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ConfigurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    ConfigurationVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    DeploymentDurationInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
    GrowthType: Schema_optionalKey(optionalRestJsonMember(GrowthType)),
    GrowthFactor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    FinalBakeTimeInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(DeploymentState)),
    PercentageComplete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    StartedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    CompletedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    VersionLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(DeploymentType)),
  }).annotate({ identifier: "DeploymentSummary" }),
);

export type DeploymentSummary = typeof DeploymentSummary.Type;

export const AttributeValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_12)).annotate({
      identifier: "AttributeValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeValueMap = typeof AttributeValueMap.Type;

export const ListDeploymentStrategiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeploymentStrategy)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListDeploymentStrategiesResponseContent =
  typeof ListDeploymentStrategiesResponseContent.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Environment)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const ListExperimentDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExperimentDefinitionSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExperimentDefinitionsResponseContent =
  typeof ListExperimentDefinitionsResponseContent.Type;

export const ListExperimentRunsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExperimentRunSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExperimentRunsResponseContent =
  typeof ListExperimentRunsResponseContent.Type;

export const StopExperimentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    ExperimentDefinitionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Run: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Result: Schema_optionalKey(optionalRestJsonMember(ExperimentRunResult)),
    DeploymentParameters: Schema_optionalKey(
      optionalRestJsonMember(DeploymentParameters),
    ),
  }),
);

export type StopExperimentRunRequest = typeof StopExperimentRunRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(BadRequestReason)),
    Details: Schema_optionalKey(optionalRestJsonMember(BadRequestDetails)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const CreateConfigurationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      LocationUri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      RetrievalRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      Validators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Validator).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      KmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type CreateConfigurationProfileRequest =
  typeof CreateConfigurationProfileRequest.Type;

export const CreateConfigurationProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      LocationUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      RetrievalRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      Validators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Validator).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      KmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type CreateConfigurationProfileResponseContent =
  typeof CreateConfigurationProfileResponseContent.Type;

export const GetConfigurationProfileResponseContent =
  CreateConfigurationProfileResponseContent;

export type GetConfigurationProfileResponseContent =
  typeof GetConfigurationProfileResponseContent.Type;

export const UpdateConfigurationProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      ConfigurationProfileId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      RetrievalRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      Validators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Validator).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      KmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type UpdateConfigurationProfileRequest =
  typeof UpdateConfigurationProfileRequest.Type;

export const UpdateConfigurationProfileResponseContent =
  CreateConfigurationProfileResponseContent;

export type UpdateConfigurationProfileResponseContent =
  typeof UpdateConfigurationProfileResponseContent.Type;

export const ListConfigurationProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurationProfileSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListConfigurationProfilesResponseContent =
  typeof ListConfigurationProfilesResponseContent.Type;

export const CreateExtensionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_7),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Actions: ActionsMap,
    Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    LatestVersionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type CreateExtensionRequest = typeof CreateExtensionRequest.Type;

export const CreateExtensionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      VersionNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Actions: Schema_optionalKey(optionalRestJsonMember(ActionsMap)),
      Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
    }),
);

export type CreateExtensionResponseContent =
  typeof CreateExtensionResponseContent.Type;

export const GetExtensionResponseContent = CreateExtensionResponseContent;

export type GetExtensionResponseContent =
  typeof GetExtensionResponseContent.Type;

export const UpdateExtensionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExtensionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Actions: Schema_optionalKey(optionalRestJsonMember(ActionsMap)),
    Parameters: Schema_optionalKey(optionalRestJsonMember(ParameterMap)),
    VersionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateExtensionRequest = typeof UpdateExtensionRequest.Type;

export const UpdateExtensionResponseContent = CreateExtensionResponseContent;

export type UpdateExtensionResponseContent =
  typeof UpdateExtensionResponseContent.Type;

export const GetDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeploymentStrategyId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ConfigurationProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      DeploymentNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ConfigurationLocationUri: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ConfigurationVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      DeploymentDurationInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      GrowthType: Schema_optionalKey(optionalRestJsonMember(GrowthType)),
      GrowthFactor: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      FinalBakeTimeInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1440).annotate({
              expected: "a value less than or equal to 1440",
            }),
          ),
        ),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(DeploymentState)),
      EventLog: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeploymentEvent)),
      ),
      PercentageComplete: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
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
      StartedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CompletedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      AppliedExtensions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppliedExtension)),
      ),
      KmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      KmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      VersionLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type GetDeploymentResponseContent =
  typeof GetDeploymentResponseContent.Type;

export const StartDeploymentResponseContent = GetDeploymentResponseContent;

export type StartDeploymentResponseContent =
  typeof StartDeploymentResponseContent.Type;

export const StopDeploymentResponseContent = GetDeploymentResponseContent;

export type StopDeploymentResponseContent =
  typeof StopDeploymentResponseContent.Type;

export const StartExperimentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    ExperimentDefinitionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ExposurePercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    TreatmentOverrides: Schema_optionalKey(
      optionalRestJsonMember(TreatmentOverrides),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    DeploymentParameters: Schema_optionalKey(
      optionalRestJsonMember(DeploymentParameters),
    ),
  }),
);

export type StartExperimentRunRequest = typeof StartExperimentRunRequest.Type;

export const UpdateExperimentRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    ExperimentDefinitionIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    Run: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ExposurePercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    TreatmentOverrides: Schema_optionalKey(
      optionalRestJsonMember(TreatmentOverrides),
    ),
    DeploymentParameters: Schema_optionalKey(
      optionalRestJsonMember(DeploymentParameters),
    ),
  }),
);

export type UpdateExperimentRunRequest = typeof UpdateExperimentRunRequest.Type;

export const ExperimentRunEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    AssociatedDeployment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    EventType: Schema_optionalKey(
      optionalRestJsonMember(ExperimentRunEventType),
    ),
    OccurredAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    TriggeredBy: Schema_optionalKey(optionalRestJsonMember(TriggeredBy)),
    ExposurePercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    TreatmentOverrides: Schema_optionalKey(
      optionalRestJsonMember(TreatmentOverrides),
    ),
  }).annotate({ identifier: "ExperimentRunEvent" }),
);

export type ExperimentRunEvent = typeof ExperimentRunEvent.Type;

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeploymentSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListDeploymentsResponseContent =
  typeof ListDeploymentsResponseContent.Type;

export const FlagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
    AttributeValues: Schema_optionalKey(
      optionalRestJsonMember(AttributeValueMap),
    ),
  }).annotate({ identifier: "FlagValue" }),
);

export type FlagValue = typeof FlagValue.Type;

export const ListExperimentRunEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExperimentRunEvent)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListExperimentRunEventsResponseContent =
  typeof ListExperimentRunEventsResponseContent.Type;

export const TreatmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Weight: Schema_Number.annotate({ format: "float", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    FlagValue: FlagValue,
  }).annotate({ identifier: "TreatmentInput" }),
);

export type TreatmentInput = typeof TreatmentInput.Type;

export const Treatment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Weight: Schema_Number.annotate({ format: "float", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    FlagValue: FlagValue,
  }).annotate({ identifier: "Treatment" }),
);

export type Treatment = typeof Treatment.Type;

export const CreateExperimentDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      Name: Schema_String.check(schemaPattern_5),
      ConfigurationProfileIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      EnvironmentIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      FlagKey: Schema_String.check(schemaPattern_6),
      Treatments: Schema_Array(TreatmentInput).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      Control: TreatmentInput,
      AudienceRule: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(16384),
      ),
      Hypothesis: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      AudienceDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      LaunchCriteria: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateExperimentDefinitionRequest =
  typeof CreateExperimentDefinitionRequest.Type;

export const UpdateExperimentDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      ExperimentDefinitionIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      Treatments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TreatmentInput).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      Control: Schema_optionalKey(optionalRestJsonMember(TreatmentInput)),
      Hypothesis: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      AudienceRule: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      AudienceDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      LaunchCriteria: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type UpdateExperimentDefinitionRequest =
  typeof UpdateExperimentDefinitionRequest.Type;

export const CreateExperimentDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Hypothesis: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ExperimentDefinitionStatus),
      ),
      ConfigurationProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FlagKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      AudienceRule: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      AudienceDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      LaunchCriteria: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Treatments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Treatment).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      Control: Schema_optionalKey(optionalRestJsonMember(Treatment)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      KmsKeyIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type CreateExperimentDefinitionResponseContent =
  typeof CreateExperimentDefinitionResponseContent.Type;

export const GetExperimentDefinitionResponseContent =
  CreateExperimentDefinitionResponseContent;

export type GetExperimentDefinitionResponseContent =
  typeof GetExperimentDefinitionResponseContent.Type;

export const UpdateExperimentDefinitionResponseContent =
  CreateExperimentDefinitionResponseContent;

export type UpdateExperimentDefinitionResponseContent =
  typeof UpdateExperimentDefinitionResponseContent.Type;

export const ExperimentDefinitionSnapshot = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Hypothesis: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      ConfigurationProfileId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      EnvironmentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      FlagKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      AudienceRule: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16384),
          ),
        ),
      ),
      AudienceDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      LaunchCriteria: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Treatments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Treatment).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      Control: Schema_optionalKey(optionalRestJsonMember(Treatment)),
    }).annotate({ identifier: "ExperimentDefinitionSnapshot" }),
);

export type ExperimentDefinitionSnapshot =
  typeof ExperimentDefinitionSnapshot.Type;

export const GetExperimentRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      ExperimentDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Run: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ExperimentRunStatus)),
      ExposurePercentage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      TreatmentOverrides: Schema_optionalKey(
        optionalRestJsonMember(TreatmentOverrides),
      ),
      Result: Schema_optionalKey(optionalRestJsonMember(ExperimentRunResult)),
      StartedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      EndedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ExperimentDefinitionSnapshot: Schema_optionalKey(
        optionalRestJsonMember(ExperimentDefinitionSnapshot),
      ),
    }),
);

export type GetExperimentRunResponseContent =
  typeof GetExperimentRunResponseContent.Type;

export const StartExperimentRunResponseContent =
  GetExperimentRunResponseContent;

export type StartExperimentRunResponseContent =
  typeof StartExperimentRunResponseContent.Type;

export const StopExperimentRunResponseContent = GetExperimentRunResponseContent;

export type StopExperimentRunResponseContent =
  typeof StopExperimentRunResponseContent.Type;

export const UpdateExperimentRunResponseContent =
  GetExperimentRunResponseContent;

export type UpdateExperimentRunResponseContent =
  typeof UpdateExperimentRunResponseContent.Type;
