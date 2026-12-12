import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CreateCliTokenRequest as Schemas_CreateCliTokenRequest,
  CreateCliTokenResponseContent as Schemas_CreateCliTokenResponseContent,
  CreateEnvironmentInput as Schemas_CreateEnvironmentInput,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  CreateWebLoginTokenRequest as Schemas_CreateWebLoginTokenRequest,
  CreateWebLoginTokenResponseContent as Schemas_CreateWebLoginTokenResponseContent,
  DeleteEnvironmentInput as Schemas_DeleteEnvironmentInput,
  GetEnvironmentInput as Schemas_GetEnvironmentInput,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvokeRestApiRequest as Schemas_InvokeRestApiRequest,
  InvokeRestApiResponseContent as Schemas_InvokeRestApiResponseContent,
  ListEnvironmentsInput as Schemas_ListEnvironmentsInput,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PublishMetricsInput as Schemas_PublishMetricsInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestApiClientException as Schemas_RestApiClientException,
  RestApiServerException as Schemas_RestApiServerException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceInput as Schemas_TagResourceInput,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateEnvironmentInput as Schemas_UpdateEnvironmentInput,
  UpdateEnvironmentResponseContent as Schemas_UpdateEnvironmentResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const mwaaService: AwsServiceDefinition = {
  service: "com.amazonaws.mwaa#AmazonMWAA",
  version: "2020-07-01",
  protocol: "restJson1",
  signingName: "airflow",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://airflow.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://airflow.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://airflow.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://airflow.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://airflow.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://airflow.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://airflow-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://airflow-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://airflow-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://airflow-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://airflow-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://airflow-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://airflow.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://airflow.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://airflow.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://airflow.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://airflow.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://airflow.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://airflow-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://airflow-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://airflow-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://airflow-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://airflow-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://airflow-fips.{region}.api.amazonwebservices.eu",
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
};

const mwaaErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const mwaaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const mwaaErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const mwaaErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const mwaaErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const mwaaErrorRestApiClientException = {
  name: "RestApiClientException",
  retryable: null,
  schema: Schemas_RestApiClientException,
};

const mwaaErrorRestApiServerException = {
  name: "RestApiServerException",
  retryable: null,
  schema: Schemas_RestApiServerException,
};

const createCliTokenOperation = () =>
  ({
    hostPrefix: "env.",
    name: "CreateCliToken",
    method: "POST",
    path: "/clitoken/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCliTokenRequest.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_CreateCliTokenRequest,
    output: Schemas_CreateCliTokenResponseContent,
    errors: [mwaaErrorResourceNotFoundException],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateEnvironment",
    method: "PUT",
    path: "/environments/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateEnvironmentInput.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_CreateEnvironmentInput.mapFields(
        FxStruct_pick([
          "AirflowConfigurationOptions",
          "PluginsS3Path",
          "StartupScriptS3Path",
          "ExecutionRoleArn",
          "StartupScriptS3ObjectVersion",
          "DagS3Path",
          "LoggingConfiguration",
          "WebserverAccessMode",
          "NetworkConfiguration",
          "KmsKey",
          "Tags",
          "MaxWorkers",
          "EnvironmentClass",
          "Schedulers",
          "RequirementsS3Path",
          "MinWorkers",
          "AirflowVersion",
          "RequirementsS3ObjectVersion",
          "SourceBucketArn",
          "WeeklyMaintenanceWindowStart",
          "PluginsS3ObjectVersion",
          "EndpointManagement",
          "MinWebservers",
          "MaxWebservers",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentInput,
    output: Schemas_CreateEnvironmentResponseContent,
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorServiceUnavailableException,
      mwaaErrorValidationException,
    ],
  }) as const;

const createWebLoginTokenOperation = () =>
  ({
    hostPrefix: "env.",
    name: "CreateWebLoginToken",
    method: "POST",
    path: "/webtoken/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWebLoginTokenRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_CreateWebLoginTokenRequest,
    output: Schemas_CreateWebLoginTokenResponseContent,
    errors: [
      mwaaErrorAccessDeniedException,
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/environments/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentInput.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_DeleteEnvironmentInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorServiceUnavailableException,
      mwaaErrorValidationException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetEnvironment",
    method: "GET",
    path: "/environments/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentInput.mapFields(FxStruct_pick(["Name"])),
    },
    input: Schemas_GetEnvironmentInput,
    output: Schemas_GetEnvironmentResponseContent,
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorValidationException,
    ],
  }) as const;

const invokeRestApiOperation = () =>
  ({
    hostPrefix: "env.",
    name: "InvokeRestApi",
    method: "POST",
    path: "/restapi/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InvokeRestApiRequest.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_InvokeRestApiRequest.mapFields(
        FxStruct_pick(["Path", "Method", "QueryParameters", "Body"]),
      ),
    },
    input: Schemas_InvokeRestApiRequest,
    output: Schemas_InvokeRestApiResponseContent,
    errors: [
      mwaaErrorAccessDeniedException,
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorRestApiClientException,
      mwaaErrorRestApiServerException,
      mwaaErrorValidationException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListEnvironments",
    method: "GET",
    path: "/environments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEnvironmentsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListEnvironmentsInput,
    output: Schemas_ListEnvironmentsResponseContent,
    errors: [mwaaErrorInternalServerException, mwaaErrorValidationException],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorValidationException,
    ],
  }) as const;

const publishMetricsOperation = () =>
  ({
    hostPrefix: "ops.",
    name: "PublishMetrics",
    method: "POST",
    path: "/metrics/environments/:EnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PublishMetricsInput.mapFields(
        FxStruct_pick(["EnvironmentName"]),
      ),
      payload: Schemas_PublishMetricsInput.mapFields(
        FxStruct_pick(["MetricData"]),
      ),
    },
    input: Schemas_PublishMetricsInput,
    output: HttpApiSchema_Empty(200),
    errors: [mwaaErrorInternalServerException, mwaaErrorValidationException],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorValidationException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/environments/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentInput.mapFields(FxStruct_pick(["Name"])),
      payload: Schemas_UpdateEnvironmentInput.mapFields(
        FxStruct_pick([
          "AirflowConfigurationOptions",
          "MaxWorkers",
          "EnvironmentClass",
          "Schedulers",
          "RequirementsS3Path",
          "MinWorkers",
          "PluginsS3Path",
          "AirflowVersion",
          "WorkerReplacementStrategy",
          "StartupScriptS3Path",
          "RequirementsS3ObjectVersion",
          "SourceBucketArn",
          "ExecutionRoleArn",
          "WeeklyMaintenanceWindowStart",
          "PluginsS3ObjectVersion",
          "StartupScriptS3ObjectVersion",
          "DagS3Path",
          "LoggingConfiguration",
          "MaxWebservers",
          "MinWebservers",
          "WebserverAccessMode",
          "NetworkConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateEnvironmentInput,
    output: Schemas_UpdateEnvironmentResponseContent,
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorServiceUnavailableException,
      mwaaErrorValidationException,
    ],
  }) as const;

/** Creates a CLI token for the Airflow CLI. To learn more, see Creating an Apache Airflow CLI token. */
export const makeCreateCliToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(createCliTokenOperation()),
  );

/** Creates an Amazon Managed Workflows for Apache Airflow (Amazon MWAA) environment. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(createEnvironmentOperation()),
  );

/** Creates a web login token for the Airflow Web UI. To learn more, see Creating an Apache Airflow web login token. */
export const makeCreateWebLoginToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(createWebLoginTokenOperation()),
  );

/** Deletes an Amazon Managed Workflows for Apache Airflow (Amazon MWAA) environment. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(deleteEnvironmentOperation()),
  );

/** Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(getEnvironmentOperation()),
  );

/** Invokes the Apache Airflow REST API on the webserver with the specified inputs. To learn more, see Using the Apache Airflow REST API */
export const makeInvokeRestApi = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(invokeRestApiOperation()),
  );

/** Lists the Amazon Managed Workflows for Apache Airflow (MWAA) environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(listEnvironmentsOperation()),
  );

/** Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, "Environment": "Staging". */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(listTagsForResourceOperation()),
  );

/** Internal only. Publishes environment health metrics to Amazon CloudWatch. Success means AWS accepted the request. */
export const makePublishMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(publishMetricsOperation()),
  );

/** Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(tagResourceOperation()),
  );

/** Removes key-value tag pairs associated to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, "Environment": "Staging". Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(untagResourceOperation()),
  );

/** Updates an Amazon Managed Workflows for Apache Airflow (MWAA) environment. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(updateEnvironmentOperation()),
  );

/** The makeMWAAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMWAAClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(mwaaService);
  const bindOperationPages = aws.bindOperationPages(mwaaService);
  const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
  return {
    /** Creates a CLI token for the Airflow CLI. To learn more, see Creating an Apache Airflow CLI token. */
    createCliToken: bindOperation(createCliTokenOperation()),
    /** Creates an Amazon Managed Workflows for Apache Airflow (Amazon MWAA) environment. */
    createEnvironment: bindOperation(createEnvironmentOperation()),
    /** Creates a web login token for the Airflow Web UI. To learn more, see Creating an Apache Airflow web login token. */
    createWebLoginToken: bindOperation(createWebLoginTokenOperation()),
    /** Deletes an Amazon Managed Workflows for Apache Airflow (Amazon MWAA) environment. Success means AWS accepted the request. */
    deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
    /** Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment. */
    getEnvironment: bindOperation(getEnvironmentOperation()),
    /** Invokes the Apache Airflow REST API on the webserver with the specified inputs. To learn more, see Using the Apache Airflow REST API */
    invokeRestApi: bindOperation(invokeRestApiOperation()),
    /** Lists the Amazon Managed Workflows for Apache Airflow (MWAA) environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
    listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
    /** Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, "Environment": "Staging". */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Internal only. Publishes environment health metrics to Amazon CloudWatch. Success means AWS accepted the request. */
    publishMetrics: bindOperation(publishMetricsOperation()),
    /** Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes key-value tag pairs associated to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, "Environment": "Staging". Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an Amazon Managed Workflows for Apache Airflow (MWAA) environment. */
    updateEnvironment: bindOperation(updateEnvironmentOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentsPages: bindOperationPages(
      listEnvironmentsOperationDefinition,
    ),
  };
});
