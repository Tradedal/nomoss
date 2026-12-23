// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\\/.+\\/[0-9a-zA-Z]{12,40}\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(http:|https:)+[^\\s]+[\\w]$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(s3:\\/\\/|http(s?):\\/\\/).+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,256}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^_]*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{1,128}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{6,9}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}$",
      "u",
    ),
  ),
);

export const ActivateOrganizationsAccessInput =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type ActivateOrganizationsAccessInput =
  typeof ActivateOrganizationsAccessInput.Type;

export const ActivateOrganizationsAccessOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
  );

export type ActivateOrganizationsAccessOutput =
  typeof ActivateOrganizationsAccessOutput.Type;

export const ContinueUpdateRollbackOutput = ActivateOrganizationsAccessOutput;

export type ContinueUpdateRollbackOutput =
  typeof ContinueUpdateRollbackOutput.Type;

export const CreateStackOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackId: optionalKey(Schema_String),
      OperationId: optionalKey(Schema_String),
    }),
  ),
);

export type CreateStackOutput = typeof CreateStackOutput.Type;

export const CreateStackRefactorOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackRefactorId: Schema_String,
  }),
);

export type CreateStackRefactorOutput = typeof CreateStackRefactorOutput.Type;

export const CreateStackSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSetId: optionalKey(Schema_String),
    }),
  ),
);

export type CreateStackSetOutput = typeof CreateStackSetOutput.Type;

export const DeactivateOrganizationsAccessInput =
  ActivateOrganizationsAccessInput;

export type DeactivateOrganizationsAccessInput =
  typeof DeactivateOrganizationsAccessInput.Type;

export const DeactivateOrganizationsAccessOutput =
  ActivateOrganizationsAccessOutput;

export type DeactivateOrganizationsAccessOutput =
  typeof DeactivateOrganizationsAccessOutput.Type;

export const DeactivateTypeOutput = ActivateOrganizationsAccessOutput;

export type DeactivateTypeOutput = typeof DeactivateTypeOutput.Type;

export const DeleteChangeSetOutput = ActivateOrganizationsAccessOutput;

export type DeleteChangeSetOutput = typeof DeleteChangeSetOutput.Type;

export const DeleteStackSetOutput = ActivateOrganizationsAccessOutput;

export type DeleteStackSetOutput = typeof DeleteStackSetOutput.Type;

export const DeleteTypePolicyOutput = ActivateOrganizationsAccessOutput;

export type DeleteTypePolicyOutput = typeof DeleteTypePolicyOutput.Type;

export const DeregisterTypeOutput = ActivateOrganizationsAccessOutput;

export type DeregisterTypeOutput = typeof DeregisterTypeOutput.Type;

export const DescribeResourceScanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceScanId: Schema_String,
  }),
);

export type DescribeResourceScanInput = typeof DescribeResourceScanInput.Type;

export const DescribeStackRefactorInput = CreateStackRefactorOutput;

export type DescribeStackRefactorInput = typeof DescribeStackRefactorInput.Type;

export const DescribeStackResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    LogicalResourceId: Schema_String,
  }),
);

export type DescribeStackResourceInput = typeof DescribeStackResourceInput.Type;

export const DescribeStackResourcesInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        StackName: optionalKey(Schema_String),
        LogicalResourceId: optionalKey(Schema_String),
        PhysicalResourceId: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeStackResourcesInput =
  typeof DescribeStackResourcesInput.Type;

export const EstimateTemplateCostOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Url: optionalKey(Schema_String),
    }),
  ),
);

export type EstimateTemplateCostOutput = typeof EstimateTemplateCostOutput.Type;

export const ExecuteChangeSetOutput = ActivateOrganizationsAccessOutput;

export type ExecuteChangeSetOutput = typeof ExecuteChangeSetOutput.Type;

export const ExecuteStackRefactorInput = CreateStackRefactorOutput;

export type ExecuteStackRefactorInput = typeof ExecuteStackRefactorInput.Type;

export const GetStackPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
  }),
);

export type GetStackPolicyInput = typeof GetStackPolicyInput.Type;

export const PutTypePolicyOutput = ActivateOrganizationsAccessOutput;

export type PutTypePolicyOutput = typeof PutTypePolicyOutput.Type;

export const RecordHandlerProgressOutput = ActivateOrganizationsAccessOutput;

export type RecordHandlerProgressOutput =
  typeof RecordHandlerProgressOutput.Type;

export const RollbackStackOutput = CreateStackOutput;

export type RollbackStackOutput = typeof RollbackStackOutput.Type;

export const SetTypeDefaultVersionOutput = ActivateOrganizationsAccessOutput;

export type SetTypeDefaultVersionOutput =
  typeof SetTypeDefaultVersionOutput.Type;

export const StartResourceScanOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceScanId: optionalKey(Schema_String),
    }),
  ),
);

export type StartResourceScanOutput = typeof StartResourceScanOutput.Type;

export const StopStackSetOperationOutput = ActivateOrganizationsAccessOutput;

export type StopStackSetOperationOutput =
  typeof StopStackSetOperationOutput.Type;

export const UpdateStackOutput = CreateStackOutput;

export type UpdateStackOutput = typeof UpdateStackOutput.Type;

export const UpdateTerminationProtectionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        StackId: optionalKey(Schema_String),
      }),
    ),
  );

export type UpdateTerminationProtectionOutput =
  typeof UpdateTerminationProtectionOutput.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ThirdPartyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RESOURCE"), Literal("MODULE"), Literal("HOOK")]).annotate({
    identifier: "ThirdPartyType",
  }),
);

export type ThirdPartyType = typeof ThirdPartyType.Type;

export const ThirdPartyTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "ThirdPartyTypeArn" }),
  ),
);

export type ThirdPartyTypeArn = typeof ThirdPartyTypeArn.Type;

export const PublisherId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40),
    schemaPattern_2.annotate({ identifier: "PublisherId" }),
  ),
);

export type PublisherId = typeof PublisherId.Type;

export const TypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(204),
    schemaPattern_3.annotate({ identifier: "TypeName" }),
  ),
);

export type TypeName = typeof TypeName.Type;

export const RoleARN2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "RoleARN2" }),
  ),
);

export type RoleARN2 = typeof RoleARN2.Type;

export const VersionBump = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MAJOR"), Literal("MINOR")]).annotate({
    identifier: "VersionBump",
  }),
);

export type VersionBump = typeof VersionBump.Type;

export const PrivateTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "PrivateTypeArn" }),
  ),
);

export type PrivateTypeArn = typeof PrivateTypeArn.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const StackNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_7.annotate({ identifier: "StackNameOrId" }),
  ),
);

export type StackNameOrId = typeof StackNameOrId.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const ResourceToSkip = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_8.annotate({ identifier: "ResourceToSkip" }),
  ),
);

export type ResourceToSkip = typeof ResourceToSkip.Type;

export const TemplateBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "TemplateBody" })),
);

export type TemplateBody = typeof TemplateBody.Type;

export const TemplateURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5120).annotate({ identifier: "TemplateURL" }),
  ),
);

export type TemplateURL = typeof TemplateURL.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterKey: optionalKey(Schema_String),
      ParameterValue: optionalKey(Schema_String),
      UsePreviousValue: optionalKey(Schema_Boolean),
      ResolvedValue: optionalKey(Schema_String),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CAPABILITY_IAM"),
    Literal("CAPABILITY_NAMED_IAM"),
    Literal("CAPABILITY_AUTO_EXPAND"),
  ]).annotate({ identifier: "Capability" }),
);

export type Capability = typeof Capability.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ResourceType" }),
  ),
);

export type ResourceType = typeof ResourceType.Type;

export const ChangeSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "ChangeSetName" }),
  ),
);

export type ChangeSetName = typeof ChangeSetName.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ChangeSetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATE"), Literal("UPDATE"), Literal("IMPORT")]).annotate({
    identifier: "ChangeSetType",
  }),
);

export type ChangeSetType = typeof ChangeSetType.Type;

export const OnStackFailure = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DO_NOTHING"),
    Literal("ROLLBACK"),
    Literal("DELETE"),
  ]).annotate({ identifier: "OnStackFailure" }),
);

export type OnStackFailure = typeof OnStackFailure.Type;

export const DeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("REVERT_DRIFT").annotate({ identifier: "DeploymentMode" }),
);

export type DeploymentMode = typeof DeploymentMode.Type;

export const ChangeSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_10.annotate({ identifier: "ChangeSetId" }),
  ),
);

export type ChangeSetId = typeof ChangeSetId.Type;

export const GeneratedTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "GeneratedTemplateName" }),
  ),
);

export type GeneratedTemplateName = typeof GeneratedTemplateName.Type;

export const GeneratedTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "GeneratedTemplateId" }),
  ),
);

export type GeneratedTemplateId = typeof GeneratedTemplateId.Type;

export const OnFailure = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DO_NOTHING"),
    Literal("ROLLBACK"),
    Literal("DELETE"),
  ]).annotate({ identifier: "OnFailure" }),
);

export type OnFailure = typeof OnFailure.Type;

export const StackPolicyBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16384).annotate({ identifier: "StackPolicyBody" }),
  ),
);

export type StackPolicyBody = typeof StackPolicyBody.Type;

export const StackPolicyURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5120).annotate({ identifier: "StackPolicyURL" }),
  ),
);

export type StackPolicyURL = typeof StackPolicyURL.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "Account" })),
);

export type Account = typeof Account.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_12.annotate({ identifier: "Region" })),
);

export type Region = typeof Region.Type;

export const CallAs = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF"), Literal("DELEGATED_ADMIN")]).annotate({
    identifier: "CallAs",
  }),
);

export type CallAs = typeof CallAs.Type;

export const ExecutionRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "ExecutionRoleName" }),
  ),
);

export type ExecutionRoleName = typeof ExecutionRoleName.Type;

export const PermissionModels = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SERVICE_MANAGED"), Literal("SELF_MANAGED")]).annotate({
    identifier: "PermissionModels",
  }),
);

export type PermissionModels = typeof PermissionModels.Type;

export const AutoDeployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Enabled: optionalKey(Schema_Boolean),
      RetainStacksOnAccountRemoval: optionalKey(Schema_Boolean),
      DependsOn: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "AutoDeployment" }),
  ),
);

export type AutoDeployment = typeof AutoDeployment.Type;

export const ManagedExecution = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Active: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ManagedExecution" }),
  ),
);

export type ManagedExecution = typeof ManagedExecution.Type;

export const ChangeSetNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern_14.annotate({ identifier: "ChangeSetNameOrId" }),
  ),
);

export type ChangeSetNameOrId = typeof ChangeSetNameOrId.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("FORCE_DELETE_STACK")]).annotate({
    identifier: "DeletionMode",
  }),
);

export type DeletionMode = typeof DeletionMode.Type;

export const RegistryType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RESOURCE"), Literal("MODULE"), Literal("HOOK")]).annotate({
    identifier: "RegistryType",
  }),
);

export type RegistryType = typeof RegistryType.Type;

export const TypeVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "TypeVersionId" }),
  ),
);

export type TypeVersionId = typeof TypeVersionId.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Value: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "AccountLimit" }),
  ),
);

export type AccountLimit = typeof AccountLimit.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNAVAILABLE"),
    Literal("AVAILABLE"),
    Literal("EXECUTE_IN_PROGRESS"),
    Literal("EXECUTE_COMPLETE"),
    Literal("EXECUTE_FAILED"),
    Literal("OBSOLETE"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ChangeSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_PENDING"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_COMPLETE"),
    Literal("DELETE_PENDING"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_COMPLETE"),
    Literal("DELETE_FAILED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ChangeSetStatus" }),
);

export type ChangeSetStatus = typeof ChangeSetStatus.Type;

export const StackDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DRIFTED"),
    Literal("IN_SYNC"),
    Literal("UNKNOWN"),
    Literal("NOT_CHECKED"),
  ]).annotate({ identifier: "StackDriftStatus" }),
);

export type StackDriftStatus = typeof StackDriftStatus.Type;

export const ChangeSetHooksStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PLANNING"),
    Literal("PLANNED"),
    Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "ChangeSetHooksStatus" }),
);

export type ChangeSetHooksStatus = typeof ChangeSetHooksStatus.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      FailedEvents: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "EventFilter" }),
  ),
);

export type EventFilter = typeof EventFilter.Type;

export const GeneratedTemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_PENDING"),
    Literal("UPDATE_PENDING"),
    Literal("DELETE_PENDING"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETE"),
  ]).annotate({ identifier: "GeneratedTemplateStatus" }),
);

export type GeneratedTemplateStatus = typeof GeneratedTemplateStatus.Type;

export const TemplateStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "TemplateStatusReason" }),
  ),
);

export type TemplateStatusReason = typeof TemplateStatusReason.Type;

export const TemplateProgress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourcesSucceeded: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ResourcesFailed: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ResourcesProcessing: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ResourcesPending: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "TemplateProgress" }),
  ),
);

export type TemplateProgress = typeof TemplateProgress.Type;

export const OrganizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("DISABLED"),
    Literal("DISABLED_PERMANENTLY"),
  ]).annotate({ identifier: "OrganizationStatus" }),
);

export type OrganizationStatus = typeof OrganizationStatus.Type;

export const PublisherStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("VERIFIED"), Literal("UNVERIFIED")]).annotate({
    identifier: "PublisherStatus",
  }),
);

export type PublisherStatus = typeof PublisherStatus.Type;

export const IdentityProvider = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS_Marketplace"),
    Literal("GitHub"),
    Literal("Bitbucket"),
  ]).annotate({ identifier: "IdentityProvider" }),
);

export type IdentityProvider = typeof IdentityProvider.Type;

export const PublisherProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_16.annotate({ identifier: "PublisherProfile" }),
  ),
);

export type PublisherProfile = typeof PublisherProfile.Type;

export const ResourceScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETE"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "ResourceScanStatus" }),
);

export type ResourceScanStatus = typeof ResourceScanStatus.Type;

export const StackDriftDetectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36).annotate({ identifier: "StackDriftDetectionId" }),
  ),
);

export type StackDriftDetectionId = typeof StackDriftDetectionId.Type;

export const StackDriftDetectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DETECTION_IN_PROGRESS"),
    Literal("DETECTION_FAILED"),
    Literal("DETECTION_COMPLETE"),
  ]).annotate({ identifier: "StackDriftDetectionStatus" }),
);

export type StackDriftDetectionStatus = typeof StackDriftDetectionStatus.Type;

export const StackRefactorExecutionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("UNAVAILABLE"),
      Literal("AVAILABLE"),
      Literal("OBSOLETE"),
      Literal("EXECUTE_IN_PROGRESS"),
      Literal("EXECUTE_COMPLETE"),
      Literal("EXECUTE_FAILED"),
      Literal("ROLLBACK_IN_PROGRESS"),
      Literal("ROLLBACK_COMPLETE"),
      Literal("ROLLBACK_FAILED"),
    ]).annotate({ identifier: "StackRefactorExecutionStatus" }),
);

export type StackRefactorExecutionStatus =
  typeof StackRefactorExecutionStatus.Type;

export const StackRefactorStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_COMPLETE"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_COMPLETE"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "StackRefactorStatus" }),
);

export type StackRefactorStatus = typeof StackRefactorStatus.Type;

export const StackResourceDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_SYNC"),
    Literal("MODIFIED"),
    Literal("DELETED"),
    Literal("NOT_CHECKED"),
    Literal("UNKNOWN"),
    Literal("UNSUPPORTED"),
  ]).annotate({ identifier: "StackResourceDriftStatus" }),
);

export type StackResourceDriftStatus = typeof StackResourceDriftStatus.Type;

export const TypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_17.annotate({ identifier: "TypeArn" }),
  ),
);

export type TypeArn = typeof TypeArn.Type;

export const PublicVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    schemaPattern_18.annotate({ identifier: "PublicVersionNumber" }),
  ),
);

export type PublicVersionNumber = typeof PublicVersionNumber.Type;

export const TypeTestsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PASSED"),
    Literal("FAILED"),
    Literal("IN_PROGRESS"),
    Literal("NOT_TESTED"),
  ]).annotate({ identifier: "TypeTestsStatus" }),
);

export type TypeTestsStatus = typeof TypeTestsStatus.Type;

export const TypeTestsStatusDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_19.annotate({ identifier: "TypeTestsStatusDescription" }),
  ),
);

export type TypeTestsStatusDescription = typeof TypeTestsStatusDescription.Type;

export const TypeSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16777216).annotate({ identifier: "TypeSchema" }),
  ),
);

export type TypeSchema = typeof TypeSchema.Type;

export const ProvisioningType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NON_PROVISIONABLE"),
    Literal("IMMUTABLE"),
    Literal("FULLY_MUTABLE"),
  ]).annotate({ identifier: "ProvisioningType" }),
);

export type ProvisioningType = typeof ProvisioningType.Type;

export const DeprecatedStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LIVE"), Literal("DEPRECATED")]).annotate({
    identifier: "DeprecatedStatus",
  }),
);

export type DeprecatedStatus = typeof DeprecatedStatus.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC"), Literal("PRIVATE"), Literal("ORG")]).annotate({
    identifier: "Visibility",
  }),
);

export type Visibility = typeof Visibility.Type;

export const OptionalSecureUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "OptionalSecureUrl" }),
  ),
);

export type OptionalSecureUrl = typeof OptionalSecureUrl.Type;

export const ConfigurationSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(60000),
    schemaPattern_19.annotate({ identifier: "ConfigurationSchema" }),
  ),
);

export type ConfigurationSchema = typeof ConfigurationSchema.Type;

export const RegistrationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "RegistrationToken" }),
  ),
);

export type RegistrationToken = typeof RegistrationToken.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const StackSetNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "StackSetNameOrId" }),
  ),
);

export type StackSetNameOrId = typeof StackSetNameOrId.Type;

export const TemplateFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JSON"), Literal("YAML")]).annotate({
    identifier: "TemplateFormat",
  }),
);

export type TemplateFormat = typeof TemplateFormat.Type;

export const HookInvocationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_21.annotate({ identifier: "HookInvocationId" }),
  ),
);

export type HookInvocationId = typeof HookInvocationId.Type;

export const HookInvocationPoint = /* @__PURE__ */ initializeSchema(() =>
  Literal("PRE_PROVISION").annotate({ identifier: "HookInvocationPoint" }),
);

export type HookInvocationPoint = typeof HookInvocationPoint.Type;

export const HookFailureMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FAIL"), Literal("WARN")]).annotate({
    identifier: "HookFailureMode",
  }),
);

export type HookFailureMode = typeof HookFailureMode.Type;

export const HookTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(196).annotate({ identifier: "HookTypeName" }),
  ),
);

export type HookTypeName = typeof HookTypeName.Type;

export const HookTypeVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_15.annotate({ identifier: "HookTypeVersionId" }),
  ),
);

export type HookTypeVersionId = typeof HookTypeVersionId.Type;

export const HookTypeConfigurationVersionId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_15.annotate({
        identifier: "HookTypeConfigurationVersionId",
      }),
    ),
);

export type HookTypeConfigurationVersionId =
  typeof HookTypeConfigurationVersionId.Type;

export const HookTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_22.annotate({ identifier: "HookTypeArn" }),
  ),
);

export type HookTypeArn = typeof HookTypeArn.Type;

export const HookStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HOOK_IN_PROGRESS"),
    Literal("HOOK_COMPLETE_SUCCEEDED"),
    Literal("HOOK_COMPLETE_FAILED"),
    Literal("HOOK_FAILED"),
  ]).annotate({ identifier: "HookStatus" }),
);

export type HookStatus = typeof HookStatus.Type;

export const HookStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "HookStatusReason" }),
  ),
);

export type HookStatusReason = typeof HookStatusReason.Type;

export const TemplateStage = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Original"), Literal("Processed")]).annotate({
    identifier: "TemplateStage",
  }),
);

export type TemplateStage = typeof TemplateStage.Type;

export const TemplateSummaryConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TreatUnrecognizedResourceTypesAsWarnings: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "TemplateSummaryConfig" }),
  ),
);

export type TemplateSummaryConfig = typeof TemplateSummaryConfig.Type;

export const TypePolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "TypePolicyDocument" }),
  ),
);

export type TypePolicyDocument = typeof TypePolicyDocument.Type;

export const OrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(34),
    schemaPattern_23.annotate({ identifier: "OrganizationId" }),
  ),
);

export type OrganizationId = typeof OrganizationId.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(12).annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const StackIdsUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5120),
    schemaPattern_24.annotate({ identifier: "StackIdsUrl" }),
  ),
);

export type StackIdsUrl = typeof StackIdsUrl.Type;

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_25.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof OrganizationalUnitId.Type;

export const Export = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ExportingStackId: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "Export" }),
  ),
);

export type Export = typeof Export.Type;

export const ListHookResultsTargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CHANGE_SET"),
    Literal("STACK"),
    Literal("RESOURCE"),
    Literal("CLOUD_CONTROL"),
  ]).annotate({ identifier: "ListHookResultsTargetType" }),
);

export type ListHookResultsTargetType = typeof ListHookResultsTargetType.Type;

export const HookResultId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern_26.annotate({ identifier: "HookResultId" }),
  ),
);

export type HookResultId = typeof HookResultId.Type;

export const HookCategory = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MANAGED"), Literal("CUSTOM")]).annotate({
    identifier: "HookCategory",
  }),
);

export type HookCategory = typeof HookCategory.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FULL"), Literal("PARTIAL")]).annotate({
    identifier: "ScanType",
  }),
);

export type ScanType = typeof ScanType.Type;

export const StackSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DELETED")]).annotate({
    identifier: "StackSetStatus",
  }),
);

export type StackSetStatus = typeof StackSetStatus.Type;

export const StackStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_FAILED"),
    Literal("CREATE_COMPLETE"),
    Literal("ROLLBACK_IN_PROGRESS"),
    Literal("ROLLBACK_FAILED"),
    Literal("ROLLBACK_COMPLETE"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_FAILED"),
    Literal("DELETE_COMPLETE"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_COMPLETE_CLEANUP_IN_PROGRESS"),
    Literal("UPDATE_COMPLETE"),
    Literal("UPDATE_FAILED"),
    Literal("UPDATE_ROLLBACK_IN_PROGRESS"),
    Literal("UPDATE_ROLLBACK_FAILED"),
    Literal("UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS"),
    Literal("UPDATE_ROLLBACK_COMPLETE"),
    Literal("REVIEW_IN_PROGRESS"),
    Literal("IMPORT_IN_PROGRESS"),
    Literal("IMPORT_COMPLETE"),
    Literal("IMPORT_ROLLBACK_IN_PROGRESS"),
    Literal("IMPORT_ROLLBACK_FAILED"),
    Literal("IMPORT_ROLLBACK_COMPLETE"),
  ]).annotate({ identifier: "StackStatus" }),
);

export type StackStatus = typeof StackStatus.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("IN_PROGRESS"),
    Literal("SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "StatusMessage" }),
  ),
);

export type StatusMessage = typeof StatusMessage.Type;

export const HandlerErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NotUpdatable"),
    Literal("InvalidRequest"),
    Literal("AccessDenied"),
    Literal("InvalidCredentials"),
    Literal("AlreadyExists"),
    Literal("NotFound"),
    Literal("ResourceConflict"),
    Literal("Throttling"),
    Literal("ServiceLimitExceeded"),
    Literal("NotStabilized"),
    Literal("GeneralServiceException"),
    Literal("ServiceInternalError"),
    Literal("NetworkFailure"),
    Literal("InternalFailure"),
    Literal("InvalidTypeConfiguration"),
    Literal("HandlerInternalFailure"),
    Literal("NonCompliant"),
    Literal("Unknown"),
    Literal("UnsupportedTarget"),
  ]).annotate({ identifier: "HandlerErrorCode" }),
);

export type HandlerErrorCode = typeof HandlerErrorCode.Type;

export const ResourceModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16384).annotate({ identifier: "ResourceModel" }),
  ),
);

export type ResourceModel = typeof ResourceModel.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_27.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const S3Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "S3Url" }),
  ),
);

export type S3Url = typeof S3Url.Type;

export const RequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "RequestToken" }),
  ),
);

export type RequestToken = typeof RequestToken.Type;

export const AliasName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AliasName" }),
  ),
);

export type AliasName = typeof AliasName.Type;

export const TypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(204800),
    schemaPattern_19.annotate({ identifier: "TypeConfiguration" }),
  ),
);

export type TypeConfiguration = typeof TypeConfiguration.Type;

export const TypeConfigurationAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_28.annotate({ identifier: "TypeConfigurationAlias" }),
  ),
);

export type TypeConfigurationAlias = typeof TypeConfigurationAlias.Type;

export const TypeConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_29.annotate({ identifier: "TypeConfigurationArn" }),
  ),
);

export type TypeConfigurationArn = typeof TypeConfigurationArn.Type;

export const ResourceSignalUniqueId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceSignalUniqueId" }),
  ),
);

export type ResourceSignalUniqueId = typeof ResourceSignalUniqueId.Type;

export const ResourceSignalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUCCESS"), Literal("FAILURE")]).annotate({
    identifier: "ResourceSignalStatus",
  }),
);

export type ResourceSignalStatus = typeof ResourceSignalStatus.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_19.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const StackPolicyDuringUpdateBody = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16384).annotate({
        identifier: "StackPolicyDuringUpdateBody",
      }),
    ),
);

export type StackPolicyDuringUpdateBody =
  typeof StackPolicyDuringUpdateBody.Type;

export const StackPolicyDuringUpdateURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5120).annotate({
      identifier: "StackPolicyDuringUpdateURL",
    }),
  ),
);

export type StackPolicyDuringUpdateURL = typeof StackPolicyDuringUpdateURL.Type;

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_30.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof LogGroupName.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(3).annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof ErrorCode.Type;

export const RollbackTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    Type: Schema_String,
  }).annotate({ identifier: "RollbackTrigger" }),
);

export type RollbackTrigger = typeof RollbackTrigger.Type;

export const DeploymentConfigMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("EXPRESS")]).annotate({
    identifier: "DeploymentConfigMode",
  }),
);

export type DeploymentConfigMode = typeof DeploymentConfigMode.Type;

export const GeneratedTemplateDeletionPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DELETE"), Literal("RETAIN")]).annotate({
      identifier: "GeneratedTemplateDeletionPolicy",
    }),
);

export type GeneratedTemplateDeletionPolicy =
  typeof GeneratedTemplateDeletionPolicy.Type;

export const GeneratedTemplateUpdateReplacePolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("DELETE"), Literal("RETAIN")]).annotate({
      identifier: "GeneratedTemplateUpdateReplacePolicy",
    }),
  );

export type GeneratedTemplateUpdateReplacePolicy =
  typeof GeneratedTemplateUpdateReplacePolicy.Type;

export const AccountsUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5120),
    schemaPattern_24.annotate({ identifier: "AccountsUrl" }),
  ),
);

export type AccountsUrl = typeof AccountsUrl.Type;

export const AccountFilterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("INTERSECTION"),
    Literal("DIFFERENCE"),
    Literal("UNION"),
  ]).annotate({ identifier: "AccountFilterType" }),
);

export type AccountFilterType = typeof AccountFilterType.Type;

export const RegionConcurrencyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SEQUENTIAL"), Literal("PARALLEL")]).annotate({
    identifier: "RegionConcurrencyType",
  }),
);

export type RegionConcurrencyType = typeof RegionConcurrencyType.Type;

export const ConcurrencyMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STRICT_FAILURE_TOLERANCE"),
    Literal("SOFT_FAILURE_TOLERANCE"),
  ]).annotate({ identifier: "ConcurrencyMode" }),
);

export type ConcurrencyMode = typeof ConcurrencyMode.Type;

export const ResourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    LogicalResourceId: Schema_String,
  }).annotate({ identifier: "ResourceLocation" }),
);

export type ResourceLocation = typeof ResourceLocation.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Resource").annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof ChangeType.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_STACK"),
    Literal("UPDATE_STACK"),
    Literal("DELETE_STACK"),
    Literal("CONTINUE_ROLLBACK"),
    Literal("ROLLBACK"),
    Literal("CREATE_CHANGESET"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const BeaconStackOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "BeaconStackOperationStatus" }),
);

export type BeaconStackOperationStatus = typeof BeaconStackOperationStatus.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STACK_EVENT"),
    Literal("PROGRESS_EVENT"),
    Literal("VALIDATION_ERROR"),
    Literal("PROVISIONING_ERROR"),
    Literal("HOOK_INVOCATION_ERROR"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_FAILED"),
    Literal("CREATE_COMPLETE"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_FAILED"),
    Literal("DELETE_COMPLETE"),
    Literal("DELETE_SKIPPED"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_FAILED"),
    Literal("UPDATE_COMPLETE"),
    Literal("IMPORT_FAILED"),
    Literal("IMPORT_COMPLETE"),
    Literal("IMPORT_IN_PROGRESS"),
    Literal("IMPORT_ROLLBACK_IN_PROGRESS"),
    Literal("IMPORT_ROLLBACK_FAILED"),
    Literal("IMPORT_ROLLBACK_COMPLETE"),
    Literal("EXPORT_FAILED"),
    Literal("EXPORT_COMPLETE"),
    Literal("EXPORT_IN_PROGRESS"),
    Literal("EXPORT_ROLLBACK_IN_PROGRESS"),
    Literal("EXPORT_ROLLBACK_FAILED"),
    Literal("EXPORT_ROLLBACK_COMPLETE"),
    Literal("UPDATE_ROLLBACK_IN_PROGRESS"),
    Literal("UPDATE_ROLLBACK_COMPLETE"),
    Literal("UPDATE_ROLLBACK_FAILED"),
    Literal("ROLLBACK_IN_PROGRESS"),
    Literal("ROLLBACK_COMPLETE"),
    Literal("ROLLBACK_FAILED"),
  ]).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const HookType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "HookType" }),
  ),
);

export type HookType = typeof HookType.Type;

export const DetailedStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONFIGURATION_COMPLETE"),
    Literal("VALIDATION_FAILED"),
  ]).annotate({ identifier: "DetailedStatus" }),
);

export type DetailedStatus = typeof DetailedStatus.Type;

export const ValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FAILED"), Literal("SKIPPED")]).annotate({
    identifier: "ValidationStatus",
  }),
);

export type ValidationStatus = typeof ValidationStatus.Type;

export const GeneratedTemplateResourceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("IN_PROGRESS"),
      Literal("FAILED"),
      Literal("COMPLETE"),
    ]).annotate({ identifier: "GeneratedTemplateResourceStatus" }),
);

export type GeneratedTemplateResourceStatus =
  typeof GeneratedTemplateResourceStatus.Type;

export const ResourceTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ResourceTypeFilter" }),
  ),
);

export type ResourceTypeFilter = typeof ResourceTypeFilter.Type;

export const StackInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CURRENT"),
    Literal("OUTDATED"),
    Literal("INOPERABLE"),
  ]).annotate({ identifier: "StackInstanceStatus" }),
);

export type StackInstanceStatus = typeof StackInstanceStatus.Type;

export const ModuleInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeHierarchy: optionalKey(Schema_String),
      LogicalIdHierarchy: optionalKey(Schema_String),
    }).annotate({ identifier: "ModuleInfo" }),
  ),
);

export type ModuleInfo = typeof ModuleInfo.Type;

export const PhysicalResourceIdContextKeyValuePair =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Key: Schema_String,
      Value: Schema_String,
    }).annotate({ identifier: "PhysicalResourceIdContextKeyValuePair" }),
  );

export type PhysicalResourceIdContextKeyValuePair =
  typeof PhysicalResourceIdContextKeyValuePair.Type;

export const StackSetOperationAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE"),
    Literal("UPDATE"),
    Literal("DELETE"),
    Literal("DETECT_DRIFT"),
  ]).annotate({ identifier: "StackSetOperationAction" }),
);

export type StackSetOperationAction = typeof StackSetOperationAction.Type;

export const StackSetOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RUNNING"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("STOPPING"),
    Literal("STOPPED"),
    Literal("QUEUED"),
  ]).annotate({ identifier: "StackSetOperationStatus" }),
);

export type StackSetOperationStatus = typeof StackSetOperationStatus.Type;

export const HookTargetType = /* @__PURE__ */ initializeSchema(() =>
  Literal("RESOURCE").annotate({ identifier: "HookTargetType" }),
);

export type HookTargetType = typeof HookTargetType.Type;

export const HookTargetTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_31.annotate({ identifier: "HookTargetTypeName" }),
  ),
);

export type HookTargetTypeName = typeof HookTargetTypeName.Type;

export const HookTargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_32.annotate({ identifier: "HookTargetId" }),
  ),
);

export type HookTargetId = typeof HookTargetId.Type;

export const HookTargetAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE"),
    Literal("UPDATE"),
    Literal("DELETE"),
    Literal("IMPORT"),
  ]).annotate({ identifier: "HookTargetAction" }),
);

export type HookTargetAction = typeof HookTargetAction.Type;

export const AnnotationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "AnnotationName" }),
  ),
);

export type AnnotationName = typeof AnnotationName.Type;

export const AnnotationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PASSED"), Literal("FAILED"), Literal("SKIPPED")]).annotate({
    identifier: "AnnotationStatus",
  }),
);

export type AnnotationStatus = typeof AnnotationStatus.Type;

export const RemediationMessageStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16384).annotate({
        identifier: "RemediationMessageStatusMessage",
      }),
    ),
);

export type RemediationMessageStatusMessage =
  typeof RemediationMessageStatusMessage.Type;

export const RemediationMessageRemediationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16384).annotate({
        identifier: "RemediationMessageRemediationMessage",
      }),
    ),
  );

export type RemediationMessageRemediationMessage =
  typeof RemediationMessageRemediationMessage.Type;

export const AnnotationRemediationLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(5120).annotate({ identifier: "AnnotationRemediationLink" }),
  ),
);

export type AnnotationRemediationLink = typeof AnnotationRemediationLink.Type;

export const AnnotationSeverityLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INFORMATIONAL"),
    Literal("LOW"),
    Literal("MEDIUM"),
    Literal("HIGH"),
    Literal("CRITICAL"),
  ]).annotate({ identifier: "AnnotationSeverityLevel" }),
);

export type AnnotationSeverityLevel = typeof AnnotationSeverityLevel.Type;

export const ParameterConstraints = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AllowedValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "ParameterConstraints" }),
  ),
);

export type ParameterConstraints = typeof ParameterConstraints.Type;

export const ResourceIdentifierPropertyKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "ResourceIdentifierPropertyKey",
      }),
    ),
);

export type ResourceIdentifierPropertyKey =
  typeof ResourceIdentifierPropertyKey.Type;

export const JazzResourceIdentifierProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_String).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "JazzResourceIdentifierProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type JazzResourceIdentifierProperties =
  typeof JazzResourceIdentifierProperties.Type;

export const StackInstanceFilterName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DETAILED_STATUS"),
    Literal("LAST_OPERATION_ID"),
    Literal("DRIFT_STATUS"),
  ]).annotate({ identifier: "StackInstanceFilterName" }),
);

export type StackInstanceFilterName = typeof StackInstanceFilterName.Type;

export const StackInstanceFilterValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_33.annotate({ identifier: "StackInstanceFilterValues" }),
  ),
);

export type StackInstanceFilterValues = typeof StackInstanceFilterValues.Type;

export const StackRefactorActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MOVE"), Literal("CREATE")]).annotate({
    identifier: "StackRefactorActionType",
  }),
);

export type StackRefactorActionType = typeof StackRefactorActionType.Type;

export const StackRefactorActionEntity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RESOURCE"), Literal("STACK")]).annotate({
    identifier: "StackRefactorActionEntity",
  }),
);

export type StackRefactorActionEntity = typeof StackRefactorActionEntity.Type;

export const StackRefactorDetection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTO"), Literal("MANUAL")]).annotate({
    identifier: "StackRefactorDetection",
  }),
);

export type StackRefactorDetection = typeof StackRefactorDetection.Type;

export const OperationResultFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("OPERATION_RESULT_STATUS").annotate({
    identifier: "OperationResultFilterName",
  }),
);

export type OperationResultFilterName = typeof OperationResultFilterName.Type;

export const OperationResultFilterValues = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(9),
      schemaPattern_34.annotate({ identifier: "OperationResultFilterValues" }),
    ),
);

export type OperationResultFilterValues =
  typeof OperationResultFilterValues.Type;

export const StackSetOperationResultStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("RUNNING"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
      Literal("CANCELLED"),
    ]).annotate({ identifier: "StackSetOperationResultStatus" }),
);

export type StackSetOperationResultStatus =
  typeof StackSetOperationResultStatus.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REGISTERED"),
    Literal("ACTIVATED"),
    Literal("THIRD_PARTY"),
    Literal("AWS_TYPES"),
    Literal("AWS_MANAGED"),
  ]).annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const TypeNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(204),
    schemaPattern_35.annotate({ identifier: "TypeNamePrefix" }),
  ),
);

export type TypeNamePrefix = typeof TypeNamePrefix.Type;

export const PublisherName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_19.annotate({ identifier: "PublisherName" }),
  ),
);

export type PublisherName = typeof PublisherName.Type;

export const ResourceIdentifierPropertyValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "ResourceIdentifierPropertyValue",
      }),
    ),
);

export type ResourceIdentifierPropertyValue =
  typeof ResourceIdentifierPropertyValue.Type;

export const PolicyAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Delete"),
    Literal("Retain"),
    Literal("Snapshot"),
    Literal("ReplaceAndDelete"),
    Literal("ReplaceAndRetain"),
    Literal("ReplaceAndSnapshot"),
  ]).annotate({ identifier: "PolicyAction" }),
);

export type PolicyAction = typeof PolicyAction.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Add"),
    Literal("Modify"),
    Literal("Remove"),
    Literal("Import"),
    Literal("Dynamic"),
    Literal("SyncWithActual"),
  ]).annotate({ identifier: "ChangeAction" }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const Replacement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("True"), Literal("False"), Literal("Conditional")]).annotate({
    identifier: "Replacement",
  }),
);

export type Replacement = typeof Replacement.Type;

export const ResourceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Properties"),
    Literal("Metadata"),
    Literal("CreationPolicy"),
    Literal("UpdatePolicy"),
    Literal("DeletionPolicy"),
    Literal("UpdateReplacePolicy"),
    Literal("Tags"),
  ]).annotate({ identifier: "ResourceAttribute" }),
);

export type ResourceAttribute = typeof ResourceAttribute.Type;

export const WarningType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MUTUALLY_EXCLUSIVE_PROPERTIES"),
    Literal("UNSUPPORTED_PROPERTIES"),
    Literal("MUTUALLY_EXCLUSIVE_TYPES"),
    Literal("EXCLUDED_PROPERTIES"),
    Literal("EXCLUDED_RESOURCES"),
  ]).annotate({ identifier: "WarningType" }),
);

export type WarningType = typeof WarningType.Type;

export const WarningProperty = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PropertyPath: optionalKey(Schema_String),
      Required: optionalKey(Schema_Boolean),
      Description: optionalKey(Schema_String),
    }).annotate({ identifier: "WarningProperty" }),
  ),
);

export type WarningProperty = typeof WarningProperty.Type;

export const StackInstanceDetailedStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("RUNNING"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
      Literal("CANCELLED"),
      Literal("INOPERABLE"),
      Literal("SKIPPED_SUSPENDED_ACCOUNT"),
      Literal("FAILED_IMPORT"),
    ]).annotate({ identifier: "StackInstanceDetailedStatus" }),
);

export type StackInstanceDetailedStatus =
  typeof StackInstanceDetailedStatus.Type;

export const DifferenceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ADD"), Literal("REMOVE"), Literal("NOT_EQUAL")]).annotate({
    identifier: "DifferenceType",
  }),
);

export type DifferenceType = typeof DifferenceType.Type;

export const StackSetDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DRIFTED"),
    Literal("IN_SYNC"),
    Literal("NOT_CHECKED"),
  ]).annotate({ identifier: "StackSetDriftStatus" }),
);

export type StackSetDriftStatus = typeof StackSetDriftStatus.Type;

export const StackSetDriftDetectionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("COMPLETED"),
      Literal("FAILED"),
      Literal("PARTIAL_SUCCESS"),
      Literal("IN_PROGRESS"),
      Literal("STOPPED"),
    ]).annotate({ identifier: "StackSetDriftDetectionStatus" }),
);

export type StackSetDriftDetectionStatus =
  typeof StackSetDriftDetectionStatus.Type;

export const AccountGateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUCCEEDED"), Literal("FAILED"), Literal("SKIPPED")]).annotate(
    { identifier: "AccountGateStatus" },
  ),
);

export type AccountGateStatus = typeof AccountGateStatus.Type;

export const DriftIgnoredReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MANAGED_BY_AWS"),
    Literal("WRITE_ONLY_PROPERTY"),
    Literal("SENSITIVE_PROPERTY"),
  ]).annotate({ identifier: "DriftIgnoredReason" }),
);

export type DriftIgnoredReason = typeof DriftIgnoredReason.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Static"), Literal("Dynamic")]).annotate({
    identifier: "EvaluationType",
  }),
);

export type EvaluationType = typeof EvaluationType.Type;

export const ChangeSource = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ResourceReference"),
    Literal("ParameterReference"),
    Literal("ResourceAttribute"),
    Literal("DirectModification"),
    Literal("Automatic"),
    Literal("NoModification"),
  ]).annotate({ identifier: "ChangeSource" }),
);

export type ChangeSource = typeof ChangeSource.Type;

export const RequiresRecreation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Never"),
    Literal("Conditionally"),
    Literal("Always"),
  ]).annotate({ identifier: "RequiresRecreation" }),
);

export type RequiresRecreation = typeof RequiresRecreation.Type;

export const BeforeValueFrom = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PREVIOUS_DEPLOYMENT_STATE"),
    Literal("ACTUAL_STATE"),
  ]).annotate({ identifier: "BeforeValueFrom" }),
);

export type BeforeValueFrom = typeof BeforeValueFrom.Type;

export const AfterValueFrom = /* @__PURE__ */ initializeSchema(() =>
  Literal("TEMPLATE").annotate({ identifier: "AfterValueFrom" }),
);

export type AfterValueFrom = typeof AfterValueFrom.Type;

export const LiveResourceDrift = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PreviousValue: optionalKey(Schema_String),
      ActualValue: optionalKey(Schema_String),
      DriftDetectionTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "LiveResourceDrift" }),
  ),
);

export type LiveResourceDrift = typeof LiveResourceDrift.Type;

export const AttributeChangeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Add"),
    Literal("Remove"),
    Literal("Modify"),
    Literal("SyncWithActual"),
  ]).annotate({ identifier: "AttributeChangeType" }),
);

export type AttributeChangeType = typeof AttributeChangeType.Type;

export const StageStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("NOT_APPLICABLE"),
    Literal("NOT_STARTED"),
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("PARTIAL_SUCCESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "StageStatus" }),
);

export type StageStatus = typeof StageStatus.Type;

export const InvalidOperationException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Message: optionalKey(ErrorMessage),
    }),
  ),
);

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const OperationNotFoundException = InvalidOperationException;

export type OperationNotFoundException = typeof OperationNotFoundException.Type;

export const CFNRegistryException = InvalidOperationException;

export type CFNRegistryException = typeof CFNRegistryException.Type;

export const TypeNotFoundException = InvalidOperationException;

export type TypeNotFoundException = typeof TypeNotFoundException.Type;

export const TypeConfigurationNotFoundException = InvalidOperationException;

export type TypeConfigurationNotFoundException =
  typeof TypeConfigurationNotFoundException.Type;

export const TokenAlreadyExistsException = InvalidOperationException;

export type TokenAlreadyExistsException =
  typeof TokenAlreadyExistsException.Type;

export const AlreadyExistsException = InvalidOperationException;

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const InsufficientCapabilitiesException = InvalidOperationException;

export type InsufficientCapabilitiesException =
  typeof InsufficientCapabilitiesException.Type;

export const LimitExceededException = InvalidOperationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ConcurrentResourcesLimitExceededException =
  InvalidOperationException;

export type ConcurrentResourcesLimitExceededException =
  typeof ConcurrentResourcesLimitExceededException.Type;

export const OperationIdAlreadyExistsException = InvalidOperationException;

export type OperationIdAlreadyExistsException =
  typeof OperationIdAlreadyExistsException.Type;

export const OperationInProgressException = InvalidOperationException;

export type OperationInProgressException =
  typeof OperationInProgressException.Type;

export const StackSetNotFoundException = InvalidOperationException;

export type StackSetNotFoundException = typeof StackSetNotFoundException.Type;

export const StaleRequestException = InvalidOperationException;

export type StaleRequestException = typeof StaleRequestException.Type;

export const CreatedButModifiedException = InvalidOperationException;

export type CreatedButModifiedException =
  typeof CreatedButModifiedException.Type;

export const NameAlreadyExistsException = InvalidOperationException;

export type NameAlreadyExistsException = typeof NameAlreadyExistsException.Type;

export const InvalidChangeSetStatusException = InvalidOperationException;

export type InvalidChangeSetStatusException =
  typeof InvalidChangeSetStatusException.Type;

export const GeneratedTemplateNotFoundException = InvalidOperationException;

export type GeneratedTemplateNotFoundException =
  typeof GeneratedTemplateNotFoundException.Type;

export const StackSetNotEmptyException = InvalidOperationException;

export type StackSetNotEmptyException = typeof StackSetNotEmptyException.Type;

export const ChangeSetNotFoundException = InvalidOperationException;

export type ChangeSetNotFoundException = typeof ChangeSetNotFoundException.Type;

export const ResourceScanNotFoundException = InvalidOperationException;

export type ResourceScanNotFoundException =
  typeof ResourceScanNotFoundException.Type;

export const StackInstanceNotFoundException = InvalidOperationException;

export type StackInstanceNotFoundException =
  typeof StackInstanceNotFoundException.Type;

export const StackRefactorNotFoundException = InvalidOperationException;

export type StackRefactorNotFoundException =
  typeof StackRefactorNotFoundException.Type;

export const HookResultNotFoundException = InvalidOperationException;

export type HookResultNotFoundException =
  typeof HookResultNotFoundException.Type;

export const TypePolicyNotFoundException = InvalidOperationException;

export type TypePolicyNotFoundException =
  typeof TypePolicyNotFoundException.Type;

export const StackNotFoundException = InvalidOperationException;

export type StackNotFoundException = typeof StackNotFoundException.Type;

export const ResourceScanInProgressException = InvalidOperationException;

export type ResourceScanInProgressException =
  typeof ResourceScanInProgressException.Type;

export const ValidationException = InvalidOperationException;

export type ValidationException = typeof ValidationException.Type;

export const InvalidStateTransitionException = InvalidOperationException;

export type InvalidStateTransitionException =
  typeof InvalidStateTransitionException.Type;

export const OperationStatusCheckFailedException = InvalidOperationException;

export type OperationStatusCheckFailedException =
  typeof OperationStatusCheckFailedException.Type;

export const ResourceScanLimitExceededException = InvalidOperationException;

export type ResourceScanLimitExceededException =
  typeof ResourceScanLimitExceededException.Type;

export const DescribePublisherInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PublisherId: optionalKey(PublisherId),
    }),
  ),
);

export type DescribePublisherInput = typeof DescribePublisherInput.Type;

export const RegisterPublisherOutput = DescribePublisherInput;

export type RegisterPublisherOutput = typeof RegisterPublisherOutput.Type;

export const RequiredActivatedType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeNameAlias: optionalKey(TypeName),
      OriginalTypeName: optionalKey(TypeName),
      PublisherId: optionalKey(PublisherId),
      SupportedMajorVersions: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(65535).annotate({
                expected: "a value less than or equal to 65535",
              }),
            ),
          ),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "RequiredActivatedType" }),
  ),
);

export type RequiredActivatedType = typeof RequiredActivatedType.Type;

export const ActivateTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(PrivateTypeArn),
    }),
  ),
);

export type ActivateTypeOutput = typeof ActivateTypeOutput.Type;

export const DeactivateTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeName: optionalKey(TypeName),
      Type: optionalKey(ThirdPartyType),
      Arn: optionalKey(PrivateTypeArn),
    }),
  ),
);

export type DeactivateTypeInput = typeof DeactivateTypeInput.Type;

export const CancelUpdateStackInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    ClientRequestToken: optionalKey(ClientRequestToken),
  }),
);

export type CancelUpdateStackInput = typeof CancelUpdateStackInput.Type;

export const CreateStackInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OperationId: optionalKey(ClientRequestToken),
    }),
  ),
);

export type CreateStackInstancesOutput = typeof CreateStackInstancesOutput.Type;

export const DeleteStackInstancesOutput = CreateStackInstancesOutput;

export type DeleteStackInstancesOutput = typeof DeleteStackInstancesOutput.Type;

export const DetectStackSetDriftOutput = CreateStackInstancesOutput;

export type DetectStackSetDriftOutput = typeof DetectStackSetDriftOutput.Type;

export const ImportStacksToStackSetOutput = CreateStackInstancesOutput;

export type ImportStacksToStackSetOutput =
  typeof ImportStacksToStackSetOutput.Type;

export const UpdateStackInstancesOutput = CreateStackInstancesOutput;

export type UpdateStackInstancesOutput = typeof UpdateStackInstancesOutput.Type;

export const UpdateStackSetOutput = CreateStackInstancesOutput;

export type UpdateStackSetOutput = typeof UpdateStackSetOutput.Type;

export const DetectStackDriftInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: StackNameOrId,
    LogicalResourceIds: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(200)),
        "member",
        true,
      ),
    ),
  }),
);

export type DetectStackDriftInput = typeof DetectStackDriftInput.Type;

export const DetectStackResourceDriftInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackName: StackNameOrId,
      LogicalResourceId: Schema_String,
    }),
);

export type DetectStackResourceDriftInput =
  typeof DetectStackResourceDriftInput.Type;

export const UpdateTerminationProtectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableTerminationProtection: Schema_Boolean,
      StackName: StackNameOrId,
    }),
  );

export type UpdateTerminationProtectionInput =
  typeof UpdateTerminationProtectionInput.Type;

export const ContinueUpdateRollbackInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackName: StackNameOrId,
      RoleARN: optionalKey(RoleARN),
      ResourcesToSkip: optionalKey(
        awsXmlList(Schema_Array(ResourceToSkip), "member", true),
      ),
      ClientRequestToken: optionalKey(ClientRequestToken),
      ForceRollback: optionalKey(Schema_Boolean),
    }),
);

export type ContinueUpdateRollbackInput =
  typeof ContinueUpdateRollbackInput.Type;

export const ValidateTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TemplateBody: optionalKey(TemplateBody),
      TemplateURL: optionalKey(TemplateURL),
    }),
  ),
);

export type ValidateTemplateInput = typeof ValidateTemplateInput.Type;

export const StackDefinition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackName: optionalKey(Schema_String),
      TemplateBody: optionalKey(TemplateBody),
      TemplateURL: optionalKey(TemplateURL),
    }).annotate({ identifier: "StackDefinition" }),
  ),
);

export type StackDefinition = typeof StackDefinition.Type;

export const EstimateTemplateCostInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TemplateBody: optionalKey(TemplateBody),
      TemplateURL: optionalKey(TemplateURL),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "member", true),
      ),
    }),
  ),
);

export type EstimateTemplateCostInput = typeof EstimateTemplateCostInput.Type;

export const Warnings = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UnrecognizedResourceTypes: optionalKey(
        awsXmlList(Schema_Array(ResourceType), "member", true),
      ),
    }).annotate({ identifier: "Warnings" }),
  ),
);

export type Warnings = typeof Warnings.Type;

export const TemplateParameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterKey: optionalKey(Schema_String),
      DefaultValue: optionalKey(Schema_String),
      NoEcho: optionalKey(Schema_Boolean),
      Description: optionalKey(Description),
    }).annotate({ identifier: "TemplateParameter" }),
  ),
);

export type TemplateParameter = typeof TemplateParameter.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OutputKey: optionalKey(Schema_String),
      OutputValue: optionalKey(Schema_String),
      Description: optionalKey(Description),
      ExportName: optionalKey(Schema_String),
    }).annotate({ identifier: "Output" }),
  ),
);

export type Output = typeof Output.Type;

export const CreateChangeSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Id: optionalKey(ChangeSetId),
      StackId: optionalKey(Schema_String),
    }),
  ),
);

export type CreateChangeSetOutput = typeof CreateChangeSetOutput.Type;

export const DeleteGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GeneratedTemplateName: GeneratedTemplateName,
    }),
);

export type DeleteGeneratedTemplateInput =
  typeof DeleteGeneratedTemplateInput.Type;

export const DescribeGeneratedTemplateInput = DeleteGeneratedTemplateInput;

export type DescribeGeneratedTemplateInput =
  typeof DescribeGeneratedTemplateInput.Type;

export const CreateGeneratedTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        GeneratedTemplateId: optionalKey(GeneratedTemplateId),
      }),
    ),
);

export type CreateGeneratedTemplateOutput =
  typeof CreateGeneratedTemplateOutput.Type;

export const UpdateGeneratedTemplateOutput = CreateGeneratedTemplateOutput;

export type UpdateGeneratedTemplateOutput =
  typeof UpdateGeneratedTemplateOutput.Type;

export const GetStackPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackPolicyBody: optionalKey(StackPolicyBody),
    }),
  ),
);

export type GetStackPolicyOutput = typeof GetStackPolicyOutput.Type;

export const SetStackPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    StackPolicyBody: optionalKey(StackPolicyBody),
    StackPolicyURL: optionalKey(StackPolicyURL),
  }),
);

export type SetStackPolicyInput = typeof SetStackPolicyInput.Type;

export const DeleteStackSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    CallAs: optionalKey(CallAs),
  }),
);

export type DeleteStackSetInput = typeof DeleteStackSetInput.Type;

export const DescribeOrganizationsAccessInput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CallAs: optionalKey(CallAs),
      }),
    ),
  );

export type DescribeOrganizationsAccessInput =
  typeof DescribeOrganizationsAccessInput.Type;

export const DescribeStackInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    StackInstanceAccount: Account,
    StackInstanceRegion: Region,
    CallAs: optionalKey(CallAs),
  }),
);

export type DescribeStackInstanceInput = typeof DescribeStackInstanceInput.Type;

export const DescribeStackSetInput = DeleteStackSetInput;

export type DescribeStackSetInput = typeof DescribeStackSetInput.Type;

export const DescribeStackSetOperationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackSetName: Schema_String,
      OperationId: ClientRequestToken,
      CallAs: optionalKey(CallAs),
    }),
);

export type DescribeStackSetOperationInput =
  typeof DescribeStackSetOperationInput.Type;

export const StopStackSetOperationInput = DescribeStackSetOperationInput;

export type StopStackSetOperationInput = typeof StopStackSetOperationInput.Type;

export const DeleteChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeSetName: ChangeSetNameOrId,
    StackName: optionalKey(StackNameOrId),
  }),
);

export type DeleteChangeSetInput = typeof DeleteChangeSetInput.Type;

export const ExecuteChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeSetName: ChangeSetNameOrId,
    StackName: optionalKey(StackNameOrId),
    ClientRequestToken: optionalKey(ClientRequestToken),
    DisableRollback: optionalKey(Schema_Boolean),
    RetainExceptOnCreate: optionalKey(Schema_Boolean),
  }),
);

export type ExecuteChangeSetInput = typeof ExecuteChangeSetInput.Type;

export const DeleteTypePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: RegistryType,
    TypeName: TypeName,
  }),
);

export type DeleteTypePolicyInput = typeof DeleteTypePolicyInput.Type;

export const GetTypePolicyInput = DeleteTypePolicyInput;

export type GetTypePolicyInput = typeof GetTypePolicyInput.Type;

export const DeregisterTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(PrivateTypeArn),
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      VersionId: optionalKey(TypeVersionId),
    }),
  ),
);

export type DeregisterTypeInput = typeof DeregisterTypeInput.Type;

export const SetTypeDefaultVersionInput = DeregisterTypeInput;

export type SetTypeDefaultVersionInput = typeof SetTypeDefaultVersionInput.Type;

export const DescribeAccountLimitsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInput.Type;

export const DescribeChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeSetName: ChangeSetNameOrId,
    StackName: optionalKey(StackNameOrId),
    NextToken: optionalKey(NextToken),
    IncludePropertyValues: optionalKey(Schema_Boolean),
  }),
);

export type DescribeChangeSetInput = typeof DescribeChangeSetInput.Type;

export const DescribeChangeSetHooksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChangeSetName: ChangeSetNameOrId,
      StackName: optionalKey(StackNameOrId),
      NextToken: optionalKey(NextToken),
      LogicalResourceId: optionalKey(Schema_String),
    }),
);

export type DescribeChangeSetHooksInput =
  typeof DescribeChangeSetHooksInput.Type;

export const DescribeStackEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    NextToken: optionalKey(NextToken),
  }),
);

export type DescribeStackEventsInput = typeof DescribeStackEventsInput.Type;

export const DescribeStacksInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackName: optionalKey(Schema_String),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type DescribeStacksInput = typeof DescribeStacksInput.Type;

export const ListChangeSetsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: StackNameOrId,
    NextToken: optionalKey(NextToken),
  }),
);

export type ListChangeSetsInput = typeof ListChangeSetsInput.Type;

export const ListExportsInput = DescribeAccountLimitsInput;

export type ListExportsInput = typeof ListExportsInput.Type;

export const ListGeneratedTemplatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(NextToken),
        MaxResults: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }),
    ),
);

export type ListGeneratedTemplatesInput =
  typeof ListGeneratedTemplatesInput.Type;

export const ListImportsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportName: Schema_String,
    NextToken: optionalKey(NextToken),
  }),
);

export type ListImportsInput = typeof ListImportsInput.Type;

export const ListImportsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Imports: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListImportsOutput = typeof ListImportsOutput.Type;

export const ListStackRefactorActionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackRefactorId: Schema_String,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListStackRefactorActionsInput =
  typeof ListStackRefactorActionsInput.Type;

export const ListStackResourcesInput = DescribeStackEventsInput;

export type ListStackResourcesInput = typeof ListStackResourcesInput.Type;

export const ListStackSetOperationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackSetName: Schema_String,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CallAs: optionalKey(CallAs),
    }),
);

export type ListStackSetOperationsInput =
  typeof ListStackSetOperationsInput.Type;

export const DescribeAccountLimitsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AccountLimits: optionalKey(
          awsXmlList(Schema_Array(AccountLimit), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type DescribeAccountLimitsOutput =
  typeof DescribeAccountLimitsOutput.Type;

export const ChangeSetSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackId: optionalKey(Schema_String),
      StackName: optionalKey(Schema_String),
      ChangeSetId: optionalKey(ChangeSetId),
      ChangeSetName: optionalKey(ChangeSetName),
      ExecutionStatus: optionalKey(ExecutionStatus),
      Status: optionalKey(ChangeSetStatus),
      StatusReason: optionalKey(Schema_String),
      CreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Description: optionalKey(Description),
      IncludeNestedStacks: optionalKey(Schema_Boolean),
      ParentChangeSetId: optionalKey(ChangeSetId),
      RootChangeSetId: optionalKey(ChangeSetId),
      ImportExistingResources: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ChangeSetSummary" }),
  ),
);

export type ChangeSetSummary = typeof ChangeSetSummary.Type;

export const StackDriftInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackDriftStatus: StackDriftStatus,
    LastCheckTimestamp: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "StackDriftInformation" }),
);

export type StackDriftInformation = typeof StackDriftInformation.Type;

export const StackDriftInformationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackDriftStatus: StackDriftStatus,
      LastCheckTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StackDriftInformationSummary" }),
);

export type StackDriftInformationSummary =
  typeof StackDriftInformationSummary.Type;

export const DescribeEventsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackName: optionalKey(StackNameOrId),
      ChangeSetName: optionalKey(ChangeSetNameOrId),
      OperationId: optionalKey(Schema_String),
      Filters: optionalKey(EventFilter),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type DescribeEventsInput = typeof DescribeEventsInput.Type;

export const GetGeneratedTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(GeneratedTemplateStatus),
      TemplateBody: optionalKey(TemplateBody),
    }),
  ),
);

export type GetGeneratedTemplateOutput = typeof GetGeneratedTemplateOutput.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GeneratedTemplateId: optionalKey(GeneratedTemplateId),
      GeneratedTemplateName: optionalKey(GeneratedTemplateName),
      Status: optionalKey(GeneratedTemplateStatus),
      StatusReason: optionalKey(TemplateStatusReason),
      CreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastUpdatedTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NumberOfResources: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "TemplateSummary" }),
  ),
);

export type TemplateSummary = typeof TemplateSummary.Type;

export const DescribeOrganizationsAccessOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Status: optionalKey(OrganizationStatus),
      }),
    ),
  );

export type DescribeOrganizationsAccessOutput =
  typeof DescribeOrganizationsAccessOutput.Type;

export const DescribePublisherOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PublisherId: optionalKey(PublisherId),
      PublisherStatus: optionalKey(PublisherStatus),
      IdentityProvider: optionalKey(IdentityProvider),
      PublisherProfile: optionalKey(PublisherProfile),
    }),
  ),
);

export type DescribePublisherOutput = typeof DescribePublisherOutput.Type;

export const DescribeStackDriftDetectionStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackDriftDetectionId: StackDriftDetectionId,
    }),
  );

export type DescribeStackDriftDetectionStatusInput =
  typeof DescribeStackDriftDetectionStatusInput.Type;

export const DetectStackDriftOutput = DescribeStackDriftDetectionStatusInput;

export type DetectStackDriftOutput = typeof DetectStackDriftOutput.Type;

export const DescribeStackDriftDetectionStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackId: Schema_String,
      StackDriftDetectionId: StackDriftDetectionId,
      StackDriftStatus: optionalKey(StackDriftStatus),
      DetectionStatus: StackDriftDetectionStatus,
      DetectionStatusReason: optionalKey(Schema_String),
      DriftedStackResourceCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      Timestamp: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type DescribeStackDriftDetectionStatusOutput =
  typeof DescribeStackDriftDetectionStatusOutput.Type;

export const ListStackRefactorsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ExecutionStatusFilter: optionalKey(
        awsXmlList(Schema_Array(StackRefactorExecutionStatus), "member", true),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  ),
);

export type ListStackRefactorsInput = typeof ListStackRefactorsInput.Type;

export const DescribeStackRefactorOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Description: optionalKey(Description),
        StackRefactorId: optionalKey(Schema_String),
        StackIds: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
        ExecutionStatus: optionalKey(StackRefactorExecutionStatus),
        ExecutionStatusReason: optionalKey(Schema_String),
        Status: optionalKey(StackRefactorStatus),
        StatusReason: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeStackRefactorOutput =
  typeof DescribeStackRefactorOutput.Type;

export const StackRefactorSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackRefactorId: optionalKey(Schema_String),
      Description: optionalKey(Description),
      ExecutionStatus: optionalKey(StackRefactorExecutionStatus),
      ExecutionStatusReason: optionalKey(Schema_String),
      Status: optionalKey(StackRefactorStatus),
      StatusReason: optionalKey(Schema_String),
    }).annotate({ identifier: "StackRefactorSummary" }),
  ),
);

export type StackRefactorSummary = typeof StackRefactorSummary.Type;

export const DescribeStackResourceDriftsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackName: StackNameOrId,
      StackResourceDriftStatusFilters: optionalKey(
        awsXmlList(
          Schema_Array(StackResourceDriftStatus).check(
            isMinLength(1),
            isMaxLength(4),
          ),
          "member",
          true,
        ),
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeStackResourceDriftsInput =
  typeof DescribeStackResourceDriftsInput.Type;

export const StackResourceDriftInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackResourceDriftStatus: StackResourceDriftStatus,
      LastCheckTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StackResourceDriftInformation" }),
);

export type StackResourceDriftInformation =
  typeof StackResourceDriftInformation.Type;

export const StackResourceDriftInformationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackResourceDriftStatus: StackResourceDriftStatus,
      LastCheckTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StackResourceDriftInformationSummary" }),
  );

export type StackResourceDriftInformationSummary =
  typeof StackResourceDriftInformationSummary.Type;

export const PublishTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PublicTypeArn: optionalKey(TypeArn),
    }),
  ),
);

export type PublishTypeOutput = typeof PublishTypeOutput.Type;

export const TestTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeVersionArn: optionalKey(TypeArn),
    }),
  ),
);

export type TestTypeOutput = typeof TestTypeOutput.Type;

export const DescribeTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      Arn: optionalKey(TypeArn),
      VersionId: optionalKey(TypeVersionId),
      PublisherId: optionalKey(PublisherId),
      PublicVersionNumber: optionalKey(PublicVersionNumber),
    }),
  ),
);

export type DescribeTypeInput = typeof DescribeTypeInput.Type;

export const PublishTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(ThirdPartyType),
      Arn: optionalKey(PrivateTypeArn),
      TypeName: optionalKey(TypeName),
      PublicVersionNumber: optionalKey(PublicVersionNumber),
    }),
  ),
);

export type PublishTypeInput = typeof PublishTypeInput.Type;

export const TypeVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      VersionId: optionalKey(TypeVersionId),
      IsDefaultVersion: optionalKey(Schema_Boolean),
      Arn: optionalKey(TypeArn),
      TimeCreated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Description: optionalKey(Description),
      PublicVersionNumber: optionalKey(PublicVersionNumber),
    }).annotate({ identifier: "TypeVersionSummary" }),
  ),
);

export type TypeVersionSummary = typeof TypeVersionSummary.Type;

export const ListTypeVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      Arn: optionalKey(TypeArn),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
      DeprecatedStatus: optionalKey(DeprecatedStatus),
      PublisherId: optionalKey(PublisherId),
    }),
  ),
);

export type ListTypeVersionsInput = typeof ListTypeVersionsInput.Type;

export const DescribeTypeRegistrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegistrationToken: RegistrationToken,
    }),
);

export type DescribeTypeRegistrationInput =
  typeof DescribeTypeRegistrationInput.Type;

export const ListTypeRegistrationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        RegistrationTokenList: optionalKey(
          awsXmlList(Schema_Array(RegistrationToken), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type ListTypeRegistrationsOutput =
  typeof ListTypeRegistrationsOutput.Type;

export const RegisterTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RegistrationToken: optionalKey(RegistrationToken),
    }),
  ),
);

export type RegisterTypeOutput = typeof RegisterTypeOutput.Type;

export const DescribeTypeRegistrationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ProgressStatus: optionalKey(RegistrationStatus),
        Description: optionalKey(Description),
        TypeArn: optionalKey(TypeArn),
        TypeVersionArn: optionalKey(TypeArn),
      }),
    ),
);

export type DescribeTypeRegistrationOutput =
  typeof DescribeTypeRegistrationOutput.Type;

export const ListTypeRegistrationsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      TypeArn: optionalKey(TypeArn),
      RegistrationStatusFilter: optionalKey(RegistrationStatus),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListTypeRegistrationsInput = typeof ListTypeRegistrationsInput.Type;

export const ListStackInstanceResourceDriftsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackSetName: StackSetNameOrId,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      StackInstanceResourceDriftStatuses: optionalKey(
        awsXmlList(
          Schema_Array(StackResourceDriftStatus).check(
            isMinLength(1),
            isMaxLength(4),
          ),
          "member",
          true,
        ),
      ),
      StackInstanceAccount: Account,
      StackInstanceRegion: Region,
      OperationId: ClientRequestToken,
      CallAs: optionalKey(CallAs),
    }),
  );

export type ListStackInstanceResourceDriftsInput =
  typeof ListStackInstanceResourceDriftsInput.Type;

export const ListStackSetAutoDeploymentTargetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackSetName: StackSetNameOrId,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CallAs: optionalKey(CallAs),
    }),
  );

export type ListStackSetAutoDeploymentTargetsInput =
  typeof ListStackSetAutoDeploymentTargetsInput.Type;

export const GetGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: optionalKey(TemplateFormat),
    GeneratedTemplateName: GeneratedTemplateName,
  }),
);

export type GetGeneratedTemplateInput = typeof GetGeneratedTemplateInput.Type;

export const GetHookResultInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HookResultId: optionalKey(HookInvocationId),
    }),
  ),
);

export type GetHookResultInput = typeof GetHookResultInput.Type;

export const GetTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackName: optionalKey(Schema_String),
      ChangeSetName: optionalKey(ChangeSetNameOrId),
      TemplateStage: optionalKey(TemplateStage),
    }),
  ),
);

export type GetTemplateInput = typeof GetTemplateInput.Type;

export const GetTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TemplateBody: optionalKey(TemplateBody),
      StagesAvailable: optionalKey(
        awsXmlList(Schema_Array(TemplateStage), "member", true),
      ),
    }),
  ),
);

export type GetTemplateOutput = typeof GetTemplateOutput.Type;

export const GetTemplateSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TemplateBody: optionalKey(TemplateBody),
      TemplateURL: optionalKey(TemplateURL),
      StackName: optionalKey(StackNameOrId),
      StackSetName: optionalKey(StackSetNameOrId),
      CallAs: optionalKey(CallAs),
      TemplateSummaryConfig: optionalKey(TemplateSummaryConfig),
    }),
  ),
);

export type GetTemplateSummaryInput = typeof GetTemplateSummaryInput.Type;

export const PutTypePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: RegistryType,
    TypeName: TypeName,
    PolicyDocument: TypePolicyDocument,
  }),
);

export type PutTypePolicyInput = typeof PutTypePolicyInput.Type;

export const GetTypePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyDocument: optionalKey(TypePolicyDocument),
      OrganizationId: optionalKey(OrganizationId),
      OwnerAccountId: optionalKey(AccountId),
      UpdatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }),
  ),
);

export type GetTypePolicyOutput = typeof GetTypePolicyOutput.Type;

export const StackSetAutoDeploymentTargetSummary =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        OrganizationalUnitId: optionalKey(OrganizationalUnitId),
        Regions: optionalKey(awsXmlList(Schema_Array(Region), "member", true)),
      }).annotate({ identifier: "StackSetAutoDeploymentTargetSummary" }),
    ),
  );

export type StackSetAutoDeploymentTargetSummary =
  typeof StackSetAutoDeploymentTargetSummary.Type;

export const ListExportsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Exports: optionalKey(awsXmlList(Schema_Array(Export), "member", true)),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListExportsOutput = typeof ListExportsOutput.Type;

export const ListHookResultsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetType: optionalKey(ListHookResultsTargetType),
      TargetId: optionalKey(HookResultId),
      TypeArn: optionalKey(HookTypeArn),
      Status: optionalKey(HookStatus),
      NextToken: optionalKey(NextToken),
      HookCategory: optionalKey(HookCategory),
    }),
  ),
);

export type ListHookResultsInput = typeof ListHookResultsInput.Type;

export const HookResultSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HookResultId: optionalKey(HookInvocationId),
      InvocationPoint: optionalKey(HookInvocationPoint),
      FailureMode: optionalKey(HookFailureMode),
      TypeName: optionalKey(HookTypeName),
      TypeVersionId: optionalKey(HookTypeVersionId),
      TypeConfigurationVersionId: optionalKey(HookTypeConfigurationVersionId),
      Status: optionalKey(HookStatus),
      HookStatusReason: optionalKey(HookStatusReason),
      InvokedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TargetType: optionalKey(ListHookResultsTargetType),
      TargetId: optionalKey(HookResultId),
      TypeArn: optionalKey(HookTypeArn),
      HookExecutionTarget: optionalKey(HookResultId),
      HookCategory: optionalKey(HookCategory),
    }).annotate({ identifier: "HookResultSummary" }),
  ),
);

export type HookResultSummary = typeof HookResultSummary.Type;

export const ListResourceScanResourcesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceScanId: Schema_String,
      ResourceIdentifier: optionalKey(Schema_String),
      ResourceTypePrefix: optionalKey(Schema_String),
      TagKey: optionalKey(TagKey),
      TagValue: optionalKey(TagValue),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type ListResourceScanResourcesInput =
  typeof ListResourceScanResourcesInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ListResourceScansInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      ScanTypeFilter: optionalKey(ScanType),
    }),
  ),
);

export type ListResourceScansInput = typeof ListResourceScansInput.Type;

export const ResourceScanSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceScanId: optionalKey(Schema_String),
      Status: optionalKey(ResourceScanStatus),
      StatusReason: optionalKey(Schema_String),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      PercentageCompleted: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ScanType: optionalKey(ScanType),
    }).annotate({ identifier: "ResourceScanSummary" }),
  ),
);

export type ResourceScanSummary = typeof ResourceScanSummary.Type;

export const ListStackSetsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Status: optionalKey(StackSetStatus),
      CallAs: optionalKey(CallAs),
    }),
  ),
);

export type ListStackSetsInput = typeof ListStackSetsInput.Type;

export const StackSetSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSetName: optionalKey(Schema_String),
      StackSetId: optionalKey(Schema_String),
      Description: optionalKey(Description),
      Status: optionalKey(StackSetStatus),
      AutoDeployment: optionalKey(AutoDeployment),
      PermissionModel: optionalKey(PermissionModels),
      DriftStatus: optionalKey(StackDriftStatus),
      LastDriftCheckTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ManagedExecution: optionalKey(ManagedExecution),
    }).annotate({ identifier: "StackSetSummary" }),
  ),
);

export type StackSetSummary = typeof StackSetSummary.Type;

export const ListStacksInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(NextToken),
      StackStatusFilter: optionalKey(
        awsXmlList(Schema_Array(StackStatus), "member", true),
      ),
    }),
  ),
);

export type ListStacksInput = typeof ListStacksInput.Type;

export const RecordHandlerProgressInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BearerToken: ClientToken,
    OperationStatus: OperationStatus,
    CurrentOperationStatus: optionalKey(OperationStatus),
    StatusMessage: optionalKey(StatusMessage),
    ErrorCode: optionalKey(HandlerErrorCode),
    ResourceModel: optionalKey(ResourceModel),
    ClientRequestToken: optionalKey(ClientRequestToken),
  }),
);

export type RecordHandlerProgressInput = typeof RecordHandlerProgressInput.Type;

export const RegisterPublisherInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AcceptTermsAndConditions: optionalKey(Schema_Boolean),
      ConnectionArn: optionalKey(ConnectionArn),
    }),
  ),
);

export type RegisterPublisherInput = typeof RegisterPublisherInput.Type;

export const RemoveAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AliasName: AliasName,
  }),
);

export type RemoveAliasInput = typeof RemoveAliasInput.Type;

export const SetAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    AliasName: AliasName,
  }),
);

export type SetAliasInput = typeof SetAliasInput.Type;

export const SetTypeConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TypeArn: optionalKey(TypeArn),
    Configuration: TypeConfiguration,
    ConfigurationAlias: optionalKey(TypeConfigurationAlias),
    TypeName: optionalKey(TypeName),
    Type: optionalKey(ThirdPartyType),
  }),
);

export type SetTypeConfigurationInput = typeof SetTypeConfigurationInput.Type;

export const SetTypeConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ConfigurationArn: optionalKey(TypeConfigurationArn),
    }),
  ),
);

export type SetTypeConfigurationOutput = typeof SetTypeConfigurationOutput.Type;

export const TypeConfigurationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        TypeArn: optionalKey(TypeArn),
        TypeConfigurationAlias: optionalKey(TypeConfigurationAlias),
        TypeConfigurationArn: optionalKey(TypeConfigurationArn),
        Type: optionalKey(ThirdPartyType),
        TypeName: optionalKey(TypeName),
      }).annotate({ identifier: "TypeConfigurationIdentifier" }),
    ),
);

export type TypeConfigurationIdentifier =
  typeof TypeConfigurationIdentifier.Type;

export const TypeConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(TypeConfigurationArn),
      Alias: optionalKey(TypeConfigurationAlias),
      Configuration: optionalKey(TypeConfiguration),
      LastUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TypeArn: optionalKey(TypeArn),
      TypeName: optionalKey(TypeName),
      IsDefaultConfiguration: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "TypeConfigurationDetails" }),
  ),
);

export type TypeConfigurationDetails = typeof TypeConfigurationDetails.Type;

export const SignalResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: StackNameOrId,
    LogicalResourceId: Schema_String,
    UniqueId: ResourceSignalUniqueId,
    Status: ResourceSignalStatus,
  }),
);

export type SignalResourceInput = typeof SignalResourceInput.Type;

export const TestTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(TypeArn),
      Type: optionalKey(ThirdPartyType),
      TypeName: optionalKey(TypeName),
      VersionId: optionalKey(TypeVersionId),
      LogDeliveryBucket: optionalKey(S3Bucket),
    }),
  ),
);

export type TestTypeInput = typeof TestTypeInput.Type;

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogRoleArn: RoleARN2,
    LogGroupName: LogGroupName,
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = typeof LoggingConfig.Type;

export const RollbackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RollbackTriggers: optionalKey(
        awsXmlList(
          Schema_Array(RollbackTrigger).check(isMinLength(0), isMaxLength(5)),
          "member",
          true,
        ),
      ),
      MonitoringTimeInMinutes: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    }).annotate({ identifier: "RollbackConfiguration" }),
  ),
);

export type RollbackConfiguration = typeof RollbackConfiguration.Type;

export const DeploymentConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Mode: optionalKey(DeploymentConfigMode),
      DisableRollback: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DeploymentConfig" }),
  ),
);

export type DeploymentConfig = typeof DeploymentConfig.Type;

export const TemplateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DeletionPolicy: optionalKey(GeneratedTemplateDeletionPolicy),
      UpdateReplacePolicy: optionalKey(GeneratedTemplateUpdateReplacePolicy),
    }).annotate({ identifier: "TemplateConfiguration" }),
  ),
);

export type TemplateConfiguration = typeof TemplateConfiguration.Type;

export const DeploymentTargets = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Accounts: optionalKey(awsXmlList(Schema_Array(Account), "member", true)),
      AccountsUrl: optionalKey(AccountsUrl),
      OrganizationalUnitIds: optionalKey(
        awsXmlList(Schema_Array(OrganizationalUnitId), "member", true),
      ),
      AccountFilterType: optionalKey(AccountFilterType),
    }).annotate({ identifier: "DeploymentTargets" }),
  ),
);

export type DeploymentTargets = typeof DeploymentTargets.Type;

export const StackSetOperationPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        RegionConcurrencyType: optionalKey(RegionConcurrencyType),
        RegionOrder: optionalKey(
          awsXmlList(Schema_Array(Region), "member", true),
        ),
        FailureToleranceCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        FailureTolerancePercentage: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        MaxConcurrentCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        MaxConcurrentPercentage: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        ConcurrencyMode: optionalKey(ConcurrencyMode),
      }).annotate({ identifier: "StackSetOperationPreferences" }),
    ),
);

export type StackSetOperationPreferences =
  typeof StackSetOperationPreferences.Type;

export const ResourceMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: ResourceLocation,
    Destination: ResourceLocation,
  }).annotate({ identifier: "ResourceMapping" }),
);

export type ResourceMapping = typeof ResourceMapping.Type;

export const OperationEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OperationType: optionalKey(OperationType),
      OperationId: optionalKey(Schema_String),
    }).annotate({ identifier: "OperationEntry" }),
  ),
);

export type OperationEntry = typeof OperationEntry.Type;

export const StackEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackId: Schema_String,
    EventId: Schema_String,
    StackName: Schema_String,
    OperationId: optionalKey(Schema_String),
    LogicalResourceId: optionalKey(Schema_String),
    PhysicalResourceId: optionalKey(Schema_String),
    ResourceType: optionalKey(ResourceType),
    Timestamp: Schema_String.annotate({ format: "date-time" }),
    ResourceStatus: optionalKey(ResourceStatus),
    ResourceStatusReason: optionalKey(Schema_String),
    ResourceProperties: optionalKey(Schema_String),
    ClientRequestToken: optionalKey(ClientRequestToken),
    HookType: optionalKey(HookType),
    HookStatus: optionalKey(HookStatus),
    HookStatusReason: optionalKey(HookStatusReason),
    HookInvocationPoint: optionalKey(HookInvocationPoint),
    HookInvocationId: optionalKey(HookInvocationId),
    HookFailureMode: optionalKey(HookFailureMode),
    DetailedStatus: optionalKey(DetailedStatus),
  }).annotate({ identifier: "StackEvent" }),
);

export type StackEvent = typeof StackEvent.Type;

export const OperationEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EventId: optionalKey(Schema_String),
      StackId: optionalKey(Schema_String),
      OperationId: optionalKey(Schema_String),
      OperationType: optionalKey(OperationType),
      OperationStatus: optionalKey(BeaconStackOperationStatus),
      EventType: optionalKey(EventType),
      LogicalResourceId: optionalKey(Schema_String),
      PhysicalResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(ResourceType),
      Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ResourceStatus: optionalKey(ResourceStatus),
      ResourceStatusReason: optionalKey(Schema_String),
      ResourceProperties: optionalKey(Schema_String),
      ClientRequestToken: optionalKey(ClientRequestToken),
      HookType: optionalKey(HookType),
      HookStatus: optionalKey(HookStatus),
      HookStatusReason: optionalKey(HookStatusReason),
      HookInvocationPoint: optionalKey(HookInvocationPoint),
      HookFailureMode: optionalKey(HookFailureMode),
      DetailedStatus: optionalKey(DetailedStatus),
      ValidationFailureMode: optionalKey(HookFailureMode),
      ValidationName: optionalKey(Schema_String),
      ValidationStatus: optionalKey(ValidationStatus),
      ValidationStatusReason: optionalKey(Schema_String),
      ValidationPath: optionalKey(Schema_String),
    }).annotate({ identifier: "OperationEvent" }),
  ),
);

export type OperationEvent = typeof OperationEvent.Type;

export const ScanFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Types: optionalKey(
        awsXmlList(
          Schema_Array(ResourceTypeFilter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "ScanFilter" }),
  ),
);

export type ScanFilter = typeof ScanFilter.Type;

export const HookTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetType: HookTargetType,
    TargetTypeName: HookTargetTypeName,
    TargetId: HookTargetId,
    Action: HookTargetAction,
  }).annotate({ identifier: "HookTarget" }),
);

export type HookTarget = typeof HookTarget.Type;

export const Annotation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AnnotationName: optionalKey(AnnotationName),
      Status: optionalKey(AnnotationStatus),
      StatusMessage: optionalKey(RemediationMessageStatusMessage),
      RemediationMessage: optionalKey(RemediationMessageRemediationMessage),
      RemediationLink: optionalKey(AnnotationRemediationLink),
      SeverityLevel: optionalKey(AnnotationSeverityLevel),
    }).annotate({ identifier: "Annotation" }),
  ),
);

export type Annotation = typeof Annotation.Type;

export const ParameterDeclaration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ParameterKey: optionalKey(Schema_String),
      DefaultValue: optionalKey(Schema_String),
      ParameterType: optionalKey(Schema_String),
      NoEcho: optionalKey(Schema_Boolean),
      Description: optionalKey(Description),
      ParameterConstraints: optionalKey(ParameterConstraints),
    }).annotate({ identifier: "ParameterDeclaration" }),
  ),
);

export type ParameterDeclaration = typeof ParameterDeclaration.Type;

export const ResourceIdentifierSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceType: optionalKey(ResourceType),
      LogicalResourceIds: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(200)),
          "member",
          true,
        ),
      ),
      ResourceIdentifiers: optionalKey(
        awsXmlList(Schema_Array(ResourceIdentifierPropertyKey), "member", true),
      ),
    }).annotate({ identifier: "ResourceIdentifierSummary" }),
  ),
);

export type ResourceIdentifierSummary = typeof ResourceIdentifierSummary.Type;

export const ScannedResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ResourceType,
    ResourceIdentifier: awsXmlMap(
      JazzResourceIdentifierProperties,
      "key",
      "value",
      false,
      true,
    ),
  }).annotate({ identifier: "ScannedResourceIdentifier" }),
);

export type ScannedResourceIdentifier = typeof ScannedResourceIdentifier.Type;

export const ScannedResource = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceType: optionalKey(ResourceType),
      ResourceIdentifier: optionalKey(
        awsXmlMap(
          JazzResourceIdentifierProperties,
          "key",
          "value",
          false,
          true,
        ),
      ),
      ManagedByStack: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ScannedResource" }),
  ),
);

export type ScannedResource = typeof ScannedResource.Type;

export const StackInstanceFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(StackInstanceFilterName),
      Values: optionalKey(StackInstanceFilterValues),
    }).annotate({ identifier: "StackInstanceFilter" }),
  ),
);

export type StackInstanceFilter = typeof StackInstanceFilter.Type;

export const OperationResultFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(OperationResultFilterName),
      Values: optionalKey(OperationResultFilterValues),
    }).annotate({ identifier: "OperationResultFilter" }),
  ),
);

export type OperationResultFilter = typeof OperationResultFilter.Type;

export const TypeFilters = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Category: optionalKey(Category),
      PublisherId: optionalKey(PublisherId),
      TypeNamePrefix: optionalKey(TypeNamePrefix),
    }).annotate({ identifier: "TypeFilters" }),
  ),
);

export type TypeFilters = typeof TypeFilters.Type;

export const TypeSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      DefaultVersionId: optionalKey(TypeVersionId),
      TypeArn: optionalKey(TypeArn),
      LastUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Description: optionalKey(Description),
      PublisherId: optionalKey(PublisherId),
      OriginalTypeName: optionalKey(TypeName),
      PublicVersionNumber: optionalKey(PublicVersionNumber),
      LatestPublicVersion: optionalKey(PublicVersionNumber),
      PublisherIdentity: optionalKey(IdentityProvider),
      PublisherName: optionalKey(PublisherName),
      IsActivated: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "TypeSummary" }),
  ),
);

export type TypeSummary = typeof TypeSummary.Type;

export const ResourceIdentifierProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ResourceIdentifierPropertyValue).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(256).annotate({
        expected: "a value with at most 256 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ).annotate({
        identifier: "ResourceIdentifierProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResourceIdentifierProperties =
  typeof ResourceIdentifierProperties.Type;

export const ChangeSetHookResourceTargetDetails =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        LogicalResourceId: optionalKey(Schema_String),
        ResourceType: optionalKey(HookTargetTypeName),
        ResourceAction: optionalKey(ChangeAction),
      }).annotate({ identifier: "ChangeSetHookResourceTargetDetails" }),
    ),
  );

export type ChangeSetHookResourceTargetDetails =
  typeof ChangeSetHookResourceTargetDetails.Type;

export const WarningDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(WarningType),
      Properties: optionalKey(
        awsXmlList(Schema_Array(WarningProperty), "member", true),
      ),
    }).annotate({ identifier: "WarningDetail" }),
  ),
);

export type WarningDetail = typeof WarningDetail.Type;

export const StackInstanceComprehensiveStatus =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DetailedStatus: optionalKey(StackInstanceDetailedStatus),
      }).annotate({ identifier: "StackInstanceComprehensiveStatus" }),
    ),
  );

export type StackInstanceComprehensiveStatus =
  typeof StackInstanceComprehensiveStatus.Type;

export const PropertyDifference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PropertyPath: Schema_String,
    ExpectedValue: Schema_String,
    ActualValue: Schema_String,
    DifferenceType: DifferenceType,
  }).annotate({ identifier: "PropertyDifference" }),
);

export type PropertyDifference = typeof PropertyDifference.Type;

export const StackSetDriftDetectionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DriftStatus: optionalKey(StackSetDriftStatus),
        DriftDetectionStatus: optionalKey(StackSetDriftDetectionStatus),
        LastDriftCheckTimestamp: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        TotalStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DriftedStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        InSyncStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        InProgressStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        FailedStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "StackSetDriftDetectionDetails" }),
    ),
);

export type StackSetDriftDetectionDetails =
  typeof StackSetDriftDetectionDetails.Type;

export const AccountGateResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(AccountGateStatus),
      StatusReason: optionalKey(Schema_String),
    }).annotate({ identifier: "AccountGateResult" }),
  ),
);

export type AccountGateResult = typeof AccountGateResult.Type;

export const ResourceDriftIgnoredAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Path: optionalKey(Schema_String),
        Reason: optionalKey(DriftIgnoredReason),
      }).annotate({ identifier: "ResourceDriftIgnoredAttribute" }),
    ),
);

export type ResourceDriftIgnoredAttribute =
  typeof ResourceDriftIgnoredAttribute.Type;

export const ResourceTargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Attribute: optionalKey(ResourceAttribute),
      Name: optionalKey(Schema_String),
      RequiresRecreation: optionalKey(RequiresRecreation),
      Path: optionalKey(Schema_String),
      BeforeValue: optionalKey(Schema_String),
      AfterValue: optionalKey(Schema_String),
      BeforeValueFrom: optionalKey(BeforeValueFrom),
      AfterValueFrom: optionalKey(AfterValueFrom),
      Drift: optionalKey(LiveResourceDrift),
      AttributeChangeType: optionalKey(AttributeChangeType),
    }).annotate({ identifier: "ResourceTargetDefinition" }),
  ),
);

export type ResourceTargetDefinition = typeof ResourceTargetDefinition.Type;

export const RoleProvisioning = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(StageStatus),
      SucceededAccountsCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      FailedAccountsCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CompletedAccountsCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PendingAccountsCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PercentageCompleted: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "RoleProvisioning" }),
  ),
);

export type RoleProvisioning = typeof RoleProvisioning.Type;

export const StackInstancesDeployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(StageStatus),
      SucceededStackInstancesCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      FailedStackInstancesCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CompletedStackInstancesCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PendingStackInstancesCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      CancelledStackInstancesCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      SkippedStackInstancesCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PercentageCompleted: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "StackInstancesDeployment" }),
  ),
);

export type StackInstancesDeployment = typeof StackInstancesDeployment.Type;

export const RegionalStackInstancesDeployment =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Status: optionalKey(StageStatus),
        SucceededStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        FailedStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        CompletedStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        PendingStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        CancelledStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        SkippedStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        TotalStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        PercentageCompleted: optionalKey(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }).annotate({ identifier: "RegionalStackInstancesDeployment" }),
    ),
  );

export type RegionalStackInstancesDeployment =
  typeof RegionalStackInstancesDeployment.Type;

export const ValidateTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Parameters: optionalKey(
        awsXmlList(Schema_Array(TemplateParameter), "member", true),
      ),
      Description: optionalKey(Description),
      Capabilities: optionalKey(
        awsXmlList(Schema_Array(Capability), "member", true),
      ),
      CapabilitiesReason: optionalKey(Schema_String),
      DeclaredTransforms: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }),
  ),
);

export type ValidateTemplateOutput = typeof ValidateTemplateOutput.Type;

export const ListChangeSetsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Summaries: optionalKey(
        awsXmlList(Schema_Array(ChangeSetSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListChangeSetsOutput = typeof ListChangeSetsOutput.Type;

export const ListGeneratedTemplatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Summaries: optionalKey(
          awsXmlList(Schema_Array(TemplateSummary), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type ListGeneratedTemplatesOutput =
  typeof ListGeneratedTemplatesOutput.Type;

export const ListStackRefactorsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackRefactorSummaries: awsXmlList(
      Schema_Array(StackRefactorSummary),
      "member",
      true,
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListStackRefactorsOutput = typeof ListStackRefactorsOutput.Type;

export const StackResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: optionalKey(Schema_String),
    StackId: optionalKey(Schema_String),
    LogicalResourceId: Schema_String,
    PhysicalResourceId: optionalKey(Schema_String),
    ResourceType: ResourceType,
    LastUpdatedTimestamp: Schema_String.annotate({ format: "date-time" }),
    ResourceStatus: ResourceStatus,
    ResourceStatusReason: optionalKey(Schema_String),
    Description: optionalKey(Description),
    Metadata: optionalKey(Schema_String),
    DriftInformation: optionalKey(StackResourceDriftInformation),
    ModuleInfo: optionalKey(ModuleInfo),
  }).annotate({ identifier: "StackResourceDetail" }),
);

export type StackResourceDetail = typeof StackResourceDetail.Type;

export const StackResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: optionalKey(Schema_String),
    StackId: optionalKey(Schema_String),
    LogicalResourceId: Schema_String,
    PhysicalResourceId: optionalKey(Schema_String),
    ResourceType: ResourceType,
    Timestamp: Schema_String.annotate({ format: "date-time" }),
    ResourceStatus: ResourceStatus,
    ResourceStatusReason: optionalKey(Schema_String),
    Description: optionalKey(Description),
    DriftInformation: optionalKey(StackResourceDriftInformation),
    ModuleInfo: optionalKey(ModuleInfo),
  }).annotate({ identifier: "StackResource" }),
);

export type StackResource = typeof StackResource.Type;

export const StackResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LogicalResourceId: Schema_String,
    PhysicalResourceId: optionalKey(Schema_String),
    ResourceType: ResourceType,
    LastUpdatedTimestamp: Schema_String.annotate({ format: "date-time" }),
    ResourceStatus: ResourceStatus,
    ResourceStatusReason: optionalKey(Schema_String),
    DriftInformation: optionalKey(StackResourceDriftInformationSummary),
    ModuleInfo: optionalKey(ModuleInfo),
  }).annotate({ identifier: "StackResourceSummary" }),
);

export type StackResourceSummary = typeof StackResourceSummary.Type;

export const ListTypeVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeVersionSummaries: optionalKey(
        awsXmlList(Schema_Array(TypeVersionSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListTypeVersionsOutput = typeof ListTypeVersionsOutput.Type;

export const ListStackSetAutoDeploymentTargetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Summaries: optionalKey(
          awsXmlList(
            Schema_Array(StackSetAutoDeploymentTargetSummary),
            "member",
            true,
          ),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
  );

export type ListStackSetAutoDeploymentTargetsOutput =
  typeof ListStackSetAutoDeploymentTargetsOutput.Type;

export const ListHookResultsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetType: optionalKey(ListHookResultsTargetType),
      TargetId: optionalKey(HookResultId),
      HookResults: optionalKey(
        awsXmlList(Schema_Array(HookResultSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListHookResultsOutput = typeof ListHookResultsOutput.Type;

export const CreateStackSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    Description: optionalKey(Description),
    TemplateBody: optionalKey(TemplateBody),
    TemplateURL: optionalKey(TemplateURL),
    StackId: optionalKey(Schema_String),
    Parameters: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    Capabilities: optionalKey(
      awsXmlList(Schema_Array(Capability), "member", true),
    ),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    AdministrationRoleARN: optionalKey(RoleARN),
    ExecutionRoleName: optionalKey(ExecutionRoleName),
    PermissionModel: optionalKey(PermissionModels),
    AutoDeployment: optionalKey(AutoDeployment),
    CallAs: optionalKey(CallAs),
    ClientRequestToken: optionalKey(ClientRequestToken),
    ManagedExecution: optionalKey(ManagedExecution),
    ExecutionRoleTemplateBody: optionalKey(TemplateBody),
    ExecutionRoleTemplateUrl: optionalKey(TemplateURL),
    StackSetOutputBucket: optionalKey(Schema_String),
  }),
);

export type CreateStackSetInput = typeof CreateStackSetInput.Type;

export const ListResourceScansOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceScanSummaries: optionalKey(
        awsXmlList(Schema_Array(ResourceScanSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListResourceScansOutput = typeof ListResourceScansOutput.Type;

export const ListStackSetsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Summaries: optionalKey(
        awsXmlList(Schema_Array(StackSetSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListStackSetsOutput = typeof ListStackSetsOutput.Type;

export const BatchDescribeTypeConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TypeConfigurationIdentifiers: awsXmlList(
        Schema_Array(TypeConfigurationIdentifier).check(isMinLength(1)),
        "member",
        true,
      ),
    }),
  );

export type BatchDescribeTypeConfigurationsInput =
  typeof BatchDescribeTypeConfigurationsInput.Type;

export const BatchDescribeTypeConfigurationsError =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ErrorCode: optionalKey(ErrorCode),
        ErrorMessage: optionalKey(ErrorMessage),
        TypeConfigurationIdentifier: optionalKey(TypeConfigurationIdentifier),
      }).annotate({ identifier: "BatchDescribeTypeConfigurationsError" }),
    ),
  );

export type BatchDescribeTypeConfigurationsError =
  typeof BatchDescribeTypeConfigurationsError.Type;

export const ActivateTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(ThirdPartyType),
      PublicTypeArn: optionalKey(ThirdPartyTypeArn),
      PublisherId: optionalKey(PublisherId),
      TypeName: optionalKey(TypeName),
      TypeNameAlias: optionalKey(TypeName),
      AutoUpdate: optionalKey(Schema_Boolean),
      LoggingConfig: optionalKey(LoggingConfig),
      ExecutionRoleArn: optionalKey(RoleARN2),
      VersionBump: optionalKey(VersionBump),
      MajorVersion: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    }),
  ),
);

export type ActivateTypeInput = typeof ActivateTypeInput.Type;

export const DescribeTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(TypeArn),
      Type: optionalKey(RegistryType),
      TypeName: optionalKey(TypeName),
      DefaultVersionId: optionalKey(TypeVersionId),
      IsDefaultVersion: optionalKey(Schema_Boolean),
      TypeTestsStatus: optionalKey(TypeTestsStatus),
      TypeTestsStatusDescription: optionalKey(TypeTestsStatusDescription),
      Description: optionalKey(Description),
      Schema: optionalKey(TypeSchema),
      ProvisioningType: optionalKey(ProvisioningType),
      DeprecatedStatus: optionalKey(DeprecatedStatus),
      LoggingConfig: optionalKey(LoggingConfig),
      RequiredActivatedTypes: optionalKey(
        awsXmlList(Schema_Array(RequiredActivatedType), "member", true),
      ),
      ExecutionRoleArn: optionalKey(RoleARN2),
      Visibility: optionalKey(Visibility),
      SourceUrl: optionalKey(OptionalSecureUrl),
      DocumentationUrl: optionalKey(OptionalSecureUrl),
      LastUpdated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      TimeCreated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ConfigurationSchema: optionalKey(ConfigurationSchema),
      PublisherId: optionalKey(PublisherId),
      OriginalTypeName: optionalKey(TypeName),
      OriginalTypeArn: optionalKey(TypeArn),
      PublicVersionNumber: optionalKey(PublicVersionNumber),
      LatestPublicVersion: optionalKey(PublicVersionNumber),
      IsActivated: optionalKey(Schema_Boolean),
      AutoUpdate: optionalKey(Schema_Boolean),
    }),
  ),
);

export type DescribeTypeOutput = typeof DescribeTypeOutput.Type;

export const RegisterTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(RegistryType),
    TypeName: TypeName,
    SchemaHandlerPackage: S3Url,
    LoggingConfig: optionalKey(LoggingConfig),
    ExecutionRoleArn: optionalKey(RoleARN2),
    ClientRequestToken: optionalKey(RequestToken),
  }),
);

export type RegisterTypeInput = typeof RegisterTypeInput.Type;

export const CreateStackInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    TemplateBody: optionalKey(TemplateBody),
    TemplateURL: optionalKey(TemplateURL),
    Parameters: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    DisableRollback: optionalKey(Schema_Boolean),
    RollbackConfiguration: optionalKey(RollbackConfiguration),
    TimeoutInMinutes: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NotificationARNs: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
        "member",
        true,
      ),
    ),
    Capabilities: optionalKey(
      awsXmlList(Schema_Array(Capability), "member", true),
    ),
    ResourceTypes: optionalKey(
      awsXmlList(Schema_Array(ResourceType), "member", true),
    ),
    RoleARN: optionalKey(RoleARN),
    OnFailure: optionalKey(OnFailure),
    StackPolicyBody: optionalKey(StackPolicyBody),
    StackPolicyURL: optionalKey(StackPolicyURL),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    ClientRequestToken: optionalKey(ClientRequestToken),
    EnableTerminationProtection: optionalKey(Schema_Boolean),
    RetainExceptOnCreate: optionalKey(Schema_Boolean),
    DeploymentConfig: optionalKey(DeploymentConfig),
    DisableValidation: optionalKey(Schema_Boolean),
  }),
);

export type CreateStackInput = typeof CreateStackInput.Type;

export const DeleteStackInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    RetainResources: optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    RoleARN: optionalKey(RoleARN),
    ClientRequestToken: optionalKey(ClientRequestToken),
    DeletionMode: optionalKey(DeletionMode),
    DeploymentConfig: optionalKey(DeploymentConfig),
  }),
);

export type DeleteStackInput = typeof DeleteStackInput.Type;

export const RollbackStackInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: StackNameOrId,
    RoleARN: optionalKey(RoleARN),
    ClientRequestToken: optionalKey(ClientRequestToken),
    RetainExceptOnCreate: optionalKey(Schema_Boolean),
    DeploymentConfig: optionalKey(DeploymentConfig),
  }),
);

export type RollbackStackInput = typeof RollbackStackInput.Type;

export const UpdateStackInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: Schema_String,
    TemplateBody: optionalKey(TemplateBody),
    TemplateURL: optionalKey(TemplateURL),
    UsePreviousTemplate: optionalKey(Schema_Boolean),
    StackPolicyDuringUpdateBody: optionalKey(StackPolicyDuringUpdateBody),
    StackPolicyDuringUpdateURL: optionalKey(StackPolicyDuringUpdateURL),
    Parameters: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    Capabilities: optionalKey(
      awsXmlList(Schema_Array(Capability), "member", true),
    ),
    ResourceTypes: optionalKey(
      awsXmlList(Schema_Array(ResourceType), "member", true),
    ),
    RoleARN: optionalKey(RoleARN),
    RollbackConfiguration: optionalKey(RollbackConfiguration),
    StackPolicyBody: optionalKey(StackPolicyBody),
    StackPolicyURL: optionalKey(StackPolicyURL),
    NotificationARNs: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
        "member",
        true,
      ),
    ),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    DisableRollback: optionalKey(Schema_Boolean),
    ClientRequestToken: optionalKey(ClientRequestToken),
    RetainExceptOnCreate: optionalKey(Schema_Boolean),
    DeploymentConfig: optionalKey(DeploymentConfig),
    DisableValidation: optionalKey(Schema_Boolean),
  }),
);

export type UpdateStackInput = typeof UpdateStackInput.Type;

export const CreateStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    Accounts: optionalKey(awsXmlList(Schema_Array(Account), "member", true)),
    DeploymentTargets: optionalKey(DeploymentTargets),
    Regions: awsXmlList(Schema_Array(Region), "member", true),
    ParameterOverrides: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    OperationPreferences: optionalKey(StackSetOperationPreferences),
    OperationId: optionalKey(ClientRequestToken),
    CallAs: optionalKey(CallAs),
  }),
);

export type CreateStackInstancesInput = typeof CreateStackInstancesInput.Type;

export const DeleteStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    Accounts: optionalKey(awsXmlList(Schema_Array(Account), "member", true)),
    DeploymentTargets: optionalKey(DeploymentTargets),
    Regions: awsXmlList(Schema_Array(Region), "member", true),
    OperationPreferences: optionalKey(StackSetOperationPreferences),
    RetainStacks: Schema_Boolean,
    OperationId: optionalKey(ClientRequestToken),
    CallAs: optionalKey(CallAs),
  }),
);

export type DeleteStackInstancesInput = typeof DeleteStackInstancesInput.Type;

export const DetectStackSetDriftInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: StackSetNameOrId,
    OperationPreferences: optionalKey(StackSetOperationPreferences),
    OperationId: optionalKey(ClientRequestToken),
    CallAs: optionalKey(CallAs),
  }),
);

export type DetectStackSetDriftInput = typeof DetectStackSetDriftInput.Type;

export const ImportStacksToStackSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackSetName: StackSetNameOrId,
      StackIds: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      StackIdsUrl: optionalKey(StackIdsUrl),
      OrganizationalUnitIds: optionalKey(
        awsXmlList(Schema_Array(OrganizationalUnitId), "member", true),
      ),
      OperationPreferences: optionalKey(StackSetOperationPreferences),
      OperationId: optionalKey(ClientRequestToken),
      CallAs: optionalKey(CallAs),
    }),
);

export type ImportStacksToStackSetInput =
  typeof ImportStacksToStackSetInput.Type;

export const UpdateStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: StackSetNameOrId,
    Accounts: optionalKey(awsXmlList(Schema_Array(Account), "member", true)),
    DeploymentTargets: optionalKey(DeploymentTargets),
    Regions: awsXmlList(Schema_Array(Region), "member", true),
    ParameterOverrides: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    OperationPreferences: optionalKey(StackSetOperationPreferences),
    OperationId: optionalKey(ClientRequestToken),
    CallAs: optionalKey(CallAs),
  }),
);

export type UpdateStackInstancesInput = typeof UpdateStackInstancesInput.Type;

export const UpdateStackSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    Description: optionalKey(Description),
    TemplateBody: optionalKey(TemplateBody),
    TemplateURL: optionalKey(TemplateURL),
    UsePreviousTemplate: optionalKey(Schema_Boolean),
    Parameters: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    Capabilities: optionalKey(
      awsXmlList(Schema_Array(Capability), "member", true),
    ),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    OperationPreferences: optionalKey(StackSetOperationPreferences),
    AdministrationRoleARN: optionalKey(RoleARN),
    ExecutionRoleName: optionalKey(ExecutionRoleName),
    DeploymentTargets: optionalKey(DeploymentTargets),
    PermissionModel: optionalKey(PermissionModels),
    AutoDeployment: optionalKey(AutoDeployment),
    OperationId: optionalKey(ClientRequestToken),
    Accounts: optionalKey(awsXmlList(Schema_Array(Account), "member", true)),
    Regions: optionalKey(awsXmlList(Schema_Array(Region), "member", true)),
    CallAs: optionalKey(CallAs),
    ManagedExecution: optionalKey(ManagedExecution),
    ExecutionRoleTemplateBody: optionalKey(TemplateBody),
    ExecutionRoleTemplateUrl: optionalKey(TemplateURL),
    UseAdminExecutionRole: optionalKey(Schema_Boolean),
    StackSetOutputBucket: optionalKey(Schema_String),
  }),
);

export type UpdateStackSetInput = typeof UpdateStackSetInput.Type;

export const CreateStackRefactorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(Description),
    EnableStackCreation: optionalKey(Schema_Boolean),
    ResourceMappings: optionalKey(
      awsXmlList(Schema_Array(ResourceMapping), "member", true),
    ),
    StackDefinitions: awsXmlList(Schema_Array(StackDefinition), "member", true),
  }),
);

export type CreateStackRefactorInput = typeof CreateStackRefactorInput.Type;

export const StackRefactorAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Action: optionalKey(StackRefactorActionType),
      Entity: optionalKey(StackRefactorActionEntity),
      PhysicalResourceId: optionalKey(Schema_String),
      ResourceIdentifier: optionalKey(Schema_String),
      Description: optionalKey(Description),
      Detection: optionalKey(StackRefactorDetection),
      DetectionReason: optionalKey(Schema_String),
      TagResources: optionalKey(awsXmlList(Schema_Array(Tag), "member", true)),
      UntagResources: optionalKey(
        awsXmlList(Schema_Array(TagKey), "member", true),
      ),
      ResourceMapping: optionalKey(ResourceMapping),
    }).annotate({ identifier: "StackRefactorAction" }),
  ),
);

export type StackRefactorAction = typeof StackRefactorAction.Type;

export const Stack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackId: optionalKey(Schema_String),
    StackName: Schema_String,
    ChangeSetId: optionalKey(ChangeSetId),
    Description: optionalKey(Description),
    Parameters: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    CreationTime: Schema_String.annotate({ format: "date-time" }),
    DeletionTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    LastUpdatedTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    RollbackConfiguration: optionalKey(RollbackConfiguration),
    StackStatus: StackStatus,
    StackStatusReason: optionalKey(Schema_String),
    DisableRollback: optionalKey(Schema_Boolean),
    DeploymentConfig: optionalKey(DeploymentConfig),
    NotificationARNs: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
        "member",
        true,
      ),
    ),
    TimeoutInMinutes: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Capabilities: optionalKey(
      awsXmlList(Schema_Array(Capability), "member", true),
    ),
    Outputs: optionalKey(awsXmlList(Schema_Array(Output), "member", true)),
    RoleARN: optionalKey(RoleARN),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    EnableTerminationProtection: optionalKey(Schema_Boolean),
    ParentId: optionalKey(Schema_String),
    RootId: optionalKey(Schema_String),
    DriftInformation: optionalKey(StackDriftInformation),
    RetainExceptOnCreate: optionalKey(Schema_Boolean),
    DeletionMode: optionalKey(DeletionMode),
    DetailedStatus: optionalKey(DetailedStatus),
    LastOperations: optionalKey(
      awsXmlList(Schema_Array(OperationEntry), "member", true),
    ),
    AliasName: optionalKey(AliasName),
  }).annotate({ identifier: "Stack" }),
);

export type Stack = typeof Stack.Type;

export const StackSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackId: optionalKey(Schema_String),
    StackName: Schema_String,
    TemplateDescription: optionalKey(Schema_String),
    CreationTime: Schema_String.annotate({ format: "date-time" }),
    LastUpdatedTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    DeletionTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    StackStatus: StackStatus,
    StackStatusReason: optionalKey(Schema_String),
    ParentId: optionalKey(Schema_String),
    RootId: optionalKey(Schema_String),
    DriftInformation: optionalKey(StackDriftInformationSummary),
    LastOperations: optionalKey(
      awsXmlList(Schema_Array(OperationEntry), "member", true),
    ),
    AliasName: optionalKey(AliasName),
  }).annotate({ identifier: "StackSummary" }),
);

export type StackSummary = typeof StackSummary.Type;

export const DescribeStackEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackEvents: optionalKey(
        awsXmlList(Schema_Array(StackEvent), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type DescribeStackEventsOutput = typeof DescribeStackEventsOutput.Type;

export const DescribeEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OperationEvents: optionalKey(
        awsXmlList(Schema_Array(OperationEvent), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type DescribeEventsOutput = typeof DescribeEventsOutput.Type;

export const DescribeResourceScanOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceScanId: optionalKey(Schema_String),
      Status: optionalKey(ResourceScanStatus),
      StatusReason: optionalKey(Schema_String),
      StartTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      EndTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
      PercentageCompleted: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ResourceTypes: optionalKey(
        awsXmlList(Schema_Array(ResourceType), "member", true),
      ),
      ResourcesScanned: optionalKey(Schema_Number.check(Schema_isFinite())),
      ResourcesRead: optionalKey(Schema_Number.check(Schema_isFinite())),
      ScanFilters: optionalKey(
        awsXmlList(
          Schema_Array(ScanFilter).check(isMinLength(1), isMaxLength(1)),
          "member",
          true,
        ),
      ),
    }),
  ),
);

export type DescribeResourceScanOutput = typeof DescribeResourceScanOutput.Type;

export const StartResourceScanInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ClientRequestToken: optionalKey(ClientRequestToken),
      ScanFilters: optionalKey(
        awsXmlList(
          Schema_Array(ScanFilter).check(isMinLength(1), isMaxLength(1)),
          "member",
          true,
        ),
      ),
    }),
  ),
);

export type StartResourceScanInput = typeof StartResourceScanInput.Type;

export const GetHookResultOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HookResultId: optionalKey(HookInvocationId),
      InvocationPoint: optionalKey(HookInvocationPoint),
      FailureMode: optionalKey(HookFailureMode),
      TypeName: optionalKey(HookTypeName),
      OriginalTypeName: optionalKey(HookTypeName),
      TypeVersionId: optionalKey(HookTypeVersionId),
      TypeConfigurationVersionId: optionalKey(HookTypeConfigurationVersionId),
      TypeArn: optionalKey(HookTypeArn),
      Status: optionalKey(HookStatus),
      HookStatusReason: optionalKey(HookStatusReason),
      InvokedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Target: optionalKey(HookTarget),
      Annotations: optionalKey(
        awsXmlList(Schema_Array(Annotation), "member", true),
      ),
    }),
  ),
);

export type GetHookResultOutput = typeof GetHookResultOutput.Type;

export const GetTemplateSummaryOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Parameters: optionalKey(
        awsXmlList(Schema_Array(ParameterDeclaration), "member", true),
      ),
      Description: optionalKey(Description),
      Capabilities: optionalKey(
        awsXmlList(Schema_Array(Capability), "member", true),
      ),
      CapabilitiesReason: optionalKey(Schema_String),
      ResourceTypes: optionalKey(
        awsXmlList(Schema_Array(ResourceType), "member", true),
      ),
      Version: optionalKey(Schema_String),
      Metadata: optionalKey(Schema_String),
      DeclaredTransforms: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ResourceIdentifierSummaries: optionalKey(
        awsXmlList(Schema_Array(ResourceIdentifierSummary), "member", true),
      ),
      Warnings: optionalKey(Warnings),
    }),
  ),
);

export type GetTemplateSummaryOutput = typeof GetTemplateSummaryOutput.Type;

export const ListResourceScanRelatedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceScanId: Schema_String,
      Resources: awsXmlList(
        Schema_Array(ScannedResourceIdentifier),
        "member",
        true,
      ),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListResourceScanRelatedResourcesInput =
  typeof ListResourceScanRelatedResourcesInput.Type;

export const ListResourceScanRelatedResourcesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        RelatedResources: optionalKey(
          awsXmlList(Schema_Array(ScannedResource), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
  );

export type ListResourceScanRelatedResourcesOutput =
  typeof ListResourceScanRelatedResourcesOutput.Type;

export const ListResourceScanResourcesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Resources: optionalKey(
          awsXmlList(Schema_Array(ScannedResource), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type ListResourceScanResourcesOutput =
  typeof ListResourceScanResourcesOutput.Type;

export const ListStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackSetName: Schema_String,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Filters: optionalKey(
      awsXmlList(
        Schema_Array(StackInstanceFilter).check(isMinLength(0), isMaxLength(3)),
        "member",
        true,
      ),
    ),
    StackInstanceAccount: optionalKey(Account),
    StackInstanceRegion: optionalKey(Region),
    CallAs: optionalKey(CallAs),
  }),
);

export type ListStackInstancesInput = typeof ListStackInstancesInput.Type;

export const ListStackSetOperationResultsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackSetName: Schema_String,
      OperationId: ClientRequestToken,
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CallAs: optionalKey(CallAs),
      Filters: optionalKey(
        awsXmlList(
          Schema_Array(OperationResultFilter).check(
            isMinLength(0),
            isMaxLength(1),
          ),
          "member",
          true,
        ),
      ),
    }),
  );

export type ListStackSetOperationResultsInput =
  typeof ListStackSetOperationResultsInput.Type;

export const ListTypesInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Visibility: optionalKey(Visibility),
      ProvisioningType: optionalKey(ProvisioningType),
      DeprecatedStatus: optionalKey(DeprecatedStatus),
      Type: optionalKey(RegistryType),
      Filters: optionalKey(TypeFilters),
      MaxResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListTypesInput = typeof ListTypesInput.Type;

export const ListTypesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeSummaries: optionalKey(
        awsXmlList(Schema_Array(TypeSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListTypesOutput = typeof ListTypesOutput.Type;

export const ResourceToImport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ResourceType,
    LogicalResourceId: Schema_String,
    ResourceIdentifier: awsXmlMap(
      ResourceIdentifierProperties,
      "key",
      "value",
      false,
      true,
    ),
  }).annotate({ identifier: "ResourceToImport" }),
);

export type ResourceToImport = typeof ResourceToImport.Type;

export const ResourceDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ResourceType,
    LogicalResourceId: optionalKey(Schema_String),
    ResourceIdentifier: awsXmlMap(
      ResourceIdentifierProperties,
      "key",
      "value",
      false,
      true,
    ),
  }).annotate({ identifier: "ResourceDefinition" }),
);

export type ResourceDefinition = typeof ResourceDefinition.Type;

export const ChangeSetHookTargetDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetType: optionalKey(HookTargetType),
      ResourceTargetDetails: optionalKey(ChangeSetHookResourceTargetDetails),
    }).annotate({ identifier: "ChangeSetHookTargetDetails" }),
  ),
);

export type ChangeSetHookTargetDetails = typeof ChangeSetHookTargetDetails.Type;

export const ResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceType: optionalKey(ResourceType),
      LogicalResourceId: optionalKey(Schema_String),
      ResourceIdentifier: optionalKey(
        awsXmlMap(ResourceIdentifierProperties, "key", "value", false, true),
      ),
      ResourceStatus: optionalKey(GeneratedTemplateResourceStatus),
      ResourceStatusReason: optionalKey(Schema_String),
      Warnings: optionalKey(
        awsXmlList(Schema_Array(WarningDetail), "member", true),
      ),
    }).annotate({ identifier: "ResourceDetail" }),
  ),
);

export type ResourceDetail = typeof ResourceDetail.Type;

export const StackInstance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSetId: optionalKey(Schema_String),
      Region: optionalKey(Region),
      Account: optionalKey(Account),
      StackId: optionalKey(Schema_String),
      ParameterOverrides: optionalKey(
        awsXmlList(Schema_Array(Parameter), "member", true),
      ),
      Status: optionalKey(StackInstanceStatus),
      StackInstanceStatus: optionalKey(StackInstanceComprehensiveStatus),
      StatusReason: optionalKey(Schema_String),
      OrganizationalUnitId: optionalKey(OrganizationalUnitId),
      DriftStatus: optionalKey(StackDriftStatus),
      LastDriftCheckTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastOperationId: optionalKey(ClientRequestToken),
    }).annotate({ identifier: "StackInstance" }),
  ),
);

export type StackInstance = typeof StackInstance.Type;

export const StackInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSetId: optionalKey(Schema_String),
      Region: optionalKey(Region),
      Account: optionalKey(Account),
      StackId: optionalKey(Schema_String),
      Status: optionalKey(StackInstanceStatus),
      StatusReason: optionalKey(Schema_String),
      StackInstanceStatus: optionalKey(StackInstanceComprehensiveStatus),
      OrganizationalUnitId: optionalKey(OrganizationalUnitId),
      DriftStatus: optionalKey(StackDriftStatus),
      LastDriftCheckTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastOperationId: optionalKey(ClientRequestToken),
    }).annotate({ identifier: "StackInstanceSummary" }),
  ),
);

export type StackInstanceSummary = typeof StackInstanceSummary.Type;

export const StackResourceDrift = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackId: Schema_String,
    LogicalResourceId: Schema_String,
    PhysicalResourceId: optionalKey(Schema_String),
    PhysicalResourceIdContext: optionalKey(
      awsXmlList(
        Schema_Array(PhysicalResourceIdContextKeyValuePair).check(
          isMinLength(0),
          isMaxLength(5),
        ),
        "member",
        true,
      ),
    ),
    ResourceType: ResourceType,
    ExpectedProperties: optionalKey(Schema_String),
    ActualProperties: optionalKey(Schema_String),
    PropertyDifferences: optionalKey(
      awsXmlList(Schema_Array(PropertyDifference), "member", true),
    ),
    StackResourceDriftStatus: StackResourceDriftStatus,
    Timestamp: Schema_String.annotate({ format: "date-time" }),
    ModuleInfo: optionalKey(ModuleInfo),
    DriftStatusReason: optionalKey(Schema_String),
  }).annotate({ identifier: "StackResourceDrift" }),
);

export type StackResourceDrift = typeof StackResourceDrift.Type;

export const StackInstanceResourceDriftsSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackId: Schema_String,
      LogicalResourceId: Schema_String,
      PhysicalResourceId: optionalKey(Schema_String),
      PhysicalResourceIdContext: optionalKey(
        awsXmlList(
          Schema_Array(PhysicalResourceIdContextKeyValuePair).check(
            isMinLength(0),
            isMaxLength(5),
          ),
          "member",
          true,
        ),
      ),
      ResourceType: ResourceType,
      PropertyDifferences: optionalKey(
        awsXmlList(Schema_Array(PropertyDifference), "member", true),
      ),
      StackResourceDriftStatus: StackResourceDriftStatus,
      Timestamp: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "StackInstanceResourceDriftsSummary" }),
  );

export type StackInstanceResourceDriftsSummary =
  typeof StackInstanceResourceDriftsSummary.Type;

export const StackSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSetName: optionalKey(Schema_String),
      StackSetId: optionalKey(Schema_String),
      Description: optionalKey(Description),
      Status: optionalKey(StackSetStatus),
      TemplateBody: optionalKey(TemplateBody),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "member", true),
      ),
      Capabilities: optionalKey(
        awsXmlList(Schema_Array(Capability), "member", true),
      ),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      StackSetARN: optionalKey(Schema_String),
      AdministrationRoleARN: optionalKey(RoleARN),
      ExecutionRoleName: optionalKey(ExecutionRoleName),
      StackSetDriftDetectionDetails: optionalKey(StackSetDriftDetectionDetails),
      AutoDeployment: optionalKey(AutoDeployment),
      PermissionModel: optionalKey(PermissionModels),
      OrganizationalUnitIds: optionalKey(
        awsXmlList(Schema_Array(OrganizationalUnitId), "member", true),
      ),
      ManagedExecution: optionalKey(ManagedExecution),
      Regions: optionalKey(awsXmlList(Schema_Array(Region), "member", true)),
      StackSetOutputBucketPath: optionalKey(Schema_String),
    }).annotate({ identifier: "StackSet" }),
  ),
);

export type StackSet = typeof StackSet.Type;

export const StackSetOperationResultSummary = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Account: optionalKey(Account),
        Region: optionalKey(Region),
        Status: optionalKey(StackSetOperationResultStatus),
        StatusReason: optionalKey(Schema_String),
        AccountGateResult: optionalKey(AccountGateResult),
        OrganizationalUnitId: optionalKey(OrganizationalUnitId),
      }).annotate({ identifier: "StackSetOperationResultSummary" }),
    ),
);

export type StackSetOperationResultSummary =
  typeof StackSetOperationResultSummary.Type;

export const ResourceChangeDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Target: optionalKey(ResourceTargetDefinition),
      Evaluation: optionalKey(EvaluationType),
      ChangeSource: optionalKey(ChangeSource),
      CausingEntity: optionalKey(Schema_String),
    }).annotate({ identifier: "ResourceChangeDetail" }),
  ),
);

export type ResourceChangeDetail = typeof ResourceChangeDetail.Type;

export const Stages = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RoleProvisioning: optionalKey(RoleProvisioning),
      StackInstancesDeployment: optionalKey(StackInstancesDeployment),
    }).annotate({ identifier: "Stages" }),
  ),
);

export type Stages = typeof Stages.Type;

export const RegionalStages = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RegionalStackInstancesDeployment: optionalKey(
        RegionalStackInstancesDeployment,
      ),
    }).annotate({ identifier: "RegionalStages" }),
  ),
);

export type RegionalStages = typeof RegionalStages.Type;

export const DescribeStackResourceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        StackResourceDetail: optionalKey(StackResourceDetail),
      }),
    ),
);

export type DescribeStackResourceOutput =
  typeof DescribeStackResourceOutput.Type;

export const DescribeStackResourcesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        StackResources: optionalKey(
          awsXmlList(Schema_Array(StackResource), "member", true),
        ),
      }),
    ),
);

export type DescribeStackResourcesOutput =
  typeof DescribeStackResourcesOutput.Type;

export const ListStackResourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackResourceSummaries: optionalKey(
        awsXmlList(Schema_Array(StackResourceSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListStackResourcesOutput = typeof ListStackResourcesOutput.Type;

export const BatchDescribeTypeConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Errors: optionalKey(
          awsXmlList(
            Schema_Array(BatchDescribeTypeConfigurationsError),
            "member",
            true,
          ),
        ),
        UnprocessedTypeConfigurations: optionalKey(
          awsXmlList(Schema_Array(TypeConfigurationIdentifier), "member", true),
        ),
        TypeConfigurations: optionalKey(
          awsXmlList(Schema_Array(TypeConfigurationDetails), "member", true),
        ),
      }),
    ),
  );

export type BatchDescribeTypeConfigurationsOutput =
  typeof BatchDescribeTypeConfigurationsOutput.Type;

export const ListStackRefactorActionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackRefactorActions: awsXmlList(
        Schema_Array(StackRefactorAction),
        "member",
        true,
      ),
      NextToken: optionalKey(NextToken),
    }),
);

export type ListStackRefactorActionsOutput =
  typeof ListStackRefactorActionsOutput.Type;

export const DescribeStacksOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Stacks: optionalKey(awsXmlList(Schema_Array(Stack), "member", true)),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type DescribeStacksOutput = typeof DescribeStacksOutput.Type;

export const ListStacksOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSummaries: optionalKey(
        awsXmlList(Schema_Array(StackSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListStacksOutput = typeof ListStacksOutput.Type;

export const CreateChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StackName: StackNameOrId,
    TemplateBody: optionalKey(TemplateBody),
    TemplateURL: optionalKey(TemplateURL),
    UsePreviousTemplate: optionalKey(Schema_Boolean),
    Parameters: optionalKey(
      awsXmlList(Schema_Array(Parameter), "member", true),
    ),
    Capabilities: optionalKey(
      awsXmlList(Schema_Array(Capability), "member", true),
    ),
    ResourceTypes: optionalKey(
      awsXmlList(Schema_Array(ResourceType), "member", true),
    ),
    RoleARN: optionalKey(RoleARN),
    RollbackConfiguration: optionalKey(RollbackConfiguration),
    NotificationARNs: optionalKey(
      awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
        "member",
        true,
      ),
    ),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    ChangeSetName: ChangeSetName,
    ClientToken: optionalKey(ClientToken),
    Description: optionalKey(Description),
    ChangeSetType: optionalKey(ChangeSetType),
    ResourcesToImport: optionalKey(
      awsXmlList(
        Schema_Array(ResourceToImport).check(isMinLength(0), isMaxLength(200)),
        "member",
        true,
      ),
    ),
    IncludeNestedStacks: optionalKey(Schema_Boolean),
    OnStackFailure: optionalKey(OnStackFailure),
    ImportExistingResources: optionalKey(Schema_Boolean),
    DeploymentMode: optionalKey(DeploymentMode),
    DeploymentConfig: optionalKey(DeploymentConfig),
    DisableValidation: optionalKey(Schema_Boolean),
  }),
);

export type CreateChangeSetInput = typeof CreateChangeSetInput.Type;

export const CreateGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Resources: optionalKey(
        awsXmlList(
          Schema_Array(ResourceDefinition).check(
            isMinLength(1),
            isMaxLength(500),
          ),
          "member",
          true,
        ),
      ),
      GeneratedTemplateName: GeneratedTemplateName,
      StackName: optionalKey(Schema_String),
      TemplateConfiguration: optionalKey(TemplateConfiguration),
    }),
);

export type CreateGeneratedTemplateInput =
  typeof CreateGeneratedTemplateInput.Type;

export const UpdateGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GeneratedTemplateName: GeneratedTemplateName,
      NewGeneratedTemplateName: optionalKey(GeneratedTemplateName),
      AddResources: optionalKey(
        awsXmlList(
          Schema_Array(ResourceDefinition).check(
            isMinLength(1),
            isMaxLength(500),
          ),
          "member",
          true,
        ),
      ),
      RemoveResources: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(500)),
          "member",
          true,
        ),
      ),
      RefreshAllResources: optionalKey(Schema_Boolean),
      TemplateConfiguration: optionalKey(TemplateConfiguration),
    }),
);

export type UpdateGeneratedTemplateInput =
  typeof UpdateGeneratedTemplateInput.Type;

export const ChangeSetHook = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      InvocationPoint: optionalKey(HookInvocationPoint),
      FailureMode: optionalKey(HookFailureMode),
      TypeName: optionalKey(HookTypeName),
      TypeVersionId: optionalKey(HookTypeVersionId),
      TypeConfigurationVersionId: optionalKey(HookTypeConfigurationVersionId),
      TargetDetails: optionalKey(ChangeSetHookTargetDetails),
    }).annotate({ identifier: "ChangeSetHook" }),
  ),
);

export type ChangeSetHook = typeof ChangeSetHook.Type;

export const DescribeGeneratedTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        GeneratedTemplateId: optionalKey(GeneratedTemplateId),
        GeneratedTemplateName: optionalKey(GeneratedTemplateName),
        Resources: optionalKey(
          awsXmlList(
            Schema_Array(ResourceDetail).check(
              isMinLength(1),
              isMaxLength(500),
            ),
            "member",
            true,
          ),
        ),
        Status: optionalKey(GeneratedTemplateStatus),
        StatusReason: optionalKey(TemplateStatusReason),
        CreationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        LastUpdatedTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Progress: optionalKey(TemplateProgress),
        StackId: optionalKey(Schema_String),
        TemplateConfiguration: optionalKey(TemplateConfiguration),
        TotalWarnings: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }),
    ),
);

export type DescribeGeneratedTemplateOutput =
  typeof DescribeGeneratedTemplateOutput.Type;

export const DescribeStackInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        StackInstance: optionalKey(StackInstance),
      }),
    ),
);

export type DescribeStackInstanceOutput =
  typeof DescribeStackInstanceOutput.Type;

export const ListStackInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Summaries: optionalKey(
        awsXmlList(Schema_Array(StackInstanceSummary), "member", true),
      ),
      NextToken: optionalKey(NextToken),
    }),
  ),
);

export type ListStackInstancesOutput = typeof ListStackInstancesOutput.Type;

export const DescribeStackResourceDriftsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StackResourceDrifts: awsXmlList(
        Schema_Array(StackResourceDrift),
        "member",
        true,
      ),
      NextToken: optionalKey(NextToken),
    }),
  );

export type DescribeStackResourceDriftsOutput =
  typeof DescribeStackResourceDriftsOutput.Type;

export const DetectStackResourceDriftOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StackResourceDrift: StackResourceDrift,
    }),
);

export type DetectStackResourceDriftOutput =
  typeof DetectStackResourceDriftOutput.Type;

export const ListStackInstanceResourceDriftsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Summaries: optionalKey(
          awsXmlList(
            Schema_Array(StackInstanceResourceDriftsSummary),
            "member",
            true,
          ),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
  );

export type ListStackInstanceResourceDriftsOutput =
  typeof ListStackInstanceResourceDriftsOutput.Type;

export const DescribeStackSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StackSet: optionalKey(StackSet),
    }),
  ),
);

export type DescribeStackSetOutput = typeof DescribeStackSetOutput.Type;

export const ListStackSetOperationResultsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Summaries: optionalKey(
          awsXmlList(
            Schema_Array(StackSetOperationResultSummary),
            "member",
            true,
          ),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
  );

export type ListStackSetOperationResultsOutput =
  typeof ListStackSetOperationResultsOutput.Type;

export const ResourceChange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyAction: optionalKey(PolicyAction),
      Action: optionalKey(ChangeAction),
      LogicalResourceId: optionalKey(Schema_String),
      PhysicalResourceId: optionalKey(Schema_String),
      ResourceType: optionalKey(ResourceType),
      Replacement: optionalKey(Replacement),
      Scope: optionalKey(
        awsXmlList(Schema_Array(ResourceAttribute), "member", true),
      ),
      ResourceDriftStatus: optionalKey(StackResourceDriftStatus),
      ResourceDriftIgnoredAttributes: optionalKey(
        awsXmlList(Schema_Array(ResourceDriftIgnoredAttribute), "member", true),
      ),
      Details: optionalKey(
        awsXmlList(Schema_Array(ResourceChangeDetail), "member", true),
      ),
      ChangeSetId: optionalKey(ChangeSetId),
      ModuleInfo: optionalKey(ModuleInfo),
      BeforeContext: optionalKey(Schema_String),
      AfterContext: optionalKey(Schema_String),
      PreviousDeploymentContext: optionalKey(Schema_String),
    }).annotate({ identifier: "ResourceChange" }),
  ),
);

export type ResourceChange = typeof ResourceChange.Type;

export const StackSetOperationStatusDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Stages: optionalKey(Stages),
        TotalAccountsCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        TotalStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        FailedStackInstancesCount: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "StackSetOperationStatusDetails" }),
    ),
);

export type StackSetOperationStatusDetails =
  typeof StackSetOperationStatusDetails.Type;

export const RegionalStatusDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Stages: optionalKey(RegionalStages),
    }).annotate({ identifier: "RegionalStatusDetail" }),
  ),
);

export type RegionalStatusDetail = typeof RegionalStatusDetail.Type;

export const DescribeChangeSetHooksOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ChangeSetId: optionalKey(ChangeSetId),
        ChangeSetName: optionalKey(ChangeSetName),
        Hooks: optionalKey(
          awsXmlList(Schema_Array(ChangeSetHook), "member", true),
        ),
        Status: optionalKey(ChangeSetHooksStatus),
        NextToken: optionalKey(NextToken),
        StackId: optionalKey(Schema_String),
        StackName: optionalKey(Schema_String),
      }),
    ),
);

export type DescribeChangeSetHooksOutput =
  typeof DescribeChangeSetHooksOutput.Type;

export const Change = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(ChangeType),
      HookInvocationCount: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ResourceChange: optionalKey(ResourceChange),
    }).annotate({ identifier: "Change" }),
  ),
);

export type Change = typeof Change.Type;

export const StackSetOperationSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OperationId: optionalKey(ClientRequestToken),
      Action: optionalKey(StackSetOperationAction),
      Status: optionalKey(StackSetOperationStatus),
      CreationTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      StatusReason: optionalKey(Schema_String),
      StatusDetails: optionalKey(StackSetOperationStatusDetails),
      OperationPreferences: optionalKey(StackSetOperationPreferences),
    }).annotate({ identifier: "StackSetOperationSummary" }),
  ),
);

export type StackSetOperationSummary = typeof StackSetOperationSummary.Type;

export const RegionalStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionalStatusDetail).check(
    isPropertyNames(Schema_String.check(schemaPattern_12)).annotate({
      identifier: "RegionalStatusDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionalStatusDetails = typeof RegionalStatusDetails.Type;

export const DescribeChangeSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ChangeSetName: optionalKey(ChangeSetName),
      ChangeSetId: optionalKey(ChangeSetId),
      StackId: optionalKey(Schema_String),
      StackName: optionalKey(Schema_String),
      Description: optionalKey(Description),
      Parameters: optionalKey(
        awsXmlList(Schema_Array(Parameter), "member", true),
      ),
      CreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ExecutionStatus: optionalKey(ExecutionStatus),
      Status: optionalKey(ChangeSetStatus),
      StatusReason: optionalKey(Schema_String),
      StackDriftStatus: optionalKey(StackDriftStatus),
      NotificationARNs: optionalKey(
        awsXmlList(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5)),
          "member",
          true,
        ),
      ),
      RollbackConfiguration: optionalKey(RollbackConfiguration),
      Capabilities: optionalKey(
        awsXmlList(Schema_Array(Capability), "member", true),
      ),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      Changes: optionalKey(awsXmlList(Schema_Array(Change), "member", true)),
      NextToken: optionalKey(NextToken),
      IncludeNestedStacks: optionalKey(Schema_Boolean),
      ParentChangeSetId: optionalKey(ChangeSetId),
      RootChangeSetId: optionalKey(ChangeSetId),
      OnStackFailure: optionalKey(OnStackFailure),
      ImportExistingResources: optionalKey(Schema_Boolean),
      DeploymentMode: optionalKey(DeploymentMode),
      DeploymentConfig: optionalKey(DeploymentConfig),
    }),
  ),
);

export type DescribeChangeSetOutput = typeof DescribeChangeSetOutput.Type;

export const ListStackSetOperationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Summaries: optionalKey(
          awsXmlList(Schema_Array(StackSetOperationSummary), "member", true),
        ),
        NextToken: optionalKey(NextToken),
      }),
    ),
);

export type ListStackSetOperationsOutput =
  typeof ListStackSetOperationsOutput.Type;

export const StackSetOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OperationId: optionalKey(ClientRequestToken),
      StackSetId: optionalKey(Schema_String),
      Action: optionalKey(StackSetOperationAction),
      Status: optionalKey(StackSetOperationStatus),
      OperationPreferences: optionalKey(StackSetOperationPreferences),
      RetainStacks: optionalKey(Schema_Boolean),
      AdministrationRoleARN: optionalKey(RoleARN),
      ExecutionRoleName: optionalKey(ExecutionRoleName),
      CreationTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EndTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeploymentTargets: optionalKey(DeploymentTargets),
      StackSetDriftDetectionDetails: optionalKey(StackSetDriftDetectionDetails),
      StatusReason: optionalKey(Schema_String),
      StatusDetails: optionalKey(StackSetOperationStatusDetails),
      RegionalStatusDetails: optionalKey(
        awsXmlMap(RegionalStatusDetails, "key", "value", false, true),
      ),
    }).annotate({ identifier: "StackSetOperation" }),
  ),
);

export type StackSetOperation = typeof StackSetOperation.Type;

export const DescribeStackSetOperationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        StackSetOperation: optionalKey(StackSetOperation),
      }),
    ),
);

export type DescribeStackSetOperationOutput =
  typeof DescribeStackSetOperationOutput.Type;
