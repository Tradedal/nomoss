import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  CreateCliTokenRequest,
  CreateCliTokenResponseContent,
  CreateEnvironmentInput,
  CreateEnvironmentResponseContent,
  CreateWebLoginTokenRequest,
  CreateWebLoginTokenResponseContent,
  DeleteEnvironmentInput,
  GetEnvironmentInput,
  GetEnvironmentResponseContent,
  InternalServerException,
  InvokeRestApiRequest,
  InvokeRestApiResponseContent,
  ListEnvironmentsInput,
  ListEnvironmentsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  PublishMetricsInput,
  ResourceNotFoundException,
  RestApiClientException,
  RestApiServerException,
  ServiceUnavailableException,
  TagResourceInput,
  UntagResourceInput,
  UpdateEnvironmentInput,
  UpdateEnvironmentResponseContent,
  ValidationException,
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
  schema: ResourceNotFoundException,
};

const mwaaErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const mwaaErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const mwaaErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const mwaaErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const mwaaErrorRestApiClientException = {
  name: "RestApiClientException",
  retryable: null,
  schema: RestApiClientException,
};

const mwaaErrorRestApiServerException = {
  name: "RestApiServerException",
  retryable: null,
  schema: RestApiServerException,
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
      params: CreateCliTokenRequest.mapFields(pick(["Name"])),
    },
    input: CreateCliTokenRequest,
    output: CreateCliTokenResponseContent,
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
      params: CreateEnvironmentInput.mapFields(pick(["Name"])),
      payload: CreateEnvironmentInput.mapFields(
        pick([
          "AirflowConfigurationOptions",
          "PluginsS3Path",
          "StartupScriptS3Path",
          "ExecutionRoleArn",
          "StartupScriptS3ObjectVersion",
          "DagS3Path",
          "LoggingConfiguration",
          "WebserverAccessMode",
          "Teams",
          "NetworkConfiguration",
          "IdentityCenterConfiguration",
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
    input: CreateEnvironmentInput,
    output: CreateEnvironmentResponseContent,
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
      params: CreateWebLoginTokenRequest.mapFields(pick(["Name"])),
    },
    input: CreateWebLoginTokenRequest,
    output: CreateWebLoginTokenResponseContent,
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
      params: DeleteEnvironmentInput.mapFields(pick(["Name"])),
    },
    input: DeleteEnvironmentInput,
    output: Empty(200),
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
      params: GetEnvironmentInput.mapFields(pick(["Name"])),
    },
    input: GetEnvironmentInput,
    output: GetEnvironmentResponseContent,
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
      params: InvokeRestApiRequest.mapFields(pick(["Name"])),
      payload: InvokeRestApiRequest.mapFields(
        pick(["Path", "Method", "QueryParameters", "Body"]),
      ),
    },
    input: InvokeRestApiRequest,
    output: InvokeRestApiResponseContent,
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
      query: ListEnvironmentsInput.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListEnvironmentsInput,
    output: ListEnvironmentsResponseContent,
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
      params: ListTagsForResourceInput.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      params: PublishMetricsInput.mapFields(pick(["EnvironmentName"])),
      payload: PublishMetricsInput.mapFields(pick(["MetricData"])),
    },
    input: PublishMetricsInput,
    output: Empty(200),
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
      params: TagResourceInput.mapFields(pick(["ResourceArn"])),
      payload: TagResourceInput.mapFields(pick(["Tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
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
      params: UntagResourceInput.mapFields(pick(["ResourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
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
      params: UpdateEnvironmentInput.mapFields(pick(["Name"])),
      payload: UpdateEnvironmentInput.mapFields(
        pick([
          "AirflowConfigurationOptions",
          "PluginsS3Path",
          "WorkerReplacementStrategy",
          "StartupScriptS3Path",
          "ExecutionRoleArn",
          "StartupScriptS3ObjectVersion",
          "DagS3Path",
          "LoggingConfiguration",
          "WebserverAccessMode",
          "Teams",
          "NetworkConfiguration",
          "IdentityCenterConfiguration",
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
          "MaxWebservers",
          "MinWebservers",
        ]),
      ),
    },
    input: UpdateEnvironmentInput,
    output: UpdateEnvironmentResponseContent,
    errors: [
      mwaaErrorInternalServerException,
      mwaaErrorResourceNotFoundException,
      mwaaErrorServiceUnavailableException,
      mwaaErrorValidationException,
    ],
  }) as const;

/** Creates a CLI token for the Airflow CLI. To learn more, see Creating an Apache Airflow CLI token. */
export const makeCreateCliToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(createCliTokenOperation()),
  );

/** Creates an Amazon Managed Workflows for Apache Airflow (Amazon MWAA) environment. */
export const makeCreateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(createEnvironmentOperation()),
  );

/** Creates a web login token for the Airflow Web UI. To learn more, see Creating an Apache Airflow web login token. */
export const makeCreateWebLoginToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(createWebLoginTokenOperation()),
  );

/** Deletes an Amazon Managed Workflows for Apache Airflow (Amazon MWAA) environment. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(deleteEnvironmentOperation()),
  );

/** Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment. */
export const makeGetEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(getEnvironmentOperation()),
  );

/** Invokes the Apache Airflow REST API on the webserver with the specified inputs. To learn more, see Using the Apache Airflow REST API */
export const makeInvokeRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(invokeRestApiOperation()),
  );

/** Lists the Amazon Managed Workflows for Apache Airflow (MWAA) environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(listEnvironmentsOperation()),
  );

/** Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, "Environment": "Staging". */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(listTagsForResourceOperation()),
  );

/** Internal only. Publishes environment health metrics to Amazon CloudWatch. Success means AWS accepted the request. */
export const makePublishMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(publishMetricsOperation()),
  );

/** Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(tagResourceOperation()),
  );

/** Removes key-value tag pairs associated to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, "Environment": "Staging". Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(untagResourceOperation()),
  );

/** Updates an Amazon Managed Workflows for Apache Airflow (MWAA) environment. */
export const makeUpdateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaService)(updateEnvironmentOperation()),
  );

/** The makeMWAAClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMWAAClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
