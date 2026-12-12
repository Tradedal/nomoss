import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchGetTokenBalanceInput as Schemas_BatchGetTokenBalanceInput,
  BatchGetTokenBalanceResponseContent as Schemas_BatchGetTokenBalanceResponseContent,
  GetAssetContractInput as Schemas_GetAssetContractInput,
  GetAssetContractResponseContent as Schemas_GetAssetContractResponseContent,
  GetTokenBalanceInput as Schemas_GetTokenBalanceInput,
  GetTokenBalanceResponseContent as Schemas_GetTokenBalanceResponseContent,
  GetTransactionInput as Schemas_GetTransactionInput,
  GetTransactionResponseContent as Schemas_GetTransactionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAssetContractsInput as Schemas_ListAssetContractsInput,
  ListAssetContractsResponseContent as Schemas_ListAssetContractsResponseContent,
  ListFilteredTransactionEventsInput as Schemas_ListFilteredTransactionEventsInput,
  ListFilteredTransactionEventsResponseContent as Schemas_ListFilteredTransactionEventsResponseContent,
  ListTokenBalancesInput as Schemas_ListTokenBalancesInput,
  ListTokenBalancesResponseContent as Schemas_ListTokenBalancesResponseContent,
  ListTransactionEventsInput as Schemas_ListTransactionEventsInput,
  ListTransactionEventsResponseContent as Schemas_ListTransactionEventsResponseContent,
  ListTransactionsInput as Schemas_ListTransactionsInput,
  ListTransactionsResponseContent as Schemas_ListTransactionsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const managedBlockchainQueryService: AwsServiceDefinition = {
  service: "com.amazonaws.managedblockchainquery#TietonChainQueryService",
  version: "2023-05-04",
  protocol: "restJson1",
  signingName: "managedblockchain-query",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain-query.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain-query.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain-query.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain-query.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain-query.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain-query.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain-query-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain-query-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain-query-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain-query-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain-query-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain-query-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain-query.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain-query.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain-query.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain-query.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain-query.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain-query.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://managedblockchain-query-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://managedblockchain-query-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://managedblockchain-query-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://managedblockchain-query-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://managedblockchain-query-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://managedblockchain-query-fips.{region}.api.amazonwebservices.eu",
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

const managedBlockchainQueryErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const managedBlockchainQueryErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const managedBlockchainQueryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const managedBlockchainQueryErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const managedBlockchainQueryErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const managedBlockchainQueryErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const batchGetTokenBalanceOperation = () =>
  ({
    name: "BatchGetTokenBalance",
    method: "POST",
    path: "/batch-get-token-balance",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetTokenBalanceInput.mapFields(
        FxStruct_pick(["getTokenBalanceInputs"]),
      ),
    },
    input: Schemas_BatchGetTokenBalanceInput,
    output: Schemas_BatchGetTokenBalanceResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorResourceNotFoundException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const getAssetContractOperation = () =>
  ({
    name: "GetAssetContract",
    method: "POST",
    path: "/get-asset-contract",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetAssetContractInput.mapFields(
        FxStruct_pick(["contractIdentifier"]),
      ),
    },
    input: Schemas_GetAssetContractInput,
    output: Schemas_GetAssetContractResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorResourceNotFoundException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const getTokenBalanceOperation = () =>
  ({
    name: "GetTokenBalance",
    method: "POST",
    path: "/get-token-balance",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTokenBalanceInput.mapFields(
        FxStruct_pick([
          "atBlockchainInstant",
          "ownerIdentifier",
          "tokenIdentifier",
        ]),
      ),
    },
    input: Schemas_GetTokenBalanceInput,
    output: Schemas_GetTokenBalanceResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorResourceNotFoundException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const getTransactionOperation = () =>
  ({
    name: "GetTransaction",
    method: "POST",
    path: "/get-transaction",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTransactionInput.mapFields(
        FxStruct_pick(["transactionHash", "transactionId", "network"]),
      ),
    },
    input: Schemas_GetTransactionInput,
    output: Schemas_GetTransactionResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorResourceNotFoundException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const listAssetContractsOperation = () =>
  ({
    name: "ListAssetContracts",
    method: "POST",
    path: "/list-asset-contracts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAssetContractsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "contractFilter"]),
      ),
    },
    input: Schemas_ListAssetContractsInput,
    output: Schemas_ListAssetContractsResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const listFilteredTransactionEventsOperation = () =>
  ({
    name: "ListFilteredTransactionEvents",
    method: "POST",
    path: "/list-filtered-transaction-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFilteredTransactionEventsInput.mapFields(
        FxStruct_pick([
          "voutFilter",
          "nextToken",
          "maxResults",
          "addressIdentifierFilter",
          "sort",
          "timeFilter",
          "network",
          "confirmationStatusFilter",
        ]),
      ),
    },
    input: Schemas_ListFilteredTransactionEventsInput,
    output: Schemas_ListFilteredTransactionEventsResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const listTokenBalancesOperation = () =>
  ({
    name: "ListTokenBalances",
    method: "POST",
    path: "/list-token-balances",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTokenBalancesInput.mapFields(
        FxStruct_pick([
          "ownerFilter",
          "tokenFilter",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListTokenBalancesInput,
    output: Schemas_ListTokenBalancesResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const listTransactionEventsOperation = () =>
  ({
    name: "ListTransactionEvents",
    method: "POST",
    path: "/list-transaction-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTransactionEventsInput.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "transactionHash",
          "transactionId",
          "network",
        ]),
      ),
    },
    input: Schemas_ListTransactionEventsInput,
    output: Schemas_ListTransactionEventsResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

const listTransactionsOperation = () =>
  ({
    name: "ListTransactions",
    method: "POST",
    path: "/list-transactions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTransactionsInput.mapFields(
        FxStruct_pick([
          "address",
          "nextToken",
          "maxResults",
          "fromBlockchainInstant",
          "sort",
          "toBlockchainInstant",
          "network",
          "confirmationStatusFilter",
        ]),
      ),
    },
    input: Schemas_ListTransactionsInput,
    output: Schemas_ListTransactionsResponseContent,
    errors: [
      managedBlockchainQueryErrorAccessDeniedException,
      managedBlockchainQueryErrorInternalServerException,
      managedBlockchainQueryErrorServiceQuotaExceededException,
      managedBlockchainQueryErrorThrottlingException,
      managedBlockchainQueryErrorValidationException,
    ],
  }) as const;

/** Gets the token balance for a batch of tokens by using the BatchGetTokenBalance action for every token in the request. */
export const makeBatchGetTokenBalance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      batchGetTokenBalanceOperation(),
    ),
  );

/** Gets the information about a specific contract deployed on the blockchain. */
export const makeGetAssetContract = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      getAssetContractOperation(),
    ),
  );

/** Gets the balance of a specific token, including native tokens, for a given address (wallet or contract) on the blockchain. */
export const makeGetTokenBalance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      getTokenBalanceOperation(),
    ),
  );

/** Gets the details of a transaction. */
export const makeGetTransaction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(getTransactionOperation()),
  );

/** Lists all the contracts for a given contract type deployed by an address (either a contract address or a wallet address). This call returns one page. Use listAssetContractsPages to read subsequent pages. */
export const makeListAssetContracts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      listAssetContractsOperation(),
    ),
  );

/** Lists all the transaction events for an address on the blockchain. This call returns one page. Use listFilteredTransactionEventsPages to read subsequent pages. */
export const makeListFilteredTransactionEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      listFilteredTransactionEventsOperation(),
    ),
  );

/** This action returns the following for a given blockchain network: This call returns one page. Use listTokenBalancesPages to read subsequent pages. */
export const makeListTokenBalances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      listTokenBalancesOperation(),
    ),
  );

/** Lists all the transaction events for a transaction This call returns one page. Use listTransactionEventsPages to read subsequent pages. */
export const makeListTransactionEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      listTransactionEventsOperation(),
    ),
  );

/** Lists all the transaction events for a transaction. This call returns one page. Use listTransactionsPages to read subsequent pages. */
export const makeListTransactions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(managedBlockchainQueryService)(
      listTransactionsOperation(),
    ),
  );

/** The makeManagedBlockchainQueryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeManagedBlockchainQueryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(managedBlockchainQueryService);
    const bindOperationPages = aws.bindOperationPages(
      managedBlockchainQueryService,
    );
    const listAssetContractsOperationDefinition = listAssetContractsOperation();
    const listFilteredTransactionEventsOperationDefinition =
      listFilteredTransactionEventsOperation();
    const listTokenBalancesOperationDefinition = listTokenBalancesOperation();
    const listTransactionEventsOperationDefinition =
      listTransactionEventsOperation();
    const listTransactionsOperationDefinition = listTransactionsOperation();
    return {
      /** Gets the token balance for a batch of tokens by using the BatchGetTokenBalance action for every token in the request. */
      batchGetTokenBalance: bindOperation(batchGetTokenBalanceOperation()),
      /** Gets the information about a specific contract deployed on the blockchain. */
      getAssetContract: bindOperation(getAssetContractOperation()),
      /** Gets the balance of a specific token, including native tokens, for a given address (wallet or contract) on the blockchain. */
      getTokenBalance: bindOperation(getTokenBalanceOperation()),
      /** Gets the details of a transaction. */
      getTransaction: bindOperation(getTransactionOperation()),
      /** Lists all the contracts for a given contract type deployed by an address (either a contract address or a wallet address). This call returns one page. Use listAssetContractsPages to read subsequent pages. */
      listAssetContracts: bindOperation(listAssetContractsOperationDefinition),
      /** Lists all the transaction events for an address on the blockchain. This call returns one page. Use listFilteredTransactionEventsPages to read subsequent pages. */
      listFilteredTransactionEvents: bindOperation(
        listFilteredTransactionEventsOperationDefinition,
      ),
      /** This action returns the following for a given blockchain network: This call returns one page. Use listTokenBalancesPages to read subsequent pages. */
      listTokenBalances: bindOperation(listTokenBalancesOperationDefinition),
      /** Lists all the transaction events for a transaction This call returns one page. Use listTransactionEventsPages to read subsequent pages. */
      listTransactionEvents: bindOperation(
        listTransactionEventsOperationDefinition,
      ),
      /** Lists all the transaction events for a transaction. This call returns one page. Use listTransactionsPages to read subsequent pages. */
      listTransactions: bindOperation(listTransactionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetContractsPages: bindOperationPages(
        listAssetContractsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFilteredTransactionEventsPages: bindOperationPages(
        listFilteredTransactionEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTokenBalancesPages: bindOperationPages(
        listTokenBalancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTransactionEventsPages: bindOperationPages(
        listTransactionEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTransactionsPages: bindOperationPages(
        listTransactionsOperationDefinition,
      ),
    };
  },
);
