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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const CreateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    author: Schema_String,
    description: Schema_String,
    homePageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    labels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    licenseBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    licenseUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String,
    readmeBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    readmeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    semanticVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceCodeArchiveUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    sourceCodeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    spdxLicenseId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateApplicationRequest = typeof CreateApplicationRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateApplicationVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      SemanticVersion: Schema_String,
      sourceCodeArchiveUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sourceCodeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateApplicationVersionRequest =
  typeof CreateApplicationVersionRequest.Type;

export const CreateCloudFormationChangeSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      changeSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      semanticVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      stackId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCloudFormationChangeSetResponseContent =
  typeof CreateCloudFormationChangeSetResponseContent.Type;

export const CreateCloudFormationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      semanticVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateCloudFormationTemplateRequest =
  typeof CreateCloudFormationTemplateRequest.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const DeleteApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
  }),
);

export type DeleteApplicationRequest = typeof DeleteApplicationRequest.Type;

export const GetApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    SemanticVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetApplicationRequest = typeof GetApplicationRequest.Type;

export const GetApplicationPolicyRequest = DeleteApplicationRequest;

export type GetApplicationPolicyRequest =
  typeof GetApplicationPolicyRequest.Type;

export const GetCloudFormationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      TemplateId: Schema_String,
    }),
  );

export type GetCloudFormationTemplateRequest =
  typeof GetCloudFormationTemplateRequest.Type;

export const ListApplicationDependenciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SemanticVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type ListApplicationDependenciesRequest =
  typeof ListApplicationDependenciesRequest.Type;

export const ListApplicationVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationVersionsRequest =
  typeof ListApplicationVersionsRequest.Type;

export const ListApplicationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListApplicationsRequest = typeof ListApplicationsRequest.Type;

export const UnshareApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    organizationId: Schema_String,
  }),
);

export type UnshareApplicationRequest = typeof UnshareApplicationRequest.Type;

export const UpdateApplicationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationId: Schema_String,
    author: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    homePageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    labels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    readmeBody: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    readmeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateApplicationRequest = typeof UpdateApplicationRequest.Type;

export const ParameterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedPattern: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    allowedValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    constraintDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    defaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxLength: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minLength: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    name: Schema_String,
    noEcho: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    referencedByResources: Schema_Array(Schema_String),
    type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ParameterDefinition" }),
);

export type ParameterDefinition = typeof ParameterDefinition.Type;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Capability" }),
);

export type Capability = typeof Capability.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "ParameterValue" }),
);

export type ParameterValue = typeof ParameterValue.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ApplicationPolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: Schema_Array(Schema_String),
    principalOrgIDs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    principals: Schema_Array(Schema_String),
    statementId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApplicationPolicyStatement" }),
);

export type ApplicationPolicyStatement = typeof ApplicationPolicyStatement.Type;

export const ApplicationDependencySummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applicationId: Schema_String,
      semanticVersion: Schema_String,
    }).annotate({ identifier: "ApplicationDependencySummary" }),
);

export type ApplicationDependencySummary =
  typeof ApplicationDependencySummary.Type;

export const VersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    creationTime: Schema_String,
    semanticVersion: Schema_String,
    sourceCodeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VersionSummary" }),
);

export type VersionSummary = typeof VersionSummary.Type;

export const ApplicationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    author: Schema_String,
    creationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_String,
    homePageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    labels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    name: Schema_String,
    spdxLicenseId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ApplicationSummary" }),
);

export type ApplicationSummary = typeof ApplicationSummary.Type;

export const RollbackTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    type: Schema_String,
  }).annotate({ identifier: "RollbackTrigger" }),
);

export type RollbackTrigger = typeof RollbackTrigger.Type;

export const CreateApplicationVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      parameterDefinitions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ParameterDefinition)),
      ),
      requiredCapabilities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Capability)),
      ),
      resourcesSupported: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      semanticVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sourceCodeArchiveUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      sourceCodeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateApplicationVersionResponseContent =
  typeof CreateApplicationVersionResponseContent.Type;

export const Version = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationId: Schema_String,
    creationTime: Schema_String,
    parameterDefinitions: Schema_Array(ParameterDefinition),
    requiredCapabilities: Schema_Array(Capability),
    resourcesSupported: Schema_Boolean,
    semanticVersion: Schema_String,
    sourceCodeArchiveUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    sourceCodeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    templateUrl: Schema_String,
  }).annotate({ identifier: "Version" }),
);

export type Version = typeof Version.Type;

export const CreateCloudFormationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      expirationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      semanticVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
      templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCloudFormationTemplateResponseContent =
  typeof CreateCloudFormationTemplateResponseContent.Type;

export const GetCloudFormationTemplateResponseContent =
  CreateCloudFormationTemplateResponseContent;

export type GetCloudFormationTemplateResponseContent =
  typeof GetCloudFormationTemplateResponseContent.Type;

export const GetApplicationPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      statements: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationPolicyStatement)),
      ),
    }),
  );

export type GetApplicationPolicyResponseContent =
  typeof GetApplicationPolicyResponseContent.Type;

export const PutApplicationPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationId: Schema_String,
      statements: Schema_Array(ApplicationPolicyStatement),
    }),
);

export type PutApplicationPolicyRequest =
  typeof PutApplicationPolicyRequest.Type;

export const PutApplicationPolicyResponseContent =
  GetApplicationPolicyResponseContent;

export type PutApplicationPolicyResponseContent =
  typeof PutApplicationPolicyResponseContent.Type;

export const ListApplicationDependenciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dependencies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationDependencySummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListApplicationDependenciesResponseContent =
  typeof ListApplicationDependenciesResponseContent.Type;

export const ListApplicationVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      versions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VersionSummary)),
      ),
    }),
  );

export type ListApplicationVersionsResponseContent =
  typeof ListApplicationVersionsResponseContent.Type;

export const ListApplicationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      applications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListApplicationsResponseContent =
  typeof ListApplicationsResponseContent.Type;

export const RollbackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitoringTimeInMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rollbackTriggers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RollbackTrigger)),
    ),
  }).annotate({ identifier: "RollbackConfiguration" }),
);

export type RollbackConfiguration = typeof RollbackConfiguration.Type;

export const CreateApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      author: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      homePageUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      isVerifiedAuthor: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      labels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      licenseUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      readmeUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      spdxLicenseId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      verifiedAuthorUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      version: Schema_optionalKey(optionalRestJsonMember(Version)),
    }),
  );

export type CreateApplicationResponseContent =
  typeof CreateApplicationResponseContent.Type;

export const GetApplicationResponseContent = CreateApplicationResponseContent;

export type GetApplicationResponseContent =
  typeof GetApplicationResponseContent.Type;

export const UpdateApplicationResponseContent =
  CreateApplicationResponseContent;

export type UpdateApplicationResponseContent =
  typeof UpdateApplicationResponseContent.Type;

export const CreateCloudFormationChangeSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationId: Schema_String,
      capabilities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      changeSetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      notificationArns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      parameterOverrides: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ParameterValue)),
      ),
      resourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      rollbackConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RollbackConfiguration),
      ),
      semanticVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      stackName: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      templateId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCloudFormationChangeSetRequest =
  typeof CreateCloudFormationChangeSetRequest.Type;
