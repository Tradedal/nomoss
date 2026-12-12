// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-A-Za-z0-9]{13,74}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(0x[A-Fa-f0-9]{64}|[A-Fa-f0-9]{64})$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{1,66}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(Schema_isMinLength(1)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(Schema_isMinLength(1)),
    serviceCode: Schema_String,
    quotaCode: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const QueryTokenStandard = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryTokenStandard" }),
);

export type QueryTokenStandard = typeof QueryTokenStandard.Type;

export const ContractMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    symbol: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    decimals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ContractMetadata" }),
);

export type ContractMetadata = typeof ContractMetadata.Type;

export const OwnerIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    address: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "OwnerIdentifier" }),
);

export type OwnerIdentifier = typeof OwnerIdentifier.Type;

export const BlockchainInstant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    time: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BlockchainInstant" }),
);

export type BlockchainInstant = typeof BlockchainInstant.Type;

export const QueryNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryNetwork" }),
);

export type QueryNetwork = typeof QueryNetwork.Type;

export const AddressIdentifierFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transactionEventToAddress: Schema_Array(
      Schema_String.check(schemaPattern),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "AddressIdentifierFilter" }),
);

export type AddressIdentifierFilter = typeof AddressIdentifierFilter.Type;

export const VoutFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    voutSpent: Schema_Boolean,
  }).annotate({ identifier: "VoutFilter" }),
);

export type VoutFilter = typeof VoutFilter.Type;

export const OwnerFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    address: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "OwnerFilter" }),
);

export type OwnerFilter = typeof OwnerFilter.Type;

export const ErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorType" }),
);

export type ErrorType = typeof ErrorType.Type;

export const ConfirmationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfirmationStatus" }),
);

export type ConfirmationStatus = typeof ConfirmationStatus.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const ListFilteredTransactionEventsSortBy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ListFilteredTransactionEventsSortBy",
    }),
  );

export type ListFilteredTransactionEventsSortBy =
  typeof ListFilteredTransactionEventsSortBy.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const QueryTransactionEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryTransactionEventType" }),
);

export type QueryTransactionEventType = typeof QueryTransactionEventType.Type;

export const ListTransactionsSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListTransactionsSortBy" }),
);

export type ListTransactionsSortBy = typeof ListTransactionsSortBy.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(Schema_isMinLength(1)),
    resourceId: Schema_String,
    resourceType: ResourceType,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String.check(Schema_isMinLength(1)),
      resourceId: Schema_String,
      resourceType: ResourceType,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.check(Schema_isMinLength(1)),
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const TimeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    from: Schema_optionalKey(optionalRestJsonMember(BlockchainInstant)),
    to: Schema_optionalKey(optionalRestJsonMember(BlockchainInstant)),
  }).annotate({ identifier: "TimeFilter" }),
);

export type TimeFilter = typeof TimeFilter.Type;

export const GetTransactionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transactionHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    transactionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    network: QueryNetwork,
  }),
);

export type GetTransactionInput = typeof GetTransactionInput.Type;

export const ListTransactionEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transactionHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    transactionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    network: QueryNetwork,
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131070),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListTransactionEventsInput = typeof ListTransactionEventsInput.Type;

export const ContractIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: QueryNetwork,
    contractAddress: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ContractIdentifier" }),
);

export type ContractIdentifier = typeof ContractIdentifier.Type;

export const TokenIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: QueryNetwork,
    contractAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    tokenId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "TokenIdentifier" }),
);

export type TokenIdentifier = typeof TokenIdentifier.Type;

export const ContractFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: QueryNetwork,
    tokenStandard: QueryTokenStandard,
    deployerAddress: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "ContractFilter" }),
);

export type ContractFilter = typeof ContractFilter.Type;

export const TokenFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: QueryNetwork,
    contractAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    tokenId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "TokenFilter" }),
);

export type TokenFilter = typeof TokenFilter.Type;

export const ConfirmationStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    include: Schema_Array(ConfirmationStatus).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "ConfirmationStatusFilter" }),
);

export type ConfirmationStatusFilter = typeof ConfirmationStatusFilter.Type;

export const TransactionOutputItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transactionHash: Schema_String.check(schemaPattern_2),
    transactionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    network: QueryNetwork,
    transactionTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    confirmationStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationStatus),
    ),
  }).annotate({ identifier: "TransactionOutputItem" }),
);

export type TransactionOutputItem = typeof TransactionOutputItem.Type;

export const Transaction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: QueryNetwork,
    blockHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    transactionHash: Schema_String.check(schemaPattern_2),
    blockNumber: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    transactionTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    transactionIndex: Schema_Number.check(Schema_isFinite()),
    numberOfTransactions: Schema_Number.check(Schema_isFinite()),
    to: Schema_String.check(schemaPattern),
    from: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    contractAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    gasUsed: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cumulativeGasUsed: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    effectiveGasPrice: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    signatureV: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    signatureR: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    signatureS: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    transactionFee: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    transactionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    confirmationStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationStatus),
    ),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(ExecutionStatus),
    ),
  }).annotate({ identifier: "Transaction" }),
);

export type Transaction = typeof Transaction.Type;

export const ListFilteredTransactionEventsSort =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sortBy: Schema_optionalKey(
        optionalRestJsonMember(ListFilteredTransactionEventsSortBy),
      ),
      sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    }).annotate({ identifier: "ListFilteredTransactionEventsSort" }),
  );

export type ListFilteredTransactionEventsSort =
  typeof ListFilteredTransactionEventsSort.Type;

export const TransactionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    network: QueryNetwork,
    transactionHash: Schema_String.check(schemaPattern_2),
    eventType: QueryTransactionEventType,
    from: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    to: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contractAddress: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    tokenId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    transactionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    voutIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    voutSpent: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    spentVoutTransactionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    spentVoutTransactionHash: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    spentVoutIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    blockchainInstant: Schema_optionalKey(
      optionalRestJsonMember(BlockchainInstant),
    ),
    confirmationStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationStatus),
    ),
  }).annotate({ identifier: "TransactionEvent" }),
);

export type TransactionEvent = typeof TransactionEvent.Type;

export const ListTransactionsSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortBy: Schema_optionalKey(optionalRestJsonMember(ListTransactionsSortBy)),
    sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "ListTransactionsSort" }),
);

export type ListTransactionsSort = typeof ListTransactionsSort.Type;

export const GetAssetContractInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractIdentifier: ContractIdentifier,
  }),
);

export type GetAssetContractInput = typeof GetAssetContractInput.Type;

export const GetAssetContractResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contractIdentifier: ContractIdentifier,
      tokenStandard: QueryTokenStandard,
      deployerAddress: Schema_String.check(schemaPattern),
      metadata: Schema_optionalKey(optionalRestJsonMember(ContractMetadata)),
    }),
);

export type GetAssetContractResponseContent =
  typeof GetAssetContractResponseContent.Type;

export const AssetContract = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractIdentifier: ContractIdentifier,
    tokenStandard: QueryTokenStandard,
    deployerAddress: Schema_String.check(schemaPattern),
  }).annotate({ identifier: "AssetContract" }),
);

export type AssetContract = typeof AssetContract.Type;

export const GetTokenBalanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenIdentifier: TokenIdentifier,
    ownerIdentifier: OwnerIdentifier,
    atBlockchainInstant: Schema_optionalKey(
      optionalRestJsonMember(BlockchainInstant),
    ),
  }),
);

export type GetTokenBalanceInput = typeof GetTokenBalanceInput.Type;

export const GetTokenBalanceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ownerIdentifier: Schema_optionalKey(
        optionalRestJsonMember(OwnerIdentifier),
      ),
      tokenIdentifier: Schema_optionalKey(
        optionalRestJsonMember(TokenIdentifier),
      ),
      balance: Schema_String,
      atBlockchainInstant: BlockchainInstant,
      lastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(BlockchainInstant),
      ),
    }),
);

export type GetTokenBalanceResponseContent =
  typeof GetTokenBalanceResponseContent.Type;

export const BatchGetTokenBalanceInputItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tokenIdentifier: TokenIdentifier,
      ownerIdentifier: OwnerIdentifier,
      atBlockchainInstant: Schema_optionalKey(
        optionalRestJsonMember(BlockchainInstant),
      ),
    }).annotate({ identifier: "BatchGetTokenBalanceInputItem" }),
);

export type BatchGetTokenBalanceInputItem =
  typeof BatchGetTokenBalanceInputItem.Type;

export const BatchGetTokenBalanceOutputItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ownerIdentifier: Schema_optionalKey(
        optionalRestJsonMember(OwnerIdentifier),
      ),
      tokenIdentifier: Schema_optionalKey(
        optionalRestJsonMember(TokenIdentifier),
      ),
      balance: Schema_String,
      atBlockchainInstant: BlockchainInstant,
      lastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(BlockchainInstant),
      ),
    }).annotate({ identifier: "BatchGetTokenBalanceOutputItem" }),
);

export type BatchGetTokenBalanceOutputItem =
  typeof BatchGetTokenBalanceOutputItem.Type;

export const BatchGetTokenBalanceErrorItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tokenIdentifier: Schema_optionalKey(
        optionalRestJsonMember(TokenIdentifier),
      ),
      ownerIdentifier: Schema_optionalKey(
        optionalRestJsonMember(OwnerIdentifier),
      ),
      atBlockchainInstant: Schema_optionalKey(
        optionalRestJsonMember(BlockchainInstant),
      ),
      errorCode: Schema_String,
      errorMessage: Schema_String,
      errorType: ErrorType,
    }).annotate({ identifier: "BatchGetTokenBalanceErrorItem" }),
);

export type BatchGetTokenBalanceErrorItem =
  typeof BatchGetTokenBalanceErrorItem.Type;

export const TokenBalance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ownerIdentifier: Schema_optionalKey(
      optionalRestJsonMember(OwnerIdentifier),
    ),
    tokenIdentifier: Schema_optionalKey(
      optionalRestJsonMember(TokenIdentifier),
    ),
    balance: Schema_String,
    atBlockchainInstant: BlockchainInstant,
    lastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(BlockchainInstant),
    ),
  }).annotate({ identifier: "TokenBalance" }),
);

export type TokenBalance = typeof TokenBalance.Type;

export const ListAssetContractsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractFilter: ContractFilter,
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131070),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListAssetContractsInput = typeof ListAssetContractsInput.Type;

export const ListTokenBalancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ownerFilter: Schema_optionalKey(optionalRestJsonMember(OwnerFilter)),
    tokenFilter: TokenFilter,
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131070),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListTokenBalancesInput = typeof ListTokenBalancesInput.Type;

export const ListTransactionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      transactions: Schema_Array(TransactionOutputItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(131070),
          ),
        ),
      ),
    }),
);

export type ListTransactionsResponseContent =
  typeof ListTransactionsResponseContent.Type;

export const GetTransactionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      transaction: Transaction,
    }),
);

export type GetTransactionResponseContent =
  typeof GetTransactionResponseContent.Type;

export const ListFilteredTransactionEventsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      network: Schema_String,
      addressIdentifierFilter: AddressIdentifierFilter,
      timeFilter: Schema_optionalKey(optionalRestJsonMember(TimeFilter)),
      voutFilter: Schema_optionalKey(optionalRestJsonMember(VoutFilter)),
      confirmationStatusFilter: Schema_optionalKey(
        optionalRestJsonMember(ConfirmationStatusFilter),
      ),
      sort: Schema_optionalKey(
        optionalRestJsonMember(ListFilteredTransactionEventsSort),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(131070),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListFilteredTransactionEventsInput =
  typeof ListFilteredTransactionEventsInput.Type;

export const ListFilteredTransactionEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      events: Schema_Array(TransactionEvent).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(131070),
          ),
        ),
      ),
    }),
  );

export type ListFilteredTransactionEventsResponseContent =
  typeof ListFilteredTransactionEventsResponseContent.Type;

export const ListTransactionEventsResponseContent =
  ListFilteredTransactionEventsResponseContent;

export type ListTransactionEventsResponseContent =
  typeof ListTransactionEventsResponseContent.Type;

export const ListTransactionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    address: Schema_String.check(schemaPattern),
    network: QueryNetwork,
    fromBlockchainInstant: Schema_optionalKey(
      optionalRestJsonMember(BlockchainInstant),
    ),
    toBlockchainInstant: Schema_optionalKey(
      optionalRestJsonMember(BlockchainInstant),
    ),
    sort: Schema_optionalKey(optionalRestJsonMember(ListTransactionsSort)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131070),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    confirmationStatusFilter: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationStatusFilter),
    ),
  }),
);

export type ListTransactionsInput = typeof ListTransactionsInput.Type;

export const ListAssetContractsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contracts: Schema_Array(AssetContract).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(131070),
          ),
        ),
      ),
    }),
  );

export type ListAssetContractsResponseContent =
  typeof ListAssetContractsResponseContent.Type;

export const BatchGetTokenBalanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    getTokenBalanceInputs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BatchGetTokenBalanceInputItem).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type BatchGetTokenBalanceInput = typeof BatchGetTokenBalanceInput.Type;

export const BatchGetTokenBalanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenBalances: Schema_Array(BatchGetTokenBalanceOutputItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      errors: Schema_Array(BatchGetTokenBalanceErrorItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchGetTokenBalanceResponseContent =
  typeof BatchGetTokenBalanceResponseContent.Type;

export const ListTokenBalancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenBalances: Schema_Array(TokenBalance).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(131070),
          ),
        ),
      ),
    }),
  );

export type ListTokenBalancesResponseContent =
  typeof ListTokenBalancesResponseContent.Type;
