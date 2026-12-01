import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import * as Schemas from "./schemas.js";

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
    retryable: null,
    schema: Schemas.InvalidOperationException,
  },
  OperationNotFoundException: {
    name: "OperationNotFoundException",
    code: "OperationNotFoundException",
    retryable: null,
    schema: Schemas.OperationNotFoundException,
  },
  CFNRegistryException: {
    name: "CFNRegistryException",
    code: "CFNRegistryException",
    retryable: null,
    schema: Schemas.CFNRegistryException,
  },
  TypeNotFoundException: {
    name: "TypeNotFoundException",
    code: "TypeNotFoundException",
    retryable: null,
    schema: Schemas.TypeNotFoundException,
  },
  TypeConfigurationNotFoundException: {
    name: "TypeConfigurationNotFoundException",
    code: "TypeConfigurationNotFoundException",
    retryable: null,
    schema: Schemas.TypeConfigurationNotFoundException,
  },
  TokenAlreadyExistsException: {
    name: "TokenAlreadyExistsException",
    code: "TokenAlreadyExistsException",
    retryable: null,
    schema: Schemas.TokenAlreadyExistsException,
  },
  AlreadyExistsException: {
    name: "AlreadyExistsException",
    code: "AlreadyExistsException",
    retryable: null,
    schema: Schemas.AlreadyExistsException,
  },
  InsufficientCapabilitiesException: {
    name: "InsufficientCapabilitiesException",
    code: "InsufficientCapabilitiesException",
    retryable: null,
    schema: Schemas.InsufficientCapabilitiesException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    code: "LimitExceededException",
    retryable: null,
    schema: Schemas.LimitExceededException,
  },
  ConcurrentResourcesLimitExceededException: {
    name: "ConcurrentResourcesLimitExceededException",
    code: "ConcurrentResourcesLimitExceeded",
    retryable: null,
    schema: Schemas.ConcurrentResourcesLimitExceededException,
  },
  OperationIdAlreadyExistsException: {
    name: "OperationIdAlreadyExistsException",
    code: "OperationIdAlreadyExistsException",
    retryable: null,
    schema: Schemas.OperationIdAlreadyExistsException,
  },
  OperationInProgressException: {
    name: "OperationInProgressException",
    code: "OperationInProgressException",
    retryable: null,
    schema: Schemas.OperationInProgressException,
  },
  StackSetNotFoundException: {
    name: "StackSetNotFoundException",
    code: "StackSetNotFoundException",
    retryable: null,
    schema: Schemas.StackSetNotFoundException,
  },
  StaleRequestException: {
    name: "StaleRequestException",
    code: "StaleRequestException",
    retryable: null,
    schema: Schemas.StaleRequestException,
  },
  CreatedButModifiedException: {
    name: "CreatedButModifiedException",
    code: "CreatedButModifiedException",
    retryable: null,
    schema: Schemas.CreatedButModifiedException,
  },
  NameAlreadyExistsException: {
    name: "NameAlreadyExistsException",
    code: "NameAlreadyExistsException",
    retryable: null,
    schema: Schemas.NameAlreadyExistsException,
  },
  InvalidChangeSetStatusException: {
    name: "InvalidChangeSetStatusException",
    code: "InvalidChangeSetStatus",
    retryable: null,
    schema: Schemas.InvalidChangeSetStatusException,
  },
  GeneratedTemplateNotFoundException: {
    name: "GeneratedTemplateNotFoundException",
    code: "GeneratedTemplateNotFound",
    retryable: null,
    schema: Schemas.GeneratedTemplateNotFoundException,
  },
  StackSetNotEmptyException: {
    name: "StackSetNotEmptyException",
    code: "StackSetNotEmptyException",
    retryable: null,
    schema: Schemas.StackSetNotEmptyException,
  },
  ChangeSetNotFoundException: {
    name: "ChangeSetNotFoundException",
    code: "ChangeSetNotFound",
    retryable: null,
    schema: Schemas.ChangeSetNotFoundException,
  },
  ResourceScanNotFoundException: {
    name: "ResourceScanNotFoundException",
    code: "ResourceScanNotFound",
    retryable: null,
    schema: Schemas.ResourceScanNotFoundException,
  },
  StackInstanceNotFoundException: {
    name: "StackInstanceNotFoundException",
    code: "StackInstanceNotFoundException",
    retryable: null,
    schema: Schemas.StackInstanceNotFoundException,
  },
  StackRefactorNotFoundException: {
    name: "StackRefactorNotFoundException",
    code: "StackRefactorNotFoundException",
    retryable: null,
    schema: Schemas.StackRefactorNotFoundException,
  },
  HookResultNotFoundException: {
    name: "HookResultNotFoundException",
    code: "HookResultNotFound",
    retryable: null,
    schema: Schemas.HookResultNotFoundException,
  },
  StackNotFoundException: {
    name: "StackNotFoundException",
    code: "StackNotFoundException",
    retryable: null,
    schema: Schemas.StackNotFoundException,
  },
  ResourceScanInProgressException: {
    name: "ResourceScanInProgressException",
    code: "ResourceScanInProgress",
    retryable: null,
    schema: Schemas.ResourceScanInProgressException,
  },
  InvalidStateTransitionException: {
    name: "InvalidStateTransitionException",
    code: "InvalidStateTransition",
    retryable: null,
    schema: Schemas.InvalidStateTransitionException,
  },
  OperationStatusCheckFailedException: {
    name: "OperationStatusCheckFailedException",
    code: "ConditionalCheckFailed",
    retryable: null,
    schema: Schemas.OperationStatusCheckFailedException,
  },
  ResourceScanLimitExceededException: {
    name: "ResourceScanLimitExceededException",
    code: "ResourceScanLimitExceeded",
    retryable: null,
    schema: Schemas.ResourceScanLimitExceededException,
  },
};

/** The makeCloudFormationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudFormationClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudFormationService);
  const bindOperationPages = aws.bindOperationPages(cloudFormationService);
  const queryOperation = aws.queryCodec.operation(
    cloudFormationService.version,
  );
  const activateOrganizationsAccessOperation = queryOperation({
    name: "ActivateOrganizationsAccess",
    input: Schemas.ActivateOrganizationsAccessInput,
    output: Schemas.ActivateOrganizationsAccessOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationNotFoundException,
    ],
  } as const);
  const activateTypeOperation = queryOperation({
    name: "ActivateType",
    input: Schemas.ActivateTypeInput,
    output: Schemas.ActivateTypeOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const batchDescribeTypeConfigurationsOperation = queryOperation({
    name: "BatchDescribeTypeConfigurations",
    input: Schemas.BatchDescribeTypeConfigurationsInput,
    output: Schemas.BatchDescribeTypeConfigurationsOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeConfigurationNotFoundException,
    ],
  } as const);
  const cancelUpdateStackOperation = queryOperation({
    name: "CancelUpdateStack",
    input: Schemas.CancelUpdateStackInput,
    output: Fx.Schema.Void,
    errors: [cloudFormationErrors.TokenAlreadyExistsException],
  } as const);
  const continueUpdateRollbackOperation = queryOperation({
    name: "ContinueUpdateRollback",
    input: Schemas.ContinueUpdateRollbackInput,
    output: Schemas.ContinueUpdateRollbackOutput,
    errors: [cloudFormationErrors.TokenAlreadyExistsException],
  } as const);
  const createChangeSetOperation = queryOperation({
    name: "CreateChangeSet",
    input: Schemas.CreateChangeSetInput,
    output: Schemas.CreateChangeSetOutput,
    errors: [
      cloudFormationErrors.AlreadyExistsException,
      cloudFormationErrors.InsufficientCapabilitiesException,
      cloudFormationErrors.LimitExceededException,
    ],
  } as const);
  const createGeneratedTemplateOperation = queryOperation({
    name: "CreateGeneratedTemplate",
    input: Schemas.CreateGeneratedTemplateInput,
    output: Schemas.CreateGeneratedTemplateOutput,
    errors: [
      cloudFormationErrors.AlreadyExistsException,
      cloudFormationErrors.ConcurrentResourcesLimitExceededException,
      cloudFormationErrors.LimitExceededException,
    ],
  } as const);
  const createStackOperation = queryOperation({
    name: "CreateStack",
    input: Schemas.CreateStackInput,
    output: Schemas.CreateStackOutput,
    errors: [
      cloudFormationErrors.AlreadyExistsException,
      cloudFormationErrors.InsufficientCapabilitiesException,
      cloudFormationErrors.LimitExceededException,
      cloudFormationErrors.TokenAlreadyExistsException,
    ],
  } as const);
  const createStackInstancesOperation = queryOperation({
    name: "CreateStackInstances",
    idempotencyTokens: ["OperationId"],
    input: Schemas.CreateStackInstancesInput,
    output: Schemas.CreateStackInstancesOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.LimitExceededException,
      cloudFormationErrors.OperationIdAlreadyExistsException,
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackSetNotFoundException,
      cloudFormationErrors.StaleRequestException,
    ],
  } as const);
  const createStackRefactorOperation = queryOperation({
    name: "CreateStackRefactor",
    input: Schemas.CreateStackRefactorInput,
    output: Schemas.CreateStackRefactorOutput,
    errors: [],
  } as const);
  const createStackSetOperation = queryOperation({
    name: "CreateStackSet",
    idempotencyTokens: ["ClientRequestToken"],
    input: Schemas.CreateStackSetInput,
    output: Schemas.CreateStackSetOutput,
    errors: [
      cloudFormationErrors.CreatedButModifiedException,
      cloudFormationErrors.LimitExceededException,
      cloudFormationErrors.NameAlreadyExistsException,
    ],
  } as const);
  const deactivateOrganizationsAccessOperation = queryOperation({
    name: "DeactivateOrganizationsAccess",
    input: Schemas.DeactivateOrganizationsAccessInput,
    output: Schemas.DeactivateOrganizationsAccessOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationNotFoundException,
    ],
  } as const);
  const deactivateTypeOperation = queryOperation({
    name: "DeactivateType",
    input: Schemas.DeactivateTypeInput,
    output: Schemas.DeactivateTypeOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const deleteChangeSetOperation = queryOperation({
    name: "DeleteChangeSet",
    input: Schemas.DeleteChangeSetInput,
    output: Schemas.DeleteChangeSetOutput,
    errors: [cloudFormationErrors.InvalidChangeSetStatusException],
  } as const);
  const deleteGeneratedTemplateOperation = queryOperation({
    name: "DeleteGeneratedTemplate",
    input: Schemas.DeleteGeneratedTemplateInput,
    output: Fx.Schema.Void,
    errors: [
      cloudFormationErrors.ConcurrentResourcesLimitExceededException,
      cloudFormationErrors.GeneratedTemplateNotFoundException,
    ],
  } as const);
  const deleteStackOperation = queryOperation({
    name: "DeleteStack",
    input: Schemas.DeleteStackInput,
    output: Fx.Schema.Void,
    errors: [cloudFormationErrors.TokenAlreadyExistsException],
  } as const);
  const deleteStackInstancesOperation = queryOperation({
    name: "DeleteStackInstances",
    idempotencyTokens: ["OperationId"],
    input: Schemas.DeleteStackInstancesInput,
    output: Schemas.DeleteStackInstancesOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationIdAlreadyExistsException,
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackSetNotFoundException,
      cloudFormationErrors.StaleRequestException,
    ],
  } as const);
  const deleteStackSetOperation = queryOperation({
    name: "DeleteStackSet",
    input: Schemas.DeleteStackSetInput,
    output: Schemas.DeleteStackSetOutput,
    errors: [
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackSetNotEmptyException,
    ],
  } as const);
  const deregisterTypeOperation = queryOperation({
    name: "DeregisterType",
    input: Schemas.DeregisterTypeInput,
    output: Schemas.DeregisterTypeOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const describeAccountLimitsOperation = queryOperation({
    name: "DescribeAccountLimits",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeAccountLimitsInput,
    output: Schemas.DescribeAccountLimitsOutput,
    errors: [],
  } as const);
  const describeChangeSetOperation = queryOperation({
    name: "DescribeChangeSet",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeChangeSetInput,
    output: Schemas.DescribeChangeSetOutput,
    errors: [cloudFormationErrors.ChangeSetNotFoundException],
  } as const);
  const describeChangeSetHooksOperation = queryOperation({
    name: "DescribeChangeSetHooks",
    input: Schemas.DescribeChangeSetHooksInput,
    output: Schemas.DescribeChangeSetHooksOutput,
    errors: [cloudFormationErrors.ChangeSetNotFoundException],
  } as const);
  const describeEventsOperation = queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeEventsInput,
    output: Schemas.DescribeEventsOutput,
    errors: [],
  } as const);
  const describeGeneratedTemplateOperation = queryOperation({
    name: "DescribeGeneratedTemplate",
    input: Schemas.DescribeGeneratedTemplateInput,
    output: Schemas.DescribeGeneratedTemplateOutput,
    errors: [cloudFormationErrors.GeneratedTemplateNotFoundException],
  } as const);
  const describeOrganizationsAccessOperation = queryOperation({
    name: "DescribeOrganizationsAccess",
    input: Schemas.DescribeOrganizationsAccessInput,
    output: Schemas.DescribeOrganizationsAccessOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationNotFoundException,
    ],
  } as const);
  const describePublisherOperation = queryOperation({
    name: "DescribePublisher",
    input: Schemas.DescribePublisherInput,
    output: Schemas.DescribePublisherOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const describeResourceScanOperation = queryOperation({
    name: "DescribeResourceScan",
    input: Schemas.DescribeResourceScanInput,
    output: Schemas.DescribeResourceScanOutput,
    errors: [cloudFormationErrors.ResourceScanNotFoundException],
  } as const);
  const describeStackDriftDetectionStatusOperation = queryOperation({
    name: "DescribeStackDriftDetectionStatus",
    input: Schemas.DescribeStackDriftDetectionStatusInput,
    output: Schemas.DescribeStackDriftDetectionStatusOutput,
    errors: [],
  } as const);
  const describeStackEventsOperation = queryOperation({
    name: "DescribeStackEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeStackEventsInput,
    output: Schemas.DescribeStackEventsOutput,
    errors: [],
  } as const);
  const describeStackInstanceOperation = queryOperation({
    name: "DescribeStackInstance",
    input: Schemas.DescribeStackInstanceInput,
    output: Schemas.DescribeStackInstanceOutput,
    errors: [
      cloudFormationErrors.StackInstanceNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
    ],
  } as const);
  const describeStackRefactorOperation = queryOperation({
    name: "DescribeStackRefactor",
    input: Schemas.DescribeStackRefactorInput,
    output: Schemas.DescribeStackRefactorOutput,
    errors: [cloudFormationErrors.StackRefactorNotFoundException],
  } as const);
  const describeStackResourceOperation = queryOperation({
    name: "DescribeStackResource",
    input: Schemas.DescribeStackResourceInput,
    output: Schemas.DescribeStackResourceOutput,
    errors: [],
  } as const);
  const describeStackResourceDriftsOperation = queryOperation({
    name: "DescribeStackResourceDrifts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeStackResourceDriftsInput,
    output: Schemas.DescribeStackResourceDriftsOutput,
    errors: [],
  } as const);
  const describeStackResourcesOperation = queryOperation({
    name: "DescribeStackResources",
    input: Schemas.DescribeStackResourcesInput,
    output: Schemas.DescribeStackResourcesOutput,
    errors: [],
  } as const);
  const describeStackSetOperation = queryOperation({
    name: "DescribeStackSet",
    input: Schemas.DescribeStackSetInput,
    output: Schemas.DescribeStackSetOutput,
    errors: [cloudFormationErrors.StackSetNotFoundException],
  } as const);
  const describeStackSetOperationOperation = queryOperation({
    name: "DescribeStackSetOperation",
    input: Schemas.DescribeStackSetOperationInput,
    output: Schemas.DescribeStackSetOperationOutput,
    errors: [
      cloudFormationErrors.OperationNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
    ],
  } as const);
  const describeStacksOperation = queryOperation({
    name: "DescribeStacks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeStacksInput,
    output: Schemas.DescribeStacksOutput,
    errors: [],
  } as const);
  const describeTypeOperation = queryOperation({
    name: "DescribeType",
    input: Schemas.DescribeTypeInput,
    output: Schemas.DescribeTypeOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const describeTypeRegistrationOperation = queryOperation({
    name: "DescribeTypeRegistration",
    input: Schemas.DescribeTypeRegistrationInput,
    output: Schemas.DescribeTypeRegistrationOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const detectStackDriftOperation = queryOperation({
    name: "DetectStackDrift",
    input: Schemas.DetectStackDriftInput,
    output: Schemas.DetectStackDriftOutput,
    errors: [],
  } as const);
  const detectStackResourceDriftOperation = queryOperation({
    name: "DetectStackResourceDrift",
    input: Schemas.DetectStackResourceDriftInput,
    output: Schemas.DetectStackResourceDriftOutput,
    errors: [],
  } as const);
  const detectStackSetDriftOperation = queryOperation({
    name: "DetectStackSetDrift",
    idempotencyTokens: ["OperationId"],
    input: Schemas.DetectStackSetDriftInput,
    output: Schemas.DetectStackSetDriftOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackSetNotFoundException,
    ],
  } as const);
  const estimateTemplateCostOperation = queryOperation({
    name: "EstimateTemplateCost",
    input: Schemas.EstimateTemplateCostInput,
    output: Schemas.EstimateTemplateCostOutput,
    errors: [],
  } as const);
  const executeChangeSetOperation = queryOperation({
    name: "ExecuteChangeSet",
    input: Schemas.ExecuteChangeSetInput,
    output: Schemas.ExecuteChangeSetOutput,
    errors: [
      cloudFormationErrors.ChangeSetNotFoundException,
      cloudFormationErrors.InsufficientCapabilitiesException,
      cloudFormationErrors.InvalidChangeSetStatusException,
      cloudFormationErrors.TokenAlreadyExistsException,
    ],
  } as const);
  const executeStackRefactorOperation = queryOperation({
    name: "ExecuteStackRefactor",
    input: Schemas.ExecuteStackRefactorInput,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const getGeneratedTemplateOperation = queryOperation({
    name: "GetGeneratedTemplate",
    input: Schemas.GetGeneratedTemplateInput,
    output: Schemas.GetGeneratedTemplateOutput,
    errors: [cloudFormationErrors.GeneratedTemplateNotFoundException],
  } as const);
  const getHookResultOperation = queryOperation({
    name: "GetHookResult",
    input: Schemas.GetHookResultInput,
    output: Schemas.GetHookResultOutput,
    errors: [cloudFormationErrors.HookResultNotFoundException],
  } as const);
  const getStackPolicyOperation = queryOperation({
    name: "GetStackPolicy",
    input: Schemas.GetStackPolicyInput,
    output: Schemas.GetStackPolicyOutput,
    errors: [],
  } as const);
  const getTemplateOperation = queryOperation({
    name: "GetTemplate",
    input: Schemas.GetTemplateInput,
    output: Schemas.GetTemplateOutput,
    errors: [cloudFormationErrors.ChangeSetNotFoundException],
  } as const);
  const getTemplateSummaryOperation = queryOperation({
    name: "GetTemplateSummary",
    input: Schemas.GetTemplateSummaryInput,
    output: Schemas.GetTemplateSummaryOutput,
    errors: [cloudFormationErrors.StackSetNotFoundException],
  } as const);
  const importStacksToStackSetOperation = queryOperation({
    name: "ImportStacksToStackSet",
    idempotencyTokens: ["OperationId"],
    input: Schemas.ImportStacksToStackSetInput,
    output: Schemas.ImportStacksToStackSetOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.LimitExceededException,
      cloudFormationErrors.OperationIdAlreadyExistsException,
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
      cloudFormationErrors.StaleRequestException,
    ],
  } as const);
  const listChangeSetsOperation = queryOperation({
    name: "ListChangeSets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListChangeSetsInput,
    output: Schemas.ListChangeSetsOutput,
    errors: [],
  } as const);
  const listExportsOperation = queryOperation({
    name: "ListExports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListExportsInput,
    output: Schemas.ListExportsOutput,
    errors: [],
  } as const);
  const listGeneratedTemplatesOperation = queryOperation({
    name: "ListGeneratedTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListGeneratedTemplatesInput,
    output: Schemas.ListGeneratedTemplatesOutput,
    errors: [],
  } as const);
  const listHookResultsOperation = queryOperation({
    name: "ListHookResults",
    input: Schemas.ListHookResultsInput,
    output: Schemas.ListHookResultsOutput,
    errors: [cloudFormationErrors.HookResultNotFoundException],
  } as const);
  const listImportsOperation = queryOperation({
    name: "ListImports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListImportsInput,
    output: Schemas.ListImportsOutput,
    errors: [],
  } as const);
  const listResourceScanRelatedResourcesOperation = queryOperation({
    name: "ListResourceScanRelatedResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListResourceScanRelatedResourcesInput,
    output: Schemas.ListResourceScanRelatedResourcesOutput,
    errors: [
      cloudFormationErrors.ResourceScanInProgressException,
      cloudFormationErrors.ResourceScanNotFoundException,
    ],
  } as const);
  const listResourceScanResourcesOperation = queryOperation({
    name: "ListResourceScanResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListResourceScanResourcesInput,
    output: Schemas.ListResourceScanResourcesOutput,
    errors: [
      cloudFormationErrors.ResourceScanInProgressException,
      cloudFormationErrors.ResourceScanNotFoundException,
    ],
  } as const);
  const listResourceScansOperation = queryOperation({
    name: "ListResourceScans",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListResourceScansInput,
    output: Schemas.ListResourceScansOutput,
    errors: [],
  } as const);
  const listStackInstanceResourceDriftsOperation = queryOperation({
    name: "ListStackInstanceResourceDrifts",
    input: Schemas.ListStackInstanceResourceDriftsInput,
    output: Schemas.ListStackInstanceResourceDriftsOutput,
    errors: [
      cloudFormationErrors.OperationNotFoundException,
      cloudFormationErrors.StackInstanceNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
    ],
  } as const);
  const listStackInstancesOperation = queryOperation({
    name: "ListStackInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackInstancesInput,
    output: Schemas.ListStackInstancesOutput,
    errors: [cloudFormationErrors.StackSetNotFoundException],
  } as const);
  const listStackRefactorActionsOperation = queryOperation({
    name: "ListStackRefactorActions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackRefactorActionsInput,
    output: Schemas.ListStackRefactorActionsOutput,
    errors: [],
  } as const);
  const listStackRefactorsOperation = queryOperation({
    name: "ListStackRefactors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackRefactorsInput,
    output: Schemas.ListStackRefactorsOutput,
    errors: [],
  } as const);
  const listStackResourcesOperation = queryOperation({
    name: "ListStackResources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackResourcesInput,
    output: Schemas.ListStackResourcesOutput,
    errors: [],
  } as const);
  const listStackSetAutoDeploymentTargetsOperation = queryOperation({
    name: "ListStackSetAutoDeploymentTargets",
    input: Schemas.ListStackSetAutoDeploymentTargetsInput,
    output: Schemas.ListStackSetAutoDeploymentTargetsOutput,
    errors: [cloudFormationErrors.StackSetNotFoundException],
  } as const);
  const listStackSetOperationResultsOperation = queryOperation({
    name: "ListStackSetOperationResults",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackSetOperationResultsInput,
    output: Schemas.ListStackSetOperationResultsOutput,
    errors: [
      cloudFormationErrors.OperationNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
    ],
  } as const);
  const listStackSetOperationsOperation = queryOperation({
    name: "ListStackSetOperations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackSetOperationsInput,
    output: Schemas.ListStackSetOperationsOutput,
    errors: [cloudFormationErrors.StackSetNotFoundException],
  } as const);
  const listStackSetsOperation = queryOperation({
    name: "ListStackSets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStackSetsInput,
    output: Schemas.ListStackSetsOutput,
    errors: [],
  } as const);
  const listStacksOperation = queryOperation({
    name: "ListStacks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListStacksInput,
    output: Schemas.ListStacksOutput,
    errors: [],
  } as const);
  const listTypeRegistrationsOperation = queryOperation({
    name: "ListTypeRegistrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListTypeRegistrationsInput,
    output: Schemas.ListTypeRegistrationsOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const listTypeVersionsOperation = queryOperation({
    name: "ListTypeVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListTypeVersionsInput,
    output: Schemas.ListTypeVersionsOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const listTypesOperation = queryOperation({
    name: "ListTypes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListTypesInput,
    output: Schemas.ListTypesOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const publishTypeOperation = queryOperation({
    name: "PublishType",
    input: Schemas.PublishTypeInput,
    output: Schemas.PublishTypeOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const recordHandlerProgressOperation = queryOperation({
    name: "RecordHandlerProgress",
    input: Schemas.RecordHandlerProgressInput,
    output: Schemas.RecordHandlerProgressOutput,
    errors: [
      cloudFormationErrors.InvalidStateTransitionException,
      cloudFormationErrors.OperationStatusCheckFailedException,
    ],
  } as const);
  const registerPublisherOperation = queryOperation({
    name: "RegisterPublisher",
    input: Schemas.RegisterPublisherInput,
    output: Schemas.RegisterPublisherOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const registerTypeOperation = queryOperation({
    name: "RegisterType",
    input: Schemas.RegisterTypeInput,
    output: Schemas.RegisterTypeOutput,
    errors: [cloudFormationErrors.CFNRegistryException],
  } as const);
  const rollbackStackOperation = queryOperation({
    name: "RollbackStack",
    input: Schemas.RollbackStackInput,
    output: Schemas.RollbackStackOutput,
    errors: [cloudFormationErrors.TokenAlreadyExistsException],
  } as const);
  const setStackPolicyOperation = queryOperation({
    name: "SetStackPolicy",
    input: Schemas.SetStackPolicyInput,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const setTypeConfigurationOperation = queryOperation({
    name: "SetTypeConfiguration",
    input: Schemas.SetTypeConfigurationInput,
    output: Schemas.SetTypeConfigurationOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const setTypeDefaultVersionOperation = queryOperation({
    name: "SetTypeDefaultVersion",
    input: Schemas.SetTypeDefaultVersionInput,
    output: Schemas.SetTypeDefaultVersionOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const signalResourceOperation = queryOperation({
    name: "SignalResource",
    input: Schemas.SignalResourceInput,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const startResourceScanOperation = queryOperation({
    name: "StartResourceScan",
    input: Schemas.StartResourceScanInput,
    output: Schemas.StartResourceScanOutput,
    errors: [
      cloudFormationErrors.ResourceScanInProgressException,
      cloudFormationErrors.ResourceScanLimitExceededException,
    ],
  } as const);
  const stopStackSetOperationOperation = queryOperation({
    name: "StopStackSetOperation",
    input: Schemas.StopStackSetOperationInput,
    output: Schemas.StopStackSetOperationOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
    ],
  } as const);
  const testTypeOperation = queryOperation({
    name: "TestType",
    input: Schemas.TestTypeInput,
    output: Schemas.TestTypeOutput,
    errors: [
      cloudFormationErrors.CFNRegistryException,
      cloudFormationErrors.TypeNotFoundException,
    ],
  } as const);
  const updateGeneratedTemplateOperation = queryOperation({
    name: "UpdateGeneratedTemplate",
    input: Schemas.UpdateGeneratedTemplateInput,
    output: Schemas.UpdateGeneratedTemplateOutput,
    errors: [
      cloudFormationErrors.AlreadyExistsException,
      cloudFormationErrors.GeneratedTemplateNotFoundException,
      cloudFormationErrors.LimitExceededException,
    ],
  } as const);
  const updateStackOperation = queryOperation({
    name: "UpdateStack",
    input: Schemas.UpdateStackInput,
    output: Schemas.UpdateStackOutput,
    errors: [
      cloudFormationErrors.InsufficientCapabilitiesException,
      cloudFormationErrors.TokenAlreadyExistsException,
    ],
  } as const);
  const updateStackInstancesOperation = queryOperation({
    name: "UpdateStackInstances",
    idempotencyTokens: ["OperationId"],
    input: Schemas.UpdateStackInstancesInput,
    output: Schemas.UpdateStackInstancesOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationIdAlreadyExistsException,
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackInstanceNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
      cloudFormationErrors.StaleRequestException,
    ],
  } as const);
  const updateStackSetOperation = queryOperation({
    name: "UpdateStackSet",
    idempotencyTokens: ["OperationId"],
    input: Schemas.UpdateStackSetInput,
    output: Schemas.UpdateStackSetOutput,
    errors: [
      cloudFormationErrors.InvalidOperationException,
      cloudFormationErrors.OperationIdAlreadyExistsException,
      cloudFormationErrors.OperationInProgressException,
      cloudFormationErrors.StackInstanceNotFoundException,
      cloudFormationErrors.StackSetNotFoundException,
      cloudFormationErrors.StaleRequestException,
    ],
  } as const);
  const updateTerminationProtectionOperation = queryOperation({
    name: "UpdateTerminationProtection",
    input: Schemas.UpdateTerminationProtectionInput,
    output: Schemas.UpdateTerminationProtectionOutput,
    errors: [],
  } as const);
  const validateTemplateOperation = queryOperation({
    name: "ValidateTemplate",
    input: Schemas.ValidateTemplateInput,
    output: Schemas.ValidateTemplateOutput,
    errors: [],
  } as const);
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
