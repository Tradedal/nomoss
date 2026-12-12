import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BadRequestException as Schemas_BadRequestException,
  BatchExecuteStatementRequest as Schemas_BatchExecuteStatementRequest,
  BatchExecuteStatementResponseContent as Schemas_BatchExecuteStatementResponseContent,
  BeginTransactionRequest as Schemas_BeginTransactionRequest,
  BeginTransactionResponseContent as Schemas_BeginTransactionResponseContent,
  CommitTransactionRequest as Schemas_CommitTransactionRequest,
  CommitTransactionResponseContent as Schemas_CommitTransactionResponseContent,
  DatabaseErrorException as Schemas_DatabaseErrorException,
  DatabaseNotFoundException as Schemas_DatabaseNotFoundException,
  DatabaseResumingException as Schemas_DatabaseResumingException,
  DatabaseUnavailableException as Schemas_DatabaseUnavailableException,
  ExecuteSqlRequest as Schemas_ExecuteSqlRequest,
  ExecuteSqlResponseContent as Schemas_ExecuteSqlResponseContent,
  ExecuteStatementRequest as Schemas_ExecuteStatementRequest,
  ExecuteStatementResponseContent as Schemas_ExecuteStatementResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  HttpEndpointNotEnabledException as Schemas_HttpEndpointNotEnabledException,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  InvalidResourceStateException as Schemas_InvalidResourceStateException,
  InvalidSecretException as Schemas_InvalidSecretException,
  NotFoundException as Schemas_NotFoundException,
  RollbackTransactionRequest as Schemas_RollbackTransactionRequest,
  RollbackTransactionResponseContent as Schemas_RollbackTransactionResponseContent,
  SecretsErrorException as Schemas_SecretsErrorException,
  ServiceUnavailableError as Schemas_ServiceUnavailableError,
  StatementTimeoutException as Schemas_StatementTimeoutException,
  TransactionNotFoundException as Schemas_TransactionNotFoundException,
  UnsupportedResultException as Schemas_UnsupportedResultException,
} from "./schemas.js";

export const rdsDataService: AwsServiceDefinition = {
  service: "com.amazonaws.rdsdata#RdsDataService",
  version: "2018-08-01",
  protocol: "restJson1",
  signingName: "rds-data",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds-data.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds-data.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds-data.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds-data.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds-data.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds-data.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds-data-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds-data-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds-data-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds-data-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds-data-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds-data-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds-data.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds-data.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds-data.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds-data.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds-data.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds-data.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rds-data-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rds-data-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rds-data-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rds-data-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rds-data-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rds-data-fips.{region}.api.amazonwebservices.eu",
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

const rdsDataErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const rdsDataErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const rdsDataErrorDatabaseErrorException = {
  name: "DatabaseErrorException",
  retryable: null,
  schema: Schemas_DatabaseErrorException,
};

const rdsDataErrorDatabaseNotFoundException = {
  name: "DatabaseNotFoundException",
  retryable: null,
  schema: Schemas_DatabaseNotFoundException,
};

const rdsDataErrorDatabaseResumingException = {
  name: "DatabaseResumingException",
  retryable: null,
  schema: Schemas_DatabaseResumingException,
};

const rdsDataErrorDatabaseUnavailableException = {
  name: "DatabaseUnavailableException",
  retryable: null,
  schema: Schemas_DatabaseUnavailableException,
};

const rdsDataErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const rdsDataErrorHttpEndpointNotEnabledException = {
  name: "HttpEndpointNotEnabledException",
  retryable: null,
  schema: Schemas_HttpEndpointNotEnabledException,
};

const rdsDataErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const rdsDataErrorInvalidResourceStateException = {
  name: "InvalidResourceStateException",
  retryable: null,
  schema: Schemas_InvalidResourceStateException,
};

const rdsDataErrorInvalidSecretException = {
  name: "InvalidSecretException",
  retryable: null,
  schema: Schemas_InvalidSecretException,
};

const rdsDataErrorSecretsErrorException = {
  name: "SecretsErrorException",
  retryable: null,
  schema: Schemas_SecretsErrorException,
};

const rdsDataErrorServiceUnavailableError = {
  name: "ServiceUnavailableError",
  retryable: null,
  schema: Schemas_ServiceUnavailableError,
};

const rdsDataErrorStatementTimeoutException = {
  name: "StatementTimeoutException",
  retryable: null,
  schema: Schemas_StatementTimeoutException,
};

const rdsDataErrorTransactionNotFoundException = {
  name: "TransactionNotFoundException",
  retryable: null,
  schema: Schemas_TransactionNotFoundException,
};

const rdsDataErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const rdsDataErrorUnsupportedResultException = {
  name: "UnsupportedResultException",
  retryable: null,
  schema: Schemas_UnsupportedResultException,
};

const batchExecuteStatementOperation = () =>
  ({
    name: "BatchExecuteStatement",
    method: "POST",
    path: "/BatchExecute",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchExecuteStatementRequest.mapFields(
        FxStruct_pick([
          "schema",
          "database",
          "secretArn",
          "resourceArn",
          "parameterSets",
          "transactionId",
          "sql",
        ]),
      ),
    },
    input: Schemas_BatchExecuteStatementRequest,
    output: Schemas_BatchExecuteStatementResponseContent,
    errors: [
      rdsDataErrorAccessDeniedException,
      rdsDataErrorBadRequestException,
      rdsDataErrorDatabaseErrorException,
      rdsDataErrorDatabaseNotFoundException,
      rdsDataErrorDatabaseResumingException,
      rdsDataErrorDatabaseUnavailableException,
      rdsDataErrorForbiddenException,
      rdsDataErrorHttpEndpointNotEnabledException,
      rdsDataErrorInternalServerErrorException,
      rdsDataErrorInvalidResourceStateException,
      rdsDataErrorInvalidSecretException,
      rdsDataErrorSecretsErrorException,
      rdsDataErrorServiceUnavailableError,
      rdsDataErrorStatementTimeoutException,
      rdsDataErrorTransactionNotFoundException,
    ],
  }) as const;

const beginTransactionOperation = () =>
  ({
    name: "BeginTransaction",
    method: "POST",
    path: "/BeginTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BeginTransactionRequest.mapFields(
        FxStruct_pick(["schema", "database", "secretArn", "resourceArn"]),
      ),
    },
    input: Schemas_BeginTransactionRequest,
    output: Schemas_BeginTransactionResponseContent,
    errors: [
      rdsDataErrorAccessDeniedException,
      rdsDataErrorBadRequestException,
      rdsDataErrorDatabaseErrorException,
      rdsDataErrorDatabaseNotFoundException,
      rdsDataErrorDatabaseResumingException,
      rdsDataErrorDatabaseUnavailableException,
      rdsDataErrorForbiddenException,
      rdsDataErrorHttpEndpointNotEnabledException,
      rdsDataErrorInternalServerErrorException,
      rdsDataErrorInvalidResourceStateException,
      rdsDataErrorInvalidSecretException,
      rdsDataErrorSecretsErrorException,
      rdsDataErrorServiceUnavailableError,
      rdsDataErrorStatementTimeoutException,
      rdsDataErrorTransactionNotFoundException,
    ],
  }) as const;

const commitTransactionOperation = () =>
  ({
    name: "CommitTransaction",
    method: "POST",
    path: "/CommitTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CommitTransactionRequest.mapFields(
        FxStruct_pick(["secretArn", "resourceArn", "transactionId"]),
      ),
    },
    input: Schemas_CommitTransactionRequest,
    output: Schemas_CommitTransactionResponseContent,
    errors: [
      rdsDataErrorAccessDeniedException,
      rdsDataErrorBadRequestException,
      rdsDataErrorDatabaseErrorException,
      rdsDataErrorDatabaseNotFoundException,
      rdsDataErrorDatabaseUnavailableException,
      rdsDataErrorForbiddenException,
      rdsDataErrorHttpEndpointNotEnabledException,
      rdsDataErrorInternalServerErrorException,
      rdsDataErrorInvalidResourceStateException,
      rdsDataErrorInvalidSecretException,
      rdsDataErrorNotFoundException,
      rdsDataErrorSecretsErrorException,
      rdsDataErrorServiceUnavailableError,
      rdsDataErrorStatementTimeoutException,
      rdsDataErrorTransactionNotFoundException,
    ],
  }) as const;

const executeSqlOperation = () =>
  ({
    name: "ExecuteSql",
    method: "POST",
    path: "/ExecuteSql",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteSqlRequest.mapFields(
        FxStruct_pick([
          "dbClusterOrInstanceArn",
          "schema",
          "database",
          "sqlStatements",
          "awsSecretStoreArn",
        ]),
      ),
    },
    input: Schemas_ExecuteSqlRequest,
    output: Schemas_ExecuteSqlResponseContent,
    errors: [
      rdsDataErrorAccessDeniedException,
      rdsDataErrorBadRequestException,
      rdsDataErrorForbiddenException,
      rdsDataErrorInternalServerErrorException,
      rdsDataErrorServiceUnavailableError,
    ],
  }) as const;

const executeStatementOperation = () =>
  ({
    name: "ExecuteStatement",
    method: "POST",
    path: "/Execute",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteStatementRequest.mapFields(
        FxStruct_pick([
          "schema",
          "formatRecordsAs",
          "database",
          "secretArn",
          "resourceArn",
          "continueAfterTimeout",
          "resultSetOptions",
          "parameters",
          "includeResultMetadata",
          "transactionId",
          "sql",
        ]),
      ),
    },
    input: Schemas_ExecuteStatementRequest,
    output: Schemas_ExecuteStatementResponseContent,
    errors: [
      rdsDataErrorAccessDeniedException,
      rdsDataErrorBadRequestException,
      rdsDataErrorDatabaseErrorException,
      rdsDataErrorDatabaseNotFoundException,
      rdsDataErrorDatabaseResumingException,
      rdsDataErrorDatabaseUnavailableException,
      rdsDataErrorForbiddenException,
      rdsDataErrorHttpEndpointNotEnabledException,
      rdsDataErrorInternalServerErrorException,
      rdsDataErrorInvalidResourceStateException,
      rdsDataErrorInvalidSecretException,
      rdsDataErrorSecretsErrorException,
      rdsDataErrorServiceUnavailableError,
      rdsDataErrorStatementTimeoutException,
      rdsDataErrorTransactionNotFoundException,
      rdsDataErrorUnsupportedResultException,
    ],
  }) as const;

const rollbackTransactionOperation = () =>
  ({
    name: "RollbackTransaction",
    method: "POST",
    path: "/RollbackTransaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RollbackTransactionRequest.mapFields(
        FxStruct_pick(["secretArn", "resourceArn", "transactionId"]),
      ),
    },
    input: Schemas_RollbackTransactionRequest,
    output: Schemas_RollbackTransactionResponseContent,
    errors: [
      rdsDataErrorAccessDeniedException,
      rdsDataErrorBadRequestException,
      rdsDataErrorDatabaseErrorException,
      rdsDataErrorDatabaseNotFoundException,
      rdsDataErrorDatabaseUnavailableException,
      rdsDataErrorForbiddenException,
      rdsDataErrorHttpEndpointNotEnabledException,
      rdsDataErrorInternalServerErrorException,
      rdsDataErrorInvalidResourceStateException,
      rdsDataErrorInvalidSecretException,
      rdsDataErrorNotFoundException,
      rdsDataErrorSecretsErrorException,
      rdsDataErrorServiceUnavailableError,
      rdsDataErrorStatementTimeoutException,
      rdsDataErrorTransactionNotFoundException,
    ],
  }) as const;

/** Runs a batch SQL statement over an array of data. */
export const makeBatchExecuteStatement = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(rdsDataService)(batchExecuteStatementOperation()),
  );

/** Starts a SQL transaction. */
export const makeBeginTransaction = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(rdsDataService)(beginTransactionOperation()),
  );

/** Ends a SQL transaction started with the BeginTransaction operation and commits the changes. */
export const makeCommitTransaction = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(rdsDataService)(commitTransactionOperation()),
  );

/** Runs one or more SQL statements. */
export const makeExecuteSql = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(rdsDataService)(executeSqlOperation()),
  );

/** Runs a SQL statement against a database. */
export const makeExecuteStatement = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(rdsDataService)(executeStatementOperation()),
  );

/** Performs a rollback of a transaction. Rolling back a transaction cancels its changes. */
export const makeRollbackTransaction = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(rdsDataService)(rollbackTransactionOperation()),
  );

/** The makeRDSDataClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRDSDataClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(rdsDataService);
    return {
      /** Runs a batch SQL statement over an array of data. */
      batchExecuteStatement: bindOperation(batchExecuteStatementOperation()),
      /** Starts a SQL transaction. */
      beginTransaction: bindOperation(beginTransactionOperation()),
      /** Ends a SQL transaction started with the BeginTransaction operation and commits the changes. */
      commitTransaction: bindOperation(commitTransactionOperation()),
      /** Runs one or more SQL statements. */
      executeSql: bindOperation(executeSqlOperation()),
      /** Runs a SQL statement against a database. */
      executeStatement: bindOperation(executeStatementOperation()),
      /** Performs a rollback of a transaction. Rolling back a transaction cancels its changes. */
      rollbackTransaction: bindOperation(rollbackTransactionOperation()),
    };
  },
);
