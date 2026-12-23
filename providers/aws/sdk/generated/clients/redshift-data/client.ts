import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  ActiveSessionsExceededException,
  ActiveStatementsExceededException,
  ActiveWaitingRequestsExceededException,
  BatchExecuteStatementException,
  BatchExecuteStatementInput,
  BatchExecuteStatementOutput,
  CancelStatementRequest,
  CancelStatementResponse,
  DatabaseConnectionException,
  DescribeStatementRequest,
  DescribeStatementResponse,
  DescribeTableRequest,
  DescribeTableResponse,
  ExecuteStatementException,
  ExecuteStatementInput,
  ExecuteStatementOutput,
  GetStatementResultRequest,
  GetStatementResultResponse,
  GetStatementResultV2Request,
  GetStatementResultV2Response,
  InternalServerException,
  ListDatabasesRequest,
  ListDatabasesResponse,
  ListSchemasRequest,
  ListSchemasResponse,
  ListSessionsRequest,
  ListSessionsResponse,
  ListStatementsRequest,
  ListStatementsResponse,
  ListTablesRequest,
  ListTablesResponse,
  QueryTimeoutException,
  ResourceNotFoundException,
  ValidationException,
} from "./schemas.js";

export const redshiftDataService: AwsServiceDefinition = {
  service: "com.amazonaws.redshiftdata#RedshiftData",
  version: "2019-12-20",
  protocol: "awsJson1_1",
  signingName: "redshift-data",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-data.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-data.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-data.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-data.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-data.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-data.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-data-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-data-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-data-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-data-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-data-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-data-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-data.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-data.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-data.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-data.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-data.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-data.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://redshift-data-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://redshift-data-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://redshift-data-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://redshift-data-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://redshift-data-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://redshift-data-fips.{region}.api.amazonwebservices.eu",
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

const redshiftDataErrorActiveSessionsExceededException = {
  name: "ActiveSessionsExceededException",
  retryable: null,
  schema: ActiveSessionsExceededException,
};

const redshiftDataErrorActiveStatementsExceededException = {
  name: "ActiveStatementsExceededException",
  retryable: null,
  schema: ActiveStatementsExceededException,
};

const redshiftDataErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const redshiftDataErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const redshiftDataErrorBatchExecuteStatementException = {
  name: "BatchExecuteStatementException",
  retryable: null,
  schema: BatchExecuteStatementException,
};

const redshiftDataErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const redshiftDataErrorQueryTimeoutException = {
  name: "QueryTimeoutException",
  retryable: null,
  schema: QueryTimeoutException,
};

const redshiftDataErrorDatabaseConnectionException = {
  name: "DatabaseConnectionException",
  retryable: null,
  schema: DatabaseConnectionException,
};

const redshiftDataErrorActiveWaitingRequestsExceededException = {
  name: "ActiveWaitingRequestsExceededException",
  retryable: null,
  schema: ActiveWaitingRequestsExceededException,
};

const redshiftDataErrorExecuteStatementException = {
  name: "ExecuteStatementException",
  retryable: null,
  schema: ExecuteStatementException,
};

const batchExecuteStatementOperation = () =>
  ({
    name: "BatchExecuteStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.BatchExecuteStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: BatchExecuteStatementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchExecuteStatementInput,
    output: BatchExecuteStatementOutput,
    errors: [
      redshiftDataErrorActiveSessionsExceededException,
      redshiftDataErrorActiveStatementsExceededException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorBatchExecuteStatementException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const cancelStatementOperation = () =>
  ({
    name: "CancelStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.CancelStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CancelStatementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CancelStatementRequest,
    output: CancelStatementResponse,
    errors: [
      redshiftDataErrorQueryTimeoutException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorDatabaseConnectionException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const describeStatementOperation = () =>
  ({
    name: "DescribeStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.DescribeStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeStatementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeStatementRequest,
    output: DescribeStatementResponse,
    errors: [
      redshiftDataErrorActiveWaitingRequestsExceededException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const describeTableOperation = () =>
  ({
    name: "DescribeTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.DescribeTable",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeTableRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTableRequest,
    output: DescribeTableResponse,
    errors: [
      redshiftDataErrorQueryTimeoutException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorDatabaseConnectionException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const executeStatementOperation = () =>
  ({
    name: "ExecuteStatement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.ExecuteStatement",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: ExecuteStatementInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ExecuteStatementInput,
    output: ExecuteStatementOutput,
    errors: [
      redshiftDataErrorActiveSessionsExceededException,
      redshiftDataErrorActiveStatementsExceededException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorExecuteStatementException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const getStatementResultOperation = () =>
  ({
    name: "GetStatementResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.GetStatementResult",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetStatementResultRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStatementResultRequest,
    output: GetStatementResultResponse,
    errors: [
      redshiftDataErrorActiveWaitingRequestsExceededException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const getStatementResultV2Operation = () =>
  ({
    name: "GetStatementResultV2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.GetStatementResultV2",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetStatementResultV2Request.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetStatementResultV2Request,
    output: GetStatementResultV2Response,
    errors: [
      redshiftDataErrorActiveWaitingRequestsExceededException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const listDatabasesOperation = () =>
  ({
    name: "ListDatabases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.ListDatabases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListDatabasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDatabasesRequest,
    output: ListDatabasesResponse,
    errors: [
      redshiftDataErrorQueryTimeoutException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorDatabaseConnectionException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const listSchemasOperation = () =>
  ({
    name: "ListSchemas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.ListSchemas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSchemasRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSchemasRequest,
    output: ListSchemasResponse,
    errors: [
      redshiftDataErrorQueryTimeoutException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorDatabaseConnectionException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.ListSessions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSessionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponse,
    errors: [
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const listStatementsOperation = () =>
  ({
    name: "ListStatements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.ListStatements",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListStatementsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListStatementsRequest,
    output: ListStatementsResponse,
    errors: [
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

const listTablesOperation = () =>
  ({
    name: "ListTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RedshiftData.ListTables",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTablesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTablesRequest,
    output: ListTablesResponse,
    errors: [
      redshiftDataErrorQueryTimeoutException,
      redshiftDataErrorValidationException,
      redshiftDataErrorResourceNotFoundException,
      redshiftDataErrorDatabaseConnectionException,
      redshiftDataErrorInternalServerException,
    ],
  }) as const;

/** Runs one or more SQL statements, which can be data manipulation language (DML) or data definition language (DDL). Depending on the authorization method, use one of the following combinations of request parameters: */
export const makeBatchExecuteStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(batchExecuteStatementOperation()),
  );

/** Cancels a running query. To be canceled, a query must be running. */
export const makeCancelStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(cancelStatementOperation()),
  );

/** Describes the details about a specific instance when a query was run by the Amazon Redshift Data API. The information includes when the query started, when it finished, the query status, the number of rows returned, and the SQL statement. */
export const makeDescribeStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(describeStatementOperation()),
  );

/** Describes the detailed information about a table from metadata in the cluster. The information includes its columns. A token is returned to page through the column list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use describeTablePages to read subsequent pages. */
export const makeDescribeTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(describeTableOperation()),
  );

/** Runs an SQL statement, which can be data manipulation language (DML) or data definition language (DDL). This statement must be a single SQL statement. Depending on the authorization method, use one of the following combinations of request parameters: */
export const makeExecuteStatement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(executeStatementOperation()),
  );

/** Fetches the temporarily cached result of an SQL statement in JSON format. The ExecuteStatement or BatchExecuteStatement operation that ran the SQL statement must have specified ResultFormat as JSON , or let the format default to JSON. A token is returned to page through the statement results. This call returns one page. Use getStatementResultPages to read subsequent pages. */
export const makeGetStatementResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(getStatementResultOperation()),
  );

/** Fetches the temporarily cached result of an SQL statement in CSV format. The ExecuteStatement or BatchExecuteStatement operation that ran the SQL statement must have specified ResultFormat as CSV. A token is returned to page through the statement results. This call returns one page. Use getStatementResultV2Pages to read subsequent pages. */
export const makeGetStatementResultV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(getStatementResultV2Operation()),
  );

/** List the databases in a cluster. A token is returned to page through the database list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use listDatabasesPages to read subsequent pages. */
export const makeListDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(listDatabasesOperation()),
  );

/** Lists the schemas in a database. A token is returned to page through the schema list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use listSchemasPages to read subsequent pages. */
export const makeListSchemas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(listSchemasOperation()),
  );

/** Lists the sessions that the caller created in the last 24 hours. By default, only sessions with a status of AVAILABLE or BUSY are returned. You can filter the results by session status, compute target (cluster or serverless workgroup), or database. To retrieve the metadata for a single session, provide the SessionId parameter. Use NextToken to page through the session list. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(listSessionsOperation()),
  );

/** List of SQL statements. By default, only finished statements are shown. A token is returned to page through the statement list. This call returns one page. Use listStatementsPages to read subsequent pages. */
export const makeListStatements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(listStatementsOperation()),
  );

/** List the tables in a database. If neither SchemaPattern nor TablePattern are specified, then all tables in the database are returned. A token is returned to page through the table list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(redshiftDataService)(listTablesOperation()),
  );

/** The makeRedshiftDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRedshiftDataClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(redshiftDataService);
  const bindOperationPages = aws.bindOperationPages(redshiftDataService);
  const describeTableOperationDefinition = describeTableOperation();
  const getStatementResultOperationDefinition = getStatementResultOperation();
  const getStatementResultV2OperationDefinition =
    getStatementResultV2Operation();
  const listDatabasesOperationDefinition = listDatabasesOperation();
  const listSchemasOperationDefinition = listSchemasOperation();
  const listSessionsOperationDefinition = listSessionsOperation();
  const listStatementsOperationDefinition = listStatementsOperation();
  const listTablesOperationDefinition = listTablesOperation();
  return {
    /** Runs one or more SQL statements, which can be data manipulation language (DML) or data definition language (DDL). Depending on the authorization method, use one of the following combinations of request parameters: */
    batchExecuteStatement: bindOperation(batchExecuteStatementOperation()),
    /** Cancels a running query. To be canceled, a query must be running. */
    cancelStatement: bindOperation(cancelStatementOperation()),
    /** Describes the details about a specific instance when a query was run by the Amazon Redshift Data API. The information includes when the query started, when it finished, the query status, the number of rows returned, and the SQL statement. */
    describeStatement: bindOperation(describeStatementOperation()),
    /** Describes the detailed information about a table from metadata in the cluster. The information includes its columns. A token is returned to page through the column list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use describeTablePages to read subsequent pages. */
    describeTable: bindOperation(describeTableOperationDefinition),
    /** Runs an SQL statement, which can be data manipulation language (DML) or data definition language (DDL). This statement must be a single SQL statement. Depending on the authorization method, use one of the following combinations of request parameters: */
    executeStatement: bindOperation(executeStatementOperation()),
    /** Fetches the temporarily cached result of an SQL statement in JSON format. The ExecuteStatement or BatchExecuteStatement operation that ran the SQL statement must have specified ResultFormat as JSON , or let the format default to JSON. A token is returned to page through the statement results. This call returns one page. Use getStatementResultPages to read subsequent pages. */
    getStatementResult: bindOperation(getStatementResultOperationDefinition),
    /** Fetches the temporarily cached result of an SQL statement in CSV format. The ExecuteStatement or BatchExecuteStatement operation that ran the SQL statement must have specified ResultFormat as CSV. A token is returned to page through the statement results. This call returns one page. Use getStatementResultV2Pages to read subsequent pages. */
    getStatementResultV2: bindOperation(
      getStatementResultV2OperationDefinition,
    ),
    /** List the databases in a cluster. A token is returned to page through the database list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use listDatabasesPages to read subsequent pages. */
    listDatabases: bindOperation(listDatabasesOperationDefinition),
    /** Lists the schemas in a database. A token is returned to page through the schema list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use listSchemasPages to read subsequent pages. */
    listSchemas: bindOperation(listSchemasOperationDefinition),
    /** Lists the sessions that the caller created in the last 24 hours. By default, only sessions with a status of AVAILABLE or BUSY are returned. You can filter the results by session status, compute target (cluster or serverless workgroup), or database. To retrieve the metadata for a single session, provide the SessionId parameter. Use NextToken to page through the session list. This call returns one page. Use listSessionsPages to read subsequent pages. */
    listSessions: bindOperation(listSessionsOperationDefinition),
    /** List of SQL statements. By default, only finished statements are shown. A token is returned to page through the statement list. This call returns one page. Use listStatementsPages to read subsequent pages. */
    listStatements: bindOperation(listStatementsOperationDefinition),
    /** List the tables in a database. If neither SchemaPattern nor TablePattern are specified, then all tables in the database are returned. A token is returned to page through the table list. Depending on the authorization method, use one of the following combinations of request parameters: This call returns one page. Use listTablesPages to read subsequent pages. */
    listTables: bindOperation(listTablesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeTablePages: bindOperationPages(describeTableOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getStatementResultPages: bindOperationPages(
      getStatementResultOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getStatementResultV2Pages: bindOperationPages(
      getStatementResultV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDatabasesPages: bindOperationPages(listDatabasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSchemasPages: bindOperationPages(listSchemasOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStatementsPages: bindOperationPages(listStatementsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTablesPages: bindOperationPages(listTablesOperationDefinition),
  };
});
