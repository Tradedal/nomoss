// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\\/.+\\/[0-9a-zA-Z]{12,40}\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{12,40}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:[-a-zA-Z0-9:/]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z_0-9+=,.@-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(http:|https:)+[^\\s]+[\\w]$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(.*)$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/[A-Za-z0-9-]+\\/?$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(s3:\\/\\/|http(s?):\\/\\/).+$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*|^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,256}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type-configuration\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^_]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S{1,128}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S{6,9}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9]{2,64}::){0,2}([A-Za-z0-9]{2,64}:?){0,1}$",
      "u",
    ),
  ),
);

export const ActivateOrganizationsAccessInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.Never),
  );

export type ActivateOrganizationsAccessInput =
  typeof ActivateOrganizationsAccessInput.Type;

export const ActivateOrganizationsAccessOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  );

export type ActivateOrganizationsAccessOutput =
  typeof ActivateOrganizationsAccessOutput.Type;

export const ContinueUpdateRollbackOutput = ActivateOrganizationsAccessOutput;

export type ContinueUpdateRollbackOutput =
  typeof ContinueUpdateRollbackOutput.Type;

export const CreateStackOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackId: Schema.optionalKey(Schema.String),
      OperationId: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateStackOutput = typeof CreateStackOutput.Type;

export const CreateStackRefactorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackRefactorId: Schema.String,
  }),
);

export type CreateStackRefactorOutput = typeof CreateStackRefactorOutput.Type;

export const CreateStackSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSetId: Schema.optionalKey(Schema.String),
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

export const DeregisterTypeOutput = ActivateOrganizationsAccessOutput;

export type DeregisterTypeOutput = typeof DeregisterTypeOutput.Type;

export const DescribeResourceScanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceScanId: Schema.String,
  }),
);

export type DescribeResourceScanInput = typeof DescribeResourceScanInput.Type;

export const DescribeStackRefactorInput = CreateStackRefactorOutput;

export type DescribeStackRefactorInput = typeof DescribeStackRefactorInput.Type;

export const DescribeStackResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    LogicalResourceId: Schema.String,
  }),
);

export type DescribeStackResourceInput = typeof DescribeStackResourceInput.Type;

export const DescribeStackResourcesInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        StackName: Schema.optionalKey(Schema.String),
        LogicalResourceId: Schema.optionalKey(Schema.String),
        PhysicalResourceId: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeStackResourcesInput =
  typeof DescribeStackResourcesInput.Type;

export const EstimateTemplateCostOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Url: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type EstimateTemplateCostOutput = typeof EstimateTemplateCostOutput.Type;

export const ExecuteChangeSetOutput = ActivateOrganizationsAccessOutput;

export type ExecuteChangeSetOutput = typeof ExecuteChangeSetOutput.Type;

export const ExecuteStackRefactorInput = CreateStackRefactorOutput;

export type ExecuteStackRefactorInput = typeof ExecuteStackRefactorInput.Type;

export const GetStackPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
  }),
);

export type GetStackPolicyInput = typeof GetStackPolicyInput.Type;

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
    Schema.Struct({
      ResourceScanId: Schema.optionalKey(Schema.String),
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
      Schema.Struct({
        StackId: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type UpdateTerminationProtectionOutput =
  typeof UpdateTerminationProtectionOutput.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ErrorMessage",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ThirdPartyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RESOURCE"),
    Schema.Literal("MODULE"),
    Schema.Literal("HOOK"),
  ]).annotate({ identifier: "ThirdPartyType" }),
);

export type ThirdPartyType = typeof ThirdPartyType.Type;

export const ThirdPartyTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern.annotate({ identifier: "ThirdPartyTypeArn" }),
  ),
);

export type ThirdPartyTypeArn = typeof ThirdPartyTypeArn.Type;

export const PublisherId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(40).annotate({
      expected: "a string with at most 40 code points",
    }),
    schemaPattern_2.annotate({ identifier: "PublisherId" }),
  ),
);

export type PublisherId = typeof PublisherId.Type;

export const TypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(204).annotate({
      expected: "a string with at most 204 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TypeName" }),
  ),
);

export type TypeName = typeof TypeName.Type;

export const RoleARN2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "RoleARN2" }),
  ),
);

export type RoleARN2 = typeof RoleARN2.Type;

export const VersionBump = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("MAJOR"), Schema.Literal("MINOR")]).annotate({
    identifier: "VersionBump",
  }),
);

export type VersionBump = typeof VersionBump.Type;

export const PrivateTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_5.annotate({ identifier: "PrivateTypeArn" }),
  ),
);

export type PrivateTypeArn = typeof PrivateTypeArn.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const StackNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_7.annotate({ identifier: "StackNameOrId" }),
  ),
);

export type StackNameOrId = typeof StackNameOrId.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "RoleARN",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const ResourceToSkip = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_8.annotate({ identifier: "ResourceToSkip" }),
  ),
);

export type ResourceToSkip = typeof ResourceToSkip.Type;

export const TemplateBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      identifier: "TemplateBody",
      expected: "a value with a length of at least 1",
    }),
  ),
);

export type TemplateBody = typeof TemplateBody.Type;

export const TemplateURL = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5120).annotate({
      identifier: "TemplateURL",
      expected: "a string with at most 5120 code points",
    }),
  ),
);

export type TemplateURL = typeof TemplateURL.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ParameterKey: Schema.optionalKey(Schema.String),
      ParameterValue: Schema.optionalKey(Schema.String),
      UsePreviousValue: Schema.optionalKey(Schema.Boolean),
      ResolvedValue: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Parameter" }),
  ),
);

export type Parameter = typeof Parameter.Type;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CAPABILITY_IAM"),
    Schema.Literal("CAPABILITY_NAMED_IAM"),
    Schema.Literal("CAPABILITY_AUTO_EXPAND"),
  ]).annotate({ identifier: "Capability" }),
);

export type Capability = typeof Capability.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ResourceType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ResourceType = typeof ResourceType.Type;

export const ChangeSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_9.annotate({ identifier: "ChangeSetName" }),
  ),
);

export type ChangeSetName = typeof ChangeSetName.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ClientToken",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "Description",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type Description = typeof Description.Type;

export const ChangeSetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE"),
    Schema.Literal("UPDATE"),
    Schema.Literal("IMPORT"),
  ]).annotate({ identifier: "ChangeSetType" }),
);

export type ChangeSetType = typeof ChangeSetType.Type;

export const OnStackFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DO_NOTHING"),
    Schema.Literal("ROLLBACK"),
    Schema.Literal("DELETE"),
  ]).annotate({ identifier: "OnStackFailure" }),
);

export type OnStackFailure = typeof OnStackFailure.Type;

export const DeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("REVERT_DRIFT").annotate({ identifier: "DeploymentMode" }),
);

export type DeploymentMode = typeof DeploymentMode.Type;

export const ChangeSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_10.annotate({ identifier: "ChangeSetId" }),
  ),
);

export type ChangeSetId = typeof ChangeSetId.Type;

export const GeneratedTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "GeneratedTemplateName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type GeneratedTemplateName = typeof GeneratedTemplateName.Type;

export const GeneratedTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "GeneratedTemplateId",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type GeneratedTemplateId = typeof GeneratedTemplateId.Type;

export const OnFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DO_NOTHING"),
    Schema.Literal("ROLLBACK"),
    Schema.Literal("DELETE"),
  ]).annotate({ identifier: "OnFailure" }),
);

export type OnFailure = typeof OnFailure.Type;

export const StackPolicyBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16384).annotate({
      identifier: "StackPolicyBody",
      expected: "a string with at most 16384 code points",
    }),
  ),
);

export type StackPolicyBody = typeof StackPolicyBody.Type;

export const StackPolicyURL = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5120).annotate({
      identifier: "StackPolicyURL",
      expected: "a string with at most 5120 code points",
    }),
  ),
);

export type StackPolicyURL = typeof StackPolicyURL.Type;

export const Account = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_11.annotate({ identifier: "Account" })),
);

export type Account = typeof Account.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_12.annotate({ identifier: "Region" })),
);

export type Region = typeof Region.Type;

export const CallAs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SELF"),
    Schema.Literal("DELEGATED_ADMIN"),
  ]).annotate({ identifier: "CallAs" }),
);

export type CallAs = typeof CallAs.Type;

export const ExecutionRoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_13.annotate({ identifier: "ExecutionRoleName" }),
  ),
);

export type ExecutionRoleName = typeof ExecutionRoleName.Type;

export const PermissionModels = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SERVICE_MANAGED"),
    Schema.Literal("SELF_MANAGED"),
  ]).annotate({ identifier: "PermissionModels" }),
);

export type PermissionModels = typeof PermissionModels.Type;

export const AutoDeployment = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean),
      RetainStacksOnAccountRemoval: Schema.optionalKey(Schema.Boolean),
      DependsOn: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "AutoDeployment" }),
  ),
);

export type AutoDeployment = typeof AutoDeployment.Type;

export const ManagedExecution = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Active: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ManagedExecution" }),
  ),
);

export type ManagedExecution = typeof ManagedExecution.Type;

export const ChangeSetNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_14.annotate({ identifier: "ChangeSetNameOrId" }),
  ),
);

export type ChangeSetNameOrId = typeof ChangeSetNameOrId.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("FORCE_DELETE_STACK"),
  ]).annotate({ identifier: "DeletionMode" }),
);

export type DeletionMode = typeof DeletionMode.Type;

export const RegistryType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RESOURCE"),
    Schema.Literal("MODULE"),
    Schema.Literal("HOOK"),
  ]).annotate({ identifier: "RegistryType" }),
);

export type RegistryType = typeof RegistryType.Type;

export const TypeVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "TypeVersionId" }),
  ),
);

export type TypeVersionId = typeof TypeVersionId.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "NextToken",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "AccountLimit" }),
  ),
);

export type AccountLimit = typeof AccountLimit.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNAVAILABLE"),
    Schema.Literal("AVAILABLE"),
    Schema.Literal("EXECUTE_IN_PROGRESS"),
    Schema.Literal("EXECUTE_COMPLETE"),
    Schema.Literal("EXECUTE_FAILED"),
    Schema.Literal("OBSOLETE"),
  ]).annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ChangeSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_PENDING"),
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_COMPLETE"),
    Schema.Literal("DELETE_PENDING"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETE_COMPLETE"),
    Schema.Literal("DELETE_FAILED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ChangeSetStatus" }),
);

export type ChangeSetStatus = typeof ChangeSetStatus.Type;

export const StackDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DRIFTED"),
    Schema.Literal("IN_SYNC"),
    Schema.Literal("UNKNOWN"),
    Schema.Literal("NOT_CHECKED"),
  ]).annotate({ identifier: "StackDriftStatus" }),
);

export type StackDriftStatus = typeof StackDriftStatus.Type;

export const ChangeSetHooksStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PLANNING"),
    Schema.Literal("PLANNED"),
    Schema.Literal("UNAVAILABLE"),
  ]).annotate({ identifier: "ChangeSetHooksStatus" }),
);

export type ChangeSetHooksStatus = typeof ChangeSetHooksStatus.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FailedEvents: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "EventFilter" }),
  ),
);

export type EventFilter = typeof EventFilter.Type;

export const GeneratedTemplateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_PENDING"),
    Schema.Literal("UPDATE_PENDING"),
    Schema.Literal("DELETE_PENDING"),
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("COMPLETE"),
  ]).annotate({ identifier: "GeneratedTemplateStatus" }),
);

export type GeneratedTemplateStatus = typeof GeneratedTemplateStatus.Type;

export const TemplateStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TemplateStatusReason",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TemplateStatusReason = typeof TemplateStatusReason.Type;

export const TemplateProgress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourcesSucceeded: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ResourcesFailed: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ResourcesProcessing: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ResourcesPending: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "TemplateProgress" }),
  ),
);

export type TemplateProgress = typeof TemplateProgress.Type;

export const OrganizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
    Schema.Literal("DISABLED_PERMANENTLY"),
  ]).annotate({ identifier: "OrganizationStatus" }),
);

export type OrganizationStatus = typeof OrganizationStatus.Type;

export const PublisherStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("VERIFIED"),
    Schema.Literal("UNVERIFIED"),
  ]).annotate({ identifier: "PublisherStatus" }),
);

export type PublisherStatus = typeof PublisherStatus.Type;

export const IdentityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS_Marketplace"),
    Schema.Literal("GitHub"),
    Schema.Literal("Bitbucket"),
  ]).annotate({ identifier: "IdentityProvider" }),
);

export type IdentityProvider = typeof IdentityProvider.Type;

export const PublisherProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_16.annotate({ identifier: "PublisherProfile" }),
  ),
);

export type PublisherProfile = typeof PublisherProfile.Type;

export const ResourceScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("COMPLETE"),
    Schema.Literal("EXPIRED"),
  ]).annotate({ identifier: "ResourceScanStatus" }),
);

export type ResourceScanStatus = typeof ResourceScanStatus.Type;

export const StackDriftDetectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "StackDriftDetectionId",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type StackDriftDetectionId = typeof StackDriftDetectionId.Type;

export const StackDriftDetectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DETECTION_IN_PROGRESS"),
    Schema.Literal("DETECTION_FAILED"),
    Schema.Literal("DETECTION_COMPLETE"),
  ]).annotate({ identifier: "StackDriftDetectionStatus" }),
);

export type StackDriftDetectionStatus = typeof StackDriftDetectionStatus.Type;

export const StackRefactorExecutionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("UNAVAILABLE"),
      Schema.Literal("AVAILABLE"),
      Schema.Literal("OBSOLETE"),
      Schema.Literal("EXECUTE_IN_PROGRESS"),
      Schema.Literal("EXECUTE_COMPLETE"),
      Schema.Literal("EXECUTE_FAILED"),
      Schema.Literal("ROLLBACK_IN_PROGRESS"),
      Schema.Literal("ROLLBACK_COMPLETE"),
      Schema.Literal("ROLLBACK_FAILED"),
    ]).annotate({ identifier: "StackRefactorExecutionStatus" }),
);

export type StackRefactorExecutionStatus =
  typeof StackRefactorExecutionStatus.Type;

export const StackRefactorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_COMPLETE"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETE_COMPLETE"),
    Schema.Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "StackRefactorStatus" }),
);

export type StackRefactorStatus = typeof StackRefactorStatus.Type;

export const StackResourceDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_SYNC"),
    Schema.Literal("MODIFIED"),
    Schema.Literal("DELETED"),
    Schema.Literal("NOT_CHECKED"),
    Schema.Literal("UNKNOWN"),
    Schema.Literal("UNSUPPORTED"),
  ]).annotate({ identifier: "StackResourceDriftStatus" }),
);

export type StackResourceDriftStatus = typeof StackResourceDriftStatus.Type;

export const TypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_17.annotate({ identifier: "TypeArn" }),
  ),
);

export type TypeArn = typeof TypeArn.Type;

export const PublicVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    schemaPattern_18.annotate({ identifier: "PublicVersionNumber" }),
  ),
);

export type PublicVersionNumber = typeof PublicVersionNumber.Type;

export const TypeTestsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PASSED"),
    Schema.Literal("FAILED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("NOT_TESTED"),
  ]).annotate({ identifier: "TypeTestsStatus" }),
);

export type TypeTestsStatus = typeof TypeTestsStatus.Type;

export const TypeTestsStatusDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_19.annotate({ identifier: "TypeTestsStatusDescription" }),
  ),
);

export type TypeTestsStatusDescription = typeof TypeTestsStatusDescription.Type;

export const TypeSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16777216).annotate({
      identifier: "TypeSchema",
      expected: "a string with at most 16777216 code points",
    }),
  ),
);

export type TypeSchema = typeof TypeSchema.Type;

export const ProvisioningType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NON_PROVISIONABLE"),
    Schema.Literal("IMMUTABLE"),
    Schema.Literal("FULLY_MUTABLE"),
  ]).annotate({ identifier: "ProvisioningType" }),
);

export type ProvisioningType = typeof ProvisioningType.Type;

export const DeprecatedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("LIVE"), Schema.Literal("DEPRECATED")]).annotate(
    { identifier: "DeprecatedStatus" },
  ),
);

export type DeprecatedStatus = typeof DeprecatedStatus.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PUBLIC"), Schema.Literal("PRIVATE")]).annotate({
    identifier: "Visibility",
  }),
);

export type Visibility = typeof Visibility.Type;

export const OptionalSecureUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "OptionalSecureUrl",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type OptionalSecureUrl = typeof OptionalSecureUrl.Type;

export const ConfigurationSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(60000).annotate({
      expected: "a string with at most 60000 code points",
    }),
    schemaPattern_19.annotate({ identifier: "ConfigurationSchema" }),
  ),
);

export type ConfigurationSchema = typeof ConfigurationSchema.Type;

export const RegistrationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "RegistrationToken" }),
  ),
);

export type RegistrationToken = typeof RegistrationToken.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const StackSetNameOrId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_20.annotate({ identifier: "StackSetNameOrId" }),
  ),
);

export type StackSetNameOrId = typeof StackSetNameOrId.Type;

export const TemplateFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("JSON"), Schema.Literal("YAML")]).annotate({
    identifier: "TemplateFormat",
  }),
);

export type TemplateFormat = typeof TemplateFormat.Type;

export const HookInvocationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_21.annotate({ identifier: "HookInvocationId" }),
  ),
);

export type HookInvocationId = typeof HookInvocationId.Type;

export const HookInvocationPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PRE_PROVISION").annotate({
    identifier: "HookInvocationPoint",
  }),
);

export type HookInvocationPoint = typeof HookInvocationPoint.Type;

export const HookFailureMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("FAIL"), Schema.Literal("WARN")]).annotate({
    identifier: "HookFailureMode",
  }),
);

export type HookFailureMode = typeof HookFailureMode.Type;

export const HookTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(196).annotate({
      identifier: "HookTypeName",
      expected: "a string with at most 196 code points",
    }),
  ),
);

export type HookTypeName = typeof HookTypeName.Type;

export const HookTypeVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "HookTypeVersionId" }),
  ),
);

export type HookTypeVersionId = typeof HookTypeVersionId.Type;

export const HookTypeConfigurationVersionId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_15.annotate({
        identifier: "HookTypeConfigurationVersionId",
      }),
    ),
);

export type HookTypeConfigurationVersionId =
  typeof HookTypeConfigurationVersionId.Type;

export const HookTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_22.annotate({ identifier: "HookTypeArn" }),
  ),
);

export type HookTypeArn = typeof HookTypeArn.Type;

export const HookStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HOOK_IN_PROGRESS"),
    Schema.Literal("HOOK_COMPLETE_SUCCEEDED"),
    Schema.Literal("HOOK_COMPLETE_FAILED"),
    Schema.Literal("HOOK_FAILED"),
  ]).annotate({ identifier: "HookStatus" }),
);

export type HookStatus = typeof HookStatus.Type;

export const HookStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "HookStatusReason",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type HookStatusReason = typeof HookStatusReason.Type;

export const TemplateStage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Original"),
    Schema.Literal("Processed"),
  ]).annotate({ identifier: "TemplateStage" }),
);

export type TemplateStage = typeof TemplateStage.Type;

export const TemplateSummaryConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TreatUnrecognizedResourceTypesAsWarnings: Schema.optionalKey(
        Schema.Boolean,
      ),
    }).annotate({ identifier: "TemplateSummaryConfig" }),
  ),
);

export type TemplateSummaryConfig = typeof TemplateSummaryConfig.Type;

export const StackIdsUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5120).annotate({
      expected: "a string with at most 5120 code points",
    }),
    schemaPattern_23.annotate({ identifier: "StackIdsUrl" }),
  ),
);

export type StackIdsUrl = typeof StackIdsUrl.Type;

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_24.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof OrganizationalUnitId.Type;

export const Export = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ExportingStackId: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Export" }),
  ),
);

export type Export = typeof Export.Type;

export const ListHookResultsTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CHANGE_SET"),
    Schema.Literal("STACK"),
    Schema.Literal("RESOURCE"),
    Schema.Literal("CLOUD_CONTROL"),
  ]).annotate({ identifier: "ListHookResultsTargetType" }),
);

export type ListHookResultsTargetType = typeof ListHookResultsTargetType.Type;

export const HookResultId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_25.annotate({ identifier: "HookResultId" }),
  ),
);

export type HookResultId = typeof HookResultId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("FULL"), Schema.Literal("PARTIAL")]).annotate({
    identifier: "ScanType",
  }),
);

export type ScanType = typeof ScanType.Type;

export const StackSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("DELETED")]).annotate({
    identifier: "StackSetStatus",
  }),
);

export type StackSetStatus = typeof StackSetStatus.Type;

export const StackStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("CREATE_COMPLETE"),
    Schema.Literal("ROLLBACK_IN_PROGRESS"),
    Schema.Literal("ROLLBACK_FAILED"),
    Schema.Literal("ROLLBACK_COMPLETE"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETE_FAILED"),
    Schema.Literal("DELETE_COMPLETE"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_COMPLETE_CLEANUP_IN_PROGRESS"),
    Schema.Literal("UPDATE_COMPLETE"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("UPDATE_ROLLBACK_IN_PROGRESS"),
    Schema.Literal("UPDATE_ROLLBACK_FAILED"),
    Schema.Literal("UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS"),
    Schema.Literal("UPDATE_ROLLBACK_COMPLETE"),
    Schema.Literal("REVIEW_IN_PROGRESS"),
    Schema.Literal("IMPORT_IN_PROGRESS"),
    Schema.Literal("IMPORT_COMPLETE"),
    Schema.Literal("IMPORT_ROLLBACK_IN_PROGRESS"),
    Schema.Literal("IMPORT_ROLLBACK_FAILED"),
    Schema.Literal("IMPORT_ROLLBACK_COMPLETE"),
  ]).annotate({ identifier: "StackStatus" }),
);

export type StackStatus = typeof StackStatus.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "StatusMessage",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type StatusMessage = typeof StatusMessage.Type;

export const HandlerErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NotUpdatable"),
    Schema.Literal("InvalidRequest"),
    Schema.Literal("AccessDenied"),
    Schema.Literal("InvalidCredentials"),
    Schema.Literal("AlreadyExists"),
    Schema.Literal("NotFound"),
    Schema.Literal("ResourceConflict"),
    Schema.Literal("Throttling"),
    Schema.Literal("ServiceLimitExceeded"),
    Schema.Literal("NotStabilized"),
    Schema.Literal("GeneralServiceException"),
    Schema.Literal("ServiceInternalError"),
    Schema.Literal("NetworkFailure"),
    Schema.Literal("InternalFailure"),
    Schema.Literal("InvalidTypeConfiguration"),
    Schema.Literal("HandlerInternalFailure"),
    Schema.Literal("NonCompliant"),
    Schema.Literal("Unknown"),
    Schema.Literal("UnsupportedTarget"),
  ]).annotate({ identifier: "HandlerErrorCode" }),
);

export type HandlerErrorCode = typeof HandlerErrorCode.Type;

export const ResourceModel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16384).annotate({
      identifier: "ResourceModel",
      expected: "a string with at most 16384 code points",
    }),
  ),
);

export type ResourceModel = typeof ResourceModel.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_26.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const S3Url = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "S3Url",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type S3Url = typeof S3Url.Type;

export const RequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "RequestToken" }),
  ),
);

export type RequestToken = typeof RequestToken.Type;

export const TypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(204800).annotate({
      expected: "a string with at most 204800 code points",
    }),
    schemaPattern_19.annotate({ identifier: "TypeConfiguration" }),
  ),
);

export type TypeConfiguration = typeof TypeConfiguration.Type;

export const TypeConfigurationAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_27.annotate({ identifier: "TypeConfigurationAlias" }),
  ),
);

export type TypeConfigurationAlias = typeof TypeConfigurationAlias.Type;

export const TypeConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_28.annotate({ identifier: "TypeConfigurationArn" }),
  ),
);

export type TypeConfigurationArn = typeof TypeConfigurationArn.Type;

export const ResourceSignalUniqueId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceSignalUniqueId",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceSignalUniqueId = typeof ResourceSignalUniqueId.Type;

export const ResourceSignalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("SUCCESS"), Schema.Literal("FAILURE")]).annotate(
    { identifier: "ResourceSignalStatus" },
  ),
);

export type ResourceSignalStatus = typeof ResourceSignalStatus.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_19.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const StackPolicyDuringUpdateBody = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16384).annotate({
        identifier: "StackPolicyDuringUpdateBody",
        expected: "a string with at most 16384 code points",
      }),
    ),
);

export type StackPolicyDuringUpdateBody =
  typeof StackPolicyDuringUpdateBody.Type;

export const StackPolicyDuringUpdateURL = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5120).annotate({
      identifier: "StackPolicyDuringUpdateURL",
      expected: "a string with at most 5120 code points",
    }),
  ),
);

export type StackPolicyDuringUpdateURL = typeof StackPolicyDuringUpdateURL.Type;

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_29.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof LogGroupName.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(3).annotate({
      identifier: "ErrorCode",
      expected: "a string with at most 3 code points",
    }),
  ),
);

export type ErrorCode = typeof ErrorCode.Type;

export const RollbackTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String,
    Type: Schema.String,
  }).annotate({ identifier: "RollbackTrigger" }),
);

export type RollbackTrigger = typeof RollbackTrigger.Type;

export const DeploymentConfigMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("EXPRESS"),
  ]).annotate({ identifier: "DeploymentConfigMode" }),
);

export type DeploymentConfigMode = typeof DeploymentConfigMode.Type;

export const GeneratedTemplateDeletionPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("DELETE"), Schema.Literal("RETAIN")]).annotate(
      { identifier: "GeneratedTemplateDeletionPolicy" },
    ),
);

export type GeneratedTemplateDeletionPolicy =
  typeof GeneratedTemplateDeletionPolicy.Type;

export const GeneratedTemplateUpdateReplacePolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("DELETE"), Schema.Literal("RETAIN")]).annotate(
      { identifier: "GeneratedTemplateUpdateReplacePolicy" },
    ),
  );

export type GeneratedTemplateUpdateReplacePolicy =
  typeof GeneratedTemplateUpdateReplacePolicy.Type;

export const AccountsUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5120).annotate({
      expected: "a string with at most 5120 code points",
    }),
    schemaPattern_23.annotate({ identifier: "AccountsUrl" }),
  ),
);

export type AccountsUrl = typeof AccountsUrl.Type;

export const AccountFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("INTERSECTION"),
    Schema.Literal("DIFFERENCE"),
    Schema.Literal("UNION"),
  ]).annotate({ identifier: "AccountFilterType" }),
);

export type AccountFilterType = typeof AccountFilterType.Type;

export const RegionConcurrencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SEQUENTIAL"),
    Schema.Literal("PARALLEL"),
  ]).annotate({ identifier: "RegionConcurrencyType" }),
);

export type RegionConcurrencyType = typeof RegionConcurrencyType.Type;

export const ConcurrencyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STRICT_FAILURE_TOLERANCE"),
    Schema.Literal("SOFT_FAILURE_TOLERANCE"),
  ]).annotate({ identifier: "ConcurrencyMode" }),
);

export type ConcurrencyMode = typeof ConcurrencyMode.Type;

export const ResourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    LogicalResourceId: Schema.String,
  }).annotate({ identifier: "ResourceLocation" }),
);

export type ResourceLocation = typeof ResourceLocation.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Resource").annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof ChangeType.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_STACK"),
    Schema.Literal("UPDATE_STACK"),
    Schema.Literal("DELETE_STACK"),
    Schema.Literal("CONTINUE_ROLLBACK"),
    Schema.Literal("ROLLBACK"),
    Schema.Literal("CREATE_CHANGESET"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const BeaconStackOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "BeaconStackOperationStatus" }),
);

export type BeaconStackOperationStatus = typeof BeaconStackOperationStatus.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STACK_EVENT"),
    Schema.Literal("PROGRESS_EVENT"),
    Schema.Literal("VALIDATION_ERROR"),
    Schema.Literal("PROVISIONING_ERROR"),
    Schema.Literal("HOOK_INVOCATION_ERROR"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("CREATE_COMPLETE"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETE_FAILED"),
    Schema.Literal("DELETE_COMPLETE"),
    Schema.Literal("DELETE_SKIPPED"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("UPDATE_COMPLETE"),
    Schema.Literal("IMPORT_FAILED"),
    Schema.Literal("IMPORT_COMPLETE"),
    Schema.Literal("IMPORT_IN_PROGRESS"),
    Schema.Literal("IMPORT_ROLLBACK_IN_PROGRESS"),
    Schema.Literal("IMPORT_ROLLBACK_FAILED"),
    Schema.Literal("IMPORT_ROLLBACK_COMPLETE"),
    Schema.Literal("EXPORT_FAILED"),
    Schema.Literal("EXPORT_COMPLETE"),
    Schema.Literal("EXPORT_IN_PROGRESS"),
    Schema.Literal("EXPORT_ROLLBACK_IN_PROGRESS"),
    Schema.Literal("EXPORT_ROLLBACK_FAILED"),
    Schema.Literal("EXPORT_ROLLBACK_COMPLETE"),
    Schema.Literal("UPDATE_ROLLBACK_IN_PROGRESS"),
    Schema.Literal("UPDATE_ROLLBACK_COMPLETE"),
    Schema.Literal("UPDATE_ROLLBACK_FAILED"),
    Schema.Literal("ROLLBACK_IN_PROGRESS"),
    Schema.Literal("ROLLBACK_COMPLETE"),
    Schema.Literal("ROLLBACK_FAILED"),
  ]).annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const HookType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "HookType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type HookType = typeof HookType.Type;

export const DetailedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONFIGURATION_COMPLETE"),
    Schema.Literal("VALIDATION_FAILED"),
  ]).annotate({ identifier: "DetailedStatus" }),
);

export type DetailedStatus = typeof DetailedStatus.Type;

export const ValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("FAILED"), Schema.Literal("SKIPPED")]).annotate({
    identifier: "ValidationStatus",
  }),
);

export type ValidationStatus = typeof ValidationStatus.Type;

export const GeneratedTemplateResourceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("PENDING"),
      Schema.Literal("IN_PROGRESS"),
      Schema.Literal("FAILED"),
      Schema.Literal("COMPLETE"),
    ]).annotate({ identifier: "GeneratedTemplateResourceStatus" }),
);

export type GeneratedTemplateResourceStatus =
  typeof GeneratedTemplateResourceStatus.Type;

export const ResourceTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "ResourceTypeFilter",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type ResourceTypeFilter = typeof ResourceTypeFilter.Type;

export const StackInstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CURRENT"),
    Schema.Literal("OUTDATED"),
    Schema.Literal("INOPERABLE"),
  ]).annotate({ identifier: "StackInstanceStatus" }),
);

export type StackInstanceStatus = typeof StackInstanceStatus.Type;

export const ModuleInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeHierarchy: Schema.optionalKey(Schema.String),
      LogicalIdHierarchy: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ModuleInfo" }),
  ),
);

export type ModuleInfo = typeof ModuleInfo.Type;

export const PhysicalResourceIdContextKeyValuePair =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Key: Schema.String,
      Value: Schema.String,
    }).annotate({ identifier: "PhysicalResourceIdContextKeyValuePair" }),
  );

export type PhysicalResourceIdContextKeyValuePair =
  typeof PhysicalResourceIdContextKeyValuePair.Type;

export const StackSetOperationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE"),
    Schema.Literal("UPDATE"),
    Schema.Literal("DELETE"),
    Schema.Literal("DETECT_DRIFT"),
  ]).annotate({ identifier: "StackSetOperationAction" }),
);

export type StackSetOperationAction = typeof StackSetOperationAction.Type;

export const StackSetOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RUNNING"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("STOPPING"),
    Schema.Literal("STOPPED"),
    Schema.Literal("QUEUED"),
  ]).annotate({ identifier: "StackSetOperationStatus" }),
);

export type StackSetOperationStatus = typeof StackSetOperationStatus.Type;

export const StackSetOperationStatusDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        FailedStackInstancesCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      }).annotate({ identifier: "StackSetOperationStatusDetails" }),
    ),
);

export type StackSetOperationStatusDetails =
  typeof StackSetOperationStatusDetails.Type;

export const HookTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("RESOURCE").annotate({ identifier: "HookTargetType" }),
);

export type HookTargetType = typeof HookTargetType.Type;

export const HookTargetTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_30.annotate({ identifier: "HookTargetTypeName" }),
  ),
);

export type HookTargetTypeName = typeof HookTargetTypeName.Type;

export const HookTargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_31.annotate({ identifier: "HookTargetId" }),
  ),
);

export type HookTargetId = typeof HookTargetId.Type;

export const HookTargetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE"),
    Schema.Literal("UPDATE"),
    Schema.Literal("DELETE"),
    Schema.Literal("IMPORT"),
  ]).annotate({ identifier: "HookTargetAction" }),
);

export type HookTargetAction = typeof HookTargetAction.Type;

export const AnnotationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AnnotationName",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AnnotationName = typeof AnnotationName.Type;

export const AnnotationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PASSED"),
    Schema.Literal("FAILED"),
    Schema.Literal("SKIPPED"),
  ]).annotate({ identifier: "AnnotationStatus" }),
);

export type AnnotationStatus = typeof AnnotationStatus.Type;

export const RemediationMessageStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16384).annotate({
        identifier: "RemediationMessageStatusMessage",
        expected: "a string with at most 16384 code points",
      }),
    ),
);

export type RemediationMessageStatusMessage =
  typeof RemediationMessageStatusMessage.Type;

export const RemediationMessageRemediationMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16384).annotate({
        identifier: "RemediationMessageRemediationMessage",
        expected: "a string with at most 16384 code points",
      }),
    ),
  );

export type RemediationMessageRemediationMessage =
  typeof RemediationMessageRemediationMessage.Type;

export const AnnotationRemediationLink = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(5120).annotate({
      identifier: "AnnotationRemediationLink",
      expected: "a string with at most 5120 code points",
    }),
  ),
);

export type AnnotationRemediationLink = typeof AnnotationRemediationLink.Type;

export const AnnotationSeverityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INFORMATIONAL"),
    Schema.Literal("LOW"),
    Schema.Literal("MEDIUM"),
    Schema.Literal("HIGH"),
    Schema.Literal("CRITICAL"),
  ]).annotate({ identifier: "AnnotationSeverityLevel" }),
);

export type AnnotationSeverityLevel = typeof AnnotationSeverityLevel.Type;

export const ParameterConstraints = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AllowedValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }).annotate({ identifier: "ParameterConstraints" }),
  ),
);

export type ParameterConstraints = typeof ParameterConstraints.Type;

export const ResourceIdentifierPropertyKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "ResourceIdentifierPropertyKey",
        expected: "a string with at most 2048 code points",
      }),
    ),
);

export type ResourceIdentifierPropertyKey =
  typeof ResourceIdentifierPropertyKey.Type;

export const JazzResourceIdentifierProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(Schema.String, Schema.String).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "JazzResourceIdentifierProperties",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type JazzResourceIdentifierProperties =
  typeof JazzResourceIdentifierProperties.Type;

export const StackInstanceFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DETAILED_STATUS"),
    Schema.Literal("LAST_OPERATION_ID"),
    Schema.Literal("DRIFT_STATUS"),
  ]).annotate({ identifier: "StackInstanceFilterName" }),
);

export type StackInstanceFilterName = typeof StackInstanceFilterName.Type;

export const StackInstanceFilterValues = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_32.annotate({ identifier: "StackInstanceFilterValues" }),
  ),
);

export type StackInstanceFilterValues = typeof StackInstanceFilterValues.Type;

export const StackRefactorActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("MOVE"), Schema.Literal("CREATE")]).annotate({
    identifier: "StackRefactorActionType",
  }),
);

export type StackRefactorActionType = typeof StackRefactorActionType.Type;

export const StackRefactorActionEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("RESOURCE"), Schema.Literal("STACK")]).annotate({
    identifier: "StackRefactorActionEntity",
  }),
);

export type StackRefactorActionEntity = typeof StackRefactorActionEntity.Type;

export const StackRefactorDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AUTO"), Schema.Literal("MANUAL")]).annotate({
    identifier: "StackRefactorDetection",
  }),
);

export type StackRefactorDetection = typeof StackRefactorDetection.Type;

export const OperationResultFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("OPERATION_RESULT_STATUS").annotate({
    identifier: "OperationResultFilterName",
  }),
);

export type OperationResultFilterName = typeof OperationResultFilterName.Type;

export const OperationResultFilterValues = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(6).annotate({
        expected: "a string with at least 6 code points",
      }),
      Schema.isMaxCodePoints(9).annotate({
        expected: "a string with at most 9 code points",
      }),
      schemaPattern_33.annotate({ identifier: "OperationResultFilterValues" }),
    ),
);

export type OperationResultFilterValues =
  typeof OperationResultFilterValues.Type;

export const StackSetOperationResultStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("PENDING"),
      Schema.Literal("RUNNING"),
      Schema.Literal("SUCCEEDED"),
      Schema.Literal("FAILED"),
      Schema.Literal("CANCELLED"),
    ]).annotate({ identifier: "StackSetOperationResultStatus" }),
);

export type StackSetOperationResultStatus =
  typeof StackSetOperationResultStatus.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REGISTERED"),
    Schema.Literal("ACTIVATED"),
    Schema.Literal("THIRD_PARTY"),
    Schema.Literal("AWS_TYPES"),
  ]).annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const TypeNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(204).annotate({
      expected: "a string with at most 204 code points",
    }),
    schemaPattern_34.annotate({ identifier: "TypeNamePrefix" }),
  ),
);

export type TypeNamePrefix = typeof TypeNamePrefix.Type;

export const PublisherName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern_19.annotate({ identifier: "PublisherName" }),
  ),
);

export type PublisherName = typeof PublisherName.Type;

export const ResourceIdentifierPropertyValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "ResourceIdentifierPropertyValue",
        expected: "a string with at most 2048 code points",
      }),
    ),
);

export type ResourceIdentifierPropertyValue =
  typeof ResourceIdentifierPropertyValue.Type;

export const PolicyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Delete"),
    Schema.Literal("Retain"),
    Schema.Literal("Snapshot"),
    Schema.Literal("ReplaceAndDelete"),
    Schema.Literal("ReplaceAndRetain"),
    Schema.Literal("ReplaceAndSnapshot"),
  ]).annotate({ identifier: "PolicyAction" }),
);

export type PolicyAction = typeof PolicyAction.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Add"),
    Schema.Literal("Modify"),
    Schema.Literal("Remove"),
    Schema.Literal("Import"),
    Schema.Literal("Dynamic"),
    Schema.Literal("SyncWithActual"),
  ]).annotate({ identifier: "ChangeAction" }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const Replacement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("True"),
    Schema.Literal("False"),
    Schema.Literal("Conditional"),
  ]).annotate({ identifier: "Replacement" }),
);

export type Replacement = typeof Replacement.Type;

export const ResourceAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Properties"),
    Schema.Literal("Metadata"),
    Schema.Literal("CreationPolicy"),
    Schema.Literal("UpdatePolicy"),
    Schema.Literal("DeletionPolicy"),
    Schema.Literal("UpdateReplacePolicy"),
    Schema.Literal("Tags"),
  ]).annotate({ identifier: "ResourceAttribute" }),
);

export type ResourceAttribute = typeof ResourceAttribute.Type;

export const WarningType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MUTUALLY_EXCLUSIVE_PROPERTIES"),
    Schema.Literal("UNSUPPORTED_PROPERTIES"),
    Schema.Literal("MUTUALLY_EXCLUSIVE_TYPES"),
    Schema.Literal("EXCLUDED_PROPERTIES"),
    Schema.Literal("EXCLUDED_RESOURCES"),
  ]).annotate({ identifier: "WarningType" }),
);

export type WarningType = typeof WarningType.Type;

export const WarningProperty = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PropertyPath: Schema.optionalKey(Schema.String),
      Required: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "WarningProperty" }),
  ),
);

export type WarningProperty = typeof WarningProperty.Type;

export const StackInstanceDetailedStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("PENDING"),
      Schema.Literal("RUNNING"),
      Schema.Literal("SUCCEEDED"),
      Schema.Literal("FAILED"),
      Schema.Literal("CANCELLED"),
      Schema.Literal("INOPERABLE"),
      Schema.Literal("SKIPPED_SUSPENDED_ACCOUNT"),
      Schema.Literal("FAILED_IMPORT"),
    ]).annotate({ identifier: "StackInstanceDetailedStatus" }),
);

export type StackInstanceDetailedStatus =
  typeof StackInstanceDetailedStatus.Type;

export const DifferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ADD"),
    Schema.Literal("REMOVE"),
    Schema.Literal("NOT_EQUAL"),
  ]).annotate({ identifier: "DifferenceType" }),
);

export type DifferenceType = typeof DifferenceType.Type;

export const StackSetDriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DRIFTED"),
    Schema.Literal("IN_SYNC"),
    Schema.Literal("NOT_CHECKED"),
  ]).annotate({ identifier: "StackSetDriftStatus" }),
);

export type StackSetDriftStatus = typeof StackSetDriftStatus.Type;

export const StackSetDriftDetectionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("COMPLETED"),
      Schema.Literal("FAILED"),
      Schema.Literal("PARTIAL_SUCCESS"),
      Schema.Literal("IN_PROGRESS"),
      Schema.Literal("STOPPED"),
    ]).annotate({ identifier: "StackSetDriftDetectionStatus" }),
);

export type StackSetDriftDetectionStatus =
  typeof StackSetDriftDetectionStatus.Type;

export const AccountGateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("SKIPPED"),
  ]).annotate({ identifier: "AccountGateStatus" }),
);

export type AccountGateStatus = typeof AccountGateStatus.Type;

export const DriftIgnoredReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MANAGED_BY_AWS"),
    Schema.Literal("WRITE_ONLY_PROPERTY"),
    Schema.Literal("SENSITIVE_PROPERTY"),
  ]).annotate({ identifier: "DriftIgnoredReason" }),
);

export type DriftIgnoredReason = typeof DriftIgnoredReason.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Static"), Schema.Literal("Dynamic")]).annotate({
    identifier: "EvaluationType",
  }),
);

export type EvaluationType = typeof EvaluationType.Type;

export const ChangeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ResourceReference"),
    Schema.Literal("ParameterReference"),
    Schema.Literal("ResourceAttribute"),
    Schema.Literal("DirectModification"),
    Schema.Literal("Automatic"),
    Schema.Literal("NoModification"),
  ]).annotate({ identifier: "ChangeSource" }),
);

export type ChangeSource = typeof ChangeSource.Type;

export const RequiresRecreation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Never"),
    Schema.Literal("Conditionally"),
    Schema.Literal("Always"),
  ]).annotate({ identifier: "RequiresRecreation" }),
);

export type RequiresRecreation = typeof RequiresRecreation.Type;

export const BeforeValueFrom = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PREVIOUS_DEPLOYMENT_STATE"),
    Schema.Literal("ACTUAL_STATE"),
  ]).annotate({ identifier: "BeforeValueFrom" }),
);

export type BeforeValueFrom = typeof BeforeValueFrom.Type;

export const AfterValueFrom = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TEMPLATE").annotate({ identifier: "AfterValueFrom" }),
);

export type AfterValueFrom = typeof AfterValueFrom.Type;

export const LiveResourceDrift = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PreviousValue: Schema.optionalKey(Schema.String),
      ActualValue: Schema.optionalKey(Schema.String),
      DriftDetectionTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "LiveResourceDrift" }),
  ),
);

export type LiveResourceDrift = typeof LiveResourceDrift.Type;

export const AttributeChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Add"),
    Schema.Literal("Remove"),
    Schema.Literal("Modify"),
    Schema.Literal("SyncWithActual"),
  ]).annotate({ identifier: "AttributeChangeType" }),
);

export type AttributeChangeType = typeof AttributeChangeType.Type;

export const InvalidOperationException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Message: Schema.optionalKey(ErrorMessage),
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

export const StackNotFoundException = InvalidOperationException;

export type StackNotFoundException = typeof StackNotFoundException.Type;

export const ResourceScanInProgressException = InvalidOperationException;

export type ResourceScanInProgressException =
  typeof ResourceScanInProgressException.Type;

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
    Schema.Struct({
      PublisherId: Schema.optionalKey(PublisherId),
    }),
  ),
);

export type DescribePublisherInput = typeof DescribePublisherInput.Type;

export const RegisterPublisherOutput = DescribePublisherInput;

export type RegisterPublisherOutput = typeof RegisterPublisherOutput.Type;

export const RequiredActivatedType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeNameAlias: Schema.optionalKey(TypeName),
      OriginalTypeName: Schema.optionalKey(TypeName),
      PublisherId: Schema.optionalKey(PublisherId),
      SupportedMajorVersions: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.Number.check(
              Schema.isFinite().annotate({ expected: "a finite number" }),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(65535).annotate({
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
    Schema.Struct({
      Arn: Schema.optionalKey(PrivateTypeArn),
    }),
  ),
);

export type ActivateTypeOutput = typeof ActivateTypeOutput.Type;

export const DeactivateTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeName: Schema.optionalKey(TypeName),
      Type: Schema.optionalKey(ThirdPartyType),
      Arn: Schema.optionalKey(PrivateTypeArn),
    }),
  ),
);

export type DeactivateTypeInput = typeof DeactivateTypeInput.Type;

export const CancelUpdateStackInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
  }),
);

export type CancelUpdateStackInput = typeof CancelUpdateStackInput.Type;

export const CreateStackInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OperationId: Schema.optionalKey(ClientRequestToken),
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
  Schema.Struct({
    StackName: StackNameOrId,
    LogicalResourceIds: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type DetectStackDriftInput = typeof DetectStackDriftInput.Type;

export const DetectStackResourceDriftInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackName: StackNameOrId,
      LogicalResourceId: Schema.String,
    }),
);

export type DetectStackResourceDriftInput =
  typeof DetectStackResourceDriftInput.Type;

export const UpdateTerminationProtectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EnableTerminationProtection: Schema.Boolean,
      StackName: StackNameOrId,
    }),
  );

export type UpdateTerminationProtectionInput =
  typeof UpdateTerminationProtectionInput.Type;

export const ContinueUpdateRollbackInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackName: StackNameOrId,
      RoleARN: Schema.optionalKey(RoleARN),
      ResourcesToSkip: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceToSkip), "member", true),
      ),
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      ForceRollback: Schema.optionalKey(Schema.Boolean),
    }),
);

export type ContinueUpdateRollbackInput =
  typeof ContinueUpdateRollbackInput.Type;

export const ValidateTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TemplateBody: Schema.optionalKey(TemplateBody),
      TemplateURL: Schema.optionalKey(TemplateURL),
    }),
  ),
);

export type ValidateTemplateInput = typeof ValidateTemplateInput.Type;

export const StackDefinition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackName: Schema.optionalKey(Schema.String),
      TemplateBody: Schema.optionalKey(TemplateBody),
      TemplateURL: Schema.optionalKey(TemplateURL),
    }).annotate({ identifier: "StackDefinition" }),
  ),
);

export type StackDefinition = typeof StackDefinition.Type;

export const EstimateTemplateCostInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TemplateBody: Schema.optionalKey(TemplateBody),
      TemplateURL: Schema.optionalKey(TemplateURL),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "member", true),
      ),
    }),
  ),
);

export type EstimateTemplateCostInput = typeof EstimateTemplateCostInput.Type;

export const Warnings = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UnrecognizedResourceTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceType), "member", true),
      ),
    }).annotate({ identifier: "Warnings" }),
  ),
);

export type Warnings = typeof Warnings.Type;

export const TemplateParameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ParameterKey: Schema.optionalKey(Schema.String),
      DefaultValue: Schema.optionalKey(Schema.String),
      NoEcho: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Description),
    }).annotate({ identifier: "TemplateParameter" }),
  ),
);

export type TemplateParameter = typeof TemplateParameter.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OutputKey: Schema.optionalKey(Schema.String),
      OutputValue: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Description),
      ExportName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Output" }),
  ),
);

export type Output = typeof Output.Type;

export const CreateChangeSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(ChangeSetId),
      StackId: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type CreateChangeSetOutput = typeof CreateChangeSetOutput.Type;

export const DeleteGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      Schema.Struct({
        GeneratedTemplateId: Schema.optionalKey(GeneratedTemplateId),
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
    Schema.Struct({
      StackPolicyBody: Schema.optionalKey(StackPolicyBody),
    }),
  ),
);

export type GetStackPolicyOutput = typeof GetStackPolicyOutput.Type;

export const SetStackPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    StackPolicyBody: Schema.optionalKey(StackPolicyBody),
    StackPolicyURL: Schema.optionalKey(StackPolicyURL),
  }),
);

export type SetStackPolicyInput = typeof SetStackPolicyInput.Type;

export const DeleteStackSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type DeleteStackSetInput = typeof DeleteStackSetInput.Type;

export const DescribeOrganizationsAccessInput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CallAs: Schema.optionalKey(CallAs),
      }),
    ),
  );

export type DescribeOrganizationsAccessInput =
  typeof DescribeOrganizationsAccessInput.Type;

export const DescribeStackInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    StackInstanceAccount: Account,
    StackInstanceRegion: Region,
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type DescribeStackInstanceInput = typeof DescribeStackInstanceInput.Type;

export const DescribeStackSetInput = DeleteStackSetInput;

export type DescribeStackSetInput = typeof DescribeStackSetInput.Type;

export const DescribeStackSetOperationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackSetName: Schema.String,
      OperationId: ClientRequestToken,
      CallAs: Schema.optionalKey(CallAs),
    }),
);

export type DescribeStackSetOperationInput =
  typeof DescribeStackSetOperationInput.Type;

export const StopStackSetOperationInput = DescribeStackSetOperationInput;

export type StopStackSetOperationInput = typeof StopStackSetOperationInput.Type;

export const DeleteChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChangeSetName: ChangeSetNameOrId,
    StackName: Schema.optionalKey(StackNameOrId),
  }),
);

export type DeleteChangeSetInput = typeof DeleteChangeSetInput.Type;

export const ExecuteChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChangeSetName: ChangeSetNameOrId,
    StackName: Schema.optionalKey(StackNameOrId),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    DisableRollback: Schema.optionalKey(Schema.Boolean),
    RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ExecuteChangeSetInput = typeof ExecuteChangeSetInput.Type;

export const DeregisterTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(PrivateTypeArn),
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      VersionId: Schema.optionalKey(TypeVersionId),
    }),
  ),
);

export type DeregisterTypeInput = typeof DeregisterTypeInput.Type;

export const SetTypeDefaultVersionInput = DeregisterTypeInput;

export type SetTypeDefaultVersionInput = typeof SetTypeDefaultVersionInput.Type;

export const DescribeAccountLimitsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInput.Type;

export const DescribeChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChangeSetName: ChangeSetNameOrId,
    StackName: Schema.optionalKey(StackNameOrId),
    NextToken: Schema.optionalKey(NextToken),
    IncludePropertyValues: Schema.optionalKey(Schema.Boolean),
  }),
);

export type DescribeChangeSetInput = typeof DescribeChangeSetInput.Type;

export const DescribeChangeSetHooksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ChangeSetName: ChangeSetNameOrId,
      StackName: Schema.optionalKey(StackNameOrId),
      NextToken: Schema.optionalKey(NextToken),
      LogicalResourceId: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeChangeSetHooksInput =
  typeof DescribeChangeSetHooksInput.Type;

export const DescribeStackEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type DescribeStackEventsInput = typeof DescribeStackEventsInput.Type;

export const DescribeStacksInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackName: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type DescribeStacksInput = typeof DescribeStacksInput.Type;

export const ListChangeSetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: StackNameOrId,
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListChangeSetsInput = typeof ListChangeSetsInput.Type;

export const ListExportsInput = DescribeAccountLimitsInput;

export type ListExportsInput = typeof ListExportsInput.Type;

export const ListGeneratedTemplatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(NextToken),
        MaxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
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
  Schema.Struct({
    ExportName: Schema.String,
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListImportsInput = typeof ListImportsInput.Type;

export const ListImportsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Imports: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListImportsOutput = typeof ListImportsOutput.Type;

export const ListStackRefactorActionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackRefactorId: Schema.String,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      StackSetName: Schema.String,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CallAs: Schema.optionalKey(CallAs),
    }),
);

export type ListStackSetOperationsInput =
  typeof ListStackSetOperationsInput.Type;

export const DescribeAccountLimitsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AccountLimits: Schema.optionalKey(
          awsXmlList(Schema.Array(AccountLimit), "member", true),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
);

export type DescribeAccountLimitsOutput =
  typeof DescribeAccountLimitsOutput.Type;

export const ChangeSetSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackId: Schema.optionalKey(Schema.String),
      StackName: Schema.optionalKey(Schema.String),
      ChangeSetId: Schema.optionalKey(ChangeSetId),
      ChangeSetName: Schema.optionalKey(ChangeSetName),
      ExecutionStatus: Schema.optionalKey(ExecutionStatus),
      Status: Schema.optionalKey(ChangeSetStatus),
      StatusReason: Schema.optionalKey(Schema.String),
      CreationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Description: Schema.optionalKey(Description),
      IncludeNestedStacks: Schema.optionalKey(Schema.Boolean),
      ParentChangeSetId: Schema.optionalKey(ChangeSetId),
      RootChangeSetId: Schema.optionalKey(ChangeSetId),
      ImportExistingResources: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ChangeSetSummary" }),
  ),
);

export type ChangeSetSummary = typeof ChangeSetSummary.Type;

export const StackDriftInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackDriftStatus: StackDriftStatus,
    LastCheckTimestamp: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "StackDriftInformation" }),
);

export type StackDriftInformation = typeof StackDriftInformation.Type;

export const StackDriftInformationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackDriftStatus: StackDriftStatus,
      LastCheckTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StackDriftInformationSummary" }),
);

export type StackDriftInformationSummary =
  typeof StackDriftInformationSummary.Type;

export const DescribeEventsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackName: Schema.optionalKey(StackNameOrId),
      ChangeSetName: Schema.optionalKey(ChangeSetNameOrId),
      OperationId: Schema.optionalKey(Schema.String),
      Filters: Schema.optionalKey(EventFilter),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type DescribeEventsInput = typeof DescribeEventsInput.Type;

export const GetGeneratedTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(GeneratedTemplateStatus),
      TemplateBody: Schema.optionalKey(TemplateBody),
    }),
  ),
);

export type GetGeneratedTemplateOutput = typeof GetGeneratedTemplateOutput.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      GeneratedTemplateId: Schema.optionalKey(GeneratedTemplateId),
      GeneratedTemplateName: Schema.optionalKey(GeneratedTemplateName),
      Status: Schema.optionalKey(GeneratedTemplateStatus),
      StatusReason: Schema.optionalKey(TemplateStatusReason),
      CreationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastUpdatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      NumberOfResources: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        Status: Schema.optionalKey(OrganizationStatus),
      }),
    ),
  );

export type DescribeOrganizationsAccessOutput =
  typeof DescribeOrganizationsAccessOutput.Type;

export const DescribePublisherOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublisherId: Schema.optionalKey(PublisherId),
      PublisherStatus: Schema.optionalKey(PublisherStatus),
      IdentityProvider: Schema.optionalKey(IdentityProvider),
      PublisherProfile: Schema.optionalKey(PublisherProfile),
    }),
  ),
);

export type DescribePublisherOutput = typeof DescribePublisherOutput.Type;

export const DescribeStackDriftDetectionStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackDriftDetectionId: StackDriftDetectionId,
    }),
  );

export type DescribeStackDriftDetectionStatusInput =
  typeof DescribeStackDriftDetectionStatusInput.Type;

export const DetectStackDriftOutput = DescribeStackDriftDetectionStatusInput;

export type DetectStackDriftOutput = typeof DetectStackDriftOutput.Type;

export const DescribeStackDriftDetectionStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackId: Schema.String,
      StackDriftDetectionId: StackDriftDetectionId,
      StackDriftStatus: Schema.optionalKey(StackDriftStatus),
      DetectionStatus: StackDriftDetectionStatus,
      DetectionStatusReason: Schema.optionalKey(Schema.String),
      DriftedStackResourceCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Timestamp: Schema.String.annotate({ format: "date-time" }),
    }),
  );

export type DescribeStackDriftDetectionStatusOutput =
  typeof DescribeStackDriftDetectionStatusOutput.Type;

export const ListStackRefactorsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ExecutionStatusFilter: Schema.optionalKey(
        awsXmlList(Schema.Array(StackRefactorExecutionStatus), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
      Schema.Struct({
        Description: Schema.optionalKey(Description),
        StackRefactorId: Schema.optionalKey(Schema.String),
        StackIds: Schema.optionalKey(
          awsXmlList(Schema.Array(Schema.String), "member", true),
        ),
        ExecutionStatus: Schema.optionalKey(StackRefactorExecutionStatus),
        ExecutionStatusReason: Schema.optionalKey(Schema.String),
        Status: Schema.optionalKey(StackRefactorStatus),
        StatusReason: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeStackRefactorOutput =
  typeof DescribeStackRefactorOutput.Type;

export const StackRefactorSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackRefactorId: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Description),
      ExecutionStatus: Schema.optionalKey(StackRefactorExecutionStatus),
      ExecutionStatusReason: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(StackRefactorStatus),
      StatusReason: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "StackRefactorSummary" }),
  ),
);

export type StackRefactorSummary = typeof StackRefactorSummary.Type;

export const DescribeStackResourceDriftsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackName: StackNameOrId,
      StackResourceDriftStatusFilters: Schema.optionalKey(
        awsXmlList(
          Schema.Array(StackResourceDriftStatus).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(4).annotate({
              expected: "a value with a length of at most 4",
            }),
          ),
          "member",
          true,
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      StackResourceDriftStatus: StackResourceDriftStatus,
      LastCheckTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StackResourceDriftInformation" }),
);

export type StackResourceDriftInformation =
  typeof StackResourceDriftInformation.Type;

export const StackResourceDriftInformationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackResourceDriftStatus: StackResourceDriftStatus,
      LastCheckTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StackResourceDriftInformationSummary" }),
  );

export type StackResourceDriftInformationSummary =
  typeof StackResourceDriftInformationSummary.Type;

export const PublishTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicTypeArn: Schema.optionalKey(TypeArn),
    }),
  ),
);

export type PublishTypeOutput = typeof PublishTypeOutput.Type;

export const TestTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeVersionArn: Schema.optionalKey(TypeArn),
    }),
  ),
);

export type TestTypeOutput = typeof TestTypeOutput.Type;

export const DescribeTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      Arn: Schema.optionalKey(TypeArn),
      VersionId: Schema.optionalKey(TypeVersionId),
      PublisherId: Schema.optionalKey(PublisherId),
      PublicVersionNumber: Schema.optionalKey(PublicVersionNumber),
    }),
  ),
);

export type DescribeTypeInput = typeof DescribeTypeInput.Type;

export const PublishTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(ThirdPartyType),
      Arn: Schema.optionalKey(PrivateTypeArn),
      TypeName: Schema.optionalKey(TypeName),
      PublicVersionNumber: Schema.optionalKey(PublicVersionNumber),
    }),
  ),
);

export type PublishTypeInput = typeof PublishTypeInput.Type;

export const TypeVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      VersionId: Schema.optionalKey(TypeVersionId),
      IsDefaultVersion: Schema.optionalKey(Schema.Boolean),
      Arn: Schema.optionalKey(TypeArn),
      TimeCreated: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Description: Schema.optionalKey(Description),
      PublicVersionNumber: Schema.optionalKey(PublicVersionNumber),
    }).annotate({ identifier: "TypeVersionSummary" }),
  ),
);

export type TypeVersionSummary = typeof TypeVersionSummary.Type;

export const ListTypeVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      Arn: Schema.optionalKey(TypeArn),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
      DeprecatedStatus: Schema.optionalKey(DeprecatedStatus),
      PublisherId: Schema.optionalKey(PublisherId),
    }),
  ),
);

export type ListTypeVersionsInput = typeof ListTypeVersionsInput.Type;

export const DescribeTypeRegistrationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RegistrationToken: RegistrationToken,
    }),
);

export type DescribeTypeRegistrationInput =
  typeof DescribeTypeRegistrationInput.Type;

export const ListTypeRegistrationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        RegistrationTokenList: Schema.optionalKey(
          awsXmlList(Schema.Array(RegistrationToken), "member", true),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
);

export type ListTypeRegistrationsOutput =
  typeof ListTypeRegistrationsOutput.Type;

export const RegisterTypeOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RegistrationToken: Schema.optionalKey(RegistrationToken),
    }),
  ),
);

export type RegisterTypeOutput = typeof RegisterTypeOutput.Type;

export const DescribeTypeRegistrationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ProgressStatus: Schema.optionalKey(RegistrationStatus),
        Description: Schema.optionalKey(Description),
        TypeArn: Schema.optionalKey(TypeArn),
        TypeVersionArn: Schema.optionalKey(TypeArn),
      }),
    ),
);

export type DescribeTypeRegistrationOutput =
  typeof DescribeTypeRegistrationOutput.Type;

export const ListTypeRegistrationsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      TypeArn: Schema.optionalKey(TypeArn),
      RegistrationStatusFilter: Schema.optionalKey(RegistrationStatus),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListTypeRegistrationsInput = typeof ListTypeRegistrationsInput.Type;

export const ListStackInstanceResourceDriftsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackSetName: StackSetNameOrId,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      StackInstanceResourceDriftStatuses: Schema.optionalKey(
        awsXmlList(
          Schema.Array(StackResourceDriftStatus).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(4).annotate({
              expected: "a value with a length of at most 4",
            }),
          ),
          "member",
          true,
        ),
      ),
      StackInstanceAccount: Account,
      StackInstanceRegion: Region,
      OperationId: ClientRequestToken,
      CallAs: Schema.optionalKey(CallAs),
    }),
  );

export type ListStackInstanceResourceDriftsInput =
  typeof ListStackInstanceResourceDriftsInput.Type;

export const ListStackSetAutoDeploymentTargetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackSetName: StackSetNameOrId,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CallAs: Schema.optionalKey(CallAs),
    }),
  );

export type ListStackSetAutoDeploymentTargetsInput =
  typeof ListStackSetAutoDeploymentTargetsInput.Type;

export const GetGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Format: Schema.optionalKey(TemplateFormat),
    GeneratedTemplateName: GeneratedTemplateName,
  }),
);

export type GetGeneratedTemplateInput = typeof GetGeneratedTemplateInput.Type;

export const GetHookResultInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HookResultId: Schema.optionalKey(HookInvocationId),
    }),
  ),
);

export type GetHookResultInput = typeof GetHookResultInput.Type;

export const GetTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackName: Schema.optionalKey(Schema.String),
      ChangeSetName: Schema.optionalKey(ChangeSetNameOrId),
      TemplateStage: Schema.optionalKey(TemplateStage),
    }),
  ),
);

export type GetTemplateInput = typeof GetTemplateInput.Type;

export const GetTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TemplateBody: Schema.optionalKey(TemplateBody),
      StagesAvailable: Schema.optionalKey(
        awsXmlList(Schema.Array(TemplateStage), "member", true),
      ),
    }),
  ),
);

export type GetTemplateOutput = typeof GetTemplateOutput.Type;

export const GetTemplateSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TemplateBody: Schema.optionalKey(TemplateBody),
      TemplateURL: Schema.optionalKey(TemplateURL),
      StackName: Schema.optionalKey(StackNameOrId),
      StackSetName: Schema.optionalKey(StackSetNameOrId),
      CallAs: Schema.optionalKey(CallAs),
      TemplateSummaryConfig: Schema.optionalKey(TemplateSummaryConfig),
    }),
  ),
);

export type GetTemplateSummaryInput = typeof GetTemplateSummaryInput.Type;

export const StackSetAutoDeploymentTargetSummary =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OrganizationalUnitId: Schema.optionalKey(OrganizationalUnitId),
        Regions: Schema.optionalKey(
          awsXmlList(Schema.Array(Region), "member", true),
        ),
      }).annotate({ identifier: "StackSetAutoDeploymentTargetSummary" }),
    ),
  );

export type StackSetAutoDeploymentTargetSummary =
  typeof StackSetAutoDeploymentTargetSummary.Type;

export const ListExportsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Exports: Schema.optionalKey(
        awsXmlList(Schema.Array(Export), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListExportsOutput = typeof ListExportsOutput.Type;

export const ListHookResultsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetType: Schema.optionalKey(ListHookResultsTargetType),
      TargetId: Schema.optionalKey(HookResultId),
      TypeArn: Schema.optionalKey(HookTypeArn),
      Status: Schema.optionalKey(HookStatus),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListHookResultsInput = typeof ListHookResultsInput.Type;

export const HookResultSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HookResultId: Schema.optionalKey(HookInvocationId),
      InvocationPoint: Schema.optionalKey(HookInvocationPoint),
      FailureMode: Schema.optionalKey(HookFailureMode),
      TypeName: Schema.optionalKey(HookTypeName),
      TypeVersionId: Schema.optionalKey(HookTypeVersionId),
      TypeConfigurationVersionId: Schema.optionalKey(
        HookTypeConfigurationVersionId,
      ),
      Status: Schema.optionalKey(HookStatus),
      HookStatusReason: Schema.optionalKey(HookStatusReason),
      InvokedAt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TargetType: Schema.optionalKey(ListHookResultsTargetType),
      TargetId: Schema.optionalKey(HookResultId),
      TypeArn: Schema.optionalKey(HookTypeArn),
      HookExecutionTarget: Schema.optionalKey(HookResultId),
    }).annotate({ identifier: "HookResultSummary" }),
  ),
);

export type HookResultSummary = typeof HookResultSummary.Type;

export const ListResourceScanResourcesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceScanId: Schema.String,
      ResourceIdentifier: Schema.optionalKey(Schema.String),
      ResourceTypePrefix: Schema.optionalKey(Schema.String),
      TagKey: Schema.optionalKey(TagKey),
      TagValue: Schema.optionalKey(TagValue),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type ListResourceScanResourcesInput =
  typeof ListResourceScanResourcesInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ListResourceScansInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ScanTypeFilter: Schema.optionalKey(ScanType),
    }),
  ),
);

export type ListResourceScansInput = typeof ListResourceScansInput.Type;

export const ResourceScanSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceScanId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(ResourceScanStatus),
      StatusReason: Schema.optionalKey(Schema.String),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PercentageCompleted: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ScanType: Schema.optionalKey(ScanType),
    }).annotate({ identifier: "ResourceScanSummary" }),
  ),
);

export type ResourceScanSummary = typeof ResourceScanSummary.Type;

export const ListStackSetsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      Status: Schema.optionalKey(StackSetStatus),
      CallAs: Schema.optionalKey(CallAs),
    }),
  ),
);

export type ListStackSetsInput = typeof ListStackSetsInput.Type;

export const StackSetSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSetName: Schema.optionalKey(Schema.String),
      StackSetId: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Description),
      Status: Schema.optionalKey(StackSetStatus),
      AutoDeployment: Schema.optionalKey(AutoDeployment),
      PermissionModel: Schema.optionalKey(PermissionModels),
      DriftStatus: Schema.optionalKey(StackDriftStatus),
      LastDriftCheckTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ManagedExecution: Schema.optionalKey(ManagedExecution),
    }).annotate({ identifier: "StackSetSummary" }),
  ),
);

export type StackSetSummary = typeof StackSetSummary.Type;

export const ListStacksInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(NextToken),
      StackStatusFilter: Schema.optionalKey(
        awsXmlList(Schema.Array(StackStatus), "member", true),
      ),
    }),
  ),
);

export type ListStacksInput = typeof ListStacksInput.Type;

export const RecordHandlerProgressInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BearerToken: ClientToken,
    OperationStatus: OperationStatus,
    CurrentOperationStatus: Schema.optionalKey(OperationStatus),
    StatusMessage: Schema.optionalKey(StatusMessage),
    ErrorCode: Schema.optionalKey(HandlerErrorCode),
    ResourceModel: Schema.optionalKey(ResourceModel),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
  }),
);

export type RecordHandlerProgressInput = typeof RecordHandlerProgressInput.Type;

export const RegisterPublisherInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AcceptTermsAndConditions: Schema.optionalKey(Schema.Boolean),
      ConnectionArn: Schema.optionalKey(ConnectionArn),
    }),
  ),
);

export type RegisterPublisherInput = typeof RegisterPublisherInput.Type;

export const SetTypeConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeArn: Schema.optionalKey(TypeArn),
    Configuration: TypeConfiguration,
    ConfigurationAlias: Schema.optionalKey(TypeConfigurationAlias),
    TypeName: Schema.optionalKey(TypeName),
    Type: Schema.optionalKey(ThirdPartyType),
  }),
);

export type SetTypeConfigurationInput = typeof SetTypeConfigurationInput.Type;

export const SetTypeConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ConfigurationArn: Schema.optionalKey(TypeConfigurationArn),
    }),
  ),
);

export type SetTypeConfigurationOutput = typeof SetTypeConfigurationOutput.Type;

export const TypeConfigurationIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        TypeArn: Schema.optionalKey(TypeArn),
        TypeConfigurationAlias: Schema.optionalKey(TypeConfigurationAlias),
        TypeConfigurationArn: Schema.optionalKey(TypeConfigurationArn),
        Type: Schema.optionalKey(ThirdPartyType),
        TypeName: Schema.optionalKey(TypeName),
      }).annotate({ identifier: "TypeConfigurationIdentifier" }),
    ),
);

export type TypeConfigurationIdentifier =
  typeof TypeConfigurationIdentifier.Type;

export const TypeConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(TypeConfigurationArn),
      Alias: Schema.optionalKey(TypeConfigurationAlias),
      Configuration: Schema.optionalKey(TypeConfiguration),
      LastUpdated: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TypeArn: Schema.optionalKey(TypeArn),
      TypeName: Schema.optionalKey(TypeName),
      IsDefaultConfiguration: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TypeConfigurationDetails" }),
  ),
);

export type TypeConfigurationDetails = typeof TypeConfigurationDetails.Type;

export const SignalResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: StackNameOrId,
    LogicalResourceId: Schema.String,
    UniqueId: ResourceSignalUniqueId,
    Status: ResourceSignalStatus,
  }),
);

export type SignalResourceInput = typeof SignalResourceInput.Type;

export const TestTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(TypeArn),
      Type: Schema.optionalKey(ThirdPartyType),
      TypeName: Schema.optionalKey(TypeName),
      VersionId: Schema.optionalKey(TypeVersionId),
      LogDeliveryBucket: Schema.optionalKey(S3Bucket),
    }),
  ),
);

export type TestTypeInput = typeof TestTypeInput.Type;

export const LoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LogRoleArn: RoleARN2,
    LogGroupName: LogGroupName,
  }).annotate({ identifier: "LoggingConfig" }),
);

export type LoggingConfig = typeof LoggingConfig.Type;

export const RollbackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RollbackTriggers: Schema.optionalKey(
        awsXmlList(
          Schema.Array(RollbackTrigger).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(5).annotate({
              expected: "a value with a length of at most 5",
            }),
          ),
          "member",
          true,
        ),
      ),
      MonitoringTimeInMinutes: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(180).annotate({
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
    Schema.Struct({
      Mode: Schema.optionalKey(DeploymentConfigMode),
      DisableRollback: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "DeploymentConfig" }),
  ),
);

export type DeploymentConfig = typeof DeploymentConfig.Type;

export const TemplateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DeletionPolicy: Schema.optionalKey(GeneratedTemplateDeletionPolicy),
      UpdateReplacePolicy: Schema.optionalKey(
        GeneratedTemplateUpdateReplacePolicy,
      ),
    }).annotate({ identifier: "TemplateConfiguration" }),
  ),
);

export type TemplateConfiguration = typeof TemplateConfiguration.Type;

export const DeploymentTargets = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Accounts: Schema.optionalKey(
        awsXmlList(Schema.Array(Account), "member", true),
      ),
      AccountsUrl: Schema.optionalKey(AccountsUrl),
      OrganizationalUnitIds: Schema.optionalKey(
        awsXmlList(Schema.Array(OrganizationalUnitId), "member", true),
      ),
      AccountFilterType: Schema.optionalKey(AccountFilterType),
    }).annotate({ identifier: "DeploymentTargets" }),
  ),
);

export type DeploymentTargets = typeof DeploymentTargets.Type;

export const StackSetOperationPreferences = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        RegionConcurrencyType: Schema.optionalKey(RegionConcurrencyType),
        RegionOrder: Schema.optionalKey(
          awsXmlList(Schema.Array(Region), "member", true),
        ),
        FailureToleranceCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        FailureTolerancePercentage: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        MaxConcurrentCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        MaxConcurrentPercentage: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
        ConcurrencyMode: Schema.optionalKey(ConcurrencyMode),
      }).annotate({ identifier: "StackSetOperationPreferences" }),
    ),
);

export type StackSetOperationPreferences =
  typeof StackSetOperationPreferences.Type;

export const ResourceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Source: ResourceLocation,
    Destination: ResourceLocation,
  }).annotate({ identifier: "ResourceMapping" }),
);

export type ResourceMapping = typeof ResourceMapping.Type;

export const OperationEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OperationType: Schema.optionalKey(OperationType),
      OperationId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "OperationEntry" }),
  ),
);

export type OperationEntry = typeof OperationEntry.Type;

export const StackEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackId: Schema.String,
    EventId: Schema.String,
    StackName: Schema.String,
    OperationId: Schema.optionalKey(Schema.String),
    LogicalResourceId: Schema.optionalKey(Schema.String),
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: Schema.optionalKey(ResourceType),
    Timestamp: Schema.String.annotate({ format: "date-time" }),
    ResourceStatus: Schema.optionalKey(ResourceStatus),
    ResourceStatusReason: Schema.optionalKey(Schema.String),
    ResourceProperties: Schema.optionalKey(Schema.String),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    HookType: Schema.optionalKey(HookType),
    HookStatus: Schema.optionalKey(HookStatus),
    HookStatusReason: Schema.optionalKey(HookStatusReason),
    HookInvocationPoint: Schema.optionalKey(HookInvocationPoint),
    HookInvocationId: Schema.optionalKey(HookInvocationId),
    HookFailureMode: Schema.optionalKey(HookFailureMode),
    DetailedStatus: Schema.optionalKey(DetailedStatus),
  }).annotate({ identifier: "StackEvent" }),
);

export type StackEvent = typeof StackEvent.Type;

export const OperationEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EventId: Schema.optionalKey(Schema.String),
      StackId: Schema.optionalKey(Schema.String),
      OperationId: Schema.optionalKey(Schema.String),
      OperationType: Schema.optionalKey(OperationType),
      OperationStatus: Schema.optionalKey(BeaconStackOperationStatus),
      EventType: Schema.optionalKey(EventType),
      LogicalResourceId: Schema.optionalKey(Schema.String),
      PhysicalResourceId: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(ResourceType),
      Timestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ResourceStatus: Schema.optionalKey(ResourceStatus),
      ResourceStatusReason: Schema.optionalKey(Schema.String),
      ResourceProperties: Schema.optionalKey(Schema.String),
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      HookType: Schema.optionalKey(HookType),
      HookStatus: Schema.optionalKey(HookStatus),
      HookStatusReason: Schema.optionalKey(HookStatusReason),
      HookInvocationPoint: Schema.optionalKey(HookInvocationPoint),
      HookFailureMode: Schema.optionalKey(HookFailureMode),
      DetailedStatus: Schema.optionalKey(DetailedStatus),
      ValidationFailureMode: Schema.optionalKey(HookFailureMode),
      ValidationName: Schema.optionalKey(Schema.String),
      ValidationStatus: Schema.optionalKey(ValidationStatus),
      ValidationStatusReason: Schema.optionalKey(Schema.String),
      ValidationPath: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "OperationEvent" }),
  ),
);

export type OperationEvent = typeof OperationEvent.Type;

export const ScanFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Types: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ResourceTypeFilter).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(100).annotate({
              expected: "a value with a length of at most 100",
            }),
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
  Schema.Struct({
    TargetType: HookTargetType,
    TargetTypeName: HookTargetTypeName,
    TargetId: HookTargetId,
    Action: HookTargetAction,
  }).annotate({ identifier: "HookTarget" }),
);

export type HookTarget = typeof HookTarget.Type;

export const Annotation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AnnotationName: Schema.optionalKey(AnnotationName),
      Status: Schema.optionalKey(AnnotationStatus),
      StatusMessage: Schema.optionalKey(RemediationMessageStatusMessage),
      RemediationMessage: Schema.optionalKey(
        RemediationMessageRemediationMessage,
      ),
      RemediationLink: Schema.optionalKey(AnnotationRemediationLink),
      SeverityLevel: Schema.optionalKey(AnnotationSeverityLevel),
    }).annotate({ identifier: "Annotation" }),
  ),
);

export type Annotation = typeof Annotation.Type;

export const ParameterDeclaration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ParameterKey: Schema.optionalKey(Schema.String),
      DefaultValue: Schema.optionalKey(Schema.String),
      ParameterType: Schema.optionalKey(Schema.String),
      NoEcho: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(Description),
      ParameterConstraints: Schema.optionalKey(ParameterConstraints),
    }).annotate({ identifier: "ParameterDeclaration" }),
  ),
);

export type ParameterDeclaration = typeof ParameterDeclaration.Type;

export const ResourceIdentifierSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceType: Schema.optionalKey(ResourceType),
      LogicalResourceIds: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Schema.String).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(200).annotate({
              expected: "a value with a length of at most 200",
            }),
          ),
          "member",
          true,
        ),
      ),
      ResourceIdentifiers: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceIdentifierPropertyKey), "member", true),
      ),
    }).annotate({ identifier: "ResourceIdentifierSummary" }),
  ),
);

export type ResourceIdentifierSummary = typeof ResourceIdentifierSummary.Type;

export const ScannedResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      ResourceType: Schema.optionalKey(ResourceType),
      ResourceIdentifier: Schema.optionalKey(
        awsXmlMap(
          JazzResourceIdentifierProperties,
          "key",
          "value",
          false,
          true,
        ),
      ),
      ManagedByStack: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "ScannedResource" }),
  ),
);

export type ScannedResource = typeof ScannedResource.Type;

export const StackInstanceFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(StackInstanceFilterName),
      Values: Schema.optionalKey(StackInstanceFilterValues),
    }).annotate({ identifier: "StackInstanceFilter" }),
  ),
);

export type StackInstanceFilter = typeof StackInstanceFilter.Type;

export const OperationResultFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(OperationResultFilterName),
      Values: Schema.optionalKey(OperationResultFilterValues),
    }).annotate({ identifier: "OperationResultFilter" }),
  ),
);

export type OperationResultFilter = typeof OperationResultFilter.Type;

export const TypeFilters = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Category: Schema.optionalKey(Category),
      PublisherId: Schema.optionalKey(PublisherId),
      TypeNamePrefix: Schema.optionalKey(TypeNamePrefix),
    }).annotate({ identifier: "TypeFilters" }),
  ),
);

export type TypeFilters = typeof TypeFilters.Type;

export const TypeSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      DefaultVersionId: Schema.optionalKey(TypeVersionId),
      TypeArn: Schema.optionalKey(TypeArn),
      LastUpdated: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Description: Schema.optionalKey(Description),
      PublisherId: Schema.optionalKey(PublisherId),
      OriginalTypeName: Schema.optionalKey(TypeName),
      PublicVersionNumber: Schema.optionalKey(PublicVersionNumber),
      LatestPublicVersion: Schema.optionalKey(PublicVersionNumber),
      PublisherIdentity: Schema.optionalKey(IdentityProvider),
      PublisherName: Schema.optionalKey(PublisherName),
      IsActivated: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "TypeSummary" }),
  ),
);

export type TypeSummary = typeof TypeSummary.Type;

export const ResourceIdentifierProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, ResourceIdentifierPropertyValue).check(
      Schema.isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema.isMaxProperties(256).annotate({
        expected: "a value with at most 256 entries",
      }),
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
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
      Schema.Struct({
        LogicalResourceId: Schema.optionalKey(Schema.String),
        ResourceType: Schema.optionalKey(HookTargetTypeName),
        ResourceAction: Schema.optionalKey(ChangeAction),
      }).annotate({ identifier: "ChangeSetHookResourceTargetDetails" }),
    ),
  );

export type ChangeSetHookResourceTargetDetails =
  typeof ChangeSetHookResourceTargetDetails.Type;

export const WarningDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(WarningType),
      Properties: Schema.optionalKey(
        awsXmlList(Schema.Array(WarningProperty), "member", true),
      ),
    }).annotate({ identifier: "WarningDetail" }),
  ),
);

export type WarningDetail = typeof WarningDetail.Type;

export const StackInstanceComprehensiveStatus =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DetailedStatus: Schema.optionalKey(StackInstanceDetailedStatus),
      }).annotate({ identifier: "StackInstanceComprehensiveStatus" }),
    ),
  );

export type StackInstanceComprehensiveStatus =
  typeof StackInstanceComprehensiveStatus.Type;

export const PropertyDifference = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PropertyPath: Schema.String,
    ExpectedValue: Schema.String,
    ActualValue: Schema.String,
    DifferenceType: DifferenceType,
  }).annotate({ identifier: "PropertyDifference" }),
);

export type PropertyDifference = typeof PropertyDifference.Type;

export const StackSetDriftDetectionDetails = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DriftStatus: Schema.optionalKey(StackSetDriftStatus),
        DriftDetectionStatus: Schema.optionalKey(StackSetDriftDetectionStatus),
        LastDriftCheckTimestamp: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        TotalStackInstancesCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        DriftedStackInstancesCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        InSyncStackInstancesCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        InProgressStackInstancesCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        FailedStackInstancesCount: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
    Schema.Struct({
      Status: Schema.optionalKey(AccountGateStatus),
      StatusReason: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AccountGateResult" }),
  ),
);

export type AccountGateResult = typeof AccountGateResult.Type;

export const ResourceDriftIgnoredAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Path: Schema.optionalKey(Schema.String),
        Reason: Schema.optionalKey(DriftIgnoredReason),
      }).annotate({ identifier: "ResourceDriftIgnoredAttribute" }),
    ),
);

export type ResourceDriftIgnoredAttribute =
  typeof ResourceDriftIgnoredAttribute.Type;

export const ResourceTargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Attribute: Schema.optionalKey(ResourceAttribute),
      Name: Schema.optionalKey(Schema.String),
      RequiresRecreation: Schema.optionalKey(RequiresRecreation),
      Path: Schema.optionalKey(Schema.String),
      BeforeValue: Schema.optionalKey(Schema.String),
      AfterValue: Schema.optionalKey(Schema.String),
      BeforeValueFrom: Schema.optionalKey(BeforeValueFrom),
      AfterValueFrom: Schema.optionalKey(AfterValueFrom),
      Drift: Schema.optionalKey(LiveResourceDrift),
      AttributeChangeType: Schema.optionalKey(AttributeChangeType),
    }).annotate({ identifier: "ResourceTargetDefinition" }),
  ),
);

export type ResourceTargetDefinition = typeof ResourceTargetDefinition.Type;

export const ValidateTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(TemplateParameter), "member", true),
      ),
      Description: Schema.optionalKey(Description),
      Capabilities: Schema.optionalKey(
        awsXmlList(Schema.Array(Capability), "member", true),
      ),
      CapabilitiesReason: Schema.optionalKey(Schema.String),
      DeclaredTransforms: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
    }),
  ),
);

export type ValidateTemplateOutput = typeof ValidateTemplateOutput.Type;

export const ListChangeSetsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Summaries: Schema.optionalKey(
        awsXmlList(Schema.Array(ChangeSetSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListChangeSetsOutput = typeof ListChangeSetsOutput.Type;

export const ListGeneratedTemplatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Summaries: Schema.optionalKey(
          awsXmlList(Schema.Array(TemplateSummary), "member", true),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
);

export type ListGeneratedTemplatesOutput =
  typeof ListGeneratedTemplatesOutput.Type;

export const ListStackRefactorsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackRefactorSummaries: awsXmlList(
      Schema.Array(StackRefactorSummary),
      "member",
      true,
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListStackRefactorsOutput = typeof ListStackRefactorsOutput.Type;

export const StackResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.optionalKey(Schema.String),
    StackId: Schema.optionalKey(Schema.String),
    LogicalResourceId: Schema.String,
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: ResourceType,
    LastUpdatedTimestamp: Schema.String.annotate({ format: "date-time" }),
    ResourceStatus: ResourceStatus,
    ResourceStatusReason: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Description),
    Metadata: Schema.optionalKey(Schema.String),
    DriftInformation: Schema.optionalKey(StackResourceDriftInformation),
    ModuleInfo: Schema.optionalKey(ModuleInfo),
  }).annotate({ identifier: "StackResourceDetail" }),
);

export type StackResourceDetail = typeof StackResourceDetail.Type;

export const StackResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.optionalKey(Schema.String),
    StackId: Schema.optionalKey(Schema.String),
    LogicalResourceId: Schema.String,
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: ResourceType,
    Timestamp: Schema.String.annotate({ format: "date-time" }),
    ResourceStatus: ResourceStatus,
    ResourceStatusReason: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(Description),
    DriftInformation: Schema.optionalKey(StackResourceDriftInformation),
    ModuleInfo: Schema.optionalKey(ModuleInfo),
  }).annotate({ identifier: "StackResource" }),
);

export type StackResource = typeof StackResource.Type;

export const StackResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LogicalResourceId: Schema.String,
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    ResourceType: ResourceType,
    LastUpdatedTimestamp: Schema.String.annotate({ format: "date-time" }),
    ResourceStatus: ResourceStatus,
    ResourceStatusReason: Schema.optionalKey(Schema.String),
    DriftInformation: Schema.optionalKey(StackResourceDriftInformationSummary),
    ModuleInfo: Schema.optionalKey(ModuleInfo),
  }).annotate({ identifier: "StackResourceSummary" }),
);

export type StackResourceSummary = typeof StackResourceSummary.Type;

export const ListTypeVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeVersionSummaries: Schema.optionalKey(
        awsXmlList(Schema.Array(TypeVersionSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListTypeVersionsOutput = typeof ListTypeVersionsOutput.Type;

export const ListStackSetAutoDeploymentTargetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Summaries: Schema.optionalKey(
          awsXmlList(
            Schema.Array(StackSetAutoDeploymentTargetSummary),
            "member",
            true,
          ),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
  );

export type ListStackSetAutoDeploymentTargetsOutput =
  typeof ListStackSetAutoDeploymentTargetsOutput.Type;

export const ListHookResultsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetType: Schema.optionalKey(ListHookResultsTargetType),
      TargetId: Schema.optionalKey(HookResultId),
      HookResults: Schema.optionalKey(
        awsXmlList(Schema.Array(HookResultSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListHookResultsOutput = typeof ListHookResultsOutput.Type;

export const CreateStackSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    Description: Schema.optionalKey(Description),
    TemplateBody: Schema.optionalKey(TemplateBody),
    TemplateURL: Schema.optionalKey(TemplateURL),
    StackId: Schema.optionalKey(Schema.String),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    AdministrationRoleARN: Schema.optionalKey(RoleARN),
    ExecutionRoleName: Schema.optionalKey(ExecutionRoleName),
    PermissionModel: Schema.optionalKey(PermissionModels),
    AutoDeployment: Schema.optionalKey(AutoDeployment),
    CallAs: Schema.optionalKey(CallAs),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    ManagedExecution: Schema.optionalKey(ManagedExecution),
  }),
);

export type CreateStackSetInput = typeof CreateStackSetInput.Type;

export const ListResourceScansOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceScanSummaries: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceScanSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListResourceScansOutput = typeof ListResourceScansOutput.Type;

export const ListStackSetsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Summaries: Schema.optionalKey(
        awsXmlList(Schema.Array(StackSetSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListStackSetsOutput = typeof ListStackSetsOutput.Type;

export const BatchDescribeTypeConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TypeConfigurationIdentifiers: awsXmlList(
        Schema.Array(TypeConfigurationIdentifier).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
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
      Schema.Struct({
        ErrorCode: Schema.optionalKey(ErrorCode),
        ErrorMessage: Schema.optionalKey(ErrorMessage),
        TypeConfigurationIdentifier: Schema.optionalKey(
          TypeConfigurationIdentifier,
        ),
      }).annotate({ identifier: "BatchDescribeTypeConfigurationsError" }),
    ),
  );

export type BatchDescribeTypeConfigurationsError =
  typeof BatchDescribeTypeConfigurationsError.Type;

export const ActivateTypeInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(ThirdPartyType),
      PublicTypeArn: Schema.optionalKey(ThirdPartyTypeArn),
      PublisherId: Schema.optionalKey(PublisherId),
      TypeName: Schema.optionalKey(TypeName),
      TypeNameAlias: Schema.optionalKey(TypeName),
      AutoUpdate: Schema.optionalKey(Schema.Boolean),
      LoggingConfig: Schema.optionalKey(LoggingConfig),
      ExecutionRoleArn: Schema.optionalKey(RoleARN2),
      VersionBump: Schema.optionalKey(VersionBump),
      MajorVersion: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100000).annotate({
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
    Schema.Struct({
      Arn: Schema.optionalKey(TypeArn),
      Type: Schema.optionalKey(RegistryType),
      TypeName: Schema.optionalKey(TypeName),
      DefaultVersionId: Schema.optionalKey(TypeVersionId),
      IsDefaultVersion: Schema.optionalKey(Schema.Boolean),
      TypeTestsStatus: Schema.optionalKey(TypeTestsStatus),
      TypeTestsStatusDescription: Schema.optionalKey(
        TypeTestsStatusDescription,
      ),
      Description: Schema.optionalKey(Description),
      Schema: Schema.optionalKey(TypeSchema),
      ProvisioningType: Schema.optionalKey(ProvisioningType),
      DeprecatedStatus: Schema.optionalKey(DeprecatedStatus),
      LoggingConfig: Schema.optionalKey(LoggingConfig),
      RequiredActivatedTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(RequiredActivatedType), "member", true),
      ),
      ExecutionRoleArn: Schema.optionalKey(RoleARN2),
      Visibility: Schema.optionalKey(Visibility),
      SourceUrl: Schema.optionalKey(OptionalSecureUrl),
      DocumentationUrl: Schema.optionalKey(OptionalSecureUrl),
      LastUpdated: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      TimeCreated: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ConfigurationSchema: Schema.optionalKey(ConfigurationSchema),
      PublisherId: Schema.optionalKey(PublisherId),
      OriginalTypeName: Schema.optionalKey(TypeName),
      OriginalTypeArn: Schema.optionalKey(TypeArn),
      PublicVersionNumber: Schema.optionalKey(PublicVersionNumber),
      LatestPublicVersion: Schema.optionalKey(PublicVersionNumber),
      IsActivated: Schema.optionalKey(Schema.Boolean),
      AutoUpdate: Schema.optionalKey(Schema.Boolean),
    }),
  ),
);

export type DescribeTypeOutput = typeof DescribeTypeOutput.Type;

export const RegisterTypeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.optionalKey(RegistryType),
    TypeName: TypeName,
    SchemaHandlerPackage: S3Url,
    LoggingConfig: Schema.optionalKey(LoggingConfig),
    ExecutionRoleArn: Schema.optionalKey(RoleARN2),
    ClientRequestToken: Schema.optionalKey(RequestToken),
  }),
);

export type RegisterTypeInput = typeof RegisterTypeInput.Type;

export const CreateStackInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    TemplateBody: Schema.optionalKey(TemplateBody),
    TemplateURL: Schema.optionalKey(TemplateURL),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    DisableRollback: Schema.optionalKey(Schema.Boolean),
    RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
    TimeoutInMinutes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NotificationARNs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
        "member",
        true,
      ),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    ResourceTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceType), "member", true),
    ),
    RoleARN: Schema.optionalKey(RoleARN),
    OnFailure: Schema.optionalKey(OnFailure),
    StackPolicyBody: Schema.optionalKey(StackPolicyBody),
    StackPolicyURL: Schema.optionalKey(StackPolicyURL),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    EnableTerminationProtection: Schema.optionalKey(Schema.Boolean),
    RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
    DisableValidation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateStackInput = typeof CreateStackInput.Type;

export const DeleteStackInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    RetainResources: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    RoleARN: Schema.optionalKey(RoleARN),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    DeletionMode: Schema.optionalKey(DeletionMode),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  }),
);

export type DeleteStackInput = typeof DeleteStackInput.Type;

export const RollbackStackInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: StackNameOrId,
    RoleARN: Schema.optionalKey(RoleARN),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
  }),
);

export type RollbackStackInput = typeof RollbackStackInput.Type;

export const UpdateStackInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: Schema.String,
    TemplateBody: Schema.optionalKey(TemplateBody),
    TemplateURL: Schema.optionalKey(TemplateURL),
    UsePreviousTemplate: Schema.optionalKey(Schema.Boolean),
    StackPolicyDuringUpdateBody: Schema.optionalKey(
      StackPolicyDuringUpdateBody,
    ),
    StackPolicyDuringUpdateURL: Schema.optionalKey(StackPolicyDuringUpdateURL),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    ResourceTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceType), "member", true),
    ),
    RoleARN: Schema.optionalKey(RoleARN),
    RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
    StackPolicyBody: Schema.optionalKey(StackPolicyBody),
    StackPolicyURL: Schema.optionalKey(StackPolicyURL),
    NotificationARNs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
        "member",
        true,
      ),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    DisableRollback: Schema.optionalKey(Schema.Boolean),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
    DisableValidation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateStackInput = typeof UpdateStackInput.Type;

export const CreateStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    Accounts: Schema.optionalKey(
      awsXmlList(Schema.Array(Account), "member", true),
    ),
    DeploymentTargets: Schema.optionalKey(DeploymentTargets),
    Regions: awsXmlList(Schema.Array(Region), "member", true),
    ParameterOverrides: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    OperationId: Schema.optionalKey(ClientRequestToken),
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type CreateStackInstancesInput = typeof CreateStackInstancesInput.Type;

export const DeleteStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    Accounts: Schema.optionalKey(
      awsXmlList(Schema.Array(Account), "member", true),
    ),
    DeploymentTargets: Schema.optionalKey(DeploymentTargets),
    Regions: awsXmlList(Schema.Array(Region), "member", true),
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    RetainStacks: Schema.Boolean,
    OperationId: Schema.optionalKey(ClientRequestToken),
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type DeleteStackInstancesInput = typeof DeleteStackInstancesInput.Type;

export const DetectStackSetDriftInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: StackSetNameOrId,
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    OperationId: Schema.optionalKey(ClientRequestToken),
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type DetectStackSetDriftInput = typeof DetectStackSetDriftInput.Type;

export const ImportStacksToStackSetInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackSetName: StackSetNameOrId,
      StackIds: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      StackIdsUrl: Schema.optionalKey(StackIdsUrl),
      OrganizationalUnitIds: Schema.optionalKey(
        awsXmlList(Schema.Array(OrganizationalUnitId), "member", true),
      ),
      OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
      OperationId: Schema.optionalKey(ClientRequestToken),
      CallAs: Schema.optionalKey(CallAs),
    }),
);

export type ImportStacksToStackSetInput =
  typeof ImportStacksToStackSetInput.Type;

export const UpdateStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: StackSetNameOrId,
    Accounts: Schema.optionalKey(
      awsXmlList(Schema.Array(Account), "member", true),
    ),
    DeploymentTargets: Schema.optionalKey(DeploymentTargets),
    Regions: awsXmlList(Schema.Array(Region), "member", true),
    ParameterOverrides: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    OperationId: Schema.optionalKey(ClientRequestToken),
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type UpdateStackInstancesInput = typeof UpdateStackInstancesInput.Type;

export const UpdateStackSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    Description: Schema.optionalKey(Description),
    TemplateBody: Schema.optionalKey(TemplateBody),
    TemplateURL: Schema.optionalKey(TemplateURL),
    UsePreviousTemplate: Schema.optionalKey(Schema.Boolean),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    AdministrationRoleARN: Schema.optionalKey(RoleARN),
    ExecutionRoleName: Schema.optionalKey(ExecutionRoleName),
    DeploymentTargets: Schema.optionalKey(DeploymentTargets),
    PermissionModel: Schema.optionalKey(PermissionModels),
    AutoDeployment: Schema.optionalKey(AutoDeployment),
    OperationId: Schema.optionalKey(ClientRequestToken),
    Accounts: Schema.optionalKey(
      awsXmlList(Schema.Array(Account), "member", true),
    ),
    Regions: Schema.optionalKey(
      awsXmlList(Schema.Array(Region), "member", true),
    ),
    CallAs: Schema.optionalKey(CallAs),
    ManagedExecution: Schema.optionalKey(ManagedExecution),
  }),
);

export type UpdateStackSetInput = typeof UpdateStackSetInput.Type;

export const StackSetOperationSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OperationId: Schema.optionalKey(ClientRequestToken),
      Action: Schema.optionalKey(StackSetOperationAction),
      Status: Schema.optionalKey(StackSetOperationStatus),
      CreationTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      StatusReason: Schema.optionalKey(Schema.String),
      StatusDetails: Schema.optionalKey(StackSetOperationStatusDetails),
      OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
    }).annotate({ identifier: "StackSetOperationSummary" }),
  ),
);

export type StackSetOperationSummary = typeof StackSetOperationSummary.Type;

export const CreateStackRefactorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Description: Schema.optionalKey(Description),
    EnableStackCreation: Schema.optionalKey(Schema.Boolean),
    ResourceMappings: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceMapping), "member", true),
    ),
    StackDefinitions: awsXmlList(Schema.Array(StackDefinition), "member", true),
  }),
);

export type CreateStackRefactorInput = typeof CreateStackRefactorInput.Type;

export const StackRefactorAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Action: Schema.optionalKey(StackRefactorActionType),
      Entity: Schema.optionalKey(StackRefactorActionEntity),
      PhysicalResourceId: Schema.optionalKey(Schema.String),
      ResourceIdentifier: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Description),
      Detection: Schema.optionalKey(StackRefactorDetection),
      DetectionReason: Schema.optionalKey(Schema.String),
      TagResources: Schema.optionalKey(
        awsXmlList(Schema.Array(Tag), "member", true),
      ),
      UntagResources: Schema.optionalKey(
        awsXmlList(Schema.Array(TagKey), "member", true),
      ),
      ResourceMapping: Schema.optionalKey(ResourceMapping),
    }).annotate({ identifier: "StackRefactorAction" }),
  ),
);

export type StackRefactorAction = typeof StackRefactorAction.Type;

export const Stack = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackId: Schema.optionalKey(Schema.String),
    StackName: Schema.String,
    ChangeSetId: Schema.optionalKey(ChangeSetId),
    Description: Schema.optionalKey(Description),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    CreationTime: Schema.String.annotate({ format: "date-time" }),
    DeletionTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastUpdatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
    StackStatus: StackStatus,
    StackStatusReason: Schema.optionalKey(Schema.String),
    DisableRollback: Schema.optionalKey(Schema.Boolean),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
    NotificationARNs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
        "member",
        true,
      ),
    ),
    TimeoutInMinutes: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    Outputs: Schema.optionalKey(
      awsXmlList(Schema.Array(Output), "member", true),
    ),
    RoleARN: Schema.optionalKey(RoleARN),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    EnableTerminationProtection: Schema.optionalKey(Schema.Boolean),
    ParentId: Schema.optionalKey(Schema.String),
    RootId: Schema.optionalKey(Schema.String),
    DriftInformation: Schema.optionalKey(StackDriftInformation),
    RetainExceptOnCreate: Schema.optionalKey(Schema.Boolean),
    DeletionMode: Schema.optionalKey(DeletionMode),
    DetailedStatus: Schema.optionalKey(DetailedStatus),
    LastOperations: Schema.optionalKey(
      awsXmlList(Schema.Array(OperationEntry), "member", true),
    ),
  }).annotate({ identifier: "Stack" }),
);

export type Stack = typeof Stack.Type;

export const StackSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackId: Schema.optionalKey(Schema.String),
    StackName: Schema.String,
    TemplateDescription: Schema.optionalKey(Schema.String),
    CreationTime: Schema.String.annotate({ format: "date-time" }),
    LastUpdatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DeletionTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    StackStatus: StackStatus,
    StackStatusReason: Schema.optionalKey(Schema.String),
    ParentId: Schema.optionalKey(Schema.String),
    RootId: Schema.optionalKey(Schema.String),
    DriftInformation: Schema.optionalKey(StackDriftInformationSummary),
    LastOperations: Schema.optionalKey(
      awsXmlList(Schema.Array(OperationEntry), "member", true),
    ),
  }).annotate({ identifier: "StackSummary" }),
);

export type StackSummary = typeof StackSummary.Type;

export const DescribeStackEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackEvents: Schema.optionalKey(
        awsXmlList(Schema.Array(StackEvent), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type DescribeStackEventsOutput = typeof DescribeStackEventsOutput.Type;

export const DescribeEventsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OperationEvents: Schema.optionalKey(
        awsXmlList(Schema.Array(OperationEvent), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type DescribeEventsOutput = typeof DescribeEventsOutput.Type;

export const DescribeResourceScanOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceScanId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(ResourceScanStatus),
      StatusReason: Schema.optionalKey(Schema.String),
      StartTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PercentageCompleted: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ResourceTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceType), "member", true),
      ),
      ResourcesScanned: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ResourcesRead: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ScanFilters: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ScanFilter).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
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
    Schema.Struct({
      ClientRequestToken: Schema.optionalKey(ClientRequestToken),
      ScanFilters: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ScanFilter).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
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
    Schema.Struct({
      HookResultId: Schema.optionalKey(HookInvocationId),
      InvocationPoint: Schema.optionalKey(HookInvocationPoint),
      FailureMode: Schema.optionalKey(HookFailureMode),
      TypeName: Schema.optionalKey(HookTypeName),
      OriginalTypeName: Schema.optionalKey(HookTypeName),
      TypeVersionId: Schema.optionalKey(HookTypeVersionId),
      TypeConfigurationVersionId: Schema.optionalKey(
        HookTypeConfigurationVersionId,
      ),
      TypeArn: Schema.optionalKey(HookTypeArn),
      Status: Schema.optionalKey(HookStatus),
      HookStatusReason: Schema.optionalKey(HookStatusReason),
      InvokedAt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Target: Schema.optionalKey(HookTarget),
      Annotations: Schema.optionalKey(
        awsXmlList(Schema.Array(Annotation), "member", true),
      ),
    }),
  ),
);

export type GetHookResultOutput = typeof GetHookResultOutput.Type;

export const GetTemplateSummaryOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(ParameterDeclaration), "member", true),
      ),
      Description: Schema.optionalKey(Description),
      Capabilities: Schema.optionalKey(
        awsXmlList(Schema.Array(Capability), "member", true),
      ),
      CapabilitiesReason: Schema.optionalKey(Schema.String),
      ResourceTypes: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceType), "member", true),
      ),
      Version: Schema.optionalKey(Schema.String),
      Metadata: Schema.optionalKey(Schema.String),
      DeclaredTransforms: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ResourceIdentifierSummaries: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceIdentifierSummary), "member", true),
      ),
      Warnings: Schema.optionalKey(Warnings),
    }),
  ),
);

export type GetTemplateSummaryOutput = typeof GetTemplateSummaryOutput.Type;

export const ListResourceScanRelatedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceScanId: Schema.String,
      Resources: awsXmlList(
        Schema.Array(ScannedResourceIdentifier),
        "member",
        true,
      ),
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
      Schema.Struct({
        RelatedResources: Schema.optionalKey(
          awsXmlList(Schema.Array(ScannedResource), "member", true),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
  );

export type ListResourceScanRelatedResourcesOutput =
  typeof ListResourceScanRelatedResourcesOutput.Type;

export const ListResourceScanResourcesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Resources: Schema.optionalKey(
          awsXmlList(Schema.Array(ScannedResource), "member", true),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
);

export type ListResourceScanResourcesOutput =
  typeof ListResourceScanResourcesOutput.Type;

export const ListStackInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackSetName: Schema.String,
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Filters: Schema.optionalKey(
      awsXmlList(
        Schema.Array(StackInstanceFilter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
        "member",
        true,
      ),
    ),
    StackInstanceAccount: Schema.optionalKey(Account),
    StackInstanceRegion: Schema.optionalKey(Region),
    CallAs: Schema.optionalKey(CallAs),
  }),
);

export type ListStackInstancesInput = typeof ListStackInstancesInput.Type;

export const ListStackSetOperationResultsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackSetName: Schema.String,
      OperationId: ClientRequestToken,
      NextToken: Schema.optionalKey(NextToken),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      CallAs: Schema.optionalKey(CallAs),
      Filters: Schema.optionalKey(
        awsXmlList(
          Schema.Array(OperationResultFilter).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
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
    Schema.Struct({
      Visibility: Schema.optionalKey(Visibility),
      ProvisioningType: Schema.optionalKey(ProvisioningType),
      DeprecatedStatus: Schema.optionalKey(DeprecatedStatus),
      Type: Schema.optionalKey(RegistryType),
      Filters: Schema.optionalKey(TypeFilters),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListTypesInput = typeof ListTypesInput.Type;

export const ListTypesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeSummaries: Schema.optionalKey(
        awsXmlList(Schema.Array(TypeSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListTypesOutput = typeof ListTypesOutput.Type;

export const ResourceToImport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: ResourceType,
    LogicalResourceId: Schema.String,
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
  Schema.Struct({
    ResourceType: ResourceType,
    LogicalResourceId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      TargetType: Schema.optionalKey(HookTargetType),
      ResourceTargetDetails: Schema.optionalKey(
        ChangeSetHookResourceTargetDetails,
      ),
    }).annotate({ identifier: "ChangeSetHookTargetDetails" }),
  ),
);

export type ChangeSetHookTargetDetails = typeof ChangeSetHookTargetDetails.Type;

export const ResourceDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ResourceType: Schema.optionalKey(ResourceType),
      LogicalResourceId: Schema.optionalKey(Schema.String),
      ResourceIdentifier: Schema.optionalKey(
        awsXmlMap(ResourceIdentifierProperties, "key", "value", false, true),
      ),
      ResourceStatus: Schema.optionalKey(GeneratedTemplateResourceStatus),
      ResourceStatusReason: Schema.optionalKey(Schema.String),
      Warnings: Schema.optionalKey(
        awsXmlList(Schema.Array(WarningDetail), "member", true),
      ),
    }).annotate({ identifier: "ResourceDetail" }),
  ),
);

export type ResourceDetail = typeof ResourceDetail.Type;

export const StackInstance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSetId: Schema.optionalKey(Schema.String),
      Region: Schema.optionalKey(Region),
      Account: Schema.optionalKey(Account),
      StackId: Schema.optionalKey(Schema.String),
      ParameterOverrides: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "member", true),
      ),
      Status: Schema.optionalKey(StackInstanceStatus),
      StackInstanceStatus: Schema.optionalKey(StackInstanceComprehensiveStatus),
      StatusReason: Schema.optionalKey(Schema.String),
      OrganizationalUnitId: Schema.optionalKey(OrganizationalUnitId),
      DriftStatus: Schema.optionalKey(StackDriftStatus),
      LastDriftCheckTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastOperationId: Schema.optionalKey(ClientRequestToken),
    }).annotate({ identifier: "StackInstance" }),
  ),
);

export type StackInstance = typeof StackInstance.Type;

export const StackInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSetId: Schema.optionalKey(Schema.String),
      Region: Schema.optionalKey(Region),
      Account: Schema.optionalKey(Account),
      StackId: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(StackInstanceStatus),
      StatusReason: Schema.optionalKey(Schema.String),
      StackInstanceStatus: Schema.optionalKey(StackInstanceComprehensiveStatus),
      OrganizationalUnitId: Schema.optionalKey(OrganizationalUnitId),
      DriftStatus: Schema.optionalKey(StackDriftStatus),
      LastDriftCheckTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastOperationId: Schema.optionalKey(ClientRequestToken),
    }).annotate({ identifier: "StackInstanceSummary" }),
  ),
);

export type StackInstanceSummary = typeof StackInstanceSummary.Type;

export const StackResourceDrift = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackId: Schema.String,
    LogicalResourceId: Schema.String,
    PhysicalResourceId: Schema.optionalKey(Schema.String),
    PhysicalResourceIdContext: Schema.optionalKey(
      awsXmlList(
        Schema.Array(PhysicalResourceIdContextKeyValuePair).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
        "member",
        true,
      ),
    ),
    ResourceType: ResourceType,
    ExpectedProperties: Schema.optionalKey(Schema.String),
    ActualProperties: Schema.optionalKey(Schema.String),
    PropertyDifferences: Schema.optionalKey(
      awsXmlList(Schema.Array(PropertyDifference), "member", true),
    ),
    StackResourceDriftStatus: StackResourceDriftStatus,
    Timestamp: Schema.String.annotate({ format: "date-time" }),
    ModuleInfo: Schema.optionalKey(ModuleInfo),
    DriftStatusReason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "StackResourceDrift" }),
);

export type StackResourceDrift = typeof StackResourceDrift.Type;

export const StackInstanceResourceDriftsSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackId: Schema.String,
      LogicalResourceId: Schema.String,
      PhysicalResourceId: Schema.optionalKey(Schema.String),
      PhysicalResourceIdContext: Schema.optionalKey(
        awsXmlList(
          Schema.Array(PhysicalResourceIdContextKeyValuePair).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(5).annotate({
              expected: "a value with a length of at most 5",
            }),
          ),
          "member",
          true,
        ),
      ),
      ResourceType: ResourceType,
      PropertyDifferences: Schema.optionalKey(
        awsXmlList(Schema.Array(PropertyDifference), "member", true),
      ),
      StackResourceDriftStatus: StackResourceDriftStatus,
      Timestamp: Schema.String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "StackInstanceResourceDriftsSummary" }),
  );

export type StackInstanceResourceDriftsSummary =
  typeof StackInstanceResourceDriftsSummary.Type;

export const StackSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSetName: Schema.optionalKey(Schema.String),
      StackSetId: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Description),
      Status: Schema.optionalKey(StackSetStatus),
      TemplateBody: Schema.optionalKey(TemplateBody),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "member", true),
      ),
      Capabilities: Schema.optionalKey(
        awsXmlList(Schema.Array(Capability), "member", true),
      ),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
      StackSetARN: Schema.optionalKey(Schema.String),
      AdministrationRoleARN: Schema.optionalKey(RoleARN),
      ExecutionRoleName: Schema.optionalKey(ExecutionRoleName),
      StackSetDriftDetectionDetails: Schema.optionalKey(
        StackSetDriftDetectionDetails,
      ),
      AutoDeployment: Schema.optionalKey(AutoDeployment),
      PermissionModel: Schema.optionalKey(PermissionModels),
      OrganizationalUnitIds: Schema.optionalKey(
        awsXmlList(Schema.Array(OrganizationalUnitId), "member", true),
      ),
      ManagedExecution: Schema.optionalKey(ManagedExecution),
      Regions: Schema.optionalKey(
        awsXmlList(Schema.Array(Region), "member", true),
      ),
    }).annotate({ identifier: "StackSet" }),
  ),
);

export type StackSet = typeof StackSet.Type;

export const StackSetOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OperationId: Schema.optionalKey(ClientRequestToken),
      StackSetId: Schema.optionalKey(Schema.String),
      Action: Schema.optionalKey(StackSetOperationAction),
      Status: Schema.optionalKey(StackSetOperationStatus),
      OperationPreferences: Schema.optionalKey(StackSetOperationPreferences),
      RetainStacks: Schema.optionalKey(Schema.Boolean),
      AdministrationRoleARN: Schema.optionalKey(RoleARN),
      ExecutionRoleName: Schema.optionalKey(ExecutionRoleName),
      CreationTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EndTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      DeploymentTargets: Schema.optionalKey(DeploymentTargets),
      StackSetDriftDetectionDetails: Schema.optionalKey(
        StackSetDriftDetectionDetails,
      ),
      StatusReason: Schema.optionalKey(Schema.String),
      StatusDetails: Schema.optionalKey(StackSetOperationStatusDetails),
    }).annotate({ identifier: "StackSetOperation" }),
  ),
);

export type StackSetOperation = typeof StackSetOperation.Type;

export const StackSetOperationResultSummary = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Account: Schema.optionalKey(Account),
        Region: Schema.optionalKey(Region),
        Status: Schema.optionalKey(StackSetOperationResultStatus),
        StatusReason: Schema.optionalKey(Schema.String),
        AccountGateResult: Schema.optionalKey(AccountGateResult),
        OrganizationalUnitId: Schema.optionalKey(OrganizationalUnitId),
      }).annotate({ identifier: "StackSetOperationResultSummary" }),
    ),
);

export type StackSetOperationResultSummary =
  typeof StackSetOperationResultSummary.Type;

export const ResourceChangeDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Target: Schema.optionalKey(ResourceTargetDefinition),
      Evaluation: Schema.optionalKey(EvaluationType),
      ChangeSource: Schema.optionalKey(ChangeSource),
      CausingEntity: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ResourceChangeDetail" }),
  ),
);

export type ResourceChangeDetail = typeof ResourceChangeDetail.Type;

export const DescribeStackResourceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        StackResourceDetail: Schema.optionalKey(StackResourceDetail),
      }),
    ),
);

export type DescribeStackResourceOutput =
  typeof DescribeStackResourceOutput.Type;

export const DescribeStackResourcesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        StackResources: Schema.optionalKey(
          awsXmlList(Schema.Array(StackResource), "member", true),
        ),
      }),
    ),
);

export type DescribeStackResourcesOutput =
  typeof DescribeStackResourcesOutput.Type;

export const ListStackResourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackResourceSummaries: Schema.optionalKey(
        awsXmlList(Schema.Array(StackResourceSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListStackResourcesOutput = typeof ListStackResourcesOutput.Type;

export const BatchDescribeTypeConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Errors: Schema.optionalKey(
          awsXmlList(
            Schema.Array(BatchDescribeTypeConfigurationsError),
            "member",
            true,
          ),
        ),
        UnprocessedTypeConfigurations: Schema.optionalKey(
          awsXmlList(Schema.Array(TypeConfigurationIdentifier), "member", true),
        ),
        TypeConfigurations: Schema.optionalKey(
          awsXmlList(Schema.Array(TypeConfigurationDetails), "member", true),
        ),
      }),
    ),
  );

export type BatchDescribeTypeConfigurationsOutput =
  typeof BatchDescribeTypeConfigurationsOutput.Type;

export const ListStackSetOperationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Summaries: Schema.optionalKey(
          awsXmlList(Schema.Array(StackSetOperationSummary), "member", true),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
);

export type ListStackSetOperationsOutput =
  typeof ListStackSetOperationsOutput.Type;

export const ListStackRefactorActionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackRefactorActions: awsXmlList(
        Schema.Array(StackRefactorAction),
        "member",
        true,
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListStackRefactorActionsOutput =
  typeof ListStackRefactorActionsOutput.Type;

export const DescribeStacksOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Stacks: Schema.optionalKey(
        awsXmlList(Schema.Array(Stack), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type DescribeStacksOutput = typeof DescribeStacksOutput.Type;

export const ListStacksOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSummaries: Schema.optionalKey(
        awsXmlList(Schema.Array(StackSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListStacksOutput = typeof ListStacksOutput.Type;

export const CreateChangeSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StackName: StackNameOrId,
    TemplateBody: Schema.optionalKey(TemplateBody),
    TemplateURL: Schema.optionalKey(TemplateURL),
    UsePreviousTemplate: Schema.optionalKey(Schema.Boolean),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member", true),
    ),
    Capabilities: Schema.optionalKey(
      awsXmlList(Schema.Array(Capability), "member", true),
    ),
    ResourceTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceType), "member", true),
    ),
    RoleARN: Schema.optionalKey(RoleARN),
    RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
    NotificationARNs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
        "member",
        true,
      ),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    ChangeSetName: ChangeSetName,
    ClientToken: Schema.optionalKey(ClientToken),
    Description: Schema.optionalKey(Description),
    ChangeSetType: Schema.optionalKey(ChangeSetType),
    ResourcesToImport: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ResourceToImport).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
        "member",
        true,
      ),
    ),
    IncludeNestedStacks: Schema.optionalKey(Schema.Boolean),
    OnStackFailure: Schema.optionalKey(OnStackFailure),
    ImportExistingResources: Schema.optionalKey(Schema.Boolean),
    DeploymentMode: Schema.optionalKey(DeploymentMode),
    DeploymentConfig: Schema.optionalKey(DeploymentConfig),
    DisableValidation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateChangeSetInput = typeof CreateChangeSetInput.Type;

export const CreateGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Resources: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ResourceDefinition).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(500).annotate({
              expected: "a value with a length of at most 500",
            }),
          ),
          "member",
          true,
        ),
      ),
      GeneratedTemplateName: GeneratedTemplateName,
      StackName: Schema.optionalKey(Schema.String),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
);

export type CreateGeneratedTemplateInput =
  typeof CreateGeneratedTemplateInput.Type;

export const UpdateGeneratedTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GeneratedTemplateName: GeneratedTemplateName,
      NewGeneratedTemplateName: Schema.optionalKey(GeneratedTemplateName),
      AddResources: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ResourceDefinition).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(500).annotate({
              expected: "a value with a length of at most 500",
            }),
          ),
          "member",
          true,
        ),
      ),
      RemoveResources: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Schema.String).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(500).annotate({
              expected: "a value with a length of at most 500",
            }),
          ),
          "member",
          true,
        ),
      ),
      RefreshAllResources: Schema.optionalKey(Schema.Boolean),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
);

export type UpdateGeneratedTemplateInput =
  typeof UpdateGeneratedTemplateInput.Type;

export const ChangeSetHook = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      InvocationPoint: Schema.optionalKey(HookInvocationPoint),
      FailureMode: Schema.optionalKey(HookFailureMode),
      TypeName: Schema.optionalKey(HookTypeName),
      TypeVersionId: Schema.optionalKey(HookTypeVersionId),
      TypeConfigurationVersionId: Schema.optionalKey(
        HookTypeConfigurationVersionId,
      ),
      TargetDetails: Schema.optionalKey(ChangeSetHookTargetDetails),
    }).annotate({ identifier: "ChangeSetHook" }),
  ),
);

export type ChangeSetHook = typeof ChangeSetHook.Type;

export const DescribeGeneratedTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        GeneratedTemplateId: Schema.optionalKey(GeneratedTemplateId),
        GeneratedTemplateName: Schema.optionalKey(GeneratedTemplateName),
        Resources: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ResourceDetail).check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxLength(500).annotate({
                expected: "a value with a length of at most 500",
              }),
            ),
            "member",
            true,
          ),
        ),
        Status: Schema.optionalKey(GeneratedTemplateStatus),
        StatusReason: Schema.optionalKey(TemplateStatusReason),
        CreationTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        LastUpdatedTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Progress: Schema.optionalKey(TemplateProgress),
        StackId: Schema.optionalKey(Schema.String),
        TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
        TotalWarnings: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        StackInstance: Schema.optionalKey(StackInstance),
      }),
    ),
);

export type DescribeStackInstanceOutput =
  typeof DescribeStackInstanceOutput.Type;

export const ListStackInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Summaries: Schema.optionalKey(
        awsXmlList(Schema.Array(StackInstanceSummary), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  ),
);

export type ListStackInstancesOutput = typeof ListStackInstancesOutput.Type;

export const DescribeStackResourceDriftsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StackResourceDrifts: awsXmlList(
        Schema.Array(StackResourceDrift),
        "member",
        true,
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type DescribeStackResourceDriftsOutput =
  typeof DescribeStackResourceDriftsOutput.Type;

export const DetectStackResourceDriftOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StackResourceDrift: StackResourceDrift,
    }),
);

export type DetectStackResourceDriftOutput =
  typeof DetectStackResourceDriftOutput.Type;

export const ListStackInstanceResourceDriftsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Summaries: Schema.optionalKey(
          awsXmlList(
            Schema.Array(StackInstanceResourceDriftsSummary),
            "member",
            true,
          ),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
  );

export type ListStackInstanceResourceDriftsOutput =
  typeof ListStackInstanceResourceDriftsOutput.Type;

export const DescribeStackSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StackSet: Schema.optionalKey(StackSet),
    }),
  ),
);

export type DescribeStackSetOutput = typeof DescribeStackSetOutput.Type;

export const DescribeStackSetOperationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        StackSetOperation: Schema.optionalKey(StackSetOperation),
      }),
    ),
);

export type DescribeStackSetOperationOutput =
  typeof DescribeStackSetOperationOutput.Type;

export const ListStackSetOperationResultsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Summaries: Schema.optionalKey(
          awsXmlList(
            Schema.Array(StackSetOperationResultSummary),
            "member",
            true,
          ),
        ),
        NextToken: Schema.optionalKey(NextToken),
      }),
    ),
  );

export type ListStackSetOperationResultsOutput =
  typeof ListStackSetOperationResultsOutput.Type;

export const ResourceChange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PolicyAction: Schema.optionalKey(PolicyAction),
      Action: Schema.optionalKey(ChangeAction),
      LogicalResourceId: Schema.optionalKey(Schema.String),
      PhysicalResourceId: Schema.optionalKey(Schema.String),
      ResourceType: Schema.optionalKey(ResourceType),
      Replacement: Schema.optionalKey(Replacement),
      Scope: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceAttribute), "member", true),
      ),
      ResourceDriftStatus: Schema.optionalKey(StackResourceDriftStatus),
      ResourceDriftIgnoredAttributes: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceDriftIgnoredAttribute), "member", true),
      ),
      Details: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceChangeDetail), "member", true),
      ),
      ChangeSetId: Schema.optionalKey(ChangeSetId),
      ModuleInfo: Schema.optionalKey(ModuleInfo),
      BeforeContext: Schema.optionalKey(Schema.String),
      AfterContext: Schema.optionalKey(Schema.String),
      PreviousDeploymentContext: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ResourceChange" }),
  ),
);

export type ResourceChange = typeof ResourceChange.Type;

export const DescribeChangeSetHooksOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ChangeSetId: Schema.optionalKey(ChangeSetId),
        ChangeSetName: Schema.optionalKey(ChangeSetName),
        Hooks: Schema.optionalKey(
          awsXmlList(Schema.Array(ChangeSetHook), "member", true),
        ),
        Status: Schema.optionalKey(ChangeSetHooksStatus),
        NextToken: Schema.optionalKey(NextToken),
        StackId: Schema.optionalKey(Schema.String),
        StackName: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type DescribeChangeSetHooksOutput =
  typeof DescribeChangeSetHooksOutput.Type;

export const Change = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(ChangeType),
      HookInvocationCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      ResourceChange: Schema.optionalKey(ResourceChange),
    }).annotate({ identifier: "Change" }),
  ),
);

export type Change = typeof Change.Type;

export const DescribeChangeSetOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ChangeSetName: Schema.optionalKey(ChangeSetName),
      ChangeSetId: Schema.optionalKey(ChangeSetId),
      StackId: Schema.optionalKey(Schema.String),
      StackName: Schema.optionalKey(Schema.String),
      Description: Schema.optionalKey(Description),
      Parameters: Schema.optionalKey(
        awsXmlList(Schema.Array(Parameter), "member", true),
      ),
      CreationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ExecutionStatus: Schema.optionalKey(ExecutionStatus),
      Status: Schema.optionalKey(ChangeSetStatus),
      StatusReason: Schema.optionalKey(Schema.String),
      StackDriftStatus: Schema.optionalKey(StackDriftStatus),
      NotificationARNs: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Schema.String).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(5).annotate({
              expected: "a value with a length of at most 5",
            }),
          ),
          "member",
          true,
        ),
      ),
      RollbackConfiguration: Schema.optionalKey(RollbackConfiguration),
      Capabilities: Schema.optionalKey(
        awsXmlList(Schema.Array(Capability), "member", true),
      ),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
      Changes: Schema.optionalKey(
        awsXmlList(Schema.Array(Change), "member", true),
      ),
      NextToken: Schema.optionalKey(NextToken),
      IncludeNestedStacks: Schema.optionalKey(Schema.Boolean),
      ParentChangeSetId: Schema.optionalKey(ChangeSetId),
      RootChangeSetId: Schema.optionalKey(ChangeSetId),
      OnStackFailure: Schema.optionalKey(OnStackFailure),
      ImportExistingResources: Schema.optionalKey(Schema.Boolean),
      DeploymentMode: Schema.optionalKey(DeploymentMode),
      DeploymentConfig: Schema.optionalKey(DeploymentConfig),
    }),
  ),
);

export type DescribeChangeSetOutput = typeof DescribeChangeSetOutput.Type;
