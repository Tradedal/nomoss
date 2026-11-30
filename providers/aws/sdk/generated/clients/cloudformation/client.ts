import { AwsClient } from "@nomoss/aws";
import {
  awsQueryEmptyOutput,
  awsQueryForm,
  awsQueryOutput,
} from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import {
  ActivateOrganizationsAccessInput,
  ActivateOrganizationsAccessOutput,
  ActivateTypeInput,
  ActivateTypeOutput,
  AlreadyExistsException,
  BatchDescribeTypeConfigurationsInput,
  BatchDescribeTypeConfigurationsOutput,
  CancelUpdateStackInput,
  CFNRegistryException,
  ChangeSetNotFoundException,
  ConcurrentResourcesLimitExceededException,
  ContinueUpdateRollbackInput,
  ContinueUpdateRollbackOutput,
  CreateChangeSetInput,
  CreateChangeSetOutput,
  CreatedButModifiedException,
  CreateGeneratedTemplateInput,
  CreateGeneratedTemplateOutput,
  CreateStackInput,
  CreateStackInstancesInput,
  CreateStackInstancesOutput,
  CreateStackOutput,
  CreateStackRefactorInput,
  CreateStackRefactorOutput,
  CreateStackSetInput,
  CreateStackSetOutput,
  DeactivateOrganizationsAccessInput,
  DeactivateOrganizationsAccessOutput,
  DeactivateTypeInput,
  DeactivateTypeOutput,
  DeleteChangeSetInput,
  DeleteChangeSetOutput,
  DeleteGeneratedTemplateInput,
  DeleteStackInput,
  DeleteStackInstancesInput,
  DeleteStackInstancesOutput,
  DeleteStackSetInput,
  DeleteStackSetOutput,
  DeregisterTypeInput,
  DeregisterTypeOutput,
  DescribeAccountLimitsInput,
  DescribeAccountLimitsOutput,
  DescribeChangeSetHooksInput,
  DescribeChangeSetHooksOutput,
  DescribeChangeSetInput,
  DescribeChangeSetOutput,
  DescribeEventsInput,
  DescribeEventsOutput,
  DescribeGeneratedTemplateInput,
  DescribeGeneratedTemplateOutput,
  DescribeOrganizationsAccessInput,
  DescribeOrganizationsAccessOutput,
  DescribePublisherInput,
  DescribePublisherOutput,
  DescribeResourceScanInput,
  DescribeResourceScanOutput,
  DescribeStackDriftDetectionStatusInput,
  DescribeStackDriftDetectionStatusOutput,
  DescribeStackEventsInput,
  DescribeStackEventsOutput,
  DescribeStackInstanceInput,
  DescribeStackInstanceOutput,
  DescribeStackRefactorInput,
  DescribeStackRefactorOutput,
  DescribeStackResourceDriftsInput,
  DescribeStackResourceDriftsOutput,
  DescribeStackResourceInput,
  DescribeStackResourceOutput,
  DescribeStackResourcesInput,
  DescribeStackResourcesOutput,
  DescribeStackSetInput,
  DescribeStackSetOperationInput,
  DescribeStackSetOperationOutput,
  DescribeStackSetOutput,
  DescribeStacksInput,
  DescribeStacksOutput,
  DescribeTypeInput,
  DescribeTypeOutput,
  DescribeTypeRegistrationInput,
  DescribeTypeRegistrationOutput,
  DetectStackDriftInput,
  DetectStackDriftOutput,
  DetectStackResourceDriftInput,
  DetectStackResourceDriftOutput,
  DetectStackSetDriftInput,
  DetectStackSetDriftOutput,
  EstimateTemplateCostInput,
  EstimateTemplateCostOutput,
  ExecuteChangeSetInput,
  ExecuteChangeSetOutput,
  ExecuteStackRefactorInput,
  GeneratedTemplateNotFoundException,
  GetGeneratedTemplateInput,
  GetGeneratedTemplateOutput,
  GetHookResultInput,
  GetHookResultOutput,
  GetStackPolicyInput,
  GetStackPolicyOutput,
  GetTemplateInput,
  GetTemplateOutput,
  GetTemplateSummaryInput,
  GetTemplateSummaryOutput,
  HookResultNotFoundException,
  ImportStacksToStackSetInput,
  ImportStacksToStackSetOutput,
  InsufficientCapabilitiesException,
  InvalidChangeSetStatusException,
  InvalidOperationException,
  InvalidStateTransitionException,
  LimitExceededException,
  ListChangeSetsInput,
  ListChangeSetsOutput,
  ListExportsInput,
  ListExportsOutput,
  ListGeneratedTemplatesInput,
  ListGeneratedTemplatesOutput,
  ListHookResultsInput,
  ListHookResultsOutput,
  ListImportsInput,
  ListImportsOutput,
  ListResourceScanRelatedResourcesInput,
  ListResourceScanRelatedResourcesOutput,
  ListResourceScanResourcesInput,
  ListResourceScanResourcesOutput,
  ListResourceScansInput,
  ListResourceScansOutput,
  ListStackInstanceResourceDriftsInput,
  ListStackInstanceResourceDriftsOutput,
  ListStackInstancesInput,
  ListStackInstancesOutput,
  ListStackRefactorActionsInput,
  ListStackRefactorActionsOutput,
  ListStackRefactorsInput,
  ListStackRefactorsOutput,
  ListStackResourcesInput,
  ListStackResourcesOutput,
  ListStackSetAutoDeploymentTargetsInput,
  ListStackSetAutoDeploymentTargetsOutput,
  ListStackSetOperationResultsInput,
  ListStackSetOperationResultsOutput,
  ListStackSetOperationsInput,
  ListStackSetOperationsOutput,
  ListStackSetsInput,
  ListStackSetsOutput,
  ListStacksInput,
  ListStacksOutput,
  ListTypeRegistrationsInput,
  ListTypeRegistrationsOutput,
  ListTypesInput,
  ListTypesOutput,
  ListTypeVersionsInput,
  ListTypeVersionsOutput,
  NameAlreadyExistsException,
  OperationIdAlreadyExistsException,
  OperationInProgressException,
  OperationNotFoundException,
  OperationStatusCheckFailedException,
  PublishTypeInput,
  PublishTypeOutput,
  RecordHandlerProgressInput,
  RecordHandlerProgressOutput,
  RegisterPublisherInput,
  RegisterPublisherOutput,
  RegisterTypeInput,
  RegisterTypeOutput,
  ResourceScanInProgressException,
  ResourceScanLimitExceededException,
  ResourceScanNotFoundException,
  RollbackStackInput,
  RollbackStackOutput,
  SetStackPolicyInput,
  SetTypeConfigurationInput,
  SetTypeConfigurationOutput,
  SetTypeDefaultVersionInput,
  SetTypeDefaultVersionOutput,
  SignalResourceInput,
  StackInstanceNotFoundException,
  StackNotFoundException,
  StackRefactorNotFoundException,
  StackSetNotEmptyException,
  StackSetNotFoundException,
  StaleRequestException,
  StartResourceScanInput,
  StartResourceScanOutput,
  StopStackSetOperationInput,
  StopStackSetOperationOutput,
  TestTypeInput,
  TestTypeOutput,
  TokenAlreadyExistsException,
  TypeConfigurationNotFoundException,
  TypeNotFoundException,
  UpdateGeneratedTemplateInput,
  UpdateGeneratedTemplateOutput,
  UpdateStackInput,
  UpdateStackInstancesInput,
  UpdateStackInstancesOutput,
  UpdateStackOutput,
  UpdateStackSetInput,
  UpdateStackSetOutput,
  UpdateTerminationProtectionInput,
  UpdateTerminationProtectionOutput,
  ValidateTemplateInput,
  ValidateTemplateOutput,
} from "./schemas.js";

export const cloudFormationService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudformation#CloudFormation",
  version: "2010-05-15",
  protocol: "awsQuery",
  signingName: "cloudformation",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudformation.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudformation.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudformation.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudformation.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudformation.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudformation.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://cloudformation-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cloudformation.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudformation-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudformation-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudformation-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudformation-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudformation-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudformation.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudformation.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudformation.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudformation.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudformation.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudformation.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudformation-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudformation-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudformation-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudformation-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudformation-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudformation-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  xmlNamespace: "http://cloudformation.amazonaws.com/doc/2010-05-15/",
};

const cloudFormationErrors = {
  InvalidOperationException: {
    name: "InvalidOperationException",
    code: "InvalidOperationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOperationException,
  },
  OperationNotFoundException: {
    name: "OperationNotFoundException",
    code: "OperationNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: OperationNotFoundException,
  },
  CFNRegistryException: {
    name: "CFNRegistryException",
    code: "CFNRegistryException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CFNRegistryException,
  },
  TypeNotFoundException: {
    name: "TypeNotFoundException",
    code: "TypeNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TypeNotFoundException,
  },
  TypeConfigurationNotFoundException: {
    name: "TypeConfigurationNotFoundException",
    code: "TypeConfigurationNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TypeConfigurationNotFoundException,
  },
  TokenAlreadyExistsException: {
    name: "TokenAlreadyExistsException",
    code: "TokenAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TokenAlreadyExistsException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    code: "AlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AlreadyExistsException,
  },
  InsufficientCapabilitiesException: {
    name: "InsufficientCapabilitiesException",
    code: "InsufficientCapabilitiesException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientCapabilitiesException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  ConcurrentResourcesLimitExceededException: {
    name: "ConcurrentResourcesLimitExceededException",
    code: "ConcurrentResourcesLimitExceeded",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ConcurrentResourcesLimitExceededException,
  },
  OperationIdAlreadyExistsException: {
    name: "OperationIdAlreadyExistsException",
    code: "OperationIdAlreadyExistsException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: OperationIdAlreadyExistsException,
  },
  OperationInProgressException: {
    name: "OperationInProgressException",
    code: "OperationInProgressException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: OperationInProgressException,
  },
  StackSetNotFoundException: {
    name: "StackSetNotFoundException",
    code: "StackSetNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: StackSetNotFoundException,
  },
  StaleRequestException: {
    name: "StaleRequestException",
    code: "StaleRequestException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: StaleRequestException,
  },
  CreatedButModifiedException: {
    name: "CreatedButModifiedException",
    code: "CreatedButModifiedException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: CreatedButModifiedException,
  },
  NameAlreadyExistsException: {
    name: "NameAlreadyExistsException",
    code: "NameAlreadyExistsException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: NameAlreadyExistsException,
  },
  InvalidChangeSetStatusException: {
    name: "InvalidChangeSetStatusException",
    code: "InvalidChangeSetStatus",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidChangeSetStatusException,
  },
  GeneratedTemplateNotFoundException: {
    name: "GeneratedTemplateNotFoundException",
    code: "GeneratedTemplateNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: GeneratedTemplateNotFoundException,
  },
  StackSetNotEmptyException: {
    name: "StackSetNotEmptyException",
    code: "StackSetNotEmptyException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: StackSetNotEmptyException,
  },
  ChangeSetNotFoundException: {
    name: "ChangeSetNotFoundException",
    code: "ChangeSetNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ChangeSetNotFoundException,
  },
  ResourceScanNotFoundException: {
    name: "ResourceScanNotFoundException",
    code: "ResourceScanNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceScanNotFoundException,
  },
  StackInstanceNotFoundException: {
    name: "StackInstanceNotFoundException",
    code: "StackInstanceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: StackInstanceNotFoundException,
  },
  StackRefactorNotFoundException: {
    name: "StackRefactorNotFoundException",
    code: "StackRefactorNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: StackRefactorNotFoundException,
  },
  HookResultNotFoundException: {
    name: "HookResultNotFoundException",
    code: "HookResultNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: HookResultNotFoundException,
  },
  StackNotFoundException: {
    name: "StackNotFoundException",
    code: "StackNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: StackNotFoundException,
  },
  ResourceScanInProgressException: {
    name: "ResourceScanInProgressException",
    code: "ResourceScanInProgress",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceScanInProgressException,
  },
  InvalidStateTransitionException: {
    name: "InvalidStateTransitionException",
    code: "InvalidStateTransition",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidStateTransitionException,
  },
  OperationStatusCheckFailedException: {
    name: "OperationStatusCheckFailedException",
    code: "ConditionalCheckFailed",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OperationStatusCheckFailedException,
  },
  ResourceScanLimitExceededException: {
    name: "ResourceScanLimitExceededException",
    code: "ResourceScanLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceScanLimitExceededException,
  },
};

const activateOrganizationsAccessOperation = {
  name: "ActivateOrganizationsAccess",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ActivateOrganizationsAccessInput,
      "ActivateOrganizationsAccess",
      "2010-05-15",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: ActivateOrganizationsAccessInput,
  output: awsQueryOutput(
    "ActivateOrganizationsAccess",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ActivateOrganizationsAccessOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ActivateOrganizationsAccessOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationNotFoundException,
  ],
} as const;

const activateTypeOperation = {
  name: "ActivateType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ActivateTypeInput,
      "ActivateType",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublicTypeArn),
              (_field) => [Fx.Tuple.make("PublicTypeArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublisherId),
              (_field) => [Fx.Tuple.make("PublisherId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeNameAlias),
              (_field) => [Fx.Tuple.make("TypeNameAlias", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AutoUpdate),
              (_field) => [Fx.Tuple.make("AutoUpdate", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LoggingConfig),
              (_field) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "LoggingConfig" + "." + "LogRoleArn",
                      String(_field.LogRoleArn),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "LoggingConfig" + "." + "LogGroupName",
                      String(_field.LogGroupName),
                    ),
                  ],
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ExecutionRoleArn),
              (_field) => [Fx.Tuple.make("ExecutionRoleArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.VersionBump),
              (_field) => [Fx.Tuple.make("VersionBump", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MajorVersion),
              (_field) => [Fx.Tuple.make("MajorVersion", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ActivateTypeInput,
  output: awsQueryOutput(
    "ActivateType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ActivateTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ActivateTypeOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const batchDescribeTypeConfigurationsOperation = {
  name: "BatchDescribeTypeConfigurations",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      BatchDescribeTypeConfigurationsInput,
      "BatchDescribeTypeConfigurations",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Array.match(_value.TypeConfigurationIdentifiers, {
            onEmpty: () => [Fx.Tuple.make("TypeConfigurationIdentifiers", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TypeArn),
                      (_field) => [
                        Fx.Tuple.make(
                          "TypeConfigurationIdentifiers" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "TypeArn",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TypeConfigurationAlias),
                      (_field) => [
                        Fx.Tuple.make(
                          "TypeConfigurationIdentifiers" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "TypeConfigurationAlias",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TypeConfigurationArn),
                      (_field) => [
                        Fx.Tuple.make(
                          "TypeConfigurationIdentifiers" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "TypeConfigurationArn",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.Type),
                      (_field) => [
                        Fx.Tuple.make(
                          "TypeConfigurationIdentifiers" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Type",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TypeName),
                      (_field) => [
                        Fx.Tuple.make(
                          "TypeConfigurationIdentifiers" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "TypeName",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: BatchDescribeTypeConfigurationsInput,
  output: awsQueryOutput(
    "BatchDescribeTypeConfigurations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(BatchDescribeTypeConfigurationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      BatchDescribeTypeConfigurationsOutput.mapFields(
        Fx.Struct.evolve({
          Errors: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          TypeConfigurationIdentifier: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          UnprocessedTypeConfigurations: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          TypeConfigurations: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsDefaultConfiguration: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeConfigurationNotFoundException,
  ],
} as const;

const cancelUpdateStackOperation = {
  name: "CancelUpdateStack",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CancelUpdateStackInput,
      "CancelUpdateStack",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CancelUpdateStackInput,
  output: awsQueryEmptyOutput("CancelUpdateStack"),
  errors: [cloudFormationErrors.TokenAlreadyExistsException],
} as const;

const continueUpdateRollbackOperation = {
  name: "ContinueUpdateRollback",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ContinueUpdateRollbackInput,
      "ContinueUpdateRollback",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RoleARN),
              (_field) => [Fx.Tuple.make("RoleARN", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourcesToSkip),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourcesToSkip", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourcesToSkip" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ForceRollback),
              (_field) => [Fx.Tuple.make("ForceRollback", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ContinueUpdateRollbackInput,
  output: awsQueryOutput(
    "ContinueUpdateRollback",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ContinueUpdateRollbackOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ContinueUpdateRollbackOutput,
    ]),
  ),
  errors: [cloudFormationErrors.TokenAlreadyExistsException],
} as const;

const createChangeSetOperation = {
  name: "CreateChangeSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateChangeSetInput,
      "CreateChangeSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UsePreviousTemplate),
              (_field) => [
                Fx.Tuple.make("UsePreviousTemplate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Parameters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Parameters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Capabilities),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Capabilities", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Capabilities" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceTypes),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceTypes", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceTypes" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RoleARN),
              (_field) => [Fx.Tuple.make("RoleARN", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RollbackConfiguration),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RollbackTriggers),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "RollbackConfiguration" +
                                "." +
                                "RollbackTriggers",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) =>
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    "RollbackConfiguration" +
                                      "." +
                                      "RollbackTriggers" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index2 + 1) +
                                      "." +
                                      "Arn",
                                    String(_item2.Arn),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "RollbackConfiguration" +
                                      "." +
                                      "RollbackTriggers" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index2 + 1) +
                                      "." +
                                      "Type",
                                    String(_item2.Type),
                                  ),
                                ],
                              ]),
                            ),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MonitoringTimeInMinutes),
                      (_field) => [
                        Fx.Tuple.make(
                          "RollbackConfiguration" +
                            "." +
                            "MonitoringTimeInMinutes",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NotificationARNs),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("NotificationARNs", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "NotificationARNs" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("ChangeSetName", String(_value.ChangeSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientToken),
              (_field) => [Fx.Tuple.make("ClientToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ChangeSetType),
              (_field) => [Fx.Tuple.make("ChangeSetType", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourcesToImport),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourcesToImport", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        [
                          Fx.Tuple.make(
                            "ResourcesToImport" +
                              "." +
                              "member" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "ResourceType",
                            String(_item1.ResourceType),
                          ),
                        ],
                        [
                          Fx.Tuple.make(
                            "ResourcesToImport" +
                              "." +
                              "member" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "LogicalResourceId",
                            String(_item1.LogicalResourceId),
                          ),
                        ],
                        Fx.Array.flatMap(
                          Fx.Record.toEntries(_item1.ResourceIdentifier),
                          (entry3, index3) =>
                            Fx.Array.prepend(
                              [
                                Fx.Tuple.make(
                                  "ResourcesToImport" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index1 + 1) +
                                    "." +
                                    "ResourceIdentifier" +
                                    "." +
                                    "entry" +
                                    "." +
                                    (index3 + 1) +
                                    "." +
                                    "value",
                                  String(entry3[1]),
                                ),
                              ],
                              Fx.Tuple.make(
                                "ResourcesToImport" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResourceIdentifier" +
                                  "." +
                                  "entry" +
                                  "." +
                                  (index3 + 1) +
                                  "." +
                                  "key",
                                entry3[0],
                              ),
                            ),
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IncludeNestedStacks),
              (_field) => [
                Fx.Tuple.make("IncludeNestedStacks", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OnStackFailure),
              (_field) => [Fx.Tuple.make("OnStackFailure", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ImportExistingResources),
              (_field) => [
                Fx.Tuple.make("ImportExistingResources", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentMode),
              (_field) => [Fx.Tuple.make("DeploymentMode", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentConfig),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DisableRollback),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "DisableRollback",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DisableValidation),
              (_field) => [Fx.Tuple.make("DisableValidation", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateChangeSetInput,
  output: awsQueryOutput(
    "CreateChangeSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateChangeSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateChangeSetOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.AlreadyExistsException,
    cloudFormationErrors.InsufficientCapabilitiesException,
    cloudFormationErrors.LimitExceededException,
  ],
} as const;

const createGeneratedTemplateOperation = {
  name: "CreateGeneratedTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateGeneratedTemplateInput,
      "CreateGeneratedTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Resources),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Resources", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        [
                          Fx.Tuple.make(
                            "Resources" +
                              "." +
                              "member" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "ResourceType",
                            String(_item1.ResourceType),
                          ),
                        ],
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.LogicalResourceId),
                            (_field) => [
                              Fx.Tuple.make(
                                "Resources" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "LogicalResourceId",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Array.flatMap(
                          Fx.Record.toEntries(_item1.ResourceIdentifier),
                          (entry3, index3) =>
                            Fx.Array.prepend(
                              [
                                Fx.Tuple.make(
                                  "Resources" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index1 + 1) +
                                    "." +
                                    "ResourceIdentifier" +
                                    "." +
                                    "entry" +
                                    "." +
                                    (index3 + 1) +
                                    "." +
                                    "value",
                                  String(entry3[1]),
                                ),
                              ],
                              Fx.Tuple.make(
                                "Resources" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResourceIdentifier" +
                                  "." +
                                  "entry" +
                                  "." +
                                  (index3 + 1) +
                                  "." +
                                  "key",
                                entry3[0],
                              ),
                            ),
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "GeneratedTemplateName",
              String(_value.GeneratedTemplateName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateConfiguration),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DeletionPolicy),
                      (_field) => [
                        Fx.Tuple.make(
                          "TemplateConfiguration" + "." + "DeletionPolicy",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.UpdateReplacePolicy),
                      (_field) => [
                        Fx.Tuple.make(
                          "TemplateConfiguration" + "." + "UpdateReplacePolicy",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateGeneratedTemplateInput,
  output: awsQueryOutput(
    "CreateGeneratedTemplate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateGeneratedTemplateOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateGeneratedTemplateOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.AlreadyExistsException,
    cloudFormationErrors.ConcurrentResourcesLimitExceededException,
    cloudFormationErrors.LimitExceededException,
  ],
} as const;

const createStackOperation = {
  name: "CreateStack",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateStackInput,
      "CreateStack",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Parameters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Parameters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DisableRollback),
              (_field) => [Fx.Tuple.make("DisableRollback", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RollbackConfiguration),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RollbackTriggers),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "RollbackConfiguration" +
                                "." +
                                "RollbackTriggers",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) =>
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    "RollbackConfiguration" +
                                      "." +
                                      "RollbackTriggers" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index2 + 1) +
                                      "." +
                                      "Arn",
                                    String(_item2.Arn),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "RollbackConfiguration" +
                                      "." +
                                      "RollbackTriggers" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index2 + 1) +
                                      "." +
                                      "Type",
                                    String(_item2.Type),
                                  ),
                                ],
                              ]),
                            ),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MonitoringTimeInMinutes),
                      (_field) => [
                        Fx.Tuple.make(
                          "RollbackConfiguration" +
                            "." +
                            "MonitoringTimeInMinutes",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TimeoutInMinutes),
              (_field) => [Fx.Tuple.make("TimeoutInMinutes", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NotificationARNs),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("NotificationARNs", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "NotificationARNs" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Capabilities),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Capabilities", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Capabilities" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceTypes),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceTypes", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceTypes" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RoleARN),
              (_field) => [Fx.Tuple.make("RoleARN", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OnFailure),
              (_field) => [Fx.Tuple.make("OnFailure", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyBody),
              (_field) => [Fx.Tuple.make("StackPolicyBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyURL),
              (_field) => [Fx.Tuple.make("StackPolicyURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.EnableTerminationProtection),
              (_field) => [
                Fx.Tuple.make("EnableTerminationProtection", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RetainExceptOnCreate),
              (_field) => [
                Fx.Tuple.make("RetainExceptOnCreate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentConfig),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DisableRollback),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "DisableRollback",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DisableValidation),
              (_field) => [Fx.Tuple.make("DisableValidation", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateStackInput,
  output: awsQueryOutput(
    "CreateStack",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateStackOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateStackOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.AlreadyExistsException,
    cloudFormationErrors.InsufficientCapabilitiesException,
    cloudFormationErrors.LimitExceededException,
    cloudFormationErrors.TokenAlreadyExistsException,
  ],
} as const;

const createStackInstancesOperation = {
  name: "CreateStackInstances",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["OperationId"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateStackInstancesInput,
      "CreateStackInstances",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Accounts),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Accounts", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Accounts" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentTargets),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Accounts),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" + "." + "Accounts",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "Accounts" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountsUrl),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountsUrl",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.OrganizationalUnitIds),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" +
                                "." +
                                "OrganizationalUnitIds",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "OrganizationalUnitIds" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountFilterType),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountFilterType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.Regions, {
            onEmpty: () => [Fx.Tuple.make("Regions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "Regions" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ParameterOverrides),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ParameterOverrides", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationPreferences),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionConcurrencyType),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "RegionConcurrencyType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionOrder),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "OperationPreferences" + "." + "RegionOrder",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "OperationPreferences" +
                                  "." +
                                  "RegionOrder" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.FailureToleranceCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureToleranceCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.FailureTolerancePercentage,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureTolerancePercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "MaxConcurrentCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentPercentage),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "MaxConcurrentPercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.ConcurrencyMode),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "ConcurrencyMode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateStackInstancesInput,
  output: awsQueryOutput(
    "CreateStackInstances",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateStackInstancesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateStackInstancesOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.LimitExceededException,
    cloudFormationErrors.OperationIdAlreadyExistsException,
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackSetNotFoundException,
    cloudFormationErrors.StaleRequestException,
  ],
} as const;

const createStackRefactorOperation = {
  name: "CreateStackRefactor",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateStackRefactorInput,
      "CreateStackRefactor",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.EnableStackCreation),
              (_field) => [
                Fx.Tuple.make("EnableStackCreation", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceMappings),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceMappings", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              "ResourceMappings" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Source" +
                                "." +
                                "StackName",
                              String(_item1.Source.StackName),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              "ResourceMappings" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Source" +
                                "." +
                                "LogicalResourceId",
                              String(_item1.Source.LogicalResourceId),
                            ),
                          ],
                        ]),
                        Fx.Array.flatten([
                          [
                            Fx.Tuple.make(
                              "ResourceMappings" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Destination" +
                                "." +
                                "StackName",
                              String(_item1.Destination.StackName),
                            ),
                          ],
                          [
                            Fx.Tuple.make(
                              "ResourceMappings" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Destination" +
                                "." +
                                "LogicalResourceId",
                              String(_item1.Destination.LogicalResourceId),
                            ),
                          ],
                        ]),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.StackDefinitions, {
            onEmpty: () => [Fx.Tuple.make("StackDefinitions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.StackName),
                      (_field) => [
                        Fx.Tuple.make(
                          "StackDefinitions" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "StackName",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TemplateBody),
                      (_field) => [
                        Fx.Tuple.make(
                          "StackDefinitions" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "TemplateBody",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_item1.TemplateURL),
                      (_field) => [
                        Fx.Tuple.make(
                          "StackDefinitions" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "TemplateURL",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
              ),
          }),
        ]),
    ),
  },
  input: CreateStackRefactorInput,
  output: awsQueryOutput("CreateStackRefactor", CreateStackRefactorOutput),
  errors: [],
} as const;

const createStackSetOperation = {
  name: "CreateStackSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["ClientRequestToken"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      CreateStackSetInput,
      "CreateStackSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackId),
              (_field) => [Fx.Tuple.make("StackId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Parameters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Parameters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Capabilities),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Capabilities", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Capabilities" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AdministrationRoleARN),
              (_field) => [
                Fx.Tuple.make("AdministrationRoleARN", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ExecutionRoleName),
              (_field) => [Fx.Tuple.make("ExecutionRoleName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PermissionModel),
              (_field) => [Fx.Tuple.make("PermissionModel", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AutoDeployment),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Enabled),
                      (_field) => [
                        Fx.Tuple.make(
                          "AutoDeployment" + "." + "Enabled",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.RetainStacksOnAccountRemoval,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "AutoDeployment" +
                            "." +
                            "RetainStacksOnAccountRemoval",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DependsOn),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "AutoDeployment" + "." + "DependsOn",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "AutoDeployment" +
                                  "." +
                                  "DependsOn" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ManagedExecution),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Active),
                      (_field) => [
                        Fx.Tuple.make(
                          "ManagedExecution" + "." + "Active",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: CreateStackSetInput,
  output: awsQueryOutput(
    "CreateStackSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(CreateStackSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      CreateStackSetOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CreatedButModifiedException,
    cloudFormationErrors.LimitExceededException,
    cloudFormationErrors.NameAlreadyExistsException,
  ],
} as const;

const deactivateOrganizationsAccessOperation = {
  name: "DeactivateOrganizationsAccess",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeactivateOrganizationsAccessInput,
      "DeactivateOrganizationsAccess",
      "2010-05-15",
      (_value) => Fx.Array.flatten([]),
    ),
  },
  input: DeactivateOrganizationsAccessInput,
  output: awsQueryOutput(
    "DeactivateOrganizationsAccess",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeactivateOrganizationsAccessOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeactivateOrganizationsAccessOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationNotFoundException,
  ],
} as const;

const deactivateTypeOperation = {
  name: "DeactivateType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeactivateTypeInput,
      "DeactivateType",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
              Fx.Tuple.make("Arn", String(_field)),
            ]),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeactivateTypeInput,
  output: awsQueryOutput(
    "DeactivateType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeactivateTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeactivateTypeOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const deleteChangeSetOperation = {
  name: "DeleteChangeSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteChangeSetInput,
      "DeleteChangeSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ChangeSetName", String(_value.ChangeSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeleteChangeSetInput,
  output: awsQueryOutput(
    "DeleteChangeSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteChangeSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteChangeSetOutput,
    ]),
  ),
  errors: [cloudFormationErrors.InvalidChangeSetStatusException],
} as const;

const deleteGeneratedTemplateOperation = {
  name: "DeleteGeneratedTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteGeneratedTemplateInput,
      "DeleteGeneratedTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "GeneratedTemplateName",
              String(_value.GeneratedTemplateName),
            ),
          ],
        ]),
    ),
  },
  input: DeleteGeneratedTemplateInput,
  output: awsQueryEmptyOutput("DeleteGeneratedTemplate"),
  errors: [
    cloudFormationErrors.ConcurrentResourcesLimitExceededException,
    cloudFormationErrors.GeneratedTemplateNotFoundException,
  ],
} as const;

const deleteStackOperation = {
  name: "DeleteStack",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteStackInput,
      "DeleteStack",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RetainResources),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("RetainResources", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "RetainResources" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RoleARN),
              (_field) => [Fx.Tuple.make("RoleARN", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeletionMode),
              (_field) => [Fx.Tuple.make("DeletionMode", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentConfig),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DisableRollback),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "DisableRollback",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeleteStackInput,
  output: awsQueryEmptyOutput("DeleteStack"),
  errors: [cloudFormationErrors.TokenAlreadyExistsException],
} as const;

const deleteStackInstancesOperation = {
  name: "DeleteStackInstances",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["OperationId"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteStackInstancesInput,
      "DeleteStackInstances",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Accounts),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Accounts", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Accounts" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentTargets),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Accounts),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" + "." + "Accounts",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "Accounts" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountsUrl),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountsUrl",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.OrganizationalUnitIds),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" +
                                "." +
                                "OrganizationalUnitIds",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "OrganizationalUnitIds" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountFilterType),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountFilterType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.Regions, {
            onEmpty: () => [Fx.Tuple.make("Regions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "Regions" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationPreferences),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionConcurrencyType),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "RegionConcurrencyType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionOrder),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "OperationPreferences" + "." + "RegionOrder",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "OperationPreferences" +
                                  "." +
                                  "RegionOrder" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.FailureToleranceCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureToleranceCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.FailureTolerancePercentage,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureTolerancePercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "MaxConcurrentCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentPercentage),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "MaxConcurrentPercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.ConcurrencyMode),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "ConcurrencyMode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("RetainStacks", String(_value.RetainStacks))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeleteStackInstancesInput,
  output: awsQueryOutput(
    "DeleteStackInstances",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteStackInstancesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteStackInstancesOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationIdAlreadyExistsException,
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackSetNotFoundException,
    cloudFormationErrors.StaleRequestException,
  ],
} as const;

const deleteStackSetOperation = {
  name: "DeleteStackSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeleteStackSetInput,
      "DeleteStackSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeleteStackSetInput,
  output: awsQueryOutput(
    "DeleteStackSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeleteStackSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeleteStackSetOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackSetNotEmptyException,
  ],
} as const;

const deregisterTypeOperation = {
  name: "DeregisterType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DeregisterTypeInput,
      "DeregisterType",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
              Fx.Tuple.make("Arn", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.VersionId),
              (_field) => [Fx.Tuple.make("VersionId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DeregisterTypeInput,
  output: awsQueryOutput(
    "DeregisterType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DeregisterTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DeregisterTypeOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const describeAccountLimitsOperation = {
  name: "DescribeAccountLimits",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "AccountLimits",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeAccountLimitsInput,
      "DescribeAccountLimits",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeAccountLimitsInput,
  output: awsQueryOutput(
    "DescribeAccountLimits",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeAccountLimitsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeAccountLimitsOutput.mapFields(
        Fx.Struct.evolve({
          AccountLimits: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Value: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeChangeSetOperation = {
  name: "DescribeChangeSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Changes",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeChangeSetInput,
      "DescribeChangeSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ChangeSetName", String(_value.ChangeSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.IncludePropertyValues),
              (_field) => [
                Fx.Tuple.make("IncludePropertyValues", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeChangeSetInput,
  output: awsQueryOutput(
    "DescribeChangeSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeChangeSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeChangeSetOutput.mapFields(
        Fx.Struct.evolve({
          Parameters: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          UsePreviousValue: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          NotificationARNs: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          RollbackConfiguration: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    RollbackTriggers: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    MonitoringTimeInMinutes: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
          Capabilities: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Tags: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Changes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          HookInvocationCount: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          ResourceChange: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    Scope: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              field.schema.value,
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                    ResourceDriftIgnoredAttributes: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(
                                                      field.schema.value,
                                                    ),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.value,
                                              ]),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                    Details: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(
                                                      field.schema.value,
                                                    ),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.value.mapFields(
                                                  Fx.Struct.evolve({
                                                    Target: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Literal(
                                                            "",
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode:
                                                                    () => ({}),
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          field.schema.mapFields(
                                                            Fx.Struct.evolve({
                                                              Drift: (field) =>
                                                                Schema.optionalKey(
                                                                  Schema.Union([
                                                                    Schema.Literal(
                                                                      "",
                                                                    ).pipe(
                                                                      Schema.decodeTo(
                                                                        Schema.toType(
                                                                          field.schema,
                                                                        ),
                                                                        Fx.SchemaTransformation.transform(
                                                                          {
                                                                            decode:
                                                                              () => ({}),
                                                                            encode:
                                                                              () =>
                                                                                "",
                                                                          },
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    field.schema,
                                                                  ]),
                                                                ),
                                                            }),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                    ModuleInfo: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema,
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IncludeNestedStacks: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          ImportExistingResources: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          DeploymentConfig: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    DisableRollback: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.ChangeSetNotFoundException],
} as const;

const describeChangeSetHooksOperation = {
  name: "DescribeChangeSetHooks",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeChangeSetHooksInput,
      "DescribeChangeSetHooks",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ChangeSetName", String(_value.ChangeSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LogicalResourceId),
              (_field) => [Fx.Tuple.make("LogicalResourceId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeChangeSetHooksInput,
  output: awsQueryOutput(
    "DescribeChangeSetHooks",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeChangeSetHooksOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeChangeSetHooksOutput.mapFields(
        Fx.Struct.evolve({
          Hooks: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          TargetDetails: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    ResourceTargetDetails: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema,
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.ChangeSetNotFoundException],
} as const;

const describeEventsOperation = {
  name: "DescribeEvents",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "OperationEvents",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeEventsInput,
      "DescribeEvents",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ChangeSetName),
              (_field) => [Fx.Tuple.make("ChangeSetName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Filters), (_field) =>
              Fx.Array.flatten([
                Fx.Option.getOrElse(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(_field.FailedEvents),
                    (_field) => [
                      Fx.Tuple.make(
                        "Filters" + "." + "FailedEvents",
                        String(_field),
                      ),
                    ],
                  ),
                  Fx.Array.empty,
                ),
              ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeEventsInput,
  output: awsQueryOutput(
    "DescribeEvents",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeEventsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeEventsOutput.mapFields(
        Fx.Struct.evolve({
          OperationEvents: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeGeneratedTemplateOperation = {
  name: "DescribeGeneratedTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeGeneratedTemplateInput,
      "DescribeGeneratedTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "GeneratedTemplateName",
              String(_value.GeneratedTemplateName),
            ),
          ],
        ]),
    ),
  },
  input: DescribeGeneratedTemplateInput,
  output: awsQueryOutput(
    "DescribeGeneratedTemplate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeGeneratedTemplateOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeGeneratedTemplateOutput.mapFields(
        Fx.Struct.evolve({
          Resources: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          ResourceIdentifier: (field) =>
                            Schema.optionalKey(
                              Schema.Struct({
                                entry: Schema.ArrayEnsure(
                                  Schema.Struct({
                                    key: field.schema.key,
                                    value: field.schema.value,
                                  }),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: (rows) =>
                                        Fx.Record.fromEntries(
                                          Fx.Array.map(rows, (row) =>
                                            Fx.Tuple.make(row.key, row.value),
                                          ),
                                        ),
                                      encode: (value) =>
                                        Fx.Array.map(
                                          Fx.Record.toEntries(value),
                                          (pair) => ({
                                            key: pair[0],
                                            value: pair[1],
                                          }),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ entry: content }) => content,
                                    encode: (content) => ({
                                      entry: content,
                                    }),
                                  }),
                                ),
                              ),
                            ),
                          Warnings: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Properties: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema.value,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.value.mapFields(
                                                        Fx.Struct.evolve({
                                                          Required: (field) =>
                                                            Schema.optionalKey(
                                                              Schema.toCodecStringTree(
                                                                field.schema,
                                                              ),
                                                            ),
                                                        }),
                                                      ),
                                                    ]),
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Progress: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    ResourcesSucceeded: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    ResourcesFailed: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    ResourcesProcessing: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    ResourcesPending: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            ),
          TemplateConfiguration: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema,
              ]),
            ),
          TotalWarnings: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.GeneratedTemplateNotFoundException],
} as const;

const describeOrganizationsAccessOperation = {
  name: "DescribeOrganizationsAccess",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeOrganizationsAccessInput,
      "DescribeOrganizationsAccess",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeOrganizationsAccessInput,
  output: awsQueryOutput(
    "DescribeOrganizationsAccess",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeOrganizationsAccessOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeOrganizationsAccessOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationNotFoundException,
  ],
} as const;

const describePublisherOperation = {
  name: "DescribePublisher",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribePublisherInput,
      "DescribePublisher",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublisherId),
              (_field) => [Fx.Tuple.make("PublisherId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribePublisherInput,
  output: awsQueryOutput(
    "DescribePublisher",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribePublisherOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribePublisherOutput,
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const describeResourceScanOperation = {
  name: "DescribeResourceScan",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeResourceScanInput,
      "DescribeResourceScan",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceScanId", String(_value.ResourceScanId))],
        ]),
    ),
  },
  input: DescribeResourceScanInput,
  output: awsQueryOutput(
    "DescribeResourceScan",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeResourceScanOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeResourceScanOutput.mapFields(
        Fx.Struct.evolve({
          PercentageCompleted: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          ResourceTypes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          ResourcesScanned: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          ResourcesRead: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          ScanFilters: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Types: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.ResourceScanNotFoundException],
} as const;

const describeStackDriftDetectionStatusOperation = {
  name: "DescribeStackDriftDetectionStatus",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackDriftDetectionStatusInput,
      "DescribeStackDriftDetectionStatus",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "StackDriftDetectionId",
              String(_value.StackDriftDetectionId),
            ),
          ],
        ]),
    ),
  },
  input: DescribeStackDriftDetectionStatusInput,
  output: awsQueryOutput(
    "DescribeStackDriftDetectionStatus",
    DescribeStackDriftDetectionStatusOutput.mapFields(
      Fx.Struct.evolve({
        DriftedStackResourceCount: (field) =>
          Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
      }),
    ),
  ),
  errors: [],
} as const;

const describeStackEventsOperation = {
  name: "DescribeStackEvents",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "StackEvents",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeStackEventsInput,
      "DescribeStackEvents",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStackEventsInput,
  output: awsQueryOutput(
    "DescribeStackEvents",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackEventsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackEventsOutput.mapFields(
        Fx.Struct.evolve({
          StackEvents: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeStackInstanceOperation = {
  name: "DescribeStackInstance",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackInstanceInput,
      "DescribeStackInstance",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          [
            Fx.Tuple.make(
              "StackInstanceAccount",
              String(_value.StackInstanceAccount),
            ),
          ],
          [
            Fx.Tuple.make(
              "StackInstanceRegion",
              String(_value.StackInstanceRegion),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStackInstanceInput,
  output: awsQueryOutput(
    "DescribeStackInstance",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackInstanceOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackInstanceOutput.mapFields(
        Fx.Struct.evolve({
          StackInstance: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    ParameterOverrides: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema.value),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.value.mapFields(
                                  Fx.Struct.evolve({
                                    UsePreviousValue: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    StackInstanceStatus: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.StackInstanceNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
  ],
} as const;

const describeStackRefactorOperation = {
  name: "DescribeStackRefactor",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackRefactorInput,
      "DescribeStackRefactor",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackRefactorId", String(_value.StackRefactorId))],
        ]),
    ),
  },
  input: DescribeStackRefactorInput,
  output: awsQueryOutput(
    "DescribeStackRefactor",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackRefactorOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackRefactorOutput.mapFields(
        Fx.Struct.evolve({
          StackIds: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.StackRefactorNotFoundException],
} as const;

const describeStackResourceOperation = {
  name: "DescribeStackResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackResourceInput,
      "DescribeStackResource",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          [
            Fx.Tuple.make(
              "LogicalResourceId",
              String(_value.LogicalResourceId),
            ),
          ],
        ]),
    ),
  },
  input: DescribeStackResourceInput,
  output: awsQueryOutput(
    "DescribeStackResource",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackResourceOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackResourceOutput.mapFields(
        Fx.Struct.evolve({
          StackResourceDetail: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  ModuleInfo: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                }),
              ),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeStackResourceDriftsOperation = {
  name: "DescribeStackResourceDrifts",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeStackResourceDriftsInput,
      "DescribeStackResourceDrifts",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackResourceDriftStatusFilters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("StackResourceDriftStatusFilters", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "StackResourceDriftStatusFilters" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStackResourceDriftsInput,
  output: awsQueryOutput(
    "DescribeStackResourceDrifts",
    DescribeStackResourceDriftsOutput.mapFields(
      Fx.Struct.evolve({
        StackResourceDrifts: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                field.value.mapFields(
                  Fx.Struct.evolve({
                    PhysicalResourceIdContext: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    PropertyDifferences: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    ModuleInfo: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                  }),
                ),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
      }),
    ),
  ),
  errors: [],
} as const;

const describeStackResourcesOperation = {
  name: "DescribeStackResources",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackResourcesInput,
      "DescribeStackResources",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LogicalResourceId),
              (_field) => [Fx.Tuple.make("LogicalResourceId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PhysicalResourceId),
              (_field) => [Fx.Tuple.make("PhysicalResourceId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStackResourcesInput,
  output: awsQueryOutput(
    "DescribeStackResources",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackResourcesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackResourcesOutput.mapFields(
        Fx.Struct.evolve({
          StackResources: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        ModuleInfo: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema,
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeStackSetOperation = {
  name: "DescribeStackSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackSetInput,
      "DescribeStackSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStackSetInput,
  output: awsQueryOutput(
    "DescribeStackSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackSetOutput.mapFields(
        Fx.Struct.evolve({
          StackSet: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    Parameters: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema.value),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.value.mapFields(
                                  Fx.Struct.evolve({
                                    UsePreviousValue: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    Capabilities: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    Tags: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    StackSetDriftDetectionDetails: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              TotalStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              DriftedStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              InSyncStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              InProgressStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              FailedStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    AutoDeployment: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Enabled: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              RetainStacksOnAccountRemoval: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              DependsOn: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      member: Schema.ArrayEnsure(
                                        field.schema.value,
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ member: content }) =>
                                            content,
                                          encode: (content) => ({
                                            member: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    OrganizationalUnitIds: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    ManagedExecution: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Active: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    Regions: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.StackSetNotFoundException],
} as const;

const describeStackSetOperationOperation = {
  name: "DescribeStackSetOperation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeStackSetOperationInput,
      "DescribeStackSetOperation",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          [Fx.Tuple.make("OperationId", String(_value.OperationId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStackSetOperationInput,
  output: awsQueryOutput(
    "DescribeStackSetOperation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStackSetOperationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStackSetOperationOutput.mapFields(
        Fx.Struct.evolve({
          StackSetOperation: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    OperationPreferences: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              RegionOrder: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      member: Schema.ArrayEnsure(
                                        field.schema.value,
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ member: content }) =>
                                            content,
                                          encode: (content) => ({
                                            member: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ),
                              FailureToleranceCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              FailureTolerancePercentage: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              MaxConcurrentCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              MaxConcurrentPercentage: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    RetainStacks: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    DeploymentTargets: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Accounts: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      member: Schema.ArrayEnsure(
                                        field.schema.value,
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ member: content }) =>
                                            content,
                                          encode: (content) => ({
                                            member: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ),
                              OrganizationalUnitIds: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      member: Schema.ArrayEnsure(
                                        field.schema.value,
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ member: content }) =>
                                            content,
                                          encode: (content) => ({
                                            member: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    StackSetDriftDetectionDetails: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              TotalStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              DriftedStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              InSyncStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              InProgressStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              FailedStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    StatusDetails: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              FailedStackInstancesCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                            }),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.OperationNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
  ],
} as const;

const describeStacksOperation = {
  name: "DescribeStacks",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Stacks",
  },
  requestFields: {
    payload: awsQueryForm(
      DescribeStacksInput,
      "DescribeStacks",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeStacksInput,
  output: awsQueryOutput(
    "DescribeStacks",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeStacksOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeStacksOutput.mapFields(
        Fx.Struct.evolve({
          Stacks: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        Parameters: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value.mapFields(
                                      Fx.Struct.evolve({
                                        UsePreviousValue: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        RollbackConfiguration: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  RollbackTriggers: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          member: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ member: content }) =>
                                                content,
                                              encode: (content) => ({
                                                member: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MonitoringTimeInMinutes: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        DisableRollback: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        DeploymentConfig: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  DisableRollback: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        NotificationARNs: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        TimeoutInMinutes: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        Capabilities: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        Outputs: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value,
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        Tags: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        EnableTerminationProtection: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        RetainExceptOnCreate: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        LastOperations: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value,
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const describeTypeOperation = {
  name: "DescribeType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeTypeInput,
      "DescribeType",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
              Fx.Tuple.make("Arn", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.VersionId),
              (_field) => [Fx.Tuple.make("VersionId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublisherId),
              (_field) => [Fx.Tuple.make("PublisherId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublicVersionNumber),
              (_field) => [
                Fx.Tuple.make("PublicVersionNumber", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DescribeTypeInput,
  output: awsQueryOutput(
    "DescribeType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTypeOutput.mapFields(
        Fx.Struct.evolve({
          IsDefaultVersion: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          RequiredActivatedTypes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          SupportedMajorVersions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    Schema.toCodecStringTree(
                                      field.schema.value,
                                    ),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          IsActivated: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          AutoUpdate: (field) =>
            Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const describeTypeRegistrationOperation = {
  name: "DescribeTypeRegistration",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DescribeTypeRegistrationInput,
      "DescribeTypeRegistration",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "RegistrationToken",
              String(_value.RegistrationToken),
            ),
          ],
        ]),
    ),
  },
  input: DescribeTypeRegistrationInput,
  output: awsQueryOutput(
    "DescribeTypeRegistration",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DescribeTypeRegistrationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DescribeTypeRegistrationOutput,
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const detectStackDriftOperation = {
  name: "DetectStackDrift",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetectStackDriftInput,
      "DetectStackDrift",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LogicalResourceIds),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("LogicalResourceIds", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "LogicalResourceIds" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DetectStackDriftInput,
  output: awsQueryOutput("DetectStackDrift", DetectStackDriftOutput),
  errors: [],
} as const;

const detectStackResourceDriftOperation = {
  name: "DetectStackResourceDrift",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetectStackResourceDriftInput,
      "DetectStackResourceDrift",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          [
            Fx.Tuple.make(
              "LogicalResourceId",
              String(_value.LogicalResourceId),
            ),
          ],
        ]),
    ),
  },
  input: DetectStackResourceDriftInput,
  output: awsQueryOutput(
    "DetectStackResourceDrift",
    DetectStackResourceDriftOutput.mapFields(
      Fx.Struct.evolve({
        StackResourceDrift: (field) =>
          field.mapFields(
            Fx.Struct.evolve({
              PhysicalResourceIdContext: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              PropertyDifferences: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      member: Schema.ArrayEnsure(field.schema.value),
                    }).pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: ({ member: content }) => content,
                          encode: (content) => ({
                            member: content,
                          }),
                        }),
                      ),
                    ),
                    Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                      Schema.decodeTo(
                        Schema.Tuple([]),
                        Fx.SchemaTransformation.transform({
                          decode: () => [] as const,
                          encode: () => "",
                        }),
                      ),
                    ),
                  ]),
                ),
              ModuleInfo: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
            }),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const detectStackSetDriftOperation = {
  name: "DetectStackSetDrift",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["OperationId"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      DetectStackSetDriftInput,
      "DetectStackSetDrift",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationPreferences),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionConcurrencyType),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "RegionConcurrencyType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionOrder),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "OperationPreferences" + "." + "RegionOrder",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "OperationPreferences" +
                                  "." +
                                  "RegionOrder" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.FailureToleranceCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureToleranceCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.FailureTolerancePercentage,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureTolerancePercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "MaxConcurrentCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentPercentage),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "MaxConcurrentPercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.ConcurrencyMode),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "ConcurrencyMode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: DetectStackSetDriftInput,
  output: awsQueryOutput(
    "DetectStackSetDrift",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(DetectStackSetDriftOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      DetectStackSetDriftOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackSetNotFoundException,
  ],
} as const;

const estimateTemplateCostOperation = {
  name: "EstimateTemplateCost",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      EstimateTemplateCostInput,
      "EstimateTemplateCost",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Parameters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Parameters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: EstimateTemplateCostInput,
  output: awsQueryOutput(
    "EstimateTemplateCost",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(EstimateTemplateCostOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      EstimateTemplateCostOutput,
    ]),
  ),
  errors: [],
} as const;

const executeChangeSetOperation = {
  name: "ExecuteChangeSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ExecuteChangeSetInput,
      "ExecuteChangeSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ChangeSetName", String(_value.ChangeSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DisableRollback),
              (_field) => [Fx.Tuple.make("DisableRollback", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RetainExceptOnCreate),
              (_field) => [
                Fx.Tuple.make("RetainExceptOnCreate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ExecuteChangeSetInput,
  output: awsQueryOutput(
    "ExecuteChangeSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ExecuteChangeSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ExecuteChangeSetOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.ChangeSetNotFoundException,
    cloudFormationErrors.InsufficientCapabilitiesException,
    cloudFormationErrors.InvalidChangeSetStatusException,
    cloudFormationErrors.TokenAlreadyExistsException,
  ],
} as const;

const executeStackRefactorOperation = {
  name: "ExecuteStackRefactor",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ExecuteStackRefactorInput,
      "ExecuteStackRefactor",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackRefactorId", String(_value.StackRefactorId))],
        ]),
    ),
  },
  input: ExecuteStackRefactorInput,
  output: awsQueryEmptyOutput("ExecuteStackRefactor"),
  errors: [],
} as const;

const getGeneratedTemplateOperation = {
  name: "GetGeneratedTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetGeneratedTemplateInput,
      "GetGeneratedTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Format),
              (_field) => [Fx.Tuple.make("Format", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "GeneratedTemplateName",
              String(_value.GeneratedTemplateName),
            ),
          ],
        ]),
    ),
  },
  input: GetGeneratedTemplateInput,
  output: awsQueryOutput(
    "GetGeneratedTemplate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetGeneratedTemplateOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetGeneratedTemplateOutput,
    ]),
  ),
  errors: [cloudFormationErrors.GeneratedTemplateNotFoundException],
} as const;

const getHookResultOperation = {
  name: "GetHookResult",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetHookResultInput,
      "GetHookResult",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.HookResultId),
              (_field) => [Fx.Tuple.make("HookResultId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetHookResultInput,
  output: awsQueryOutput(
    "GetHookResult",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetHookResultOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetHookResultOutput.mapFields(
        Fx.Struct.evolve({
          Annotations: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.HookResultNotFoundException],
} as const;

const getStackPolicyOperation = {
  name: "GetStackPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetStackPolicyInput,
      "GetStackPolicy",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
        ]),
    ),
  },
  input: GetStackPolicyInput,
  output: awsQueryOutput(
    "GetStackPolicy",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetStackPolicyOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetStackPolicyOutput,
    ]),
  ),
  errors: [],
} as const;

const getTemplateOperation = {
  name: "GetTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetTemplateInput,
      "GetTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ChangeSetName),
              (_field) => [Fx.Tuple.make("ChangeSetName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateStage),
              (_field) => [Fx.Tuple.make("TemplateStage", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetTemplateInput,
  output: awsQueryOutput(
    "GetTemplate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetTemplateOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetTemplateOutput.mapFields(
        Fx.Struct.evolve({
          StagesAvailable: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.ChangeSetNotFoundException],
} as const;

const getTemplateSummaryOperation = {
  name: "GetTemplateSummary",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      GetTemplateSummaryInput,
      "GetTemplateSummary",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackName),
              (_field) => [Fx.Tuple.make("StackName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackSetName),
              (_field) => [Fx.Tuple.make("StackSetName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateSummaryConfig),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.TreatUnrecognizedResourceTypesAsWarnings,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "TemplateSummaryConfig" +
                            "." +
                            "TreatUnrecognizedResourceTypesAsWarnings",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: GetTemplateSummaryInput,
  output: awsQueryOutput(
    "GetTemplateSummary",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(GetTemplateSummaryOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      GetTemplateSummaryOutput.mapFields(
        Fx.Struct.evolve({
          Parameters: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NoEcho: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          ParameterConstraints: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    AllowedValues: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              field.schema.value,
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Capabilities: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          ResourceTypes: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          DeclaredTransforms: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          ResourceIdentifierSummaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          LogicalResourceIds: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          ResourceIdentifiers: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Warnings: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    UnrecognizedResourceTypes: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            member: Schema.ArrayEnsure(field.schema.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ member: content }) => content,
                                encode: (content) => ({
                                  member: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                  }),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.StackSetNotFoundException],
} as const;

const importStacksToStackSetOperation = {
  name: "ImportStacksToStackSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["OperationId"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ImportStacksToStackSetInput,
      "ImportStacksToStackSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackIds),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("StackIds", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "StackIds" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackIdsUrl),
              (_field) => [Fx.Tuple.make("StackIdsUrl", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OrganizationalUnitIds),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("OrganizationalUnitIds", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "OrganizationalUnitIds" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationPreferences),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionConcurrencyType),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "RegionConcurrencyType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionOrder),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "OperationPreferences" + "." + "RegionOrder",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "OperationPreferences" +
                                  "." +
                                  "RegionOrder" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.FailureToleranceCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureToleranceCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.FailureTolerancePercentage,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureTolerancePercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "MaxConcurrentCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentPercentage),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "MaxConcurrentPercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.ConcurrencyMode),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "ConcurrencyMode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ImportStacksToStackSetInput,
  output: awsQueryOutput(
    "ImportStacksToStackSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ImportStacksToStackSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ImportStacksToStackSetOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.LimitExceededException,
    cloudFormationErrors.OperationIdAlreadyExistsException,
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
    cloudFormationErrors.StaleRequestException,
  ],
} as const;

const listChangeSetsOperation = {
  name: "ListChangeSets",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Summaries",
  },
  requestFields: {
    payload: awsQueryForm(
      ListChangeSetsInput,
      "ListChangeSets",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListChangeSetsInput,
  output: awsQueryOutput(
    "ListChangeSets",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListChangeSetsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListChangeSetsOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IncludeNestedStacks: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          ImportExistingResources: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listExportsOperation = {
  name: "ListExports",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Exports",
  },
  requestFields: {
    payload: awsQueryForm(
      ListExportsInput,
      "ListExports",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListExportsInput,
  output: awsQueryOutput(
    "ListExports",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListExportsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListExportsOutput.mapFields(
        Fx.Struct.evolve({
          Exports: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listGeneratedTemplatesOperation = {
  name: "ListGeneratedTemplates",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Summaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListGeneratedTemplatesInput,
      "ListGeneratedTemplates",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListGeneratedTemplatesInput,
  output: awsQueryOutput(
    "ListGeneratedTemplates",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListGeneratedTemplatesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListGeneratedTemplatesOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NumberOfResources: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listHookResultsOperation = {
  name: "ListHookResults",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListHookResultsInput,
      "ListHookResults",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TargetType),
              (_field) => [Fx.Tuple.make("TargetType", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TargetId),
              (_field) => [Fx.Tuple.make("TargetId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeArn),
              (_field) => [Fx.Tuple.make("TypeArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Status),
              (_field) => [Fx.Tuple.make("Status", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListHookResultsInput,
  output: awsQueryOutput(
    "ListHookResults",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListHookResultsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListHookResultsOutput.mapFields(
        Fx.Struct.evolve({
          HookResults: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.HookResultNotFoundException],
} as const;

const listImportsOperation = {
  name: "ListImports",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Imports",
  },
  requestFields: {
    payload: awsQueryForm(
      ListImportsInput,
      "ListImports",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ExportName", String(_value.ExportName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListImportsInput,
  output: awsQueryOutput(
    "ListImports",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListImportsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListImportsOutput.mapFields(
        Fx.Struct.evolve({
          Imports: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listResourceScanRelatedResourcesOperation = {
  name: "ListResourceScanRelatedResources",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "RelatedResources",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListResourceScanRelatedResourcesInput,
      "ListResourceScanRelatedResources",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceScanId", String(_value.ResourceScanId))],
          Fx.Array.match(_value.Resources, {
            onEmpty: () => [Fx.Tuple.make("Resources", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "Resources" +
                        "." +
                        "member" +
                        "." +
                        (index1 + 1) +
                        "." +
                        "ResourceType",
                      String(_item1.ResourceType),
                    ),
                  ],
                  Fx.Array.flatMap(
                    Fx.Record.toEntries(_item1.ResourceIdentifier),
                    (entry3, index3) =>
                      Fx.Array.prepend(
                        [
                          Fx.Tuple.make(
                            "Resources" +
                              "." +
                              "member" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "ResourceIdentifier" +
                              "." +
                              "entry" +
                              "." +
                              (index3 + 1) +
                              "." +
                              "value",
                            String(entry3[1]),
                          ),
                        ],
                        Fx.Tuple.make(
                          "Resources" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "ResourceIdentifier" +
                            "." +
                            "entry" +
                            "." +
                            (index3 + 1) +
                            "." +
                            "key",
                          entry3[0],
                        ),
                      ),
                  ),
                ]),
              ),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListResourceScanRelatedResourcesInput,
  output: awsQueryOutput(
    "ListResourceScanRelatedResources",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListResourceScanRelatedResourcesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListResourceScanRelatedResourcesOutput.mapFields(
        Fx.Struct.evolve({
          RelatedResources: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          ResourceIdentifier: (field) =>
                            Schema.optionalKey(
                              Schema.Struct({
                                entry: Schema.ArrayEnsure(
                                  Schema.Struct({
                                    key: field.schema.key,
                                    value: field.schema.value,
                                  }),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: (rows) =>
                                        Fx.Record.fromEntries(
                                          Fx.Array.map(rows, (row) =>
                                            Fx.Tuple.make(row.key, row.value),
                                          ),
                                        ),
                                      encode: (value) =>
                                        Fx.Array.map(
                                          Fx.Record.toEntries(value),
                                          (pair) => ({
                                            key: pair[0],
                                            value: pair[1],
                                          }),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ entry: content }) => content,
                                    encode: (content) => ({
                                      entry: content,
                                    }),
                                  }),
                                ),
                              ),
                            ),
                          ManagedByStack: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.ResourceScanInProgressException,
    cloudFormationErrors.ResourceScanNotFoundException,
  ],
} as const;

const listResourceScanResourcesOperation = {
  name: "ListResourceScanResources",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Resources",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListResourceScanResourcesInput,
      "ListResourceScanResources",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("ResourceScanId", String(_value.ResourceScanId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceIdentifier),
              (_field) => [Fx.Tuple.make("ResourceIdentifier", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceTypePrefix),
              (_field) => [Fx.Tuple.make("ResourceTypePrefix", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TagKey),
              (_field) => [Fx.Tuple.make("TagKey", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TagValue),
              (_field) => [Fx.Tuple.make("TagValue", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListResourceScanResourcesInput,
  output: awsQueryOutput(
    "ListResourceScanResources",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListResourceScanResourcesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListResourceScanResourcesOutput.mapFields(
        Fx.Struct.evolve({
          Resources: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          ResourceIdentifier: (field) =>
                            Schema.optionalKey(
                              Schema.Struct({
                                entry: Schema.ArrayEnsure(
                                  Schema.Struct({
                                    key: field.schema.key,
                                    value: field.schema.value,
                                  }),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: (rows) =>
                                        Fx.Record.fromEntries(
                                          Fx.Array.map(rows, (row) =>
                                            Fx.Tuple.make(row.key, row.value),
                                          ),
                                        ),
                                      encode: (value) =>
                                        Fx.Array.map(
                                          Fx.Record.toEntries(value),
                                          (pair) => ({
                                            key: pair[0],
                                            value: pair[1],
                                          }),
                                        ),
                                    }),
                                  ),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ entry: content }) => content,
                                    encode: (content) => ({
                                      entry: content,
                                    }),
                                  }),
                                ),
                              ),
                            ),
                          ManagedByStack: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.ResourceScanInProgressException,
    cloudFormationErrors.ResourceScanNotFoundException,
  ],
} as const;

const listResourceScansOperation = {
  name: "ListResourceScans",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ResourceScanSummaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListResourceScansInput,
      "ListResourceScans",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ScanTypeFilter),
              (_field) => [Fx.Tuple.make("ScanTypeFilter", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListResourceScansInput,
  output: awsQueryOutput(
    "ListResourceScans",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListResourceScansOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListResourceScansOutput.mapFields(
        Fx.Struct.evolve({
          ResourceScanSummaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          PercentageCompleted: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listStackInstanceResourceDriftsOperation = {
  name: "ListStackInstanceResourceDrifts",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListStackInstanceResourceDriftsInput,
      "ListStackInstanceResourceDrifts",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(
                _value.StackInstanceResourceDriftStatuses,
              ),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [
                    Fx.Tuple.make("StackInstanceResourceDriftStatuses", ""),
                  ],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "StackInstanceResourceDriftStatuses" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          [
            Fx.Tuple.make(
              "StackInstanceAccount",
              String(_value.StackInstanceAccount),
            ),
          ],
          [
            Fx.Tuple.make(
              "StackInstanceRegion",
              String(_value.StackInstanceRegion),
            ),
          ],
          [Fx.Tuple.make("OperationId", String(_value.OperationId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackInstanceResourceDriftsInput,
  output: awsQueryOutput(
    "ListStackInstanceResourceDrifts",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackInstanceResourceDriftsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackInstanceResourceDriftsOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        PhysicalResourceIdContext: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        PropertyDifferences: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.OperationNotFoundException,
    cloudFormationErrors.StackInstanceNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
  ],
} as const;

const listStackInstancesOperation = {
  name: "ListStackInstances",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Summaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackInstancesInput,
      "ListStackInstances",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Filters), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Filters", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Name),
                          (_field) => [
                            Fx.Tuple.make(
                              "Filters" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Name",
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Values),
                          (_field) => [
                            Fx.Tuple.make(
                              "Filters" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Values",
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackInstanceAccount),
              (_field) => [
                Fx.Tuple.make("StackInstanceAccount", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackInstanceRegion),
              (_field) => [
                Fx.Tuple.make("StackInstanceRegion", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackInstancesInput,
  output: awsQueryOutput(
    "ListStackInstances",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackInstancesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackInstancesOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          StackInstanceStatus: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.StackSetNotFoundException],
} as const;

const listStackRefactorActionsOperation = {
  name: "ListStackRefactorActions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "StackRefactorActions",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackRefactorActionsInput,
      "ListStackRefactorActions",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackRefactorId", String(_value.StackRefactorId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackRefactorActionsInput,
  output: awsQueryOutput(
    "ListStackRefactorActions",
    ListStackRefactorActionsOutput.mapFields(
      Fx.Struct.evolve({
        StackRefactorActions: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      TagResources: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                      UntagResources: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
      }),
    ),
  ),
  errors: [],
} as const;

const listStackRefactorsOperation = {
  name: "ListStackRefactors",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "StackRefactorSummaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackRefactorsInput,
      "ListStackRefactors",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ExecutionStatusFilter),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ExecutionStatusFilter", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ExecutionStatusFilter" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackRefactorsInput,
  output: awsQueryOutput(
    "ListStackRefactors",
    ListStackRefactorsOutput.mapFields(
      Fx.Struct.evolve({
        StackRefactorSummaries: (field) =>
          Schema.Union([
            Schema.Struct({
              member: Schema.ArrayEnsure(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.value),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.value,
                ]),
              ),
            }).pipe(
              Schema.decodeTo(
                Schema.toType(field),
                Fx.SchemaTransformation.transform({
                  decode: ({ member: content }) => content,
                  encode: (content) => ({
                    member: content,
                  }),
                }),
              ),
            ),
            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
              Schema.decodeTo(
                Schema.Tuple([]),
                Fx.SchemaTransformation.transform({
                  decode: () => [] as const,
                  encode: () => "",
                }),
              ),
            ),
          ]),
      }),
    ),
  ),
  errors: [],
} as const;

const listStackResourcesOperation = {
  name: "ListStackResources",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "StackResourceSummaries",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackResourcesInput,
      "ListStackResources",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackResourcesInput,
  output: awsQueryOutput(
    "ListStackResources",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackResourcesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackResourcesOutput.mapFields(
        Fx.Struct.evolve({
          StackResourceSummaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        ModuleInfo: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema,
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listStackSetAutoDeploymentTargetsOperation = {
  name: "ListStackSetAutoDeploymentTargets",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ListStackSetAutoDeploymentTargetsInput,
      "ListStackSetAutoDeploymentTargets",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackSetAutoDeploymentTargetsInput,
  output: awsQueryOutput(
    "ListStackSetAutoDeploymentTargets",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackSetAutoDeploymentTargetsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackSetAutoDeploymentTargetsOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Regions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  member: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ member: content }) => content,
                                      encode: (content) => ({
                                        member: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.StackSetNotFoundException],
} as const;

const listStackSetOperationResultsOperation = {
  name: "ListStackSetOperationResults",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Summaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackSetOperationResultsInput,
      "ListStackSetOperationResults",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          [Fx.Tuple.make("OperationId", String(_value.OperationId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Filters), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Filters", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Name),
                          (_field) => [
                            Fx.Tuple.make(
                              "Filters" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Name",
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                      Fx.Option.getOrElse(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_item1.Values),
                          (_field) => [
                            Fx.Tuple.make(
                              "Filters" +
                                "." +
                                "member" +
                                "." +
                                (index1 + 1) +
                                "." +
                                "Values",
                              String(_field),
                            ),
                          ],
                        ),
                        Fx.Array.empty,
                      ),
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackSetOperationResultsInput,
  output: awsQueryOutput(
    "ListStackSetOperationResults",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackSetOperationResultsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackSetOperationResultsOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          AccountGateResult: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [
    cloudFormationErrors.OperationNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
  ],
} as const;

const listStackSetOperationsOperation = {
  name: "ListStackSetOperations",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Summaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackSetOperationsInput,
      "ListStackSetOperations",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackSetOperationsInput,
  output: awsQueryOutput(
    "ListStackSetOperations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackSetOperationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackSetOperationsOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          StatusDetails: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    FailedStackInstancesCount: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          OperationPreferences: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    RegionOrder: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              field.schema.value,
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                    FailureToleranceCount: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    FailureTolerancePercentage: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    MaxConcurrentCount: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    MaxConcurrentPercentage: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.StackSetNotFoundException],
} as const;

const listStackSetsOperation = {
  name: "ListStackSets",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Summaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStackSetsInput,
      "ListStackSets",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Status),
              (_field) => [Fx.Tuple.make("Status", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStackSetsInput,
  output: awsQueryOutput(
    "ListStackSets",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStackSetsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStackSetsOutput.mapFields(
        Fx.Struct.evolve({
          Summaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          AutoDeployment: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    Enabled: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    RetainStacksOnAccountRemoval: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    DependsOn: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              field.schema.value,
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          ManagedExecution: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    Active: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listStacksOperation = {
  name: "ListStacks",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "StackSummaries",
  },
  requestFields: {
    payload: awsQueryForm(
      ListStacksInput,
      "ListStacks",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackStatusFilter),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("StackStatusFilter", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "StackStatusFilter" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListStacksInput,
  output: awsQueryOutput(
    "ListStacks",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListStacksOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListStacksOutput.mapFields(
        Fx.Struct.evolve({
          StackSummaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    field.schema.value.mapFields(
                      Fx.Struct.evolve({
                        LastOperations: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                member: Schema.ArrayEnsure(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema.value),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.value,
                                  ]),
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ member: content }) => content,
                                    encode: (content) => ({
                                      member: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

const listTypeRegistrationsOperation = {
  name: "ListTypeRegistrations",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListTypeRegistrationsInput,
      "ListTypeRegistrations",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeArn),
              (_field) => [Fx.Tuple.make("TypeArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RegistrationStatusFilter),
              (_field) => [
                Fx.Tuple.make("RegistrationStatusFilter", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListTypeRegistrationsInput,
  output: awsQueryOutput(
    "ListTypeRegistrations",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListTypeRegistrationsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListTypeRegistrationsOutput.mapFields(
        Fx.Struct.evolve({
          RegistrationTokenList: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const listTypeVersionsOperation = {
  name: "ListTypeVersions",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(
      ListTypeVersionsInput,
      "ListTypeVersions",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
              Fx.Tuple.make("Arn", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.MaxResults),
              (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NextToken),
              (_field) => [Fx.Tuple.make("NextToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeprecatedStatus),
              (_field) => [Fx.Tuple.make("DeprecatedStatus", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublisherId),
              (_field) => [Fx.Tuple.make("PublisherId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ListTypeVersionsInput,
  output: awsQueryOutput(
    "ListTypeVersions",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListTypeVersionsOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListTypeVersionsOutput.mapFields(
        Fx.Struct.evolve({
          TypeVersionSummaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsDefaultVersion: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const listTypesOperation = {
  name: "ListTypes",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "TypeSummaries",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: awsQueryForm(ListTypesInput, "ListTypes", "2010-05-15", (_value) =>
      Fx.Array.flatten([
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.Visibility),
            (_field) => [Fx.Tuple.make("Visibility", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.ProvisioningType),
            (_field) => [Fx.Tuple.make("ProvisioningType", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.DeprecatedStatus),
            (_field) => [Fx.Tuple.make("DeprecatedStatus", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
            Fx.Tuple.make("Type", String(_field)),
          ]),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Filters), (_field) =>
            Fx.Array.flatten([
              Fx.Option.getOrElse(
                Fx.Option.map(
                  Fx.Option.fromUndefinedOr(_field.Category),
                  (_field) => [
                    Fx.Tuple.make("Filters" + "." + "Category", String(_field)),
                  ],
                ),
                Fx.Array.empty,
              ),
              Fx.Option.getOrElse(
                Fx.Option.map(
                  Fx.Option.fromUndefinedOr(_field.PublisherId),
                  (_field) => [
                    Fx.Tuple.make(
                      "Filters" + "." + "PublisherId",
                      String(_field),
                    ),
                  ],
                ),
                Fx.Array.empty,
              ),
              Fx.Option.getOrElse(
                Fx.Option.map(
                  Fx.Option.fromUndefinedOr(_field.TypeNamePrefix),
                  (_field) => [
                    Fx.Tuple.make(
                      "Filters" + "." + "TypeNamePrefix",
                      String(_field),
                    ),
                  ],
                ),
                Fx.Array.empty,
              ),
            ]),
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.MaxResults),
            (_field) => [Fx.Tuple.make("MaxResults", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.NextToken),
            (_field) => [Fx.Tuple.make("NextToken", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: ListTypesInput,
  output: awsQueryOutput(
    "ListTypes",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ListTypesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ListTypesOutput.mapFields(
        Fx.Struct.evolve({
          TypeSummaries: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          IsActivated: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const publishTypeOperation = {
  name: "PublishType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      PublishTypeInput,
      "PublishType",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
              Fx.Tuple.make("Arn", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PublicVersionNumber),
              (_field) => [
                Fx.Tuple.make("PublicVersionNumber", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: PublishTypeInput,
  output: awsQueryOutput(
    "PublishType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(PublishTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      PublishTypeOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const recordHandlerProgressOperation = {
  name: "RecordHandlerProgress",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RecordHandlerProgressInput,
      "RecordHandlerProgress",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("BearerToken", String(_value.BearerToken))],
          [Fx.Tuple.make("OperationStatus", String(_value.OperationStatus))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CurrentOperationStatus),
              (_field) => [
                Fx.Tuple.make("CurrentOperationStatus", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StatusMessage),
              (_field) => [Fx.Tuple.make("StatusMessage", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ErrorCode),
              (_field) => [Fx.Tuple.make("ErrorCode", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceModel),
              (_field) => [Fx.Tuple.make("ResourceModel", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: RecordHandlerProgressInput,
  output: awsQueryOutput(
    "RecordHandlerProgress",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RecordHandlerProgressOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RecordHandlerProgressOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidStateTransitionException,
    cloudFormationErrors.OperationStatusCheckFailedException,
  ],
} as const;

const registerPublisherOperation = {
  name: "RegisterPublisher",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RegisterPublisherInput,
      "RegisterPublisher",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AcceptTermsAndConditions),
              (_field) => [
                Fx.Tuple.make("AcceptTermsAndConditions", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ConnectionArn),
              (_field) => [Fx.Tuple.make("ConnectionArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: RegisterPublisherInput,
  output: awsQueryOutput(
    "RegisterPublisher",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RegisterPublisherOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RegisterPublisherOutput,
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const registerTypeOperation = {
  name: "RegisterType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RegisterTypeInput,
      "RegisterType",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("TypeName", String(_value.TypeName))],
          [
            Fx.Tuple.make(
              "SchemaHandlerPackage",
              String(_value.SchemaHandlerPackage),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.LoggingConfig),
              (_field) =>
                Fx.Array.flatten([
                  [
                    Fx.Tuple.make(
                      "LoggingConfig" + "." + "LogRoleArn",
                      String(_field.LogRoleArn),
                    ),
                  ],
                  [
                    Fx.Tuple.make(
                      "LoggingConfig" + "." + "LogGroupName",
                      String(_field.LogGroupName),
                    ),
                  ],
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ExecutionRoleArn),
              (_field) => [Fx.Tuple.make("ExecutionRoleArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: RegisterTypeInput,
  output: awsQueryOutput(
    "RegisterType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RegisterTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RegisterTypeOutput,
    ]),
  ),
  errors: [cloudFormationErrors.CFNRegistryException],
} as const;

const rollbackStackOperation = {
  name: "RollbackStack",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      RollbackStackInput,
      "RollbackStack",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RoleARN),
              (_field) => [Fx.Tuple.make("RoleARN", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RetainExceptOnCreate),
              (_field) => [
                Fx.Tuple.make("RetainExceptOnCreate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentConfig),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DisableRollback),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "DisableRollback",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: RollbackStackInput,
  output: awsQueryOutput(
    "RollbackStack",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(RollbackStackOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      RollbackStackOutput,
    ]),
  ),
  errors: [cloudFormationErrors.TokenAlreadyExistsException],
} as const;

const setStackPolicyOperation = {
  name: "SetStackPolicy",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetStackPolicyInput,
      "SetStackPolicy",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyBody),
              (_field) => [Fx.Tuple.make("StackPolicyBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyURL),
              (_field) => [Fx.Tuple.make("StackPolicyURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetStackPolicyInput,
  output: awsQueryEmptyOutput("SetStackPolicy"),
  errors: [],
} as const;

const setTypeConfigurationOperation = {
  name: "SetTypeConfiguration",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetTypeConfigurationInput,
      "SetTypeConfiguration",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeArn),
              (_field) => [Fx.Tuple.make("TypeArn", String(_field))],
            ),
            Fx.Array.empty,
          ),
          [Fx.Tuple.make("Configuration", String(_value.Configuration))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ConfigurationAlias),
              (_field) => [Fx.Tuple.make("ConfigurationAlias", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetTypeConfigurationInput,
  output: awsQueryOutput(
    "SetTypeConfiguration",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetTypeConfigurationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetTypeConfigurationOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const setTypeDefaultVersionOperation = {
  name: "SetTypeDefaultVersion",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SetTypeDefaultVersionInput,
      "SetTypeDefaultVersion",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
              Fx.Tuple.make("Arn", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
              Fx.Tuple.make("Type", String(_field)),
            ]),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TypeName),
              (_field) => [Fx.Tuple.make("TypeName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.VersionId),
              (_field) => [Fx.Tuple.make("VersionId", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: SetTypeDefaultVersionInput,
  output: awsQueryOutput(
    "SetTypeDefaultVersion",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(SetTypeDefaultVersionOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      SetTypeDefaultVersionOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const signalResourceOperation = {
  name: "SignalResource",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      SignalResourceInput,
      "SignalResource",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          [
            Fx.Tuple.make(
              "LogicalResourceId",
              String(_value.LogicalResourceId),
            ),
          ],
          [Fx.Tuple.make("UniqueId", String(_value.UniqueId))],
          [Fx.Tuple.make("Status", String(_value.Status))],
        ]),
    ),
  },
  input: SignalResourceInput,
  output: awsQueryEmptyOutput("SignalResource"),
  errors: [],
} as const;

const startResourceScanOperation = {
  name: "StartResourceScan",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      StartResourceScanInput,
      "StartResourceScan",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ScanFilters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ScanFilters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.Types),
                            (_field) =>
                              Fx.Array.match(_field, {
                                onEmpty: () => [
                                  Fx.Tuple.make(
                                    "ScanFilters" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index1 + 1) +
                                      "." +
                                      "Types",
                                    "",
                                  ),
                                ],
                                onNonEmpty: (items) =>
                                  Fx.Array.flatMap(items, (_item3, index3) => [
                                    Fx.Tuple.make(
                                      "ScanFilters" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index1 + 1) +
                                        "." +
                                        "Types" +
                                        "." +
                                        "member" +
                                        "." +
                                        (index3 + 1),
                                      String(_item3),
                                    ),
                                  ]),
                              }),
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: StartResourceScanInput,
  output: awsQueryOutput(
    "StartResourceScan",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(StartResourceScanOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      StartResourceScanOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.ResourceScanInProgressException,
    cloudFormationErrors.ResourceScanLimitExceededException,
  ],
} as const;

const stopStackSetOperationOperation = {
  name: "StopStackSetOperation",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      StopStackSetOperationInput,
      "StopStackSetOperation",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          [Fx.Tuple.make("OperationId", String(_value.OperationId))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: StopStackSetOperationInput,
  output: awsQueryOutput(
    "StopStackSetOperation",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(StopStackSetOperationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      StopStackSetOperationOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
  ],
} as const;

const testTypeOperation = {
  name: "TestType",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(TestTypeInput, "TestType", "2010-05-15", (_value) =>
      Fx.Array.flatten([
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Arn), (_field) => [
            Fx.Tuple.make("Arn", String(_field)),
          ]),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Type), (_field) => [
            Fx.Tuple.make("Type", String(_field)),
          ]),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.TypeName),
            (_field) => [Fx.Tuple.make("TypeName", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.VersionId),
            (_field) => [Fx.Tuple.make("VersionId", String(_field))],
          ),
          Fx.Array.empty,
        ),
        Fx.Option.getOrElse(
          Fx.Option.map(
            Fx.Option.fromUndefinedOr(_value.LogDeliveryBucket),
            (_field) => [Fx.Tuple.make("LogDeliveryBucket", String(_field))],
          ),
          Fx.Array.empty,
        ),
      ]),
    ),
  },
  input: TestTypeInput,
  output: awsQueryOutput(
    "TestType",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(TestTypeOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      TestTypeOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.CFNRegistryException,
    cloudFormationErrors.TypeNotFoundException,
  ],
} as const;

const updateGeneratedTemplateOperation = {
  name: "UpdateGeneratedTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateGeneratedTemplateInput,
      "UpdateGeneratedTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "GeneratedTemplateName",
              String(_value.GeneratedTemplateName),
            ),
          ],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NewGeneratedTemplateName),
              (_field) => [
                Fx.Tuple.make("NewGeneratedTemplateName", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AddResources),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("AddResources", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        [
                          Fx.Tuple.make(
                            "AddResources" +
                              "." +
                              "member" +
                              "." +
                              (index1 + 1) +
                              "." +
                              "ResourceType",
                            String(_item1.ResourceType),
                          ),
                        ],
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.LogicalResourceId),
                            (_field) => [
                              Fx.Tuple.make(
                                "AddResources" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "LogicalResourceId",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Array.flatMap(
                          Fx.Record.toEntries(_item1.ResourceIdentifier),
                          (entry3, index3) =>
                            Fx.Array.prepend(
                              [
                                Fx.Tuple.make(
                                  "AddResources" +
                                    "." +
                                    "member" +
                                    "." +
                                    (index1 + 1) +
                                    "." +
                                    "ResourceIdentifier" +
                                    "." +
                                    "entry" +
                                    "." +
                                    (index3 + 1) +
                                    "." +
                                    "value",
                                  String(entry3[1]),
                                ),
                              ],
                              Fx.Tuple.make(
                                "AddResources" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResourceIdentifier" +
                                  "." +
                                  "entry" +
                                  "." +
                                  (index3 + 1) +
                                  "." +
                                  "key",
                                entry3[0],
                              ),
                            ),
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RemoveResources),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("RemoveResources", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "RemoveResources" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RefreshAllResources),
              (_field) => [
                Fx.Tuple.make("RefreshAllResources", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateConfiguration),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DeletionPolicy),
                      (_field) => [
                        Fx.Tuple.make(
                          "TemplateConfiguration" + "." + "DeletionPolicy",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.UpdateReplacePolicy),
                      (_field) => [
                        Fx.Tuple.make(
                          "TemplateConfiguration" + "." + "UpdateReplacePolicy",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateGeneratedTemplateInput,
  output: awsQueryOutput(
    "UpdateGeneratedTemplate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateGeneratedTemplateOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateGeneratedTemplateOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.AlreadyExistsException,
    cloudFormationErrors.GeneratedTemplateNotFoundException,
    cloudFormationErrors.LimitExceededException,
  ],
} as const;

const updateStackOperation = {
  name: "UpdateStack",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateStackInput,
      "UpdateStack",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackName", String(_value.StackName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UsePreviousTemplate),
              (_field) => [
                Fx.Tuple.make("UsePreviousTemplate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyDuringUpdateBody),
              (_field) => [
                Fx.Tuple.make("StackPolicyDuringUpdateBody", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyDuringUpdateURL),
              (_field) => [
                Fx.Tuple.make("StackPolicyDuringUpdateURL", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Parameters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Parameters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Capabilities),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Capabilities", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Capabilities" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ResourceTypes),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ResourceTypes", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "ResourceTypes" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RoleARN),
              (_field) => [Fx.Tuple.make("RoleARN", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RollbackConfiguration),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RollbackTriggers),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "RollbackConfiguration" +
                                "." +
                                "RollbackTriggers",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) =>
                              Fx.Array.flatten([
                                [
                                  Fx.Tuple.make(
                                    "RollbackConfiguration" +
                                      "." +
                                      "RollbackTriggers" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index2 + 1) +
                                      "." +
                                      "Arn",
                                    String(_item2.Arn),
                                  ),
                                ],
                                [
                                  Fx.Tuple.make(
                                    "RollbackConfiguration" +
                                      "." +
                                      "RollbackTriggers" +
                                      "." +
                                      "member" +
                                      "." +
                                      (index2 + 1) +
                                      "." +
                                      "Type",
                                    String(_item2.Type),
                                  ),
                                ],
                              ]),
                            ),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MonitoringTimeInMinutes),
                      (_field) => [
                        Fx.Tuple.make(
                          "RollbackConfiguration" +
                            "." +
                            "MonitoringTimeInMinutes",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyBody),
              (_field) => [Fx.Tuple.make("StackPolicyBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.StackPolicyURL),
              (_field) => [Fx.Tuple.make("StackPolicyURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.NotificationARNs),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("NotificationARNs", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "NotificationARNs" +
                          "." +
                          "member" +
                          "." +
                          (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DisableRollback),
              (_field) => [Fx.Tuple.make("DisableRollback", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ClientRequestToken),
              (_field) => [Fx.Tuple.make("ClientRequestToken", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.RetainExceptOnCreate),
              (_field) => [
                Fx.Tuple.make("RetainExceptOnCreate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentConfig),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Mode),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "Mode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DisableRollback),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentConfig" + "." + "DisableRollback",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DisableValidation),
              (_field) => [Fx.Tuple.make("DisableValidation", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateStackInput,
  output: awsQueryOutput(
    "UpdateStack",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateStackOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateStackOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InsufficientCapabilitiesException,
    cloudFormationErrors.TokenAlreadyExistsException,
  ],
} as const;

const updateStackInstancesOperation = {
  name: "UpdateStackInstances",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["OperationId"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateStackInstancesInput,
      "UpdateStackInstances",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Accounts),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Accounts", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Accounts" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentTargets),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Accounts),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" + "." + "Accounts",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "Accounts" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountsUrl),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountsUrl",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.OrganizationalUnitIds),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" +
                                "." +
                                "OrganizationalUnitIds",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "OrganizationalUnitIds" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountFilterType),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountFilterType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Array.match(_value.Regions, {
            onEmpty: () => [Fx.Tuple.make("Regions", "")],
            onNonEmpty: (items) =>
              Fx.Array.flatMap(items, (_item1, index1) => [
                Fx.Tuple.make(
                  "Regions" + "." + "member" + "." + (index1 + 1),
                  String(_item1),
                ),
              ]),
          }),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ParameterOverrides),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("ParameterOverrides", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "ParameterOverrides" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationPreferences),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionConcurrencyType),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "RegionConcurrencyType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionOrder),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "OperationPreferences" + "." + "RegionOrder",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "OperationPreferences" +
                                  "." +
                                  "RegionOrder" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.FailureToleranceCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureToleranceCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.FailureTolerancePercentage,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureTolerancePercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "MaxConcurrentCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentPercentage),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "MaxConcurrentPercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.ConcurrencyMode),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "ConcurrencyMode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateStackInstancesInput,
  output: awsQueryOutput(
    "UpdateStackInstances",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateStackInstancesOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateStackInstancesOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationIdAlreadyExistsException,
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackInstanceNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
    cloudFormationErrors.StaleRequestException,
  ],
} as const;

const updateStackSetOperation = {
  name: "UpdateStackSet",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: ["OperationId"],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateStackSetInput,
      "UpdateStackSet",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [Fx.Tuple.make("StackSetName", String(_value.StackSetName))],
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Description),
              (_field) => [Fx.Tuple.make("Description", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.UsePreviousTemplate),
              (_field) => [
                Fx.Tuple.make("UsePreviousTemplate", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Parameters),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Parameters", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) =>
                      Fx.Array.flatten([
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterKey),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterKey",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ParameterValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ParameterValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.UsePreviousValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "UsePreviousValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                        Fx.Option.getOrElse(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_item1.ResolvedValue),
                            (_field) => [
                              Fx.Tuple.make(
                                "Parameters" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index1 + 1) +
                                  "." +
                                  "ResolvedValue",
                                String(_field),
                              ),
                            ],
                          ),
                          Fx.Array.empty,
                        ),
                      ]),
                    ),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Capabilities),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Capabilities", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Capabilities" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Tags), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Tags", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) =>
                    Fx.Array.flatten([
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Key",
                          String(_item1.Key),
                        ),
                      ],
                      [
                        Fx.Tuple.make(
                          "Tags" +
                            "." +
                            "member" +
                            "." +
                            (index1 + 1) +
                            "." +
                            "Value",
                          String(_item1.Value),
                        ),
                      ],
                    ]),
                  ),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationPreferences),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionConcurrencyType),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "RegionConcurrencyType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.RegionOrder),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "OperationPreferences" + "." + "RegionOrder",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "OperationPreferences" +
                                  "." +
                                  "RegionOrder" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.FailureToleranceCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureToleranceCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.FailureTolerancePercentage,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "FailureTolerancePercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentCount),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "MaxConcurrentCount",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.MaxConcurrentPercentage),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" +
                            "." +
                            "MaxConcurrentPercentage",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.ConcurrencyMode),
                      (_field) => [
                        Fx.Tuple.make(
                          "OperationPreferences" + "." + "ConcurrencyMode",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AdministrationRoleARN),
              (_field) => [
                Fx.Tuple.make("AdministrationRoleARN", String(_field)),
              ],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ExecutionRoleName),
              (_field) => [Fx.Tuple.make("ExecutionRoleName", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.DeploymentTargets),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Accounts),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" + "." + "Accounts",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "Accounts" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountsUrl),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountsUrl",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.OrganizationalUnitIds),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "DeploymentTargets" +
                                "." +
                                "OrganizationalUnitIds",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "DeploymentTargets" +
                                  "." +
                                  "OrganizationalUnitIds" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.AccountFilterType),
                      (_field) => [
                        Fx.Tuple.make(
                          "DeploymentTargets" + "." + "AccountFilterType",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.PermissionModel),
              (_field) => [Fx.Tuple.make("PermissionModel", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.AutoDeployment),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Enabled),
                      (_field) => [
                        Fx.Tuple.make(
                          "AutoDeployment" + "." + "Enabled",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        _field.RetainStacksOnAccountRemoval,
                      ),
                      (_field) => [
                        Fx.Tuple.make(
                          "AutoDeployment" +
                            "." +
                            "RetainStacksOnAccountRemoval",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.DependsOn),
                      (_field) =>
                        Fx.Array.match(_field, {
                          onEmpty: () => [
                            Fx.Tuple.make(
                              "AutoDeployment" + "." + "DependsOn",
                              "",
                            ),
                          ],
                          onNonEmpty: (items) =>
                            Fx.Array.flatMap(items, (_item2, index2) => [
                              Fx.Tuple.make(
                                "AutoDeployment" +
                                  "." +
                                  "DependsOn" +
                                  "." +
                                  "member" +
                                  "." +
                                  (index2 + 1),
                                String(_item2),
                              ),
                            ]),
                        }),
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.OperationId),
              (_field) => [Fx.Tuple.make("OperationId", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.Accounts),
              (_field) =>
                Fx.Array.match(_field, {
                  onEmpty: () => [Fx.Tuple.make("Accounts", "")],
                  onNonEmpty: (items) =>
                    Fx.Array.flatMap(items, (_item1, index1) => [
                      Fx.Tuple.make(
                        "Accounts" + "." + "member" + "." + (index1 + 1),
                        String(_item1),
                      ),
                    ]),
                }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(Fx.Option.fromUndefinedOr(_value.Regions), (_field) =>
              Fx.Array.match(_field, {
                onEmpty: () => [Fx.Tuple.make("Regions", "")],
                onNonEmpty: (items) =>
                  Fx.Array.flatMap(items, (_item1, index1) => [
                    Fx.Tuple.make(
                      "Regions" + "." + "member" + "." + (index1 + 1),
                      String(_item1),
                    ),
                  ]),
              }),
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.CallAs),
              (_field) => [Fx.Tuple.make("CallAs", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.ManagedExecution),
              (_field) =>
                Fx.Array.flatten([
                  Fx.Option.getOrElse(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(_field.Active),
                      (_field) => [
                        Fx.Tuple.make(
                          "ManagedExecution" + "." + "Active",
                          String(_field),
                        ),
                      ],
                    ),
                    Fx.Array.empty,
                  ),
                ]),
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: UpdateStackSetInput,
  output: awsQueryOutput(
    "UpdateStackSet",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateStackSetOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateStackSetOutput,
    ]),
  ),
  errors: [
    cloudFormationErrors.InvalidOperationException,
    cloudFormationErrors.OperationIdAlreadyExistsException,
    cloudFormationErrors.OperationInProgressException,
    cloudFormationErrors.StackInstanceNotFoundException,
    cloudFormationErrors.StackSetNotFoundException,
    cloudFormationErrors.StaleRequestException,
  ],
} as const;

const updateTerminationProtectionOperation = {
  name: "UpdateTerminationProtection",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      UpdateTerminationProtectionInput,
      "UpdateTerminationProtection",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          [
            Fx.Tuple.make(
              "EnableTerminationProtection",
              String(_value.EnableTerminationProtection),
            ),
          ],
          [Fx.Tuple.make("StackName", String(_value.StackName))],
        ]),
    ),
  },
  input: UpdateTerminationProtectionInput,
  output: awsQueryOutput(
    "UpdateTerminationProtection",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(UpdateTerminationProtectionOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      UpdateTerminationProtectionOutput,
    ]),
  ),
  errors: [],
} as const;

const validateTemplateOperation = {
  name: "ValidateTemplate",
  method: "POST",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: awsQueryForm(
      ValidateTemplateInput,
      "ValidateTemplate",
      "2010-05-15",
      (_value) =>
        Fx.Array.flatten([
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateBody),
              (_field) => [Fx.Tuple.make("TemplateBody", String(_field))],
            ),
            Fx.Array.empty,
          ),
          Fx.Option.getOrElse(
            Fx.Option.map(
              Fx.Option.fromUndefinedOr(_value.TemplateURL),
              (_field) => [Fx.Tuple.make("TemplateURL", String(_field))],
            ),
            Fx.Array.empty,
          ),
        ]),
    ),
  },
  input: ValidateTemplateInput,
  output: awsQueryOutput(
    "ValidateTemplate",
    Schema.Union([
      Schema.Literal("").pipe(
        Schema.decodeTo(
          Schema.toType(ValidateTemplateOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => "",
          }),
        ),
      ),
      ValidateTemplateOutput.mapFields(
        Fx.Struct.evolve({
          Parameters: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          NoEcho: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          Capabilities: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
          DeclaredTransforms: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  member: Schema.ArrayEnsure(field.schema.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ member: content }) => content,
                      encode: (content) => ({
                        member: content,
                      }),
                    }),
                  ),
                ),
                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                  Schema.decodeTo(
                    Schema.Tuple([]),
                    Fx.SchemaTransformation.transform({
                      decode: () => [] as const,
                      encode: () => "",
                    }),
                  ),
                ),
              ]),
            ),
        }),
      ),
    ]),
  ),
  errors: [],
} as const;

/** The makeCloudFormationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFormationClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudFormationService);
  const bindOperationPages = aws.bindOperationPages(cloudFormationService);
  return {
    /** Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization. */
    activateOrganizationsAccess: bindOperation(
      activateOrganizationsAccessOperation,
    ),
    /** Activates a public third-party extension, such as a resource or module, to make it available for use in stack templates in your current account and Region. It can also create CloudFormation Hooks, which allow you to evaluate resource configurations before CloudFormation provisions them. Hooks integrate with both CloudFormation and Cloud Control API operations. */
    activateType: bindOperation(activateTypeOperation),
    /** Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry in your current account and Region. */
    batchDescribeTypeConfigurations: bindOperation(
      batchDescribeTypeConfigurationsOperation,
    ),
    /** Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration. Success means AWS accepted the request. */
    cancelUpdateStack: bindOperation(cancelUpdateStackOperation),
    /** Continues rolling back a stack from UPDATE_ROLLBACK_FAILED to UPDATE_ROLLBACK_COMPLETE state. Depending on the cause of the failure, you can manually fix the error and continue the rollback. By continuing the rollback, you can return your stack to a working state (the UPDATE_ROLLBACK_COMPLETE state) and then try to update the stack again. */
    continueUpdateRollback: bindOperation(continueUpdateRollbackOperation),
    /** Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack. */
    createChangeSet: bindOperation(createChangeSetOperation),
    /** Creates a template from existing resources that are not already managed with CloudFormation. You can check the status of the template generation using the DescribeGeneratedTemplate API action. */
    createGeneratedTemplate: bindOperation(createGeneratedTemplateOperation),
    /** Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the DescribeStacks operation. */
    createStack: bindOperation(createStackOperation),
    /** Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either Accounts or DeploymentTargets, and you must specify at least one value for Regions. */
    createStackInstances: bindOperation(createStackInstancesOperation),
    /** Creates a refactor across multiple stacks, with the list of stacks and resources that are affected. */
    createStackRefactor: bindOperation(createStackRefactorOperation),
    /** Creates a StackSet. */
    createStackSet: bindOperation(createStackSetOperation),
    /** Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization. */
    deactivateOrganizationsAccess: bindOperation(
      deactivateOrganizationsAccessOperation,
    ),
    /** Deactivates a public third-party extension, such as a resource or module, or a CloudFormation Hook when you no longer use it. */
    deactivateType: bindOperation(deactivateTypeOperation),
    /** Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set. */
    deleteChangeSet: bindOperation(deleteChangeSetOperation),
    /** Deleted a generated template. Success means AWS accepted the request. */
    deleteGeneratedTemplate: bindOperation(deleteGeneratedTemplateOperation),
    /** Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the DescribeStacks operation if the deletion has been completed successfully. Success means AWS accepted the request. */
    deleteStack: bindOperation(deleteStackOperation),
    /** Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions. */
    deleteStackInstances: bindOperation(deleteStackInstancesOperation),
    /** Deletes a StackSet. Before you can delete a StackSet, all its member stack instances must be deleted. For more information about how to complete this, see DeleteStackInstances. */
    deleteStackSet: bindOperation(deleteStackSetOperation),
    /** Marks an extension or extension version as DEPRECATED in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations. */
    deregisterType: bindOperation(deregisterTypeOperation),
    /** Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see Understand CloudFormation quotas in the CloudFormation User Guide. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
    describeAccountLimits: bindOperation(describeAccountLimitsOperation),
    /** Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see Update CloudFormation stacks using change sets in the CloudFormation User Guide. This call returns one page. Use describeChangeSetPages to read subsequent pages. */
    describeChangeSet: bindOperation(describeChangeSetOperation),
    /** Returns Hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set. */
    describeChangeSetHooks: bindOperation(describeChangeSetHooksOperation),
    /** Returns CloudFormation events based on flexible query criteria. Groups events by operation ID, enabling you to focus on individual stack operations during deployment. This call returns one page. Use describeEventsPages to read subsequent pages. */
    describeEvents: bindOperation(describeEventsOperation),
    /** Describes a generated template. The output includes details about the progress of the creation of a generated template started by a CreateGeneratedTemplate API action or the update of a generated template started with an UpdateGeneratedTemplate API action. */
    describeGeneratedTemplate: bindOperation(
      describeGeneratedTemplateOperation,
    ),
    /** Retrieves information about the account's OrganizationAccess status. This API can be called either by the management account or the delegated administrator by using the CallAs parameter. This API can also be called without the CallAs parameter by the management account. */
    describeOrganizationsAccess: bindOperation(
      describeOrganizationsAccessOperation,
    ),
    /** Returns information about a CloudFormation extension publisher. */
    describePublisher: bindOperation(describePublisherOperation),
    /** Describes details of a resource scan. */
    describeResourceScan: bindOperation(describeResourceScanOperation),
    /** Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
    describeStackDriftDetectionStatus: bindOperation(
      describeStackDriftDetectionStatusOperation,
    ),
    /** Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. This call returns one page. Use describeStackEventsPages to read subsequent pages. */
    describeStackEvents: bindOperation(describeStackEventsOperation),
    /** Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region. */
    describeStackInstance: bindOperation(describeStackInstanceOperation),
    /** Describes the stack refactor status. */
    describeStackRefactor: bindOperation(describeStackRefactorOperation),
    /** Returns a description of the specified resource in the specified stack. */
    describeStackResource: bindOperation(describeStackResourceOperation),
    /** Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift. This call returns one page. Use describeStackResourceDriftsPages to read subsequent pages. */
    describeStackResourceDrifts: bindOperation(
      describeStackResourceDriftsOperation,
    ),
    /** Returns Amazon Web Services resource descriptions for running and deleted stacks. If StackName is specified, all the associated resources that are part of the stack are returned. If PhysicalResourceId is specified, the associated resources of the stack that the resource belongs to are returned. */
    describeStackResources: bindOperation(describeStackResourcesOperation),
    /** Returns the description of the specified StackSet. */
    describeStackSet: bindOperation(describeStackSetOperation),
    /** Returns the description of the specified StackSet operation. */
    describeStackSetOperation: bindOperation(
      describeStackSetOperationOperation,
    ),
    /** Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. This call returns one page. Use describeStacksPages to read subsequent pages. */
    describeStacks: bindOperation(describeStacksOperation),
    /** Returns detailed information about an extension from the CloudFormation registry in your current account and Region. */
    describeType: bindOperation(describeTypeOperation),
    /** Returns information about an extension's registration, including its current status and type and version identifiers. */
    describeTypeRegistration: bindOperation(describeTypeRegistrationOperation),
    /** Detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
    detectStackDrift: bindOperation(detectStackDriftOperation),
    /** Returns information about whether a resource's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
    detectStackResourceDrift: bindOperation(detectStackResourceDriftOperation),
    /** Detect drift on a StackSet. When CloudFormation performs drift detection on a StackSet, it performs drift detection on the stack associated with each stack instance in the StackSet. For more information, see Performing drift detection on CloudFormation StackSets. */
    detectStackSetDrift: bindOperation(detectStackSetDriftOperation),
    /** Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template. */
    estimateTemplateCost: bindOperation(estimateTemplateCostOperation),
    /** Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the DescribeStacks action to view the status of the update. */
    executeChangeSet: bindOperation(executeChangeSetOperation),
    /** Executes the stack refactor operation. Success means AWS accepted the request. */
    executeStackRefactor: bindOperation(executeStackRefactorOperation),
    /** Retrieves a generated template. If the template is in an InProgress or Pending status then the template returned will be the template when the template was last in a Complete status. If the template has not yet been in a Complete status then an empty template will be returned. */
    getGeneratedTemplate: bindOperation(getGeneratedTemplateOperation),
    /** Retrieves detailed information and remediation guidance for a Hook invocation result. */
    getHookResult: bindOperation(getHookResultOperation),
    /** Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned. */
    getStackPolicy: bindOperation(getStackPolicyOperation),
    /** Returns the template body for a specified stack. You can get the template for running or deleted stacks. */
    getTemplate: bindOperation(getTemplateOperation),
    /** Returns information about a new or existing template. The GetTemplateSummary action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or StackSet. */
    getTemplateSummary: bindOperation(getTemplateSummaryOperation),
    /** Import existing stacks into a new StackSets. Use the stack import operation to import up to 10 stacks into a new StackSet in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import. */
    importStacksToStackSet: bindOperation(importStacksToStackSetOperation),
    /** Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the CREATE_IN_PROGRESS or CREATE_PENDING state. This call returns one page. Use listChangeSetsPages to read subsequent pages. */
    listChangeSets: bindOperation(listChangeSetsOperation),
    /** Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the Fn::ImportValue function. This call returns one page. Use listExportsPages to read subsequent pages. */
    listExports: bindOperation(listExportsOperation),
    /** Lists your generated templates in this Region. This call returns one page. Use listGeneratedTemplatesPages to read subsequent pages. */
    listGeneratedTemplates: bindOperation(listGeneratedTemplatesOperation),
    /** Returns summaries of invoked Hooks. For more information, see View invocation summaries for CloudFormation Hooks in the CloudFormation Hooks User Guide. */
    listHookResults: bindOperation(listHookResultsOperation),
    /** Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see ListExports. This call returns one page. Use listImportsPages to read subsequent pages. */
    listImports: bindOperation(listImportsOperation),
    /** Lists the related resources for a list of resources from a resource scan. The response indicates whether each returned resource is already managed by CloudFormation. This call returns one page. Use listResourceScanRelatedResourcesPages to read subsequent pages. */
    listResourceScanRelatedResources: bindOperation(
      listResourceScanRelatedResourcesOperation,
    ),
    /** Lists the resources from a resource scan. The results can be filtered by resource identifier, resource type prefix, tag key, and tag value. Only resources that match all specified filters are returned. The response indicates whether each returned resource is already managed by CloudFormation. This call returns one page. Use listResourceScanResourcesPages to read subsequent pages. */
    listResourceScanResources: bindOperation(
      listResourceScanResourcesOperation,
    ),
    /** List the resource scans from newest to oldest. By default it will return up to 10 resource scans. This call returns one page. Use listResourceScansPages to read subsequent pages. */
    listResourceScans: bindOperation(listResourceScansOperation),
    /** Returns drift information for resources in a stack instance. */
    listStackInstanceResourceDrifts: bindOperation(
      listStackInstanceResourceDriftsOperation,
    ),
    /** Returns summary information about stack instances that are associated with the specified StackSet. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status. This call returns one page. Use listStackInstancesPages to read subsequent pages. */
    listStackInstances: bindOperation(listStackInstancesOperation),
    /** Lists the stack refactor actions that will be taken after calling the ExecuteStackRefactor action. This call returns one page. Use listStackRefactorActionsPages to read subsequent pages. */
    listStackRefactorActions: bindOperation(listStackRefactorActionsOperation),
    /** Lists all account stack refactor operations and their statuses. This call returns one page. Use listStackRefactorsPages to read subsequent pages. */
    listStackRefactors: bindOperation(listStackRefactorsOperation),
    /** Returns descriptions of all resources of the specified stack. This call returns one page. Use listStackResourcesPages to read subsequent pages. */
    listStackResources: bindOperation(listStackResourcesOperation),
    /** Returns summary information about deployment targets for a StackSet. */
    listStackSetAutoDeploymentTargets: bindOperation(
      listStackSetAutoDeploymentTargetsOperation,
    ),
    /** Returns summary information about the results of a StackSet operation. This call returns one page. Use listStackSetOperationResultsPages to read subsequent pages. */
    listStackSetOperationResults: bindOperation(
      listStackSetOperationResultsOperation,
    ),
    /** Returns summary information about operations performed on a StackSet. This call returns one page. Use listStackSetOperationsPages to read subsequent pages. */
    listStackSetOperations: bindOperation(listStackSetOperationsOperation),
    /** Returns summary information about StackSets that are associated with the user. This call returns one page. Use listStackSetsPages to read subsequent pages. */
    listStackSets: bindOperation(listStackSetsOperation),
    /** Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted). This call returns one page. Use listStacksPages to read subsequent pages. */
    listStacks: bindOperation(listStacksOperation),
    /** Returns a list of registration tokens for the specified extension(s). This call returns one page. Use listTypeRegistrationsPages to read subsequent pages. */
    listTypeRegistrations: bindOperation(listTypeRegistrationsOperation),
    /** Returns summary information about the versions of an extension. This call returns one page. Use listTypeVersionsPages to read subsequent pages. */
    listTypeVersions: bindOperation(listTypeVersionsOperation),
    /** Returns summary information about all extensions, including your private resource types, modules, and Hooks as well as all public extensions from Amazon Web Services and third-party publishers. This call returns one page. Use listTypesPages to read subsequent pages. */
    listTypes: bindOperation(listTypesOperation),
    /** Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see Publishing extensions to make them available for public use in the CloudFormation Command Line Interface (CLI) User Guide. */
    publishType: bindOperation(publishTypeOperation),
    /** Reports progress of a resource handler to CloudFormation. */
    recordHandlerProgress: bindOperation(recordHandlerProgressOperation),
    /** Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions. */
    registerPublisher: bindOperation(registerPublisherOperation),
    /** Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes: */
    registerType: bindOperation(registerTypeOperation),
    /** When specifying RollbackStack, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the DescribeStacks operation. */
    rollbackStack: bindOperation(rollbackStackOperation),
    /** Sets a stack policy for a specified stack. Success means AWS accepted the request. */
    setStackPolicy: bindOperation(setStackPolicyOperation),
    /** Specifies the configuration data for a CloudFormation extension, such as a resource or Hook, in the given account and Region. */
    setTypeConfiguration: bindOperation(setTypeConfigurationOperation),
    /** Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations. */
    setTypeDefaultVersion: bindOperation(setTypeDefaultVersionOperation),
    /** Sends a signal to the specified resource with a success or failure status. You can use the SignalResource operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The SignalResource operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance. Success means AWS accepted the request. */
    signalResource: bindOperation(signalResourceOperation),
    /** Starts a scan of the resources in this account in this Region. You can the status of a scan using the ListResourceScans API action. */
    startResourceScan: bindOperation(startResourceScanOperation),
    /** Stops an in-progress operation on a StackSet and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete. */
    stopStackSetOperation: bindOperation(stopStackSetOperationOperation),
    /** Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry. */
    testType: bindOperation(testTypeOperation),
    /** Updates a generated template. This can be used to change the name, add and remove resources, refresh resources, and change the DeletionPolicy and UpdateReplacePolicy settings. You can check the status of the update to the generated template using the DescribeGeneratedTemplate API action. */
    updateGeneratedTemplate: bindOperation(updateGeneratedTemplateOperation),
    /** Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the DescribeStacks action. */
    updateStack: bindOperation(updateStackOperation),
    /** Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. */
    updateStackInstances: bindOperation(updateStackInstancesOperation),
    /** Updates the StackSet and associated stack instances in the specified accounts and Amazon Web Services Regions. */
    updateStackSet: bindOperation(updateStackSetOperation),
    /** Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see Protect a CloudFormation stack from being deleted in the CloudFormation User Guide. */
    updateTerminationProtection: bindOperation(
      updateTerminationProtectionOperation,
    ),
    /** Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error. */
    validateTemplate: bindOperation(validateTemplateOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAccountLimitsPages: bindOperationPages(
      describeAccountLimitsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeChangeSetPages: bindOperationPages(describeChangeSetOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEventsPages: bindOperationPages(describeEventsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStackEventsPages: bindOperationPages(describeStackEventsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStackResourceDriftsPages: bindOperationPages(
      describeStackResourceDriftsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeStacksPages: bindOperationPages(describeStacksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChangeSetsPages: bindOperationPages(listChangeSetsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportsPages: bindOperationPages(listExportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGeneratedTemplatesPages: bindOperationPages(
      listGeneratedTemplatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportsPages: bindOperationPages(listImportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceScanRelatedResourcesPages: bindOperationPages(
      listResourceScanRelatedResourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceScanResourcesPages: bindOperationPages(
      listResourceScanResourcesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceScansPages: bindOperationPages(listResourceScansOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackInstancesPages: bindOperationPages(listStackInstancesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackRefactorActionsPages: bindOperationPages(
      listStackRefactorActionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackRefactorsPages: bindOperationPages(listStackRefactorsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackResourcesPages: bindOperationPages(listStackResourcesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackSetOperationResultsPages: bindOperationPages(
      listStackSetOperationResultsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackSetOperationsPages: bindOperationPages(
      listStackSetOperationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStackSetsPages: bindOperationPages(listStackSetsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStacksPages: bindOperationPages(listStacksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTypeRegistrationsPages: bindOperationPages(
      listTypeRegistrationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTypeVersionsPages: bindOperationPages(listTypeVersionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTypesPages: bindOperationPages(listTypesOperation),
  };
});
