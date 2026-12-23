import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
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
  DeleteTypePolicyInput,
  DeleteTypePolicyOutput,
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
  GetTypePolicyInput,
  GetTypePolicyOutput,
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
  PutTypePolicyInput,
  PutTypePolicyOutput,
  RecordHandlerProgressInput,
  RecordHandlerProgressOutput,
  RegisterPublisherInput,
  RegisterPublisherOutput,
  RegisterTypeInput,
  RegisterTypeOutput,
  RemoveAliasInput,
  ResourceScanInProgressException,
  ResourceScanLimitExceededException,
  ResourceScanNotFoundException,
  RollbackStackInput,
  RollbackStackOutput,
  SetAliasInput,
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
  TypePolicyNotFoundException,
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
  ValidationException,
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

const cloudFormationErrorInvalidOperationException = {
  name: "InvalidOperationException",
  code: "InvalidOperationException",
  retryable: null,
  schema: InvalidOperationException,
};

const cloudFormationErrorOperationNotFoundException = {
  name: "OperationNotFoundException",
  code: "OperationNotFoundException",
  retryable: null,
  schema: OperationNotFoundException,
};

const cloudFormationErrorCFNRegistryException = {
  name: "CFNRegistryException",
  code: "CFNRegistryException",
  retryable: null,
  schema: CFNRegistryException,
};

const cloudFormationErrorTypeNotFoundException = {
  name: "TypeNotFoundException",
  code: "TypeNotFoundException",
  retryable: null,
  schema: TypeNotFoundException,
};

const cloudFormationErrorTypeConfigurationNotFoundException = {
  name: "TypeConfigurationNotFoundException",
  code: "TypeConfigurationNotFoundException",
  retryable: null,
  schema: TypeConfigurationNotFoundException,
};

const cloudFormationErrorTokenAlreadyExistsException = {
  name: "TokenAlreadyExistsException",
  code: "TokenAlreadyExistsException",
  retryable: null,
  schema: TokenAlreadyExistsException,
};

const cloudFormationErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  code: "AlreadyExistsException",
  retryable: null,
  schema: AlreadyExistsException,
};

const cloudFormationErrorInsufficientCapabilitiesException = {
  name: "InsufficientCapabilitiesException",
  code: "InsufficientCapabilitiesException",
  retryable: null,
  schema: InsufficientCapabilitiesException,
};

const cloudFormationErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const cloudFormationErrorConcurrentResourcesLimitExceededException = {
  name: "ConcurrentResourcesLimitExceededException",
  code: "ConcurrentResourcesLimitExceeded",
  retryable: null,
  schema: ConcurrentResourcesLimitExceededException,
};

const cloudFormationErrorOperationIdAlreadyExistsException = {
  name: "OperationIdAlreadyExistsException",
  code: "OperationIdAlreadyExistsException",
  retryable: null,
  schema: OperationIdAlreadyExistsException,
};

const cloudFormationErrorOperationInProgressException = {
  name: "OperationInProgressException",
  code: "OperationInProgressException",
  retryable: null,
  schema: OperationInProgressException,
};

const cloudFormationErrorStackSetNotFoundException = {
  name: "StackSetNotFoundException",
  code: "StackSetNotFoundException",
  retryable: null,
  schema: StackSetNotFoundException,
};

const cloudFormationErrorStaleRequestException = {
  name: "StaleRequestException",
  code: "StaleRequestException",
  retryable: null,
  schema: StaleRequestException,
};

const cloudFormationErrorCreatedButModifiedException = {
  name: "CreatedButModifiedException",
  code: "CreatedButModifiedException",
  retryable: null,
  schema: CreatedButModifiedException,
};

const cloudFormationErrorNameAlreadyExistsException = {
  name: "NameAlreadyExistsException",
  code: "NameAlreadyExistsException",
  retryable: null,
  schema: NameAlreadyExistsException,
};

const cloudFormationErrorInvalidChangeSetStatusException = {
  name: "InvalidChangeSetStatusException",
  code: "InvalidChangeSetStatus",
  retryable: null,
  schema: InvalidChangeSetStatusException,
};

const cloudFormationErrorGeneratedTemplateNotFoundException = {
  name: "GeneratedTemplateNotFoundException",
  code: "GeneratedTemplateNotFound",
  retryable: null,
  schema: GeneratedTemplateNotFoundException,
};

const cloudFormationErrorStackSetNotEmptyException = {
  name: "StackSetNotEmptyException",
  code: "StackSetNotEmptyException",
  retryable: null,
  schema: StackSetNotEmptyException,
};

const cloudFormationErrorChangeSetNotFoundException = {
  name: "ChangeSetNotFoundException",
  code: "ChangeSetNotFound",
  retryable: null,
  schema: ChangeSetNotFoundException,
};

const cloudFormationErrorResourceScanNotFoundException = {
  name: "ResourceScanNotFoundException",
  code: "ResourceScanNotFound",
  retryable: null,
  schema: ResourceScanNotFoundException,
};

const cloudFormationErrorStackInstanceNotFoundException = {
  name: "StackInstanceNotFoundException",
  code: "StackInstanceNotFoundException",
  retryable: null,
  schema: StackInstanceNotFoundException,
};

const cloudFormationErrorStackRefactorNotFoundException = {
  name: "StackRefactorNotFoundException",
  code: "StackRefactorNotFoundException",
  retryable: null,
  schema: StackRefactorNotFoundException,
};

const cloudFormationErrorHookResultNotFoundException = {
  name: "HookResultNotFoundException",
  code: "HookResultNotFound",
  retryable: null,
  schema: HookResultNotFoundException,
};

const cloudFormationErrorTypePolicyNotFoundException = {
  name: "TypePolicyNotFoundException",
  code: "TypePolicyNotFoundException",
  retryable: null,
  schema: TypePolicyNotFoundException,
};

const cloudFormationErrorStackNotFoundException = {
  name: "StackNotFoundException",
  code: "StackNotFoundException",
  retryable: null,
  schema: StackNotFoundException,
};

const cloudFormationErrorResourceScanInProgressException = {
  name: "ResourceScanInProgressException",
  code: "ResourceScanInProgress",
  retryable: null,
  schema: ResourceScanInProgressException,
};

const cloudFormationErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const cloudFormationErrorInvalidStateTransitionException = {
  name: "InvalidStateTransitionException",
  code: "InvalidStateTransition",
  retryable: null,
  schema: InvalidStateTransitionException,
};

const cloudFormationErrorOperationStatusCheckFailedException = {
  name: "OperationStatusCheckFailedException",
  code: "ConditionalCheckFailed",
  retryable: null,
  schema: OperationStatusCheckFailedException,
};

const cloudFormationErrorResourceScanLimitExceededException = {
  name: "ResourceScanLimitExceededException",
  code: "ResourceScanLimitExceeded",
  retryable: null,
  schema: ResourceScanLimitExceededException,
};

const activateOrganizationsAccessOperation = () =>
  queryOperation({
    name: "ActivateOrganizationsAccess",
    input: ActivateOrganizationsAccessInput,
    output: ActivateOrganizationsAccessOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationNotFoundException,
    ],
  } as const);

const activateTypeOperation = () =>
  queryOperation({
    name: "ActivateType",
    input: ActivateTypeInput,
    output: ActivateTypeOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const batchDescribeTypeConfigurationsOperation = () =>
  queryOperation({
    name: "BatchDescribeTypeConfigurations",
    input: BatchDescribeTypeConfigurationsInput,
    output: BatchDescribeTypeConfigurationsOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeConfigurationNotFoundException,
    ],
  } as const);

const cancelUpdateStackOperation = () =>
  queryOperation({
    name: "CancelUpdateStack",
    input: CancelUpdateStackInput,
    output: Void,
    errors: [cloudFormationErrorTokenAlreadyExistsException],
  } as const);

const continueUpdateRollbackOperation = () =>
  queryOperation({
    name: "ContinueUpdateRollback",
    input: ContinueUpdateRollbackInput,
    output: ContinueUpdateRollbackOutput,
    errors: [cloudFormationErrorTokenAlreadyExistsException],
  } as const);

const createChangeSetOperation = () =>
  queryOperation({
    name: "CreateChangeSet",
    input: CreateChangeSetInput,
    output: CreateChangeSetOutput,
    errors: [
      cloudFormationErrorAlreadyExistsException,
      cloudFormationErrorInsufficientCapabilitiesException,
      cloudFormationErrorLimitExceededException,
    ],
  } as const);

const createGeneratedTemplateOperation = () =>
  queryOperation({
    name: "CreateGeneratedTemplate",
    input: CreateGeneratedTemplateInput,
    output: CreateGeneratedTemplateOutput,
    errors: [
      cloudFormationErrorAlreadyExistsException,
      cloudFormationErrorConcurrentResourcesLimitExceededException,
      cloudFormationErrorLimitExceededException,
    ],
  } as const);

const createStackOperation = () =>
  queryOperation({
    name: "CreateStack",
    input: CreateStackInput,
    output: CreateStackOutput,
    errors: [
      cloudFormationErrorAlreadyExistsException,
      cloudFormationErrorInsufficientCapabilitiesException,
      cloudFormationErrorLimitExceededException,
      cloudFormationErrorTokenAlreadyExistsException,
    ],
  } as const);

const createStackInstancesOperation = () =>
  queryOperation({
    name: "CreateStackInstances",
    idempotencyTokens: ["OperationId"],
    input: CreateStackInstancesInput,
    output: CreateStackInstancesOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorLimitExceededException,
      cloudFormationErrorOperationIdAlreadyExistsException,
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackSetNotFoundException,
      cloudFormationErrorStaleRequestException,
    ],
  } as const);

const createStackRefactorOperation = () =>
  queryOperation({
    name: "CreateStackRefactor",
    input: CreateStackRefactorInput,
    output: CreateStackRefactorOutput,
    errors: [],
  } as const);

const createStackSetOperation = () =>
  queryOperation({
    name: "CreateStackSet",
    idempotencyTokens: ["ClientRequestToken"],
    input: CreateStackSetInput,
    output: CreateStackSetOutput,
    errors: [
      cloudFormationErrorCreatedButModifiedException,
      cloudFormationErrorLimitExceededException,
      cloudFormationErrorNameAlreadyExistsException,
    ],
  } as const);

const deactivateOrganizationsAccessOperation = () =>
  queryOperation({
    name: "DeactivateOrganizationsAccess",
    input: DeactivateOrganizationsAccessInput,
    output: DeactivateOrganizationsAccessOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationNotFoundException,
    ],
  } as const);

const deactivateTypeOperation = () =>
  queryOperation({
    name: "DeactivateType",
    input: DeactivateTypeInput,
    output: DeactivateTypeOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const deleteChangeSetOperation = () =>
  queryOperation({
    name: "DeleteChangeSet",
    input: DeleteChangeSetInput,
    output: DeleteChangeSetOutput,
    errors: [cloudFormationErrorInvalidChangeSetStatusException],
  } as const);

const deleteGeneratedTemplateOperation = () =>
  queryOperation({
    name: "DeleteGeneratedTemplate",
    input: DeleteGeneratedTemplateInput,
    output: Void,
    errors: [
      cloudFormationErrorConcurrentResourcesLimitExceededException,
      cloudFormationErrorGeneratedTemplateNotFoundException,
    ],
  } as const);

const deleteStackOperation = () =>
  queryOperation({
    name: "DeleteStack",
    input: DeleteStackInput,
    output: Void,
    errors: [cloudFormationErrorTokenAlreadyExistsException],
  } as const);

const deleteStackInstancesOperation = () =>
  queryOperation({
    name: "DeleteStackInstances",
    idempotencyTokens: ["OperationId"],
    input: DeleteStackInstancesInput,
    output: DeleteStackInstancesOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationIdAlreadyExistsException,
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackSetNotFoundException,
      cloudFormationErrorStaleRequestException,
    ],
  } as const);

const deleteStackSetOperation = () =>
  queryOperation({
    name: "DeleteStackSet",
    input: DeleteStackSetInput,
    output: DeleteStackSetOutput,
    errors: [
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackSetNotEmptyException,
    ],
  } as const);

const deleteTypePolicyOperation = () =>
  queryOperation({
    name: "DeleteTypePolicy",
    input: DeleteTypePolicyInput,
    output: DeleteTypePolicyOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const deregisterTypeOperation = () =>
  queryOperation({
    name: "DeregisterType",
    input: DeregisterTypeInput,
    output: DeregisterTypeOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const describeAccountLimitsOperation = () =>
  queryOperation({
    name: "DescribeAccountLimits",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeAccountLimitsInput,
    output: DescribeAccountLimitsOutput,
    errors: [],
  } as const);

const describeChangeSetOperation = () =>
  queryOperation({
    name: "DescribeChangeSet",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeChangeSetInput,
    output: DescribeChangeSetOutput,
    errors: [cloudFormationErrorChangeSetNotFoundException],
  } as const);

const describeChangeSetHooksOperation = () =>
  queryOperation({
    name: "DescribeChangeSetHooks",
    input: DescribeChangeSetHooksInput,
    output: DescribeChangeSetHooksOutput,
    errors: [cloudFormationErrorChangeSetNotFoundException],
  } as const);

const describeEventsOperation = () =>
  queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeEventsInput,
    output: DescribeEventsOutput,
    errors: [],
  } as const);

const describeGeneratedTemplateOperation = () =>
  queryOperation({
    name: "DescribeGeneratedTemplate",
    input: DescribeGeneratedTemplateInput,
    output: DescribeGeneratedTemplateOutput,
    errors: [cloudFormationErrorGeneratedTemplateNotFoundException],
  } as const);

const describeOrganizationsAccessOperation = () =>
  queryOperation({
    name: "DescribeOrganizationsAccess",
    input: DescribeOrganizationsAccessInput,
    output: DescribeOrganizationsAccessOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationNotFoundException,
    ],
  } as const);

const describePublisherOperation = () =>
  queryOperation({
    name: "DescribePublisher",
    input: DescribePublisherInput,
    output: DescribePublisherOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const describeResourceScanOperation = () =>
  queryOperation({
    name: "DescribeResourceScan",
    input: DescribeResourceScanInput,
    output: DescribeResourceScanOutput,
    errors: [cloudFormationErrorResourceScanNotFoundException],
  } as const);

const describeStackDriftDetectionStatusOperation = () =>
  queryOperation({
    name: "DescribeStackDriftDetectionStatus",
    input: DescribeStackDriftDetectionStatusInput,
    output: DescribeStackDriftDetectionStatusOutput,
    errors: [],
  } as const);

const describeStackEventsOperation = () =>
  queryOperation({
    name: "DescribeStackEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeStackEventsInput,
    output: DescribeStackEventsOutput,
    errors: [],
  } as const);

const describeStackInstanceOperation = () =>
  queryOperation({
    name: "DescribeStackInstance",
    input: DescribeStackInstanceInput,
    output: DescribeStackInstanceOutput,
    errors: [
      cloudFormationErrorStackInstanceNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
    ],
  } as const);

const describeStackRefactorOperation = () =>
  queryOperation({
    name: "DescribeStackRefactor",
    input: DescribeStackRefactorInput,
    output: DescribeStackRefactorOutput,
    errors: [cloudFormationErrorStackRefactorNotFoundException],
  } as const);

const describeStackResourceOperation = () =>
  queryOperation({
    name: "DescribeStackResource",
    input: DescribeStackResourceInput,
    output: DescribeStackResourceOutput,
    errors: [],
  } as const);

const describeStackResourceDriftsOperation = () =>
  queryOperation({
    name: "DescribeStackResourceDrifts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeStackResourceDriftsInput,
    output: DescribeStackResourceDriftsOutput,
    errors: [],
  } as const);

const describeStackResourcesOperation = () =>
  queryOperation({
    name: "DescribeStackResources",
    input: DescribeStackResourcesInput,
    output: DescribeStackResourcesOutput,
    errors: [],
  } as const);

const describeStackSetOperation = () =>
  queryOperation({
    name: "DescribeStackSet",
    input: DescribeStackSetInput,
    output: DescribeStackSetOutput,
    errors: [cloudFormationErrorStackSetNotFoundException],
  } as const);

const describeStackSetOperationOperation = () =>
  queryOperation({
    name: "DescribeStackSetOperation",
    input: DescribeStackSetOperationInput,
    output: DescribeStackSetOperationOutput,
    errors: [
      cloudFormationErrorOperationNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
    ],
  } as const);

const describeStacksOperation = () =>
  queryOperation({
    name: "DescribeStacks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeStacksInput,
    output: DescribeStacksOutput,
    errors: [],
  } as const);

const describeTypeOperation = () =>
  queryOperation({
    name: "DescribeType",
    input: DescribeTypeInput,
    output: DescribeTypeOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const describeTypeRegistrationOperation = () =>
  queryOperation({
    name: "DescribeTypeRegistration",
    input: DescribeTypeRegistrationInput,
    output: DescribeTypeRegistrationOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const detectStackDriftOperation = () =>
  queryOperation({
    name: "DetectStackDrift",
    input: DetectStackDriftInput,
    output: DetectStackDriftOutput,
    errors: [],
  } as const);

const detectStackResourceDriftOperation = () =>
  queryOperation({
    name: "DetectStackResourceDrift",
    input: DetectStackResourceDriftInput,
    output: DetectStackResourceDriftOutput,
    errors: [],
  } as const);

const detectStackSetDriftOperation = () =>
  queryOperation({
    name: "DetectStackSetDrift",
    idempotencyTokens: ["OperationId"],
    input: DetectStackSetDriftInput,
    output: DetectStackSetDriftOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackSetNotFoundException,
    ],
  } as const);

const estimateTemplateCostOperation = () =>
  queryOperation({
    name: "EstimateTemplateCost",
    input: EstimateTemplateCostInput,
    output: EstimateTemplateCostOutput,
    errors: [],
  } as const);

const executeChangeSetOperation = () =>
  queryOperation({
    name: "ExecuteChangeSet",
    input: ExecuteChangeSetInput,
    output: ExecuteChangeSetOutput,
    errors: [
      cloudFormationErrorChangeSetNotFoundException,
      cloudFormationErrorInsufficientCapabilitiesException,
      cloudFormationErrorInvalidChangeSetStatusException,
      cloudFormationErrorTokenAlreadyExistsException,
    ],
  } as const);

const executeStackRefactorOperation = () =>
  queryOperation({
    name: "ExecuteStackRefactor",
    input: ExecuteStackRefactorInput,
    output: Void,
    errors: [],
  } as const);

const getGeneratedTemplateOperation = () =>
  queryOperation({
    name: "GetGeneratedTemplate",
    input: GetGeneratedTemplateInput,
    output: GetGeneratedTemplateOutput,
    errors: [cloudFormationErrorGeneratedTemplateNotFoundException],
  } as const);

const getHookResultOperation = () =>
  queryOperation({
    name: "GetHookResult",
    input: GetHookResultInput,
    output: GetHookResultOutput,
    errors: [cloudFormationErrorHookResultNotFoundException],
  } as const);

const getStackPolicyOperation = () =>
  queryOperation({
    name: "GetStackPolicy",
    input: GetStackPolicyInput,
    output: GetStackPolicyOutput,
    errors: [],
  } as const);

const getTemplateOperation = () =>
  queryOperation({
    name: "GetTemplate",
    input: GetTemplateInput,
    output: GetTemplateOutput,
    errors: [cloudFormationErrorChangeSetNotFoundException],
  } as const);

const getTemplateSummaryOperation = () =>
  queryOperation({
    name: "GetTemplateSummary",
    input: GetTemplateSummaryInput,
    output: GetTemplateSummaryOutput,
    errors: [cloudFormationErrorStackSetNotFoundException],
  } as const);

const getTypePolicyOperation = () =>
  queryOperation({
    name: "GetTypePolicy",
    input: GetTypePolicyInput,
    output: GetTypePolicyOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
      cloudFormationErrorTypePolicyNotFoundException,
    ],
  } as const);

const importStacksToStackSetOperation = () =>
  queryOperation({
    name: "ImportStacksToStackSet",
    idempotencyTokens: ["OperationId"],
    input: ImportStacksToStackSetInput,
    output: ImportStacksToStackSetOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorLimitExceededException,
      cloudFormationErrorOperationIdAlreadyExistsException,
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
      cloudFormationErrorStaleRequestException,
    ],
  } as const);

const listChangeSetsOperation = () =>
  queryOperation({
    name: "ListChangeSets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListChangeSetsInput,
    output: ListChangeSetsOutput,
    errors: [],
  } as const);

const listExportsOperation = () =>
  queryOperation({
    name: "ListExports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListExportsInput,
    output: ListExportsOutput,
    errors: [],
  } as const);

const listGeneratedTemplatesOperation = () =>
  queryOperation({
    name: "ListGeneratedTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListGeneratedTemplatesInput,
    output: ListGeneratedTemplatesOutput,
    errors: [],
  } as const);

const listHookResultsOperation = () =>
  queryOperation({
    name: "ListHookResults",
    input: ListHookResultsInput,
    output: ListHookResultsOutput,
    errors: [cloudFormationErrorHookResultNotFoundException],
  } as const);

const listImportsOperation = () =>
  queryOperation({
    name: "ListImports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListImportsInput,
    output: ListImportsOutput,
    errors: [],
  } as const);

const listResourceScanRelatedResourcesOperation = () =>
  queryOperation({
    name: "ListResourceScanRelatedResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListResourceScanRelatedResourcesInput,
    output: ListResourceScanRelatedResourcesOutput,
    errors: [
      cloudFormationErrorResourceScanInProgressException,
      cloudFormationErrorResourceScanNotFoundException,
    ],
  } as const);

const listResourceScanResourcesOperation = () =>
  queryOperation({
    name: "ListResourceScanResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListResourceScanResourcesInput,
    output: ListResourceScanResourcesOutput,
    errors: [
      cloudFormationErrorResourceScanInProgressException,
      cloudFormationErrorResourceScanNotFoundException,
    ],
  } as const);

const listResourceScansOperation = () =>
  queryOperation({
    name: "ListResourceScans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListResourceScansInput,
    output: ListResourceScansOutput,
    errors: [],
  } as const);

const listStackInstanceResourceDriftsOperation = () =>
  queryOperation({
    name: "ListStackInstanceResourceDrifts",
    input: ListStackInstanceResourceDriftsInput,
    output: ListStackInstanceResourceDriftsOutput,
    errors: [
      cloudFormationErrorOperationNotFoundException,
      cloudFormationErrorStackInstanceNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
    ],
  } as const);

const listStackInstancesOperation = () =>
  queryOperation({
    name: "ListStackInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackInstancesInput,
    output: ListStackInstancesOutput,
    errors: [cloudFormationErrorStackSetNotFoundException],
  } as const);

const listStackRefactorActionsOperation = () =>
  queryOperation({
    name: "ListStackRefactorActions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackRefactorActionsInput,
    output: ListStackRefactorActionsOutput,
    errors: [],
  } as const);

const listStackRefactorsOperation = () =>
  queryOperation({
    name: "ListStackRefactors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackRefactorsInput,
    output: ListStackRefactorsOutput,
    errors: [],
  } as const);

const listStackResourcesOperation = () =>
  queryOperation({
    name: "ListStackResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackResourcesInput,
    output: ListStackResourcesOutput,
    errors: [],
  } as const);

const listStackSetAutoDeploymentTargetsOperation = () =>
  queryOperation({
    name: "ListStackSetAutoDeploymentTargets",
    input: ListStackSetAutoDeploymentTargetsInput,
    output: ListStackSetAutoDeploymentTargetsOutput,
    errors: [cloudFormationErrorStackSetNotFoundException],
  } as const);

const listStackSetOperationResultsOperation = () =>
  queryOperation({
    name: "ListStackSetOperationResults",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackSetOperationResultsInput,
    output: ListStackSetOperationResultsOutput,
    errors: [
      cloudFormationErrorOperationNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
    ],
  } as const);

const listStackSetOperationsOperation = () =>
  queryOperation({
    name: "ListStackSetOperations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackSetOperationsInput,
    output: ListStackSetOperationsOutput,
    errors: [cloudFormationErrorStackSetNotFoundException],
  } as const);

const listStackSetsOperation = () =>
  queryOperation({
    name: "ListStackSets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStackSetsInput,
    output: ListStackSetsOutput,
    errors: [],
  } as const);

const listStacksOperation = () =>
  queryOperation({
    name: "ListStacks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListStacksInput,
    output: ListStacksOutput,
    errors: [],
  } as const);

const listTypeRegistrationsOperation = () =>
  queryOperation({
    name: "ListTypeRegistrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListTypeRegistrationsInput,
    output: ListTypeRegistrationsOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const listTypeVersionsOperation = () =>
  queryOperation({
    name: "ListTypeVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListTypeVersionsInput,
    output: ListTypeVersionsOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const listTypesOperation = () =>
  queryOperation({
    name: "ListTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListTypesInput,
    output: ListTypesOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const publishTypeOperation = () =>
  queryOperation({
    name: "PublishType",
    input: PublishTypeInput,
    output: PublishTypeOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const putTypePolicyOperation = () =>
  queryOperation({
    name: "PutTypePolicy",
    input: PutTypePolicyInput,
    output: PutTypePolicyOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
      cloudFormationErrorValidationException,
    ],
  } as const);

const recordHandlerProgressOperation = () =>
  queryOperation({
    name: "RecordHandlerProgress",
    input: RecordHandlerProgressInput,
    output: RecordHandlerProgressOutput,
    errors: [
      cloudFormationErrorInvalidStateTransitionException,
      cloudFormationErrorOperationStatusCheckFailedException,
    ],
  } as const);

const registerPublisherOperation = () =>
  queryOperation({
    name: "RegisterPublisher",
    input: RegisterPublisherInput,
    output: RegisterPublisherOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const registerTypeOperation = () =>
  queryOperation({
    name: "RegisterType",
    input: RegisterTypeInput,
    output: RegisterTypeOutput,
    errors: [cloudFormationErrorCFNRegistryException],
  } as const);

const removeAliasOperation = () =>
  queryOperation({
    name: "RemoveAlias",
    input: RemoveAliasInput,
    output: Void,
    errors: [],
  } as const);

const rollbackStackOperation = () =>
  queryOperation({
    name: "RollbackStack",
    input: RollbackStackInput,
    output: RollbackStackOutput,
    errors: [cloudFormationErrorTokenAlreadyExistsException],
  } as const);

const setAliasOperation = () =>
  queryOperation({
    name: "SetAlias",
    input: SetAliasInput,
    output: Void,
    errors: [
      cloudFormationErrorAlreadyExistsException,
      cloudFormationErrorLimitExceededException,
    ],
  } as const);

const setStackPolicyOperation = () =>
  queryOperation({
    name: "SetStackPolicy",
    input: SetStackPolicyInput,
    output: Void,
    errors: [],
  } as const);

const setTypeConfigurationOperation = () =>
  queryOperation({
    name: "SetTypeConfiguration",
    input: SetTypeConfigurationInput,
    output: SetTypeConfigurationOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const setTypeDefaultVersionOperation = () =>
  queryOperation({
    name: "SetTypeDefaultVersion",
    input: SetTypeDefaultVersionInput,
    output: SetTypeDefaultVersionOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const signalResourceOperation = () =>
  queryOperation({
    name: "SignalResource",
    input: SignalResourceInput,
    output: Void,
    errors: [],
  } as const);

const startResourceScanOperation = () =>
  queryOperation({
    name: "StartResourceScan",
    input: StartResourceScanInput,
    output: StartResourceScanOutput,
    errors: [
      cloudFormationErrorResourceScanInProgressException,
      cloudFormationErrorResourceScanLimitExceededException,
    ],
  } as const);

const stopStackSetOperationOperation = () =>
  queryOperation({
    name: "StopStackSetOperation",
    input: StopStackSetOperationInput,
    output: StopStackSetOperationOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
    ],
  } as const);

const testTypeOperation = () =>
  queryOperation({
    name: "TestType",
    input: TestTypeInput,
    output: TestTypeOutput,
    errors: [
      cloudFormationErrorCFNRegistryException,
      cloudFormationErrorTypeNotFoundException,
    ],
  } as const);

const updateGeneratedTemplateOperation = () =>
  queryOperation({
    name: "UpdateGeneratedTemplate",
    input: UpdateGeneratedTemplateInput,
    output: UpdateGeneratedTemplateOutput,
    errors: [
      cloudFormationErrorAlreadyExistsException,
      cloudFormationErrorGeneratedTemplateNotFoundException,
      cloudFormationErrorLimitExceededException,
    ],
  } as const);

const updateStackOperation = () =>
  queryOperation({
    name: "UpdateStack",
    input: UpdateStackInput,
    output: UpdateStackOutput,
    errors: [
      cloudFormationErrorInsufficientCapabilitiesException,
      cloudFormationErrorTokenAlreadyExistsException,
    ],
  } as const);

const updateStackInstancesOperation = () =>
  queryOperation({
    name: "UpdateStackInstances",
    idempotencyTokens: ["OperationId"],
    input: UpdateStackInstancesInput,
    output: UpdateStackInstancesOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationIdAlreadyExistsException,
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackInstanceNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
      cloudFormationErrorStaleRequestException,
    ],
  } as const);

const updateStackSetOperation = () =>
  queryOperation({
    name: "UpdateStackSet",
    idempotencyTokens: ["OperationId"],
    input: UpdateStackSetInput,
    output: UpdateStackSetOutput,
    errors: [
      cloudFormationErrorInvalidOperationException,
      cloudFormationErrorOperationIdAlreadyExistsException,
      cloudFormationErrorOperationInProgressException,
      cloudFormationErrorStackInstanceNotFoundException,
      cloudFormationErrorStackSetNotFoundException,
      cloudFormationErrorStaleRequestException,
    ],
  } as const);

const updateTerminationProtectionOperation = () =>
  queryOperation({
    name: "UpdateTerminationProtection",
    input: UpdateTerminationProtectionInput,
    output: UpdateTerminationProtectionOutput,
    errors: [],
  } as const);

const validateTemplateOperation = () =>
  queryOperation({
    name: "ValidateTemplate",
    input: ValidateTemplateInput,
    output: ValidateTemplateOutput,
    errors: [],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  cloudFormationService.version,
);

/** Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization. */
export const makeActivateOrganizationsAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      activateOrganizationsAccessOperation(),
    ),
  );

/** Activates a public third-party extension, such as a resource or module, to make it available for use in stack templates in your current account and Region. It can also create CloudFormation Hooks, which allow you to evaluate resource configurations before CloudFormation provisions them. Hooks integrate with both CloudFormation and Cloud Control API operations. */
export const makeActivateType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(activateTypeOperation()),
  );

/** Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry in your current account and Region. */
export const makeBatchDescribeTypeConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      batchDescribeTypeConfigurationsOperation(),
    ),
  );

/** Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration. Success means AWS accepted the request. */
export const makeCancelUpdateStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(cancelUpdateStackOperation()),
  );

/** Continues rolling back a stack from UPDATE_ROLLBACK_FAILED to UPDATE_ROLLBACK_COMPLETE state. Depending on the cause of the failure, you can manually fix the error and continue the rollback. By continuing the rollback, you can return your stack to a working state (the UPDATE_ROLLBACK_COMPLETE state) and then try to update the stack again. */
export const makeContinueUpdateRollback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(continueUpdateRollbackOperation()),
  );

/** Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack. */
export const makeCreateChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(createChangeSetOperation()),
  );

/** Creates a template from existing resources that are not already managed with CloudFormation. You can check the status of the template generation using the DescribeGeneratedTemplate API action. */
export const makeCreateGeneratedTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      createGeneratedTemplateOperation(),
    ),
  );

/** Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the DescribeStacks operation. */
export const makeCreateStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(createStackOperation()),
  );

/** Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either Accounts or DeploymentTargets, and you must specify at least one value for Regions. */
export const makeCreateStackInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(createStackInstancesOperation()),
  );

/** Creates a refactor across multiple stacks, with the list of stacks and resources that are affected. */
export const makeCreateStackRefactor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(createStackRefactorOperation()),
  );

/** Creates a StackSet. */
export const makeCreateStackSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(createStackSetOperation()),
  );

/** Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization. */
export const makeDeactivateOrganizationsAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      deactivateOrganizationsAccessOperation(),
    ),
  );

/** Deactivates a public third-party extension, such as a resource or module, or a CloudFormation Hook when you no longer use it. */
export const makeDeactivateType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deactivateTypeOperation()),
  );

/** Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set. */
export const makeDeleteChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deleteChangeSetOperation()),
  );

/** Deleted a generated template. Success means AWS accepted the request. */
export const makeDeleteGeneratedTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      deleteGeneratedTemplateOperation(),
    ),
  );

/** Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the DescribeStacks operation if the deletion has been completed successfully. Success means AWS accepted the request. */
export const makeDeleteStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deleteStackOperation()),
  );

/** Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions. */
export const makeDeleteStackInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deleteStackInstancesOperation()),
  );

/** Deletes a StackSet. Before you can delete a StackSet, all its member stack instances must be deleted. For more information about how to complete this, see DeleteStackInstances. */
export const makeDeleteStackSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deleteStackSetOperation()),
  );

/** Deletes the type policy for a private resource type. The type must be in your current account and Region. After you delete the policy, other accounts can't use the type. Only the management account can call this action. The account must belong to an organization in Organizations. */
export const makeDeleteTypePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deleteTypePolicyOperation()),
  );

/** Marks an extension or extension version as DEPRECATED in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations. */
export const makeDeregisterType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(deregisterTypeOperation()),
  );

/** Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see Understand CloudFormation quotas in the CloudFormation User Guide. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
export const makeDescribeAccountLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeAccountLimitsOperation()),
  );

/** Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see Update CloudFormation stacks using change sets in the CloudFormation User Guide. This call returns one page. Use describeChangeSetPages to read subsequent pages. */
export const makeDescribeChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeChangeSetOperation()),
  );

/** Returns Hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set. */
export const makeDescribeChangeSetHooks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeChangeSetHooksOperation()),
  );

/** Returns CloudFormation events based on flexible query criteria. Groups events by operation ID, enabling you to focus on individual stack operations during deployment. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeEventsOperation()),
  );

/** Describes a generated template. The output includes details about the progress of the creation of a generated template started by a CreateGeneratedTemplate API action or the update of a generated template started with an UpdateGeneratedTemplate API action. */
export const makeDescribeGeneratedTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      describeGeneratedTemplateOperation(),
    ),
  );

/** Retrieves information about the account's OrganizationAccess status. This API can be called either by the management account or the delegated administrator by using the CallAs parameter. This API can also be called without the CallAs parameter by the management account. */
export const makeDescribeOrganizationsAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      describeOrganizationsAccessOperation(),
    ),
  );

/** Returns information about a CloudFormation extension publisher. */
export const makeDescribePublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describePublisherOperation()),
  );

/** Describes details of a resource scan. */
export const makeDescribeResourceScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeResourceScanOperation()),
  );

/** Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
export const makeDescribeStackDriftDetectionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      describeStackDriftDetectionStatusOperation(),
    ),
  );

/** Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. This call returns one page. Use describeStackEventsPages to read subsequent pages. */
export const makeDescribeStackEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStackEventsOperation()),
  );

/** Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region. */
export const makeDescribeStackInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStackInstanceOperation()),
  );

/** Describes the stack refactor status. */
export const makeDescribeStackRefactor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStackRefactorOperation()),
  );

/** Returns a description of the specified resource in the specified stack. */
export const makeDescribeStackResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStackResourceOperation()),
  );

/** Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift. This call returns one page. Use describeStackResourceDriftsPages to read subsequent pages. */
export const makeDescribeStackResourceDrifts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      describeStackResourceDriftsOperation(),
    ),
  );

/** Returns Amazon Web Services resource descriptions for running and deleted stacks. If StackName is specified, all the associated resources that are part of the stack are returned. If PhysicalResourceId is specified, the associated resources of the stack that the resource belongs to are returned. */
export const makeDescribeStackResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStackResourcesOperation()),
  );

/** Returns the description of the specified StackSet. */
export const makeDescribeStackSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStackSetOperation()),
  );

/** Returns the description of the specified StackSet operation. */
export const makeDescribeStackSetOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      describeStackSetOperationOperation(),
    ),
  );

/** Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. This call returns one page. Use describeStacksPages to read subsequent pages. */
export const makeDescribeStacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeStacksOperation()),
  );

/** Returns detailed information about an extension from the CloudFormation registry in your current account and Region. */
export const makeDescribeType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(describeTypeOperation()),
  );

/** Returns information about an extension's registration, including its current status and type and version identifiers. */
export const makeDescribeTypeRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      describeTypeRegistrationOperation(),
    ),
  );

/** Detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
export const makeDetectStackDrift = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(detectStackDriftOperation()),
  );

/** Returns information about whether a resource's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
export const makeDetectStackResourceDrift = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      detectStackResourceDriftOperation(),
    ),
  );

/** Detect drift on a StackSet. When CloudFormation performs drift detection on a StackSet, it performs drift detection on the stack associated with each stack instance in the StackSet. For more information, see Performing drift detection on CloudFormation StackSets. */
export const makeDetectStackSetDrift = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(detectStackSetDriftOperation()),
  );

/** Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template. */
export const makeEstimateTemplateCost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(estimateTemplateCostOperation()),
  );

/** Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the DescribeStacks action to view the status of the update. */
export const makeExecuteChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(executeChangeSetOperation()),
  );

/** Executes the stack refactor operation. Success means AWS accepted the request. */
export const makeExecuteStackRefactor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(executeStackRefactorOperation()),
  );

/** Retrieves a generated template. If the template is in an InProgress or Pending status then the template returned will be the template when the template was last in a Complete status. If the template has not yet been in a Complete status then an empty template will be returned. */
export const makeGetGeneratedTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(getGeneratedTemplateOperation()),
  );

/** Retrieves detailed information and remediation guidance for a Hook invocation result. */
export const makeGetHookResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(getHookResultOperation()),
  );

/** Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned. */
export const makeGetStackPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(getStackPolicyOperation()),
  );

/** Returns the template body for a specified stack. You can get the template for running or deleted stacks. */
export const makeGetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(getTemplateOperation()),
  );

/** Returns information about a new or existing template. The GetTemplateSummary action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or StackSet. */
export const makeGetTemplateSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(getTemplateSummaryOperation()),
  );

/** Returns the type policy for a private resource type. The type must be in your current account and Region. A type policy says which accounts can use the type. Those accounts are in your organization. Only the management account can call this action. The account must belong to an organization in Organizations. */
export const makeGetTypePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(getTypePolicyOperation()),
  );

/** Import existing stacks into a new StackSets. Use the stack import operation to import up to 10 stacks into a new StackSet in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import. */
export const makeImportStacksToStackSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(importStacksToStackSetOperation()),
  );

/** Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the CREATE_IN_PROGRESS or CREATE_PENDING state. This call returns one page. Use listChangeSetsPages to read subsequent pages. */
export const makeListChangeSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listChangeSetsOperation()),
  );

/** Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the Fn::ImportValue function. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listExportsOperation()),
  );

/** Lists your generated templates in this Region. This call returns one page. Use listGeneratedTemplatesPages to read subsequent pages. */
export const makeListGeneratedTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listGeneratedTemplatesOperation()),
  );

/** Returns summaries of invoked Hooks. For more information, see View invocation summaries for CloudFormation Hooks in the CloudFormation Hooks User Guide. */
export const makeListHookResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listHookResultsOperation()),
  );

/** Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see ListExports. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listImportsOperation()),
  );

/** Lists the related resources for a list of resources from a resource scan. The response indicates whether each returned resource is already managed by CloudFormation. This call returns one page. Use listResourceScanRelatedResourcesPages to read subsequent pages. */
export const makeListResourceScanRelatedResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      listResourceScanRelatedResourcesOperation(),
    ),
  );

/** Lists the resources from a resource scan. The results can be filtered by resource identifier, resource type prefix, tag key, and tag value. Only resources that match all specified filters are returned. The response indicates whether each returned resource is already managed by CloudFormation. This call returns one page. Use listResourceScanResourcesPages to read subsequent pages. */
export const makeListResourceScanResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      listResourceScanResourcesOperation(),
    ),
  );

/** List the resource scans from newest to oldest. By default it will return up to 10 resource scans. This call returns one page. Use listResourceScansPages to read subsequent pages. */
export const makeListResourceScans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listResourceScansOperation()),
  );

/** Returns drift information for resources in a stack instance. */
export const makeListStackInstanceResourceDrifts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      listStackInstanceResourceDriftsOperation(),
    ),
  );

/** Returns summary information about stack instances that are associated with the specified StackSet. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status. This call returns one page. Use listStackInstancesPages to read subsequent pages. */
export const makeListStackInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listStackInstancesOperation()),
  );

/** Lists the stack refactor actions that will be taken after calling the ExecuteStackRefactor action. This call returns one page. Use listStackRefactorActionsPages to read subsequent pages. */
export const makeListStackRefactorActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      listStackRefactorActionsOperation(),
    ),
  );

/** Lists all account stack refactor operations and their statuses. This call returns one page. Use listStackRefactorsPages to read subsequent pages. */
export const makeListStackRefactors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listStackRefactorsOperation()),
  );

/** Returns descriptions of all resources of the specified stack. This call returns one page. Use listStackResourcesPages to read subsequent pages. */
export const makeListStackResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listStackResourcesOperation()),
  );

/** Returns summary information about deployment targets for a StackSet. */
export const makeListStackSetAutoDeploymentTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      listStackSetAutoDeploymentTargetsOperation(),
    ),
  );

/** Returns summary information about the results of a StackSet operation. This call returns one page. Use listStackSetOperationResultsPages to read subsequent pages. */
export const makeListStackSetOperationResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      listStackSetOperationResultsOperation(),
    ),
  );

/** Returns summary information about operations performed on a StackSet. This call returns one page. Use listStackSetOperationsPages to read subsequent pages. */
export const makeListStackSetOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listStackSetOperationsOperation()),
  );

/** Returns summary information about StackSets that are associated with the user. This call returns one page. Use listStackSetsPages to read subsequent pages. */
export const makeListStackSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listStackSetsOperation()),
  );

/** Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted). This call returns one page. Use listStacksPages to read subsequent pages. */
export const makeListStacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listStacksOperation()),
  );

/** Returns a list of registration tokens for the specified extension(s). This call returns one page. Use listTypeRegistrationsPages to read subsequent pages. */
export const makeListTypeRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listTypeRegistrationsOperation()),
  );

/** Returns summary information about the versions of an extension. This call returns one page. Use listTypeVersionsPages to read subsequent pages. */
export const makeListTypeVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listTypeVersionsOperation()),
  );

/** Returns summary information about all extensions, including your private resource types, modules, and Hooks as well as all public extensions from Amazon Web Services and third-party publishers. This call returns one page. Use listTypesPages to read subsequent pages. */
export const makeListTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(listTypesOperation()),
  );

/** Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see Publishing extensions to make them available for public use in the CloudFormation Command Line Interface (CLI) User Guide. */
export const makePublishType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(publishTypeOperation()),
  );

/** Creates or replaces the type policy for a private resource type. The type must be in your current account and Region. A type policy shares the type with other accounts. Those accounts are in your organization in Organizations. Allowed accounts can use the type in their templates. They refer to it by its type name. They don't need to register or activate it. */
export const makePutTypePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(putTypePolicyOperation()),
  );

/** Reports progress of a resource handler to CloudFormation. */
export const makeRecordHandlerProgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(recordHandlerProgressOperation()),
  );

/** Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions. */
export const makeRegisterPublisher = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(registerPublisherOperation()),
  );

/** Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes: */
export const makeRegisterType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(registerTypeOperation()),
  );

/** Removes an alias from a stack. After the alias is removed successfully, it can no longer be used to reference the stack in API calls. Success means AWS accepted the request. */
export const makeRemoveAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(removeAliasOperation()),
  );

/** When specifying RollbackStack, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the DescribeStacks operation. */
export const makeRollbackStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(rollbackStackOperation()),
  );

/** Assigns an alias to an existing stack. An alias is an alternative name for a stack that can be used in place of the stack name in any CloudFormation API call that accepts the StackName parameter. This enables you to effectively rename a stack without recreating it. Success means AWS accepted the request. */
export const makeSetAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(setAliasOperation()),
  );

/** Sets a stack policy for a specified stack. Success means AWS accepted the request. */
export const makeSetStackPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(setStackPolicyOperation()),
  );

/** Specifies the configuration data for a CloudFormation extension, such as a resource or Hook, in the given account and Region. */
export const makeSetTypeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(setTypeConfigurationOperation()),
  );

/** Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations. */
export const makeSetTypeDefaultVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(setTypeDefaultVersionOperation()),
  );

/** Sends a signal to the specified resource with a success or failure status. You can use the SignalResource operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The SignalResource operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance. Success means AWS accepted the request. */
export const makeSignalResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(signalResourceOperation()),
  );

/** Starts a scan of the resources in this account in this Region. You can the status of a scan using the ListResourceScans API action. */
export const makeStartResourceScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(startResourceScanOperation()),
  );

/** Stops an in-progress operation on a StackSet and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete. */
export const makeStopStackSetOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(stopStackSetOperationOperation()),
  );

/** Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry. */
export const makeTestType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(testTypeOperation()),
  );

/** Updates a generated template. This can be used to change the name, add and remove resources, refresh resources, and change the DeletionPolicy and UpdateReplacePolicy settings. You can check the status of the update to the generated template using the DescribeGeneratedTemplate API action. */
export const makeUpdateGeneratedTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      updateGeneratedTemplateOperation(),
    ),
  );

/** Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the DescribeStacks action. */
export const makeUpdateStack = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(updateStackOperation()),
  );

/** Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. */
export const makeUpdateStackInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(updateStackInstancesOperation()),
  );

/** Updates the StackSet and associated stack instances in the specified accounts and Amazon Web Services Regions. */
export const makeUpdateStackSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(updateStackSetOperation()),
  );

/** Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see Protect a CloudFormation stack from being deleted in the CloudFormation User Guide. */
export const makeUpdateTerminationProtection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(
      updateTerminationProtectionOperation(),
    ),
  );

/** Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error. */
export const makeValidateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudFormationService)(validateTemplateOperation()),
  );

/** The makeCloudFormationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFormationClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudFormationService);
    const bindOperationPages = aws.bindOperationPages(cloudFormationService);
    const describeAccountLimitsOperationDefinition =
      describeAccountLimitsOperation();
    const describeChangeSetOperationDefinition = describeChangeSetOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const describeStackEventsOperationDefinition =
      describeStackEventsOperation();
    const describeStackResourceDriftsOperationDefinition =
      describeStackResourceDriftsOperation();
    const describeStacksOperationDefinition = describeStacksOperation();
    const listChangeSetsOperationDefinition = listChangeSetsOperation();
    const listExportsOperationDefinition = listExportsOperation();
    const listGeneratedTemplatesOperationDefinition =
      listGeneratedTemplatesOperation();
    const listImportsOperationDefinition = listImportsOperation();
    const listResourceScanRelatedResourcesOperationDefinition =
      listResourceScanRelatedResourcesOperation();
    const listResourceScanResourcesOperationDefinition =
      listResourceScanResourcesOperation();
    const listResourceScansOperationDefinition = listResourceScansOperation();
    const listStackInstancesOperationDefinition = listStackInstancesOperation();
    const listStackRefactorActionsOperationDefinition =
      listStackRefactorActionsOperation();
    const listStackRefactorsOperationDefinition = listStackRefactorsOperation();
    const listStackResourcesOperationDefinition = listStackResourcesOperation();
    const listStackSetOperationResultsOperationDefinition =
      listStackSetOperationResultsOperation();
    const listStackSetOperationsOperationDefinition =
      listStackSetOperationsOperation();
    const listStackSetsOperationDefinition = listStackSetsOperation();
    const listStacksOperationDefinition = listStacksOperation();
    const listTypeRegistrationsOperationDefinition =
      listTypeRegistrationsOperation();
    const listTypeVersionsOperationDefinition = listTypeVersionsOperation();
    const listTypesOperationDefinition = listTypesOperation();
    return {
      /** Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization. */
      activateOrganizationsAccess: bindOperation(
        activateOrganizationsAccessOperation(),
      ),
      /** Activates a public third-party extension, such as a resource or module, to make it available for use in stack templates in your current account and Region. It can also create CloudFormation Hooks, which allow you to evaluate resource configurations before CloudFormation provisions them. Hooks integrate with both CloudFormation and Cloud Control API operations. */
      activateType: bindOperation(activateTypeOperation()),
      /** Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry in your current account and Region. */
      batchDescribeTypeConfigurations: bindOperation(
        batchDescribeTypeConfigurationsOperation(),
      ),
      /** Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration. Success means AWS accepted the request. */
      cancelUpdateStack: bindOperation(cancelUpdateStackOperation()),
      /** Continues rolling back a stack from UPDATE_ROLLBACK_FAILED to UPDATE_ROLLBACK_COMPLETE state. Depending on the cause of the failure, you can manually fix the error and continue the rollback. By continuing the rollback, you can return your stack to a working state (the UPDATE_ROLLBACK_COMPLETE state) and then try to update the stack again. */
      continueUpdateRollback: bindOperation(continueUpdateRollbackOperation()),
      /** Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack. */
      createChangeSet: bindOperation(createChangeSetOperation()),
      /** Creates a template from existing resources that are not already managed with CloudFormation. You can check the status of the template generation using the DescribeGeneratedTemplate API action. */
      createGeneratedTemplate: bindOperation(
        createGeneratedTemplateOperation(),
      ),
      /** Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the DescribeStacks operation. */
      createStack: bindOperation(createStackOperation()),
      /** Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either Accounts or DeploymentTargets, and you must specify at least one value for Regions. */
      createStackInstances: bindOperation(createStackInstancesOperation()),
      /** Creates a refactor across multiple stacks, with the list of stacks and resources that are affected. */
      createStackRefactor: bindOperation(createStackRefactorOperation()),
      /** Creates a StackSet. */
      createStackSet: bindOperation(createStackSetOperation()),
      /** Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization. */
      deactivateOrganizationsAccess: bindOperation(
        deactivateOrganizationsAccessOperation(),
      ),
      /** Deactivates a public third-party extension, such as a resource or module, or a CloudFormation Hook when you no longer use it. */
      deactivateType: bindOperation(deactivateTypeOperation()),
      /** Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set. */
      deleteChangeSet: bindOperation(deleteChangeSetOperation()),
      /** Deleted a generated template. Success means AWS accepted the request. */
      deleteGeneratedTemplate: bindOperation(
        deleteGeneratedTemplateOperation(),
      ),
      /** Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the DescribeStacks operation if the deletion has been completed successfully. Success means AWS accepted the request. */
      deleteStack: bindOperation(deleteStackOperation()),
      /** Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions. */
      deleteStackInstances: bindOperation(deleteStackInstancesOperation()),
      /** Deletes a StackSet. Before you can delete a StackSet, all its member stack instances must be deleted. For more information about how to complete this, see DeleteStackInstances. */
      deleteStackSet: bindOperation(deleteStackSetOperation()),
      /** Deletes the type policy for a private resource type. The type must be in your current account and Region. After you delete the policy, other accounts can't use the type. Only the management account can call this action. The account must belong to an organization in Organizations. */
      deleteTypePolicy: bindOperation(deleteTypePolicyOperation()),
      /** Marks an extension or extension version as DEPRECATED in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations. */
      deregisterType: bindOperation(deregisterTypeOperation()),
      /** Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see Understand CloudFormation quotas in the CloudFormation User Guide. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
      describeAccountLimits: bindOperation(
        describeAccountLimitsOperationDefinition,
      ),
      /** Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see Update CloudFormation stacks using change sets in the CloudFormation User Guide. This call returns one page. Use describeChangeSetPages to read subsequent pages. */
      describeChangeSet: bindOperation(describeChangeSetOperationDefinition),
      /** Returns Hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set. */
      describeChangeSetHooks: bindOperation(describeChangeSetHooksOperation()),
      /** Returns CloudFormation events based on flexible query criteria. Groups events by operation ID, enabling you to focus on individual stack operations during deployment. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Describes a generated template. The output includes details about the progress of the creation of a generated template started by a CreateGeneratedTemplate API action or the update of a generated template started with an UpdateGeneratedTemplate API action. */
      describeGeneratedTemplate: bindOperation(
        describeGeneratedTemplateOperation(),
      ),
      /** Retrieves information about the account's OrganizationAccess status. This API can be called either by the management account or the delegated administrator by using the CallAs parameter. This API can also be called without the CallAs parameter by the management account. */
      describeOrganizationsAccess: bindOperation(
        describeOrganizationsAccessOperation(),
      ),
      /** Returns information about a CloudFormation extension publisher. */
      describePublisher: bindOperation(describePublisherOperation()),
      /** Describes details of a resource scan. */
      describeResourceScan: bindOperation(describeResourceScanOperation()),
      /** Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
      describeStackDriftDetectionStatus: bindOperation(
        describeStackDriftDetectionStatusOperation(),
      ),
      /** Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. This call returns one page. Use describeStackEventsPages to read subsequent pages. */
      describeStackEvents: bindOperation(
        describeStackEventsOperationDefinition,
      ),
      /** Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region. */
      describeStackInstance: bindOperation(describeStackInstanceOperation()),
      /** Describes the stack refactor status. */
      describeStackRefactor: bindOperation(describeStackRefactorOperation()),
      /** Returns a description of the specified resource in the specified stack. */
      describeStackResource: bindOperation(describeStackResourceOperation()),
      /** Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift. This call returns one page. Use describeStackResourceDriftsPages to read subsequent pages. */
      describeStackResourceDrifts: bindOperation(
        describeStackResourceDriftsOperationDefinition,
      ),
      /** Returns Amazon Web Services resource descriptions for running and deleted stacks. If StackName is specified, all the associated resources that are part of the stack are returned. If PhysicalResourceId is specified, the associated resources of the stack that the resource belongs to are returned. */
      describeStackResources: bindOperation(describeStackResourcesOperation()),
      /** Returns the description of the specified StackSet. */
      describeStackSet: bindOperation(describeStackSetOperation()),
      /** Returns the description of the specified StackSet operation. */
      describeStackSetOperation: bindOperation(
        describeStackSetOperationOperation(),
      ),
      /** Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. This call returns one page. Use describeStacksPages to read subsequent pages. */
      describeStacks: bindOperation(describeStacksOperationDefinition),
      /** Returns detailed information about an extension from the CloudFormation registry in your current account and Region. */
      describeType: bindOperation(describeTypeOperation()),
      /** Returns information about an extension's registration, including its current status and type and version identifiers. */
      describeTypeRegistration: bindOperation(
        describeTypeRegistrationOperation(),
      ),
      /** Detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
      detectStackDrift: bindOperation(detectStackDriftOperation()),
      /** Returns information about whether a resource's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. */
      detectStackResourceDrift: bindOperation(
        detectStackResourceDriftOperation(),
      ),
      /** Detect drift on a StackSet. When CloudFormation performs drift detection on a StackSet, it performs drift detection on the stack associated with each stack instance in the StackSet. For more information, see Performing drift detection on CloudFormation StackSets. */
      detectStackSetDrift: bindOperation(detectStackSetDriftOperation()),
      /** Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template. */
      estimateTemplateCost: bindOperation(estimateTemplateCostOperation()),
      /** Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the DescribeStacks action to view the status of the update. */
      executeChangeSet: bindOperation(executeChangeSetOperation()),
      /** Executes the stack refactor operation. Success means AWS accepted the request. */
      executeStackRefactor: bindOperation(executeStackRefactorOperation()),
      /** Retrieves a generated template. If the template is in an InProgress or Pending status then the template returned will be the template when the template was last in a Complete status. If the template has not yet been in a Complete status then an empty template will be returned. */
      getGeneratedTemplate: bindOperation(getGeneratedTemplateOperation()),
      /** Retrieves detailed information and remediation guidance for a Hook invocation result. */
      getHookResult: bindOperation(getHookResultOperation()),
      /** Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned. */
      getStackPolicy: bindOperation(getStackPolicyOperation()),
      /** Returns the template body for a specified stack. You can get the template for running or deleted stacks. */
      getTemplate: bindOperation(getTemplateOperation()),
      /** Returns information about a new or existing template. The GetTemplateSummary action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or StackSet. */
      getTemplateSummary: bindOperation(getTemplateSummaryOperation()),
      /** Returns the type policy for a private resource type. The type must be in your current account and Region. A type policy says which accounts can use the type. Those accounts are in your organization. Only the management account can call this action. The account must belong to an organization in Organizations. */
      getTypePolicy: bindOperation(getTypePolicyOperation()),
      /** Import existing stacks into a new StackSets. Use the stack import operation to import up to 10 stacks into a new StackSet in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import. */
      importStacksToStackSet: bindOperation(importStacksToStackSetOperation()),
      /** Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the CREATE_IN_PROGRESS or CREATE_PENDING state. This call returns one page. Use listChangeSetsPages to read subsequent pages. */
      listChangeSets: bindOperation(listChangeSetsOperationDefinition),
      /** Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the Fn::ImportValue function. This call returns one page. Use listExportsPages to read subsequent pages. */
      listExports: bindOperation(listExportsOperationDefinition),
      /** Lists your generated templates in this Region. This call returns one page. Use listGeneratedTemplatesPages to read subsequent pages. */
      listGeneratedTemplates: bindOperation(
        listGeneratedTemplatesOperationDefinition,
      ),
      /** Returns summaries of invoked Hooks. For more information, see View invocation summaries for CloudFormation Hooks in the CloudFormation Hooks User Guide. */
      listHookResults: bindOperation(listHookResultsOperation()),
      /** Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see ListExports. This call returns one page. Use listImportsPages to read subsequent pages. */
      listImports: bindOperation(listImportsOperationDefinition),
      /** Lists the related resources for a list of resources from a resource scan. The response indicates whether each returned resource is already managed by CloudFormation. This call returns one page. Use listResourceScanRelatedResourcesPages to read subsequent pages. */
      listResourceScanRelatedResources: bindOperation(
        listResourceScanRelatedResourcesOperationDefinition,
      ),
      /** Lists the resources from a resource scan. The results can be filtered by resource identifier, resource type prefix, tag key, and tag value. Only resources that match all specified filters are returned. The response indicates whether each returned resource is already managed by CloudFormation. This call returns one page. Use listResourceScanResourcesPages to read subsequent pages. */
      listResourceScanResources: bindOperation(
        listResourceScanResourcesOperationDefinition,
      ),
      /** List the resource scans from newest to oldest. By default it will return up to 10 resource scans. This call returns one page. Use listResourceScansPages to read subsequent pages. */
      listResourceScans: bindOperation(listResourceScansOperationDefinition),
      /** Returns drift information for resources in a stack instance. */
      listStackInstanceResourceDrifts: bindOperation(
        listStackInstanceResourceDriftsOperation(),
      ),
      /** Returns summary information about stack instances that are associated with the specified StackSet. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status. This call returns one page. Use listStackInstancesPages to read subsequent pages. */
      listStackInstances: bindOperation(listStackInstancesOperationDefinition),
      /** Lists the stack refactor actions that will be taken after calling the ExecuteStackRefactor action. This call returns one page. Use listStackRefactorActionsPages to read subsequent pages. */
      listStackRefactorActions: bindOperation(
        listStackRefactorActionsOperationDefinition,
      ),
      /** Lists all account stack refactor operations and their statuses. This call returns one page. Use listStackRefactorsPages to read subsequent pages. */
      listStackRefactors: bindOperation(listStackRefactorsOperationDefinition),
      /** Returns descriptions of all resources of the specified stack. This call returns one page. Use listStackResourcesPages to read subsequent pages. */
      listStackResources: bindOperation(listStackResourcesOperationDefinition),
      /** Returns summary information about deployment targets for a StackSet. */
      listStackSetAutoDeploymentTargets: bindOperation(
        listStackSetAutoDeploymentTargetsOperation(),
      ),
      /** Returns summary information about the results of a StackSet operation. This call returns one page. Use listStackSetOperationResultsPages to read subsequent pages. */
      listStackSetOperationResults: bindOperation(
        listStackSetOperationResultsOperationDefinition,
      ),
      /** Returns summary information about operations performed on a StackSet. This call returns one page. Use listStackSetOperationsPages to read subsequent pages. */
      listStackSetOperations: bindOperation(
        listStackSetOperationsOperationDefinition,
      ),
      /** Returns summary information about StackSets that are associated with the user. This call returns one page. Use listStackSetsPages to read subsequent pages. */
      listStackSets: bindOperation(listStackSetsOperationDefinition),
      /** Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted). This call returns one page. Use listStacksPages to read subsequent pages. */
      listStacks: bindOperation(listStacksOperationDefinition),
      /** Returns a list of registration tokens for the specified extension(s). This call returns one page. Use listTypeRegistrationsPages to read subsequent pages. */
      listTypeRegistrations: bindOperation(
        listTypeRegistrationsOperationDefinition,
      ),
      /** Returns summary information about the versions of an extension. This call returns one page. Use listTypeVersionsPages to read subsequent pages. */
      listTypeVersions: bindOperation(listTypeVersionsOperationDefinition),
      /** Returns summary information about all extensions, including your private resource types, modules, and Hooks as well as all public extensions from Amazon Web Services and third-party publishers. This call returns one page. Use listTypesPages to read subsequent pages. */
      listTypes: bindOperation(listTypesOperationDefinition),
      /** Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see Publishing extensions to make them available for public use in the CloudFormation Command Line Interface (CLI) User Guide. */
      publishType: bindOperation(publishTypeOperation()),
      /** Creates or replaces the type policy for a private resource type. The type must be in your current account and Region. A type policy shares the type with other accounts. Those accounts are in your organization in Organizations. Allowed accounts can use the type in their templates. They refer to it by its type name. They don't need to register or activate it. */
      putTypePolicy: bindOperation(putTypePolicyOperation()),
      /** Reports progress of a resource handler to CloudFormation. */
      recordHandlerProgress: bindOperation(recordHandlerProgressOperation()),
      /** Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions. */
      registerPublisher: bindOperation(registerPublisherOperation()),
      /** Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes: */
      registerType: bindOperation(registerTypeOperation()),
      /** Removes an alias from a stack. After the alias is removed successfully, it can no longer be used to reference the stack in API calls. Success means AWS accepted the request. */
      removeAlias: bindOperation(removeAliasOperation()),
      /** When specifying RollbackStack, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the DescribeStacks operation. */
      rollbackStack: bindOperation(rollbackStackOperation()),
      /** Assigns an alias to an existing stack. An alias is an alternative name for a stack that can be used in place of the stack name in any CloudFormation API call that accepts the StackName parameter. This enables you to effectively rename a stack without recreating it. Success means AWS accepted the request. */
      setAlias: bindOperation(setAliasOperation()),
      /** Sets a stack policy for a specified stack. Success means AWS accepted the request. */
      setStackPolicy: bindOperation(setStackPolicyOperation()),
      /** Specifies the configuration data for a CloudFormation extension, such as a resource or Hook, in the given account and Region. */
      setTypeConfiguration: bindOperation(setTypeConfigurationOperation()),
      /** Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations. */
      setTypeDefaultVersion: bindOperation(setTypeDefaultVersionOperation()),
      /** Sends a signal to the specified resource with a success or failure status. You can use the SignalResource operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The SignalResource operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance. Success means AWS accepted the request. */
      signalResource: bindOperation(signalResourceOperation()),
      /** Starts a scan of the resources in this account in this Region. You can the status of a scan using the ListResourceScans API action. */
      startResourceScan: bindOperation(startResourceScanOperation()),
      /** Stops an in-progress operation on a StackSet and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete. */
      stopStackSetOperation: bindOperation(stopStackSetOperationOperation()),
      /** Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry. */
      testType: bindOperation(testTypeOperation()),
      /** Updates a generated template. This can be used to change the name, add and remove resources, refresh resources, and change the DeletionPolicy and UpdateReplacePolicy settings. You can check the status of the update to the generated template using the DescribeGeneratedTemplate API action. */
      updateGeneratedTemplate: bindOperation(
        updateGeneratedTemplateOperation(),
      ),
      /** Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the DescribeStacks action. */
      updateStack: bindOperation(updateStackOperation()),
      /** Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. */
      updateStackInstances: bindOperation(updateStackInstancesOperation()),
      /** Updates the StackSet and associated stack instances in the specified accounts and Amazon Web Services Regions. */
      updateStackSet: bindOperation(updateStackSetOperation()),
      /** Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see Protect a CloudFormation stack from being deleted in the CloudFormation User Guide. */
      updateTerminationProtection: bindOperation(
        updateTerminationProtectionOperation(),
      ),
      /** Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error. */
      validateTemplate: bindOperation(validateTemplateOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAccountLimitsPages: bindOperationPages(
        describeAccountLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeChangeSetPages: bindOperationPages(
        describeChangeSetOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeStackEventsPages: bindOperationPages(
        describeStackEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeStackResourceDriftsPages: bindOperationPages(
        describeStackResourceDriftsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeStacksPages: bindOperationPages(
        describeStacksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChangeSetsPages: bindOperationPages(
        listChangeSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExportsPages: bindOperationPages(listExportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGeneratedTemplatesPages: bindOperationPages(
        listGeneratedTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportsPages: bindOperationPages(listImportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceScanRelatedResourcesPages: bindOperationPages(
        listResourceScanRelatedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceScanResourcesPages: bindOperationPages(
        listResourceScanResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceScansPages: bindOperationPages(
        listResourceScansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackInstancesPages: bindOperationPages(
        listStackInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackRefactorActionsPages: bindOperationPages(
        listStackRefactorActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackRefactorsPages: bindOperationPages(
        listStackRefactorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackResourcesPages: bindOperationPages(
        listStackResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackSetOperationResultsPages: bindOperationPages(
        listStackSetOperationResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackSetOperationsPages: bindOperationPages(
        listStackSetOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStackSetsPages: bindOperationPages(listStackSetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStacksPages: bindOperationPages(listStacksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypeRegistrationsPages: bindOperationPages(
        listTypeRegistrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypeVersionsPages: bindOperationPages(
        listTypeVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypesPages: bindOperationPages(listTypesOperationDefinition),
    };
  },
);
