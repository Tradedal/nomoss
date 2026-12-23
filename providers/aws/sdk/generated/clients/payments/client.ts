import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  BatchGetFinancialRecordRequest,
  BatchGetFinancialRecordResponse,
  GetAccountBalanceRequest,
  GetAccountBalanceResponse,
  GetFinancialRecordRequest,
  GetFinancialRecordResponse,
  GetPaymentInstrumentRequest,
  GetPaymentInstrumentResponse,
  InternalServerException,
  ListFinancialRecordsRequest,
  ListFinancialRecordsResponse,
  ListPaymentInstrumentsRequest,
  ListPaymentInstrumentsResponse,
  ResourceNotFoundException,
  ThrottlingException,
  ValidationException,
} from "./schemas.js";

export const paymentsService: AwsServiceDefinition = {
  service: "com.amazonaws.payments#AWSPayments",
  version: "2026-09-23",
  protocol: "awsJson1_0",
  signingName: "payments",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://payments.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://payments.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://payments.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://payments.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://payments.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://payments.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://payments.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://payments.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://payments.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://payments.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://payments.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://payments.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://payments-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://payments-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://payments-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://payments-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://payments-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://payments-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://payments-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://payments-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://payments-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://payments-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://payments-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://payments-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const paymentsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const paymentsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const paymentsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const paymentsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const paymentsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const batchGetFinancialRecordOperation = () =>
  ({
    name: "BatchGetFinancialRecord",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPayments.BatchGetFinancialRecord",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: BatchGetFinancialRecordRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchGetFinancialRecordRequest,
    output: BatchGetFinancialRecordResponse,
    errors: [
      paymentsErrorValidationException,
      paymentsErrorAccessDeniedException,
      paymentsErrorThrottlingException,
      paymentsErrorInternalServerException,
    ],
  }) as const;

const getAccountBalanceOperation = () =>
  ({
    name: "GetAccountBalance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPayments.GetAccountBalance",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: GetAccountBalanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAccountBalanceRequest,
    output: GetAccountBalanceResponse,
    errors: [
      paymentsErrorValidationException,
      paymentsErrorAccessDeniedException,
      paymentsErrorThrottlingException,
      paymentsErrorInternalServerException,
    ],
  }) as const;

const getFinancialRecordOperation = () =>
  ({
    name: "GetFinancialRecord",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPayments.GetFinancialRecord",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetFinancialRecordRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetFinancialRecordRequest,
    output: GetFinancialRecordResponse,
    errors: [
      paymentsErrorValidationException,
      paymentsErrorAccessDeniedException,
      paymentsErrorResourceNotFoundException,
      paymentsErrorThrottlingException,
      paymentsErrorInternalServerException,
    ],
  }) as const;

const getPaymentInstrumentOperation = () =>
  ({
    name: "GetPaymentInstrument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPayments.GetPaymentInstrument",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetPaymentInstrumentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPaymentInstrumentRequest,
    output: GetPaymentInstrumentResponse,
    errors: [
      paymentsErrorValidationException,
      paymentsErrorAccessDeniedException,
      paymentsErrorResourceNotFoundException,
      paymentsErrorThrottlingException,
      paymentsErrorInternalServerException,
    ],
  }) as const;

const listFinancialRecordsOperation = () =>
  ({
    name: "ListFinancialRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPayments.ListFinancialRecords",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListFinancialRecordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFinancialRecordsRequest,
    output: ListFinancialRecordsResponse,
    errors: [
      paymentsErrorValidationException,
      paymentsErrorAccessDeniedException,
      paymentsErrorThrottlingException,
      paymentsErrorInternalServerException,
    ],
  }) as const;

const listPaymentInstrumentsOperation = () =>
  ({
    name: "ListPaymentInstruments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPayments.ListPaymentInstruments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPaymentInstrumentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPaymentInstrumentsRequest,
    output: ListPaymentInstrumentsResponse,
    errors: [
      paymentsErrorValidationException,
      paymentsErrorAccessDeniedException,
      paymentsErrorThrottlingException,
      paymentsErrorInternalServerException,
    ],
  }) as const;

/** Retrieves up to 100 financial records in one request, including the details that are specific to each record's type. Identify each record by its ID or by its invoice ID. Results can be partial: each key that you request appears once in the response, either as a record in financialRecords or as an error in errors. A key that matches no record on your account is returned in errors and doesn't fail the request. This operation provides strongly consistent reads. */
export const makeBatchGetFinancialRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentsService)(batchGetFinancialRecordOperation()),
  );

/** Retrieves one balance of your account, selected by balance type, as one amount for each merchant of record and currency. Each amount is the sum of the outstanding balances of your invoices or credit memos that have the status OUTSTANDING. Amounts are never added together across merchants of record or currencies. This operation is eventually consistent. Results are paginated. Use nextToken to retrieve more results. This call returns one page. Use getAccountBalancePages to read subsequent pages. */
export const makeGetAccountBalance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentsService)(getAccountBalanceOperation()),
  );

/** Retrieves a single financial record, including the details that are specific to its type. Specify exactly one of the following: */
export const makeGetFinancialRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentsService)(getFinancialRecordOperation()),
  );

/** Retrieves a payment instrument on your account, including the details that are specific to its payment method, such as a card's last four digits. Identify the instrument by its Amazon Resource Name (ARN) or by its ID. ListPaymentInstruments returns both. */
export const makeGetPaymentInstrument = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentsService)(getPaymentInstrumentOperation()),
  );

/** Lists the financial records on your account, with the newest first by default. A financial record is an invoice or a credit memo. You must specify at least one record type in types. You can narrow the results further by settlement status and issue date. This operation returns summaries. To get the details that are specific to a record's type, use GetFinancialRecord or BatchGetFinancialRecord. Results are paginated. Use nextToken to retrieve more results. This call returns one page. Use listFinancialRecordsPages to read subsequent pages. */
export const makeListFinancialRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentsService)(listFinancialRecordsOperation()),
  );

/** Lists the payment instruments on your account. This operation returns summaries. To get the details that are specific to an instrument's payment method, use GetPaymentInstrument. Results are paginated. Use nextToken to retrieve more results. This call returns one page. Use listPaymentInstrumentsPages to read subsequent pages. */
export const makeListPaymentInstruments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(paymentsService)(listPaymentInstrumentsOperation()),
  );

/** The makePaymentsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePaymentsClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(paymentsService);
  const bindOperationPages = aws.bindOperationPages(paymentsService);
  const getAccountBalanceOperationDefinition = getAccountBalanceOperation();
  const listFinancialRecordsOperationDefinition =
    listFinancialRecordsOperation();
  const listPaymentInstrumentsOperationDefinition =
    listPaymentInstrumentsOperation();
  return {
    /** Retrieves up to 100 financial records in one request, including the details that are specific to each record's type. Identify each record by its ID or by its invoice ID. Results can be partial: each key that you request appears once in the response, either as a record in financialRecords or as an error in errors. A key that matches no record on your account is returned in errors and doesn't fail the request. This operation provides strongly consistent reads. */
    batchGetFinancialRecord: bindOperation(batchGetFinancialRecordOperation()),
    /** Retrieves one balance of your account, selected by balance type, as one amount for each merchant of record and currency. Each amount is the sum of the outstanding balances of your invoices or credit memos that have the status OUTSTANDING. Amounts are never added together across merchants of record or currencies. This operation is eventually consistent. Results are paginated. Use nextToken to retrieve more results. This call returns one page. Use getAccountBalancePages to read subsequent pages. */
    getAccountBalance: bindOperation(getAccountBalanceOperationDefinition),
    /** Retrieves a single financial record, including the details that are specific to its type. Specify exactly one of the following: */
    getFinancialRecord: bindOperation(getFinancialRecordOperation()),
    /** Retrieves a payment instrument on your account, including the details that are specific to its payment method, such as a card's last four digits. Identify the instrument by its Amazon Resource Name (ARN) or by its ID. ListPaymentInstruments returns both. */
    getPaymentInstrument: bindOperation(getPaymentInstrumentOperation()),
    /** Lists the financial records on your account, with the newest first by default. A financial record is an invoice or a credit memo. You must specify at least one record type in types. You can narrow the results further by settlement status and issue date. This operation returns summaries. To get the details that are specific to a record's type, use GetFinancialRecord or BatchGetFinancialRecord. Results are paginated. Use nextToken to retrieve more results. This call returns one page. Use listFinancialRecordsPages to read subsequent pages. */
    listFinancialRecords: bindOperation(
      listFinancialRecordsOperationDefinition,
    ),
    /** Lists the payment instruments on your account. This operation returns summaries. To get the details that are specific to an instrument's payment method, use GetPaymentInstrument. Results are paginated. Use nextToken to retrieve more results. This call returns one page. Use listPaymentInstrumentsPages to read subsequent pages. */
    listPaymentInstruments: bindOperation(
      listPaymentInstrumentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAccountBalancePages: bindOperationPages(
      getAccountBalanceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFinancialRecordsPages: bindOperationPages(
      listFinancialRecordsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPaymentInstrumentsPages: bindOperationPages(
      listPaymentInstrumentsOperationDefinition,
    ),
  };
});
