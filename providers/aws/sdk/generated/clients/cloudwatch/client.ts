import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateDatasetKmsKeyInput,
  ConcurrentModificationException,
  ConflictException,
  CreateResourceMetricsConfigurationInput,
  CreateResourceMetricsConfigurationOutput,
  DashboardInvalidInputError,
  DashboardNotFoundError,
  DeleteAlarmMuteRuleInput,
  DeleteAlarmsInput,
  DeleteAnomalyDetectorInput,
  DeleteDashboardsInput,
  DeleteInsightRulesInput,
  DeleteInsightRulesOutput,
  DeleteMetricDataQueryDefinitionInput,
  DeleteMetricStreamInput,
  DeleteResourceMetricsConfigurationInput,
  DescribeAlarmContributorsInput,
  DescribeAlarmContributorsOutput,
  DescribeAlarmHistoryInput,
  DescribeAlarmHistoryOutput,
  DescribeAlarmsForMetricInput,
  DescribeAlarmsForMetricOutput,
  DescribeAlarmsInput,
  DescribeAlarmsOutput,
  DescribeAnomalyDetectorsInput,
  DescribeAnomalyDetectorsOutput,
  DescribeInsightRulesInput,
  DescribeInsightRulesOutput,
  DisableAlarmActionsInput,
  DisableInsightRulesInput,
  DisableInsightRulesOutput,
  DisassociateDatasetKmsKeyInput,
  EnableAlarmActionsInput,
  EnableInsightRulesInput,
  EnableInsightRulesOutput,
  GetAlarmMuteRuleInput,
  GetAlarmMuteRuleOutput,
  GetDashboardInput,
  GetDashboardOutput,
  GetDatasetInput,
  GetDatasetOutput,
  GetInsightRuleReportInput,
  GetInsightRuleReportOutput,
  GetMetricDataInput,
  GetMetricDataOutput,
  GetMetricDataQueryDefinitionInput,
  GetMetricDataQueryDefinitionOutput,
  GetMetricStatisticsInput,
  GetMetricStatisticsOutput,
  GetMetricStreamInput,
  GetMetricStreamOutput,
  GetMetricWidgetImageInput,
  GetMetricWidgetImageOutput,
  GetOTelEnrichmentInput,
  GetOTelEnrichmentOutput,
  GetResourceMetricsConfigurationInput,
  GetResourceMetricsConfigurationOutput,
  InternalServiceFault,
  InvalidFormatFault,
  InvalidNextToken,
  InvalidParameterCombinationException,
  InvalidParameterValueException,
  KmsAccessDeniedException,
  KmsKeyDisabledException,
  KmsKeyNotFoundException,
  LimitExceededException,
  LimitExceededFault,
  ListAlarmMuteRulesInput,
  ListAlarmMuteRulesOutput,
  ListDashboardsInput,
  ListDashboardsOutput,
  ListManagedInsightRulesInput,
  ListManagedInsightRulesOutput,
  ListMetricDataQueryDefinitionsInput,
  ListMetricDataQueryDefinitionsOutput,
  ListMetricStreamsInput,
  ListMetricStreamsOutput,
  ListMetricsInput,
  ListMetricsOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  MissingRequiredParameterException,
  PutAlarmMuteRuleInput,
  PutAnomalyDetectorInput,
  PutAnomalyDetectorOutput,
  PutCompositeAlarmInput,
  PutDashboardInput,
  PutDashboardOutput,
  PutInsightRuleInput,
  PutLogAlarmInput,
  PutManagedInsightRulesInput,
  PutManagedInsightRulesOutput,
  PutMetricAlarmInput,
  PutMetricDataInput,
  PutMetricDataQueryDefinitionInput,
  PutMetricDataQueryDefinitionOutput,
  PutMetricStreamInput,
  PutMetricStreamOutput,
  ResourceConflict,
  ResourceNotFound,
  ResourceNotFoundException,
  SetAlarmStateInput,
  StartMetricStreamsInput,
  StartOTelEnrichmentInput,
  StartOTelEnrichmentOutput,
  StopMetricStreamsInput,
  StopOTelEnrichmentInput,
  TagResourceInput,
  UntagResourceInput,
  UpdateOTelEnrichmentInput,
  UpdateOTelEnrichmentOutput,
  UpdateResourceMetricsConfigurationInput,
  UpdateResourceMetricsConfigurationOutput,
  ValidationException,
} from "./schemas.js";

export const cloudWatchService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudwatch#GraniteServiceVersion20100801",
  version: "2010-08-01",
  protocol: "awsJson1_0",
  signingName: "monitoring",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://monitoring.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://monitoring-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://monitoring.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://monitoring.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://monitoring-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://monitoring.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://monitoring-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://monitoring-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://monitoring-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://monitoring-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://monitoring-fips.{region}.api.amazonwebservices.eu",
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
  awsQueryCompatible: true,
};

const cloudWatchErrorKmsAccessDeniedException = {
  name: "KmsAccessDeniedException",
  retryable: null,
  schema: KmsAccessDeniedException,
};

const cloudWatchErrorKmsKeyDisabledException = {
  name: "KmsKeyDisabledException",
  retryable: null,
  schema: KmsKeyDisabledException,
};

const cloudWatchErrorKmsKeyNotFoundException = {
  name: "KmsKeyNotFoundException",
  retryable: null,
  schema: KmsKeyNotFoundException,
};

const cloudWatchErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const cloudWatchErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const cloudWatchErrorResourceNotFound = {
  name: "ResourceNotFound",
  code: "ResourceNotFound",
  retryable: null,
  schema: ResourceNotFound,
};

const cloudWatchErrorResourceConflict = {
  name: "ResourceConflict",
  code: "ResourceConflict",
  retryable: null,
  schema: ResourceConflict,
};

const cloudWatchErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  code: "InvalidParameterCombination",
  retryable: null,
  schema: InvalidParameterCombinationException,
};

const cloudWatchErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "InvalidParameterValue",
  retryable: null,
  schema: InvalidParameterValueException,
};

const cloudWatchErrorMissingRequiredParameterException = {
  name: "MissingRequiredParameterException",
  code: "MissingParameter",
  retryable: null,
  schema: MissingRequiredParameterException,
};

const cloudWatchErrorInternalServiceFault = {
  name: "InternalServiceFault",
  code: "InternalServiceError",
  retryable: null,
  schema: InternalServiceFault,
};

const cloudWatchErrorInvalidNextToken = {
  name: "InvalidNextToken",
  code: "InvalidNextToken",
  retryable: null,
  schema: InvalidNextToken,
};

const cloudWatchErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const cloudWatchErrorDashboardNotFoundError = {
  name: "DashboardNotFoundError",
  code: "ResourceNotFound",
  retryable: null,
  schema: DashboardNotFoundError,
};

const cloudWatchErrorLimitExceededFault = {
  name: "LimitExceededFault",
  code: "LimitExceeded",
  retryable: null,
  schema: LimitExceededFault,
};

const cloudWatchErrorDashboardInvalidInputError = {
  name: "DashboardInvalidInputError",
  code: "InvalidParameterInput",
  retryable: null,
  schema: DashboardInvalidInputError,
};

const cloudWatchErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  code: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const cloudWatchErrorInvalidFormatFault = {
  name: "InvalidFormatFault",
  code: "InvalidFormat",
  retryable: null,
  schema: InvalidFormatFault,
};

const cloudWatchErrorValidationException = {
  name: "ValidationException",
  code: "ValidationError",
  retryable: null,
  schema: ValidationException,
};

const associateDatasetKmsKeyOperation = () =>
  ({
    name: "AssociateDatasetKmsKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.AssociateDatasetKmsKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AssociateDatasetKmsKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateDatasetKmsKeyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorKmsAccessDeniedException,
      cloudWatchErrorKmsKeyDisabledException,
      cloudWatchErrorKmsKeyNotFoundException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorConflictException,
    ],
  }) as const;

const createResourceMetricsConfigurationOperation = () =>
  ({
    name: "CreateResourceMetricsConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.CreateResourceMetricsConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateResourceMetricsConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateResourceMetricsConfigurationInput,
    output: CreateResourceMetricsConfigurationOutput,
    errors: [
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorConflictException,
    ],
  }) as const;

const deleteAlarmMuteRuleOperation = () =>
  ({
    name: "DeleteAlarmMuteRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DeleteAlarmMuteRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteAlarmMuteRuleInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAlarmMuteRuleInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [],
  }) as const;

const deleteAlarmsOperation = () =>
  ({
    name: "DeleteAlarms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DeleteAlarms",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteAlarmsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAlarmsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [cloudWatchErrorResourceNotFound, cloudWatchErrorResourceConflict],
  }) as const;

const deleteAnomalyDetectorOperation = () =>
  ({
    name: "DeleteAnomalyDetector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DeleteAnomalyDetector",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteAnomalyDetectorInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAnomalyDetectorInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const deleteDashboardsOperation = () =>
  ({
    name: "DeleteDashboards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DeleteDashboards",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteDashboardsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteDashboardsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorConflictException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const deleteInsightRulesOperation = () =>
  ({
    name: "DeleteInsightRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DeleteInsightRules",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteInsightRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteInsightRulesInput,
    output: DeleteInsightRulesOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
    ],
  }) as const;

const deleteMetricDataQueryDefinitionOperation = () =>
  ({
    name: "DeleteMetricDataQueryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.DeleteMetricDataQueryDefinition",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteMetricDataQueryDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteMetricDataQueryDefinitionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [],
  }) as const;

const deleteMetricStreamOperation = () =>
  ({
    name: "DeleteMetricStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DeleteMetricStream",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteMetricStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteMetricStreamInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const deleteResourceMetricsConfigurationOperation = () =>
  ({
    name: "DeleteResourceMetricsConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.DeleteResourceMetricsConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteResourceMetricsConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteResourceMetricsConfigurationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [cloudWatchErrorResourceNotFoundException],
  }) as const;

const describeAlarmContributorsOperation = () =>
  ({
    name: "DescribeAlarmContributors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarmContributors",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DescribeAlarmContributorsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAlarmContributorsInput,
    output: DescribeAlarmContributorsOutput,
    errors: [
      cloudWatchErrorInvalidNextToken,
      cloudWatchErrorResourceNotFoundException,
    ],
  }) as const;

const describeAlarmHistoryOperation = () =>
  ({
    name: "DescribeAlarmHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarmHistory",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAlarmHistoryInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAlarmHistoryInput,
    output: DescribeAlarmHistoryOutput,
    errors: [cloudWatchErrorInvalidNextToken],
  }) as const;

const describeAlarmsOperation = () =>
  ({
    name: "DescribeAlarms",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarms",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAlarmsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAlarmsInput,
    output: DescribeAlarmsOutput,
    errors: [cloudWatchErrorInvalidNextToken],
  }) as const;

const describeAlarmsForMetricOperation = () =>
  ({
    name: "DescribeAlarmsForMetric",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DescribeAlarmsForMetric",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DescribeAlarmsForMetricInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAlarmsForMetricInput,
    output: DescribeAlarmsForMetricOutput,
    errors: [],
  }) as const;

const describeAnomalyDetectorsOperation = () =>
  ({
    name: "DescribeAnomalyDetectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DescribeAnomalyDetectors",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeAnomalyDetectorsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAnomalyDetectorsInput,
    output: DescribeAnomalyDetectorsOutput,
    errors: [
      cloudWatchErrorInvalidNextToken,
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const describeInsightRulesOperation = () =>
  ({
    name: "DescribeInsightRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DescribeInsightRules",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeInsightRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeInsightRulesInput,
    output: DescribeInsightRulesOutput,
    errors: [cloudWatchErrorInvalidNextToken],
  }) as const;

const disableAlarmActionsOperation = () =>
  ({
    name: "DisableAlarmActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DisableAlarmActions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DisableAlarmActionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisableAlarmActionsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [],
  }) as const;

const disableInsightRulesOperation = () =>
  ({
    name: "DisableInsightRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DisableInsightRules",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DisableInsightRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisableInsightRulesInput,
    output: DisableInsightRulesOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
    ],
  }) as const;

const disassociateDatasetKmsKeyOperation = () =>
  ({
    name: "DisassociateDatasetKmsKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.DisassociateDatasetKmsKey",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DisassociateDatasetKmsKeyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateDatasetKmsKeyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorConflictException,
    ],
  }) as const;

const enableAlarmActionsOperation = () =>
  ({
    name: "EnableAlarmActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.EnableAlarmActions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: EnableAlarmActionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: EnableAlarmActionsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [],
  }) as const;

const enableInsightRulesOperation = () =>
  ({
    name: "EnableInsightRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.EnableInsightRules",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: EnableInsightRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: EnableInsightRulesInput,
    output: EnableInsightRulesOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorLimitExceededException,
      cloudWatchErrorMissingRequiredParameterException,
    ],
  }) as const;

const getAlarmMuteRuleOperation = () =>
  ({
    name: "GetAlarmMuteRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetAlarmMuteRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAlarmMuteRuleInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAlarmMuteRuleInput,
    output: GetAlarmMuteRuleOutput,
    errors: [cloudWatchErrorResourceNotFoundException],
  }) as const;

const getDashboardOperation = () =>
  ({
    name: "GetDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetDashboard",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetDashboardInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDashboardInput,
    output: GetDashboardOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorDashboardNotFoundError,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const getDatasetOperation = () =>
  ({
    name: "GetDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetDataset",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetDatasetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDatasetInput,
    output: GetDatasetOutput,
    errors: [cloudWatchErrorResourceNotFoundException],
  }) as const;

const getInsightRuleReportOperation = () =>
  ({
    name: "GetInsightRuleReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetInsightRuleReport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetInsightRuleReportInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetInsightRuleReportInput,
    output: GetInsightRuleReportOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorResourceNotFoundException,
    ],
  }) as const;

const getMetricDataOperation = () =>
  ({
    name: "GetMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetMetricData",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetMetricDataInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMetricDataInput,
    output: GetMetricDataOutput,
    errors: [cloudWatchErrorInvalidNextToken],
  }) as const;

const getMetricDataQueryDefinitionOperation = () =>
  ({
    name: "GetMetricDataQueryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.GetMetricDataQueryDefinition",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetMetricDataQueryDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMetricDataQueryDefinitionInput,
    output: GetMetricDataQueryDefinitionOutput,
    errors: [cloudWatchErrorResourceNotFoundException],
  }) as const;

const getMetricStatisticsOperation = () =>
  ({
    name: "GetMetricStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetMetricStatistics",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetMetricStatisticsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMetricStatisticsInput,
    output: GetMetricStatisticsOutput,
    errors: [
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const getMetricStreamOperation = () =>
  ({
    name: "GetMetricStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetMetricStream",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetMetricStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMetricStreamInput,
    output: GetMetricStreamOutput,
    errors: [
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const getMetricWidgetImageOperation = () =>
  ({
    name: "GetMetricWidgetImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetMetricWidgetImage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetMetricWidgetImageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetMetricWidgetImageInput,
    output: GetMetricWidgetImageOutput,
    errors: [],
  }) as const;

const getOTelEnrichmentOperation = () =>
  ({
    name: "GetOTelEnrichment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.GetOTelEnrichment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetOTelEnrichmentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetOTelEnrichmentInput,
    output: GetOTelEnrichmentOutput,
    errors: [],
  }) as const;

const getResourceMetricsConfigurationOperation = () =>
  ({
    name: "GetResourceMetricsConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.GetResourceMetricsConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetResourceMetricsConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourceMetricsConfigurationInput,
    output: GetResourceMetricsConfigurationOutput,
    errors: [cloudWatchErrorResourceNotFoundException],
  }) as const;

const listAlarmMuteRulesOperation = () =>
  ({
    name: "ListAlarmMuteRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.ListAlarmMuteRules",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListAlarmMuteRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAlarmMuteRulesInput,
    output: ListAlarmMuteRulesOutput,
    errors: [
      cloudWatchErrorInvalidNextToken,
      cloudWatchErrorResourceNotFoundException,
    ],
  }) as const;

const listDashboardsOperation = () =>
  ({
    name: "ListDashboards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.ListDashboards",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDashboardsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDashboardsInput,
    output: ListDashboardsOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const listManagedInsightRulesOperation = () =>
  ({
    name: "ListManagedInsightRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.ListManagedInsightRules",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListManagedInsightRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListManagedInsightRulesInput,
    output: ListManagedInsightRulesOutput,
    errors: [
      cloudWatchErrorInvalidNextToken,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
    ],
  }) as const;

const listMetricDataQueryDefinitionsOperation = () =>
  ({
    name: "ListMetricDataQueryDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.ListMetricDataQueryDefinitions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMetricDataQueryDefinitionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListMetricDataQueryDefinitionsInput,
    output: ListMetricDataQueryDefinitionsOutput,
    errors: [],
  }) as const;

const listMetricStreamsOperation = () =>
  ({
    name: "ListMetricStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.ListMetricStreams",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMetricStreamsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListMetricStreamsInput,
    output: ListMetricStreamsOutput,
    errors: [
      cloudWatchErrorInvalidNextToken,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const listMetricsOperation = () =>
  ({
    name: "ListMetrics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.ListMetrics",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListMetricsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListMetricsInput,
    output: ListMetricsOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const putAlarmMuteRuleOperation = () =>
  ({
    name: "PutAlarmMuteRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutAlarmMuteRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutAlarmMuteRuleInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutAlarmMuteRuleInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [cloudWatchErrorLimitExceededFault],
  }) as const;

const putAnomalyDetectorOperation = () =>
  ({
    name: "PutAnomalyDetector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutAnomalyDetector",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutAnomalyDetectorInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutAnomalyDetectorInput,
    output: PutAnomalyDetectorOutput,
    errors: [
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorLimitExceededException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const putCompositeAlarmOperation = () =>
  ({
    name: "PutCompositeAlarm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutCompositeAlarm",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutCompositeAlarmInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutCompositeAlarmInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [cloudWatchErrorLimitExceededFault],
  }) as const;

const putDashboardOperation = () =>
  ({
    name: "PutDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutDashboard",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutDashboardInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutDashboardInput,
    output: PutDashboardOutput,
    errors: [
      cloudWatchErrorDashboardInvalidInputError,
      cloudWatchErrorConflictException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const putInsightRuleOperation = () =>
  ({
    name: "PutInsightRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutInsightRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutInsightRuleInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutInsightRuleInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorLimitExceededException,
      cloudWatchErrorMissingRequiredParameterException,
    ],
  }) as const;

const putLogAlarmOperation = () =>
  ({
    name: "PutLogAlarm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutLogAlarm",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutLogAlarmInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutLogAlarmInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorLimitExceededFault,
      cloudWatchErrorResourceConflict,
    ],
  }) as const;

const putManagedInsightRulesOperation = () =>
  ({
    name: "PutManagedInsightRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutManagedInsightRules",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutManagedInsightRulesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutManagedInsightRulesInput,
    output: PutManagedInsightRulesOutput,
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
    ],
  }) as const;

const putMetricAlarmOperation = () =>
  ({
    name: "PutMetricAlarm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutMetricAlarm",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutMetricAlarmInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutMetricAlarmInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [cloudWatchErrorLimitExceededFault],
  }) as const;

const putMetricDataOperation = () =>
  ({
    name: "PutMetricData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutMetricData",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutMetricDataInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutMetricDataInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const putMetricDataQueryDefinitionOperation = () =>
  ({
    name: "PutMetricDataQueryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.PutMetricDataQueryDefinition",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutMetricDataQueryDefinitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutMetricDataQueryDefinitionInput,
    output: PutMetricDataQueryDefinitionOutput,
    errors: [
      cloudWatchErrorLimitExceededException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorConflictException,
    ],
  }) as const;

const putMetricStreamOperation = () =>
  ({
    name: "PutMetricStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.PutMetricStream",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutMetricStreamInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutMetricStreamInput,
    output: PutMetricStreamOutput,
    errors: [
      cloudWatchErrorInvalidParameterCombinationException,
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorConcurrentModificationException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const setAlarmStateOperation = () =>
  ({
    name: "SetAlarmState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.SetAlarmState",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: SetAlarmStateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetAlarmStateInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidFormatFault,
      cloudWatchErrorResourceNotFound,
    ],
  }) as const;

const startMetricStreamsOperation = () =>
  ({
    name: "StartMetricStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.StartMetricStreams",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StartMetricStreamsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartMetricStreamsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const startOTelEnrichmentOperation = () =>
  ({
    name: "StartOTelEnrichment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.StartOTelEnrichment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StartOTelEnrichmentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartOTelEnrichmentInput,
    output: StartOTelEnrichmentOutput,
    errors: [cloudWatchErrorValidationException],
  }) as const;

const stopMetricStreamsOperation = () =>
  ({
    name: "StopMetricStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.StopMetricStreams",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StopMetricStreamsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopMetricStreamsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorMissingRequiredParameterException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const stopOTelEnrichmentOperation = () =>
  ({
    name: "StopOTelEnrichment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.StopOTelEnrichment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StopOTelEnrichmentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopOTelEnrichmentInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorConflictException,
      cloudWatchErrorConcurrentModificationException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      cloudWatchErrorInvalidParameterValueException,
      cloudWatchErrorResourceNotFoundException,
      cloudWatchErrorConflictException,
      cloudWatchErrorConcurrentModificationException,
      cloudWatchErrorInternalServiceFault,
    ],
  }) as const;

const updateOTelEnrichmentOperation = () =>
  ({
    name: "UpdateOTelEnrichment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GraniteServiceVersion20100801.UpdateOTelEnrichment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateOTelEnrichmentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateOTelEnrichmentInput,
    output: UpdateOTelEnrichmentOutput,
    errors: [
      cloudWatchErrorValidationException,
      cloudWatchErrorResourceNotFoundException,
    ],
  }) as const;

const updateResourceMetricsConfigurationOperation = () =>
  ({
    name: "UpdateResourceMetricsConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GraniteServiceVersion20100801.UpdateResourceMetricsConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateResourceMetricsConfigurationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateResourceMetricsConfigurationInput,
    output: UpdateResourceMetricsConfigurationOutput,
    errors: [cloudWatchErrorResourceNotFoundException],
  }) as const;

/** Associates an Amazon Web Services Key Management Service (Amazon Web Services KMS) customer managed key with the specified dataset. After this operation completes, all data published to the dataset is encrypted at rest using the specified KMS key. Callers must have kms:Decrypt permission on the key to read the encrypted data. Success means AWS accepted the request. */
export const makeAssociateDatasetKmsKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(associateDatasetKmsKeyOperation()),
  );

/** Creates a resource metrics configuration for an Amazon Web Services resource. After you create a configuration, Amazon CloudWatch collects detailed metrics for that resource. */
export const makeCreateResourceMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      createResourceMetricsConfigurationOperation(),
    ),
  );

/** Deletes a specific alarm mute rule. Success means AWS accepted the request. */
export const makeDeleteAlarmMuteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(deleteAlarmMuteRuleOperation()),
  );

/** Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this total can include no more than one composite alarm. For example, you could delete 99 metric alarms and one composite alarms with one operation, but you can't delete two composite alarms with one operation. Log alarms cannot be batch deleted. Success means AWS accepted the request. */
export const makeDeleteAlarms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(deleteAlarmsOperation()),
  );

/** Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see Deleting an anomaly detection model in the CloudWatch User Guide. Success means AWS accepted the request. */
export const makeDeleteAnomalyDetector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(deleteAnomalyDetectorOperation()),
  );

/** Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, the operation attempts to delete as many dashboards as possible. Success means AWS accepted the request. */
export const makeDeleteDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(deleteDashboardsOperation()),
  );

/** Permanently deletes the specified Contributor Insights rules. */
export const makeDeleteInsightRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(deleteInsightRulesOperation()),
  );

/** Deletes a metric data query definition. Success means AWS accepted the request. */
export const makeDeleteMetricDataQueryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      deleteMetricDataQueryDefinitionOperation(),
    ),
  );

/** Permanently deletes the metric stream that you specify. Success means AWS accepted the request. */
export const makeDeleteMetricStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(deleteMetricStreamOperation()),
  );

/** Deletes the resource metrics configuration for an Amazon Web Services resource. After you delete the configuration, Amazon CloudWatch stops collecting detailed metrics for the resource. Metric data that Amazon CloudWatch already collected for the resource is not deleted. Success means AWS accepted the request. */
export const makeDeleteResourceMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      deleteResourceMetricsConfigurationOperation(),
    ),
  );

/** Returns the information of the current alarm contributors that are in ALARM state. This operation returns details about the individual time series that contribute to the alarm's state. */
export const makeDescribeAlarmContributors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(describeAlarmContributorsOperation()),
  );

/** Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned. This call returns one page. Use describeAlarmHistoryPages to read subsequent pages. */
export const makeDescribeAlarmHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(describeAlarmHistoryOperation()),
  );

/** Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action. This call returns one page. Use describeAlarmsPages to read subsequent pages. */
export const makeDescribeAlarms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(describeAlarmsOperation()),
  );

/** Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit. */
export const makeDescribeAlarmsForMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(describeAlarmsForMetricOperation()),
  );

/** Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding METRIC_MATH to the AnomalyDetectorTypes array. This will return all metric math anomaly detectors in your account. This call returns one page. Use describeAnomalyDetectorsPages to read subsequent pages. */
export const makeDescribeAnomalyDetectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(describeAnomalyDetectorsOperation()),
  );

/** Returns a list of all the Contributor Insights rules in your account. This call returns one page. Use describeInsightRulesPages to read subsequent pages. */
export const makeDescribeInsightRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(describeInsightRulesOperation()),
  );

/** Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes. Success means AWS accepted the request. */
export const makeDisableAlarmActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(disableAlarmActionsOperation()),
  );

/** Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs. */
export const makeDisableInsightRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(disableInsightRulesOperation()),
  );

/** Removes the customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key association from the specified dataset. After this operation completes, data that you publish to the dataset is encrypted at rest using an Amazon Web Services owned key managed by Amazon CloudWatch. Success means AWS accepted the request. */
export const makeDisassociateDatasetKmsKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(disassociateDatasetKmsKeyOperation()),
  );

/** Enables the actions for the specified alarms. Success means AWS accepted the request. */
export const makeEnableAlarmActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(enableAlarmActionsOperation()),
  );

/** Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data. */
export const makeEnableInsightRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(enableInsightRulesOperation()),
  );

/** Retrieves details for a specific alarm mute rule. */
export const makeGetAlarmMuteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getAlarmMuteRuleOperation()),
  );

/** Displays the details of the dashboard that you specify. */
export const makeGetDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getDashboardOperation()),
  );

/** Returns information about the specified dataset. This includes its identifier, Amazon Resource Name (ARN), and any customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key that is currently associated with it. */
export const makeGetDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getDatasetOperation()),
  );

/** This operation returns the time series data collected by a Contributor Insights rule. The data includes the identity and number of contributors to the log group. */
export const makeGetInsightRuleReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getInsightRuleReportOperation()),
  );

/** You can use the GetMetricData API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions. This call returns one page. Use getMetricDataPages to read subsequent pages. */
export const makeGetMetricData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getMetricDataOperation()),
  );

/** Returns a metric data query definition, including its expression. */
export const makeGetMetricDataQueryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      getMetricDataQueryDefinitionOperation(),
    ),
  );

/** Gets statistics for the specified metric. */
export const makeGetMetricStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getMetricStatisticsOperation()),
  );

/** Returns information about the metric stream that you specify. */
export const makeGetMetricStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getMetricStreamOperation()),
  );

/** You can use the GetMetricWidgetImage API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard. */
export const makeGetMetricWidgetImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getMetricWidgetImageOperation()),
  );

/** Returns the current status of vended metric enrichment for the account, including whether CloudWatch vended metrics are enriched with resource ARN and resource tag labels and queryable using PromQL. For the list of supported resources, see Supported Amazon Web Services infrastructure metrics. */
export const makeGetOTelEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(getOTelEnrichmentOperation()),
  );

/** Retrieves the current resource metrics configuration for an Amazon Web Services resource. The response includes the resource ARN, any metric selections, and the times at which the configuration was created and last updated. */
export const makeGetResourceMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      getResourceMetricsConfigurationOperation(),
    ),
  );

/** Lists alarm mute rules in your Amazon Web Services account and region. This call returns one page. Use listAlarmMuteRulesPages to read subsequent pages. */
export const makeListAlarmMuteRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(listAlarmMuteRulesOperation()),
  );

/** Returns a list of the dashboards for your account. If you include DashboardNamePrefix, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. This call returns one page. Use listDashboardsPages to read subsequent pages. */
export const makeListDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(listDashboardsOperation()),
  );

/** Returns a list that contains the number of managed Contributor Insights rules in your account. This call returns one page. Use listManagedInsightRulesPages to read subsequent pages. */
export const makeListManagedInsightRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(listManagedInsightRulesOperation()),
  );

/** Lists the metric data query definitions in your account and Region. This call returns one page. Use listMetricDataQueryDefinitionsPages to read subsequent pages. */
export const makeListMetricDataQueryDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      listMetricDataQueryDefinitionsOperation(),
    ),
  );

/** Returns a list of metric streams in this account. This call returns one page. Use listMetricStreamsPages to read subsequent pages. */
export const makeListMetricStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(listMetricStreamsOperation()),
  );

/** List the specified metrics. You can use the returned metrics with GetMetricData or GetMetricStatistics to get statistical data. This call returns one page. Use listMetricsPages to read subsequent pages. */
export const makeListMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(listMetricsOperation()),
  );

/** Displays the tags associated with a CloudWatch resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(listTagsForResourceOperation()),
  );

/** Creates or updates an alarm mute rule. Success means AWS accepted the request. */
export const makePutAlarmMuteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putAlarmMuteRuleOperation()),
  );

/** Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed. */
export const makePutAnomalyDetector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putAnomalyDetectorOperation()),
  );

/** Creates or updates a composite alarm. When you create a composite alarm, you specify a rule expression for the alarm that takes into account the alarm states of other alarms that you have created. The composite alarm goes into ALARM state only if all conditions of the rule are met. Success means AWS accepted the request. */
export const makePutCompositeAlarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putCompositeAlarmOperation()),
  );

/** Creates a dashboard if it does not already exist, or updates an existing dashboard. If you update a dashboard, the entire contents are replaced with what you specify here. */
export const makePutDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putDashboardOperation()),
  );

/** Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see Using Contributor Insights to Analyze High-Cardinality Data. Success means AWS accepted the request. */
export const makePutInsightRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putInsightRuleOperation()),
  );

/** Creates or updates a log alarm. A log alarm evaluates the results of a CloudWatch Logs scheduled query against the configured threshold and comparison operator to determine its state. Success means AWS accepted the request. */
export const makePutLogAlarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putLogAlarmOperation()),
  );

/** Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with PutInsightRule. The rules can be enabled, disabled, and deleted using EnableInsightRules, DisableInsightRules, and DeleteInsightRules. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use ListManagedInsightRules to describe all available rules. */
export const makePutManagedInsightRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putManagedInsightRulesOperation()),
  );

/** Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, Metrics Insights query, or PromQL query. For more information about using a Metrics Insights query for an alarm, see Create alarms on Metrics Insights queries. Success means AWS accepted the request. */
export const makePutMetricAlarm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putMetricAlarmOperation()),
  );

/** Publishes metric data to Amazon CloudWatch. CloudWatch associates the data with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to ListMetrics. Success means AWS accepted the request. */
export const makePutMetricData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putMetricDataOperation()),
  );

/** Creates or updates a metric data query definition. */
export const makePutMetricDataQueryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      putMetricDataQueryDefinitionOperation(),
    ),
  );

/** Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions. */
export const makePutMetricStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(putMetricStreamOperation()),
  );

/** Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to ALARM sends an SNS message. Success means AWS accepted the request. */
export const makeSetAlarmState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(setAlarmStateOperation()),
  );

/** Starts the streaming of metrics for one or more of your metric streams. Success means AWS accepted the request. */
export const makeStartMetricStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(startMetricStreamsOperation()),
  );

/** Enables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. Once enabled, metrics that contain a resource identifier dimension (for example, EC2 CPUUtilization with an InstanceId dimension) are enriched with resource ARN labels and, optionally, resource tag labels, and become queryable using PromQL. */
export const makeStartOTelEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(startOTelEnrichmentOperation()),
  );

/** Stops the streaming of metrics for one or more of your metric streams. Success means AWS accepted the request. */
export const makeStopMetricStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(stopMetricStreamsOperation()),
  );

/** Disables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. After disabling, these metrics are no longer enriched with resource ARN and resource tag labels, and cannot be queried using PromQL. Success means AWS accepted the request. */
export const makeStopOTelEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(stopOTelEnrichmentOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the only CloudWatch resources that can be tagged are alarms, dashboards, metric streams and Contributor Insights rules. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(untagResourceOperation()),
  );

/** Replaces the filters that determine which CloudWatch vended metrics are enriched with resource ARN and resource tag labels for the account. Enrichment must already be running for the account. If it is not, this operation returns a ResourceNotFoundException. To start enrichment, use StartOTelEnrichment. */
export const makeUpdateOTelEnrichment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(updateOTelEnrichmentOperation()),
  );

/** Updates the resource metrics configuration for an Amazon Web Services resource. The MetricSelections value that you provide replaces any existing metric selections for the resource; it is not merged with them. */
export const makeUpdateResourceMetricsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudWatchService)(
      updateResourceMetricsConfigurationOperation(),
    ),
  );

/** The makeCloudWatchClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudWatchClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudWatchService);
  const bindOperationPages = aws.bindOperationPages(cloudWatchService);
  const describeAlarmHistoryOperationDefinition =
    describeAlarmHistoryOperation();
  const describeAlarmsOperationDefinition = describeAlarmsOperation();
  const describeAnomalyDetectorsOperationDefinition =
    describeAnomalyDetectorsOperation();
  const describeInsightRulesOperationDefinition =
    describeInsightRulesOperation();
  const getMetricDataOperationDefinition = getMetricDataOperation();
  const listAlarmMuteRulesOperationDefinition = listAlarmMuteRulesOperation();
  const listDashboardsOperationDefinition = listDashboardsOperation();
  const listManagedInsightRulesOperationDefinition =
    listManagedInsightRulesOperation();
  const listMetricDataQueryDefinitionsOperationDefinition =
    listMetricDataQueryDefinitionsOperation();
  const listMetricStreamsOperationDefinition = listMetricStreamsOperation();
  const listMetricsOperationDefinition = listMetricsOperation();
  return {
    /** Associates an Amazon Web Services Key Management Service (Amazon Web Services KMS) customer managed key with the specified dataset. After this operation completes, all data published to the dataset is encrypted at rest using the specified KMS key. Callers must have kms:Decrypt permission on the key to read the encrypted data. Success means AWS accepted the request. */
    associateDatasetKmsKey: bindOperation(associateDatasetKmsKeyOperation()),
    /** Creates a resource metrics configuration for an Amazon Web Services resource. After you create a configuration, Amazon CloudWatch collects detailed metrics for that resource. */
    createResourceMetricsConfiguration: bindOperation(
      createResourceMetricsConfigurationOperation(),
    ),
    /** Deletes a specific alarm mute rule. Success means AWS accepted the request. */
    deleteAlarmMuteRule: bindOperation(deleteAlarmMuteRuleOperation()),
    /** Deletes the specified alarms. You can delete up to 100 alarms in one operation. However, this total can include no more than one composite alarm. For example, you could delete 99 metric alarms and one composite alarms with one operation, but you can't delete two composite alarms with one operation. Log alarms cannot be batch deleted. Success means AWS accepted the request. */
    deleteAlarms: bindOperation(deleteAlarmsOperation()),
    /** Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see Deleting an anomaly detection model in the CloudWatch User Guide. Success means AWS accepted the request. */
    deleteAnomalyDetector: bindOperation(deleteAnomalyDetectorOperation()),
    /** Deletes all dashboards that you specify. You can specify up to 100 dashboards to delete. If there is an error during this call, the operation attempts to delete as many dashboards as possible. Success means AWS accepted the request. */
    deleteDashboards: bindOperation(deleteDashboardsOperation()),
    /** Permanently deletes the specified Contributor Insights rules. */
    deleteInsightRules: bindOperation(deleteInsightRulesOperation()),
    /** Deletes a metric data query definition. Success means AWS accepted the request. */
    deleteMetricDataQueryDefinition: bindOperation(
      deleteMetricDataQueryDefinitionOperation(),
    ),
    /** Permanently deletes the metric stream that you specify. Success means AWS accepted the request. */
    deleteMetricStream: bindOperation(deleteMetricStreamOperation()),
    /** Deletes the resource metrics configuration for an Amazon Web Services resource. After you delete the configuration, Amazon CloudWatch stops collecting detailed metrics for the resource. Metric data that Amazon CloudWatch already collected for the resource is not deleted. Success means AWS accepted the request. */
    deleteResourceMetricsConfiguration: bindOperation(
      deleteResourceMetricsConfigurationOperation(),
    ),
    /** Returns the information of the current alarm contributors that are in ALARM state. This operation returns details about the individual time series that contribute to the alarm's state. */
    describeAlarmContributors: bindOperation(
      describeAlarmContributorsOperation(),
    ),
    /** Retrieves the history for the specified alarm. You can filter the results by date range or item type. If an alarm name is not specified, the histories for either all metric alarms or all composite alarms are returned. This call returns one page. Use describeAlarmHistoryPages to read subsequent pages. */
    describeAlarmHistory: bindOperation(
      describeAlarmHistoryOperationDefinition,
    ),
    /** Retrieves the specified alarms. You can filter the results by specifying a prefix for the alarm name, the alarm state, or a prefix for any action. This call returns one page. Use describeAlarmsPages to read subsequent pages. */
    describeAlarms: bindOperation(describeAlarmsOperationDefinition),
    /** Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit. */
    describeAlarmsForMetric: bindOperation(describeAlarmsForMetricOperation()),
    /** Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding METRIC_MATH to the AnomalyDetectorTypes array. This will return all metric math anomaly detectors in your account. This call returns one page. Use describeAnomalyDetectorsPages to read subsequent pages. */
    describeAnomalyDetectors: bindOperation(
      describeAnomalyDetectorsOperationDefinition,
    ),
    /** Returns a list of all the Contributor Insights rules in your account. This call returns one page. Use describeInsightRulesPages to read subsequent pages. */
    describeInsightRules: bindOperation(
      describeInsightRulesOperationDefinition,
    ),
    /** Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes. Success means AWS accepted the request. */
    disableAlarmActions: bindOperation(disableAlarmActionsOperation()),
    /** Disables the specified Contributor Insights rules. When rules are disabled, they do not analyze log groups and do not incur costs. */
    disableInsightRules: bindOperation(disableInsightRulesOperation()),
    /** Removes the customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key association from the specified dataset. After this operation completes, data that you publish to the dataset is encrypted at rest using an Amazon Web Services owned key managed by Amazon CloudWatch. Success means AWS accepted the request. */
    disassociateDatasetKmsKey: bindOperation(
      disassociateDatasetKmsKeyOperation(),
    ),
    /** Enables the actions for the specified alarms. Success means AWS accepted the request. */
    enableAlarmActions: bindOperation(enableAlarmActionsOperation()),
    /** Enables the specified Contributor Insights rules. When rules are enabled, they immediately begin analyzing log data. */
    enableInsightRules: bindOperation(enableInsightRulesOperation()),
    /** Retrieves details for a specific alarm mute rule. */
    getAlarmMuteRule: bindOperation(getAlarmMuteRuleOperation()),
    /** Displays the details of the dashboard that you specify. */
    getDashboard: bindOperation(getDashboardOperation()),
    /** Returns information about the specified dataset. This includes its identifier, Amazon Resource Name (ARN), and any customer managed Amazon Web Services Key Management Service (Amazon Web Services KMS) key that is currently associated with it. */
    getDataset: bindOperation(getDatasetOperation()),
    /** This operation returns the time series data collected by a Contributor Insights rule. The data includes the identity and number of contributors to the log group. */
    getInsightRuleReport: bindOperation(getInsightRuleReportOperation()),
    /** You can use the GetMetricData API to retrieve CloudWatch metric values. The operation can also include a CloudWatch Metrics Insights query, and one or more metric math functions. This call returns one page. Use getMetricDataPages to read subsequent pages. */
    getMetricData: bindOperation(getMetricDataOperationDefinition),
    /** Returns a metric data query definition, including its expression. */
    getMetricDataQueryDefinition: bindOperation(
      getMetricDataQueryDefinitionOperation(),
    ),
    /** Gets statistics for the specified metric. */
    getMetricStatistics: bindOperation(getMetricStatisticsOperation()),
    /** Returns information about the metric stream that you specify. */
    getMetricStream: bindOperation(getMetricStreamOperation()),
    /** You can use the GetMetricWidgetImage API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard. */
    getMetricWidgetImage: bindOperation(getMetricWidgetImageOperation()),
    /** Returns the current status of vended metric enrichment for the account, including whether CloudWatch vended metrics are enriched with resource ARN and resource tag labels and queryable using PromQL. For the list of supported resources, see Supported Amazon Web Services infrastructure metrics. */
    getOTelEnrichment: bindOperation(getOTelEnrichmentOperation()),
    /** Retrieves the current resource metrics configuration for an Amazon Web Services resource. The response includes the resource ARN, any metric selections, and the times at which the configuration was created and last updated. */
    getResourceMetricsConfiguration: bindOperation(
      getResourceMetricsConfigurationOperation(),
    ),
    /** Lists alarm mute rules in your Amazon Web Services account and region. This call returns one page. Use listAlarmMuteRulesPages to read subsequent pages. */
    listAlarmMuteRules: bindOperation(listAlarmMuteRulesOperationDefinition),
    /** Returns a list of the dashboards for your account. If you include DashboardNamePrefix, only those dashboards with names starting with the prefix are listed. Otherwise, all dashboards in your account are listed. This call returns one page. Use listDashboardsPages to read subsequent pages. */
    listDashboards: bindOperation(listDashboardsOperationDefinition),
    /** Returns a list that contains the number of managed Contributor Insights rules in your account. This call returns one page. Use listManagedInsightRulesPages to read subsequent pages. */
    listManagedInsightRules: bindOperation(
      listManagedInsightRulesOperationDefinition,
    ),
    /** Lists the metric data query definitions in your account and Region. This call returns one page. Use listMetricDataQueryDefinitionsPages to read subsequent pages. */
    listMetricDataQueryDefinitions: bindOperation(
      listMetricDataQueryDefinitionsOperationDefinition,
    ),
    /** Returns a list of metric streams in this account. This call returns one page. Use listMetricStreamsPages to read subsequent pages. */
    listMetricStreams: bindOperation(listMetricStreamsOperationDefinition),
    /** List the specified metrics. You can use the returned metrics with GetMetricData or GetMetricStatistics to get statistical data. This call returns one page. Use listMetricsPages to read subsequent pages. */
    listMetrics: bindOperation(listMetricsOperationDefinition),
    /** Displays the tags associated with a CloudWatch resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Creates or updates an alarm mute rule. Success means AWS accepted the request. */
    putAlarmMuteRule: bindOperation(putAlarmMuteRuleOperation()),
    /** Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed. */
    putAnomalyDetector: bindOperation(putAnomalyDetectorOperation()),
    /** Creates or updates a composite alarm. When you create a composite alarm, you specify a rule expression for the alarm that takes into account the alarm states of other alarms that you have created. The composite alarm goes into ALARM state only if all conditions of the rule are met. Success means AWS accepted the request. */
    putCompositeAlarm: bindOperation(putCompositeAlarmOperation()),
    /** Creates a dashboard if it does not already exist, or updates an existing dashboard. If you update a dashboard, the entire contents are replaced with what you specify here. */
    putDashboard: bindOperation(putDashboardOperation()),
    /** Creates a Contributor Insights rule. Rules evaluate log events in a CloudWatch Logs log group, enabling you to find contributor data for the log events in that log group. For more information, see Using Contributor Insights to Analyze High-Cardinality Data. Success means AWS accepted the request. */
    putInsightRule: bindOperation(putInsightRuleOperation()),
    /** Creates or updates a log alarm. A log alarm evaluates the results of a CloudWatch Logs scheduled query against the configured threshold and comparison operator to determine its state. Success means AWS accepted the request. */
    putLogAlarm: bindOperation(putLogAlarmOperation()),
    /** Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with PutInsightRule. The rules can be enabled, disabled, and deleted using EnableInsightRules, DisableInsightRules, and DeleteInsightRules. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use ListManagedInsightRules to describe all available rules. */
    putManagedInsightRules: bindOperation(putManagedInsightRulesOperation()),
    /** Creates or updates an alarm and associates it with the specified metric, metric math expression, anomaly detection model, Metrics Insights query, or PromQL query. For more information about using a Metrics Insights query for an alarm, see Create alarms on Metrics Insights queries. Success means AWS accepted the request. */
    putMetricAlarm: bindOperation(putMetricAlarmOperation()),
    /** Publishes metric data to Amazon CloudWatch. CloudWatch associates the data with the specified metric. If the specified metric does not exist, CloudWatch creates the metric. When CloudWatch creates a metric, it can take up to fifteen minutes for the metric to appear in calls to ListMetrics. Success means AWS accepted the request. */
    putMetricData: bindOperation(putMetricDataOperation()),
    /** Creates or updates a metric data query definition. */
    putMetricDataQueryDefinition: bindOperation(
      putMetricDataQueryDefinitionOperation(),
    ),
    /** Creates or updates a metric stream. Metric streams can automatically stream CloudWatch metrics to Amazon Web Services destinations, including Amazon S3, and to many third-party solutions. */
    putMetricStream: bindOperation(putMetricStreamOperation()),
    /** Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to ALARM sends an SNS message. Success means AWS accepted the request. */
    setAlarmState: bindOperation(setAlarmStateOperation()),
    /** Starts the streaming of metrics for one or more of your metric streams. Success means AWS accepted the request. */
    startMetricStreams: bindOperation(startMetricStreamsOperation()),
    /** Enables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. Once enabled, metrics that contain a resource identifier dimension (for example, EC2 CPUUtilization with an InstanceId dimension) are enriched with resource ARN labels and, optionally, resource tag labels, and become queryable using PromQL. */
    startOTelEnrichment: bindOperation(startOTelEnrichmentOperation()),
    /** Stops the streaming of metrics for one or more of your metric streams. Success means AWS accepted the request. */
    stopMetricStreams: bindOperation(stopMetricStreamsOperation()),
    /** Disables enrichment and PromQL access for CloudWatch vended metrics for supported Amazon Web Services resources in the account. After disabling, these metrics are no longer enriched with resource ARN and resource tag labels, and cannot be queried using PromQL. Success means AWS accepted the request. */
    stopOTelEnrichment: bindOperation(stopOTelEnrichmentOperation()),
    /** Assigns one or more tags (key-value pairs) to the specified CloudWatch resource. Currently, the only CloudWatch resources that can be tagged are alarms, dashboards, metric streams and Contributor Insights rules. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from the specified resource. Currently, alarms, dashboards, metric streams and Contributor Insights rules support tagging. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Replaces the filters that determine which CloudWatch vended metrics are enriched with resource ARN and resource tag labels for the account. Enrichment must already be running for the account. If it is not, this operation returns a ResourceNotFoundException. To start enrichment, use StartOTelEnrichment. */
    updateOTelEnrichment: bindOperation(updateOTelEnrichmentOperation()),
    /** Updates the resource metrics configuration for an Amazon Web Services resource. The MetricSelections value that you provide replaces any existing metric selections for the resource; it is not merged with them. */
    updateResourceMetricsConfiguration: bindOperation(
      updateResourceMetricsConfigurationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAlarmHistoryPages: bindOperationPages(
      describeAlarmHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAlarmsPages: bindOperationPages(describeAlarmsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAnomalyDetectorsPages: bindOperationPages(
      describeAnomalyDetectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInsightRulesPages: bindOperationPages(
      describeInsightRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getMetricDataPages: bindOperationPages(getMetricDataOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAlarmMuteRulesPages: bindOperationPages(
      listAlarmMuteRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDashboardsPages: bindOperationPages(listDashboardsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listManagedInsightRulesPages: bindOperationPages(
      listManagedInsightRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricDataQueryDefinitionsPages: bindOperationPages(
      listMetricDataQueryDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricStreamsPages: bindOperationPages(
      listMetricStreamsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricsPages: bindOperationPages(listMetricsOperationDefinition),
  };
});
