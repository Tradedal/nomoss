// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_@:]{1,256}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]{1,128}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!.*[/:\\\\])[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:kms:[a-z0-9\\-]+:\\d{12}:(key\\/(mrk-)?[0-9a-f\\-]+|alias\\/[a-zA-Z0-9/_\\-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(https|s3|S3):\\/\\/([^/]+)\\/?(.*)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^bytes=[0-9]+-[0-9]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+\\/[-+.\\w]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:key\\/?[a-zA-Z_0-9+=,.@\\-_/]+|arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:alias\\/?[a-zA-Z_0-9+=,.@\\-_/]+|alias\\/[a-zA-Z0-9/_-]+|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._/-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9\\-]*[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

export const BatchGetNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamedQueryIds: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128), schemaPattern),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type BatchGetNamedQueryInput = {
  readonly NamedQueryIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AthenaErrorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidRequestException = {
  readonly AthenaErrorCode?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const BatchGetPreparedStatementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PreparedStatementNames: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
      WorkGroup: Schema_String.check(schemaPattern_3),
    }),
);

export type BatchGetPreparedStatementInput = {
  readonly PreparedStatementNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly WorkGroup: typeof Schema_String.Type;
};

export const BatchGetQueryExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueryExecutionIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    }),
);

export type BatchGetQueryExecutionInput = {
  readonly QueryExecutionIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const CancelCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
);

export type CancelCapacityReservationInput = {
  readonly Name: typeof Schema_String.Type;
};

export const CreateNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Database: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    QueryString: Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(32), isMaxCodePoints(128)),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type CreateNamedQueryInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Database: typeof Schema_String.Type;
  readonly QueryString: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const CreateNamedQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NamedQueryId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateNamedQueryResponseContent = {
  readonly NamedQueryId?: typeof Schema_String.Type;
};

export const CreateNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroup: Schema_String.check(schemaPattern_3),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_6,
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type CreateNotebookInput = {
  readonly WorkGroup: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
};

export const CreateNotebookResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type CreateNotebookResponseContent = {
  readonly NotebookId?: typeof Schema_String.Type;
};

export const CreatePreparedStatementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StatementName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      WorkGroup: Schema_String.check(schemaPattern_3),
      QueryStatement: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(262144),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type CreatePreparedStatementInput = {
  readonly StatementName: typeof Schema_String.Type;
  readonly WorkGroup: typeof Schema_String.Type;
  readonly QueryStatement: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
};

export const CreatePresignedNotebookUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SessionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }),
  );

export type CreatePresignedNotebookUrlRequest = {
  readonly SessionId: typeof Schema_String.Type;
};

export const CreatePresignedNotebookUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookUrl: Schema_String,
      AuthToken: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
      ),
      AuthTokenExpirationTime: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type CreatePresignedNotebookUrlResponseContent = {
  readonly NotebookUrl: typeof Schema_String.Type;
  readonly AuthToken: typeof Schema_String.Type;
  readonly AuthTokenExpirationTime: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
      ),
    ),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceName?: typeof Schema_String.Type;
};

export const DeleteCapacityReservationInput = CancelCapacityReservationInput;

export type DeleteCapacityReservationInput = {
  readonly Name: typeof Schema_String.Type;
};

export const DeleteDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    DeleteCatalogOnly: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteDataCatalogInput = {
  readonly Name: typeof Schema_String.Type;
  readonly DeleteCatalogOnly?: typeof Schema_Boolean.Type;
};

export const DeleteNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamedQueryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type DeleteNamedQueryInput = {
  readonly NamedQueryId: typeof Schema_String.Type;
};

export const DeleteNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotebookId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
  }),
);

export type DeleteNotebookInput = {
  readonly NotebookId: typeof Schema_String.Type;
};

export const DeletePreparedStatementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StatementName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      WorkGroup: Schema_String.check(schemaPattern_3),
    }),
);

export type DeletePreparedStatementInput = {
  readonly StatementName: typeof Schema_String.Type;
  readonly WorkGroup: typeof Schema_String.Type;
};

export const DeleteWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroup: Schema_String.check(schemaPattern_3),
    RecursiveDeleteOption: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteWorkGroupInput = {
  readonly WorkGroup: typeof Schema_String.Type;
  readonly RecursiveDeleteOption?: typeof Schema_Boolean.Type;
};

export const ExportNotebookInput = DeleteNotebookInput;

export type ExportNotebookInput = {
  readonly NotebookId: typeof Schema_String.Type;
};

export const GetCalculationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CalculationExecutionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
      ),
    }),
);

export type GetCalculationExecutionRequest = {
  readonly CalculationExecutionId: typeof Schema_String.Type;
};

export const GetCalculationExecutionCodeRequest =
  GetCalculationExecutionRequest;

export type GetCalculationExecutionCodeRequest = {
  readonly CalculationExecutionId: typeof Schema_String.Type;
};

export const GetCalculationExecutionCodeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CodeBlock: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(68000)),
        ),
      ),
    }),
  );

export type GetCalculationExecutionCodeResponseContent = {
  readonly CodeBlock?: typeof Schema_String.Type;
};

export const GetCalculationExecutionStatusRequest =
  GetCalculationExecutionRequest;

export type GetCalculationExecutionStatusRequest = {
  readonly CalculationExecutionId: typeof Schema_String.Type;
};

export const GetCapacityAssignmentConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
  );

export type GetCapacityAssignmentConfigurationInput = {
  readonly CapacityReservationName: typeof Schema_String.Type;
};

export const GetCapacityReservationInput = CancelCapacityReservationInput;

export type GetCapacityReservationInput = {
  readonly Name: typeof Schema_String.Type;
};

export const GetDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetDataCatalogInput = {
  readonly Name: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const GetDatabaseInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    DatabaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetDatabaseInput = {
  readonly CatalogName: typeof Schema_String.Type;
  readonly DatabaseName: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const MetadataException = InternalServerException;

export type MetadataException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetNamedQueryInput = DeleteNamedQueryInput;

export type GetNamedQueryInput = {
  readonly NamedQueryId: typeof Schema_String.Type;
};

export const GetNotebookMetadataInput = DeleteNotebookInput;

export type GetNotebookMetadataInput = {
  readonly NotebookId: typeof Schema_String.Type;
};

export const GetPreparedStatementInput = DeletePreparedStatementInput;

export type GetPreparedStatementInput = {
  readonly StatementName: typeof Schema_String.Type;
  readonly WorkGroup: typeof Schema_String.Type;
};

export const GetQueryExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryExecutionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type GetQueryExecutionInput = {
  readonly QueryExecutionId: typeof Schema_String.Type;
};

export const GetQueryResultStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryExecutionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Range: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type GetQueryResultStreamInput = {
  readonly QueryExecutionId: typeof Schema_String.Type;
  readonly Range?: typeof Schema_String.Type;
};

export const GetQueryResultStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ContentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ContentRange: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    AcceptRanges: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type GetQueryResultStreamOutput = {
  readonly Body: typeof Schema_Uint8Array.Type;
  readonly ContentType?: typeof Schema_String.Type;
  readonly ContentRange?: typeof Schema_String.Type;
  readonly AcceptRanges?: typeof Schema_String.Type;
};

export const RangeNotSatisfiableException = InternalServerException;

export type RangeNotSatisfiableException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetQueryRuntimeStatisticsInput = GetQueryExecutionInput;

export type GetQueryRuntimeStatisticsInput = {
  readonly QueryExecutionId: typeof Schema_String.Type;
};

export const GetResourceDashboardRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    }),
);

export type GetResourceDashboardRequest = {
  readonly ResourceARN: typeof Schema_String.Type;
};

export const GetResourceDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Url: Schema_String,
    }),
  );

export type GetResourceDashboardResponseContent = {
  readonly Url: typeof Schema_String.Type;
};

export const GetSessionRequest = CreatePresignedNotebookUrlRequest;

export type GetSessionRequest = {
  readonly SessionId: typeof Schema_String.Type;
};

export const GetSessionEndpointRequest = CreatePresignedNotebookUrlRequest;

export type GetSessionEndpointRequest = {
  readonly SessionId: typeof Schema_String.Type;
};

export const GetSessionEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointUrl: Schema_String,
      AuthToken: Schema_String.annotate({ format: "password" }),
      AuthTokenExpirationTime: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
  );

export type GetSessionEndpointResponseContent = {
  readonly EndpointUrl: typeof Schema_String.Type;
  readonly AuthToken: typeof Schema_String.Type;
  readonly AuthTokenExpirationTime: typeof Schema_Number.Type;
};

export const GetSessionStatusRequest = CreatePresignedNotebookUrlRequest;

export type GetSessionStatusRequest = {
  readonly SessionId: typeof Schema_String.Type;
};

export const GetTableMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    DatabaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    TableName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type GetTableMetadataInput = {
  readonly CatalogName: typeof Schema_String.Type;
  readonly DatabaseName: typeof Schema_String.Type;
  readonly TableName: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const GetWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroup: Schema_String.check(schemaPattern_3),
  }),
);

export type GetWorkGroupInput = {
  readonly WorkGroup: typeof Schema_String.Type;
};

export const ImportNotebookResponseContent = CreateNotebookResponseContent;

export type ImportNotebookResponseContent = {
  readonly NotebookId?: typeof Schema_String.Type;
};

export const ListApplicationDPUSizesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListApplicationDPUSizesInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCapacityReservationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListCapacityReservationsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDataCatalogsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListDataCatalogsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const ListEngineVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type ListEngineVersionsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListNamedQueriesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type ListNamedQueriesInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const ListNamedQueriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NamedQueryIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListNamedQueriesResponseContent = {
  readonly NamedQueryIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListNotebookSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
        schemaPattern_7,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListNotebookSessionsRequest = {
  readonly NotebookId: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListPreparedStatementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkGroup: Schema_String.check(schemaPattern_3),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }),
);

export type ListPreparedStatementsInput = {
  readonly WorkGroup: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListQueryExecutionsInput = ListNamedQueriesInput;

export type ListQueryExecutionsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
};

export const ListQueryExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueryExecutionIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListQueryExecutionsResponseContent = {
  readonly QueryExecutionIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSystemTableStatusesInput = ListCapacityReservationsInput;

export type ListSystemTableStatusesInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(75).annotate({
            expected: "a value greater than or equal to 75",
          }),
        ),
      ),
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly ResourceARN: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListWorkGroupsInput = ListCapacityReservationsInput;

export type ListWorkGroupsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const StartQueryExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueryExecutionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type StartQueryExecutionResponseContent = {
  readonly QueryExecutionId?: typeof Schema_String.Type;
};

export const SessionAlreadyExistsException = InternalServerException;

export type SessionAlreadyExistsException = {
  readonly Message?: typeof Schema_String.Type;
};

export const StopCalculationExecutionRequest = GetCalculationExecutionRequest;

export type StopCalculationExecutionRequest = {
  readonly CalculationExecutionId: typeof Schema_String.Type;
};

export const StopQueryExecutionInput = GetQueryExecutionInput;

export type StopQueryExecutionInput = {
  readonly QueryExecutionId: typeof Schema_String.Type;
};

export const TerminateSessionRequest = CreatePresignedNotebookUrlRequest;

export type TerminateSessionRequest = {
  readonly SessionId: typeof Schema_String.Type;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    TagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceInput = {
  readonly ResourceARN: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetDpus: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    }),
);

export type UpdateCapacityReservationInput = {
  readonly TargetDpus: typeof Schema_Number.Type;
  readonly Name: typeof Schema_String.Type;
};

export const UpdateNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamedQueryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    QueryString: Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
  }),
);

export type UpdateNamedQueryInput = {
  readonly NamedQueryId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly QueryString: typeof Schema_String.Type;
};

export const UpdateNotebookMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
        schemaPattern_7,
      ),
      ClientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(36),
            schemaPattern_7,
          ),
        ),
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_6,
      ),
    }),
);

export type UpdateNotebookMetadataInput = {
  readonly NotebookId: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
};

export const UpdatePreparedStatementInput = CreatePreparedStatementInput;

export type UpdatePreparedStatementInput = {
  readonly StatementName: typeof Schema_String.Type;
  readonly WorkGroup: typeof Schema_String.Type;
  readonly QueryStatement: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
};

export const UnprocessedNamedQueryId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamedQueryId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    ErrorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UnprocessedNamedQueryId" }),
);

export type UnprocessedNamedQueryId = {
  readonly NamedQueryId?: typeof Schema_String.Type;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const PreparedStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatementName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    QueryStatement: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
      ),
    ),
    WorkGroupName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PreparedStatement" }),
);

export type PreparedStatement = {
  readonly StatementName?: typeof Schema_String.Type;
  readonly QueryStatement?: typeof Schema_String.Type;
  readonly WorkGroupName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const UnprocessedPreparedStatementName =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatementName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      ErrorCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "UnprocessedPreparedStatementName" }),
  );

export type UnprocessedPreparedStatementName = {
  readonly StatementName?: typeof Schema_String.Type;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const UnprocessedQueryExecutionId = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueryExecutionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      ErrorCode: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "UnprocessedQueryExecutionId" }),
);

export type UnprocessedQueryExecutionId = {
  readonly QueryExecutionId?: typeof Schema_String.Type;
  readonly ErrorCode?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const DataCatalogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataCatalogType" }),
);

export type DataCatalogType = typeof Schema_String.Type;

export const ParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(51200)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParametersMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThrottleReason" }),
);

export type ThrottleReason = typeof Schema_String.Type;

export const SystemTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SystemTableName" }),
);

export type SystemTableName = typeof Schema_String.Type;

export const CalculationStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DpuExecutionInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Progress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "CalculationStatistics" }),
);

export type CalculationStatistics = {
  readonly DpuExecutionInMillis?: typeof Schema_Number.Type;
  readonly Progress?: typeof Schema_String.Type;
};

export const CalculationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StdOutS3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    StdErrorS3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    ResultS3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    ResultType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "CalculationResult" }),
);

export type CalculationResult = {
  readonly StdOutS3Uri?: typeof Schema_String.Type;
  readonly StdErrorS3Uri?: typeof Schema_String.Type;
  readonly ResultS3Uri?: typeof Schema_String.Type;
  readonly ResultType?: typeof Schema_String.Type;
};

export const QueryResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryResultType" }),
);

export type QueryResultType = typeof Schema_String.Type;

export const SessionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DpuExecutionInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SessionStatistics" }),
);

export type SessionStatistics = {
  readonly DpuExecutionInMillis?: typeof Schema_Number.Type;
};

export const NotebookType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotebookType" }),
);

export type NotebookType = typeof Schema_String.Type;

export const ApplicationDPUSizes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationRuntimeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    SupportedDPUSizes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    ),
  }).annotate({ identifier: "ApplicationDPUSizes" }),
);

export type ApplicationDPUSizes = {
  readonly ApplicationRuntimeId?: typeof Schema_String.Type;
  readonly SupportedDPUSizes?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const CalculationExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CalculationExecutionState" }),
);

export type CalculationExecutionState = typeof Schema_String.Type;

export const DatabaseAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatabaseAttributes" }),
);

export type DatabaseAttributes = typeof Schema_String.Type;

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SelectedEngineVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    EffectiveEngineVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "EngineVersion" }),
);

export type EngineVersion = {
  readonly SelectedEngineVersion?: typeof Schema_String.Type;
  readonly EffectiveEngineVersion?: typeof Schema_String.Type;
};

export const ExecutorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutorState" }),
);

export type ExecutorState = typeof Schema_String.Type;

export const FilterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "FilterDefinition" }),
);

export type FilterDefinition = {
  readonly Name?: typeof Schema_String.Type;
};

export const NotebookSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NotebookSessionSummary" }),
);

export type NotebookSessionSummary = {
  readonly SessionId?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
};

export const PreparedStatementSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatementName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PreparedStatementSummary" }),
);

export type PreparedStatementSummary = {
  readonly StatementName?: typeof Schema_String.Type;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionState" }),
);

export type SessionState = typeof Schema_String.Type;

export const TableAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableAttributes" }),
);

export type TableAttributes = typeof Schema_String.Type;

export const CapacityAssignment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroupNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)),
      ),
    ),
  }).annotate({ identifier: "CapacityAssignment" }),
);

export type CapacityAssignment = {
  readonly WorkGroupNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const CalculationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CodeBlock: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(68000)),
      ),
    ),
  }).annotate({ identifier: "CalculationConfiguration" }),
);

export type CalculationConfiguration = {
  readonly CodeBlock?: typeof Schema_String.Type;
};

export const QueryExecutionContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Database: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    Catalog: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "QueryExecutionContext" }),
);

export type QueryExecutionContext = {
  readonly Database?: typeof Schema_String.Type;
  readonly Catalog?: typeof Schema_String.Type;
};

export const WorkGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkGroupState" }),
);

export type WorkGroupState = typeof Schema_String.Type;

export const StatementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatementType" }),
);

export type StatementType = typeof Schema_String.Type;

export const CompatibilityContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(38),
          isMaxCodePoints(38),
          schemaPattern,
        ),
      ),
    ),
    SourceQueryExecutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    SourceWorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "CompatibilityContext" }),
);

export type CompatibilityContext = {
  readonly Id?: typeof Schema_String.Type;
  readonly SourceQueryExecutionId?: typeof Schema_String.Type;
  readonly SourceWorkGroup?: typeof Schema_String.Type;
};

export const DataCatalogStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataCatalogStatus" }),
);

export type DataCatalogStatus = typeof Schema_String.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof Schema_String.Type;

export const CustomerContentEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KmsKey: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "CustomerContentEncryptionConfiguration" }),
  );

export type CustomerContentEncryptionConfiguration = {
  readonly KmsKey: typeof Schema_String.Type;
};

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnableIdentityCenter: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      IdentityCenterInstanceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ),
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration = {
  readonly EnableIdentityCenter?: typeof Schema_Boolean.Type;
  readonly IdentityCenterInstanceArn?: typeof Schema_String.Type;
};

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityReservationStatus" }),
);

export type CapacityReservationStatus = typeof Schema_String.Type;

export const QueryRuntimeStatisticsTimeline = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueryQueueTimeInMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ServicePreProcessingTimeInMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      QueryPlanningTimeInMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      EngineExecutionTimeInMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ServiceProcessingTimeInMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TotalExecutionTimeInMillis: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "QueryRuntimeStatisticsTimeline" }),
);

export type QueryRuntimeStatisticsTimeline = {
  readonly QueryQueueTimeInMillis?: typeof Schema_Number.Type;
  readonly ServicePreProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly QueryPlanningTimeInMillis?: typeof Schema_Number.Type;
  readonly EngineExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly ServiceProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly TotalExecutionTimeInMillis?: typeof Schema_Number.Type;
};

export const QueryRuntimeStatisticsRows = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputRows: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InputBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OutputBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    OutputRows: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "QueryRuntimeStatisticsRows" }),
);

export type QueryRuntimeStatisticsRows = {
  readonly InputRows?: typeof Schema_Number.Type;
  readonly InputBytes?: typeof Schema_Number.Type;
  readonly OutputBytes?: typeof Schema_Number.Type;
  readonly OutputRows?: typeof Schema_Number.Type;
};

export const ManagedLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean,
      KmsKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "ManagedLoggingConfiguration" }),
);

export type ManagedLoggingConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly KmsKey?: typeof Schema_String.Type;
};

export const S3LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    KmsKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    LogLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "S3LoggingConfiguration" }),
);

export type S3LoggingConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly KmsKey?: typeof Schema_String.Type;
  readonly LogLocation?: typeof Schema_String.Type;
};

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
          schemaPattern_5,
        ),
      ),
    ),
    Comment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "Column" }),
);

export type Column = {
  readonly Name: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly Comment?: typeof Schema_String.Type;
};

export const ExecutorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutorType" }),
);

export type ExecutorType = typeof Schema_String.Type;

export const SystemTableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SystemTableType" }),
);

export type SystemTableType = typeof Schema_String.Type;

export const ResultReuseByAgeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
      MaxAgeInMinutes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(10080).annotate({
              expected: "a value less than or equal to 10080",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ResultReuseByAgeConfiguration" }),
);

export type ResultReuseByAgeConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly MaxAgeInMinutes?: typeof Schema_Number.Type;
};

export const CompatibilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompatibilityStatus" }),
);

export type CompatibilityStatus = typeof Schema_String.Type;

export const CompatibilityConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CompatibilityConfidence" }),
);

export type CompatibilityConfidence = typeof Schema_String.Type;

export const ManagedQueryResultsEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KmsKey: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_16,
      ),
    }).annotate({ identifier: "ManagedQueryResultsEncryptionConfiguration" }),
  );

export type ManagedQueryResultsEncryptionConfiguration = {
  readonly KmsKey: typeof Schema_String.Type;
};

export const QueryExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryExecutionState" }),
);

export type QueryExecutionState = typeof Schema_String.Type;

export const AthenaError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCategory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
    ErrorType: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(9999).annotate({
            expected: "a value less than or equal to 9999",
          }),
        ),
      ),
    ),
    Retryable: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AthenaError" }),
);

export type AthenaError = {
  readonly ErrorCategory?: typeof Schema_Number.Type;
  readonly ErrorType?: typeof Schema_Number.Type;
  readonly Retryable?: typeof Schema_Boolean.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const ResultReuseInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReusedPreviousResult: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "ResultReuseInformation" }),
);

export type ResultReuseInformation = {
  readonly ReusedPreviousResult: typeof Schema_Boolean.Type;
};

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof Schema_String.Type;

export const CapacityAllocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityAllocationStatus" }),
);

export type CapacityAllocationStatus = typeof Schema_String.Type;

export const Datum = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VarCharValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Datum" }),
);

export type Datum = {
  readonly VarCharValue?: typeof Schema_String.Type;
};

export const QueryStagePlanNode: Codec<QueryStagePlanNode> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(optionalRestJsonMember(Schema_String)),
      Identifier: optionalKey(optionalRestJsonMember(Schema_String)),
      Children: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            suspend((): Codec<QueryStagePlanNode> => QueryStagePlanNode),
          ),
        ),
      ),
      RemoteSources: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "QueryStagePlanNode" }),
  );

export type QueryStagePlanNode = {
  readonly Name?: typeof Schema_String.Type;
  readonly Identifier?: typeof Schema_String.Type;
  readonly Children?: ReadonlyArray<QueryStagePlanNode>;
  readonly RemoteSources?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogTypesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "LogTypesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogTypesMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const EncryptionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionOption" }),
);

export type EncryptionOption = typeof Schema_String.Type;

export const S3AclOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3AclOption" }),
);

export type S3AclOption = typeof Schema_String.Type;

export const ColumnNullable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnNullable" }),
);

export type ColumnNullable = typeof Schema_String.Type;

export const GetPreparedStatementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PreparedStatement: optionalKey(optionalRestJsonMember(PreparedStatement)),
    }),
  );

export type GetPreparedStatementResponseContent = {
  readonly PreparedStatement?: PreparedStatement;
};

export const BatchGetPreparedStatementResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PreparedStatements: optionalKey(
        optionalRestJsonMember(Schema_Array(PreparedStatement)),
      ),
      UnprocessedPreparedStatementNames: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedPreparedStatementName)),
      ),
    }),
  );

export type BatchGetPreparedStatementResponseContent = {
  readonly PreparedStatements?: ReadonlyArray<PreparedStatement>;
  readonly UnprocessedPreparedStatementNames?: ReadonlyArray<UnprocessedPreparedStatementName>;
};

export const CreateCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetDpus: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateCapacityReservationInput = {
  readonly TargetDpus: typeof Schema_Number.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = {
  readonly ResourceARN: typeof Schema_String.Type;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    Type: DataCatalogType,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateDataCatalogInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Type: DataCatalogType;
  readonly Description?: typeof Schema_String.Type;
  readonly Parameters?: ParametersMap;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    Type: DataCatalogType,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
  }),
);

export type UpdateDataCatalogInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Type: DataCatalogType;
  readonly Description?: typeof Schema_String.Type;
  readonly Parameters?: ParametersMap;
};

export const Database = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
  }).annotate({ identifier: "Database" }),
);

export type Database = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Parameters?: ParametersMap;
};

export const Classification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Properties: optionalKey(optionalRestJsonMember(ParametersMap)),
  }).annotate({ identifier: "Classification" }),
);

export type Classification = {
  readonly Name?: typeof Schema_String.Type;
  readonly Properties?: ParametersMap;
};

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: optionalKey(optionalRestJsonMember(ThrottleReason)),
  }),
);

export type TooManyRequestsException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: ThrottleReason;
};

export const CreateSystemTableConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(32), isMaxCodePoints(128)),
        ),
      ),
      TableName: SystemTableName,
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateSystemTableConfigurationInput = {
  readonly ClientRequestToken?: typeof Schema_String.Type;
  readonly TableName: SystemTableName;
  readonly KmsKeyArn?: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateSystemTableConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: optionalKey(optionalRestJsonMember(SystemTableName)),
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateSystemTableConfigurationResponseContent = {
  readonly TableName?: SystemTableName;
  readonly KmsKeyArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastModifiedAt?: typeof Schema_Number.Type;
};

export const DeleteSystemTableConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: SystemTableName,
    }),
  );

export type DeleteSystemTableConfigurationInput = {
  readonly TableName: SystemTableName;
};

export const GetSystemTableConfigurationInput =
  DeleteSystemTableConfigurationInput;

export type GetSystemTableConfigurationInput = {
  readonly TableName: SystemTableName;
};

export const GetSystemTableConfigurationResponseContent =
  CreateSystemTableConfigurationResponseContent;

export type GetSystemTableConfigurationResponseContent = {
  readonly TableName?: SystemTableName;
  readonly KmsKeyArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastModifiedAt?: typeof Schema_Number.Type;
};

export const UpdateSystemTableConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: SystemTableName,
      KmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type UpdateSystemTableConfigurationInput = {
  readonly TableName: SystemTableName;
  readonly KmsKeyArn?: typeof Schema_String.Type;
};

export const UpdateSystemTableConfigurationResponseContent =
  CreateSystemTableConfigurationResponseContent;

export type UpdateSystemTableConfigurationResponseContent = {
  readonly TableName?: SystemTableName;
  readonly KmsKeyArn?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly LastModifiedAt?: typeof Schema_Number.Type;
};

export const GetQueryResultsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryExecutionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    QueryResultType: optionalKey(optionalRestJsonMember(QueryResultType)),
  }),
);

export type GetQueryResultsInput = {
  readonly QueryExecutionId: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly QueryResultType?: QueryResultType;
};

export const ImportNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroup: Schema_String.check(schemaPattern_3),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_6,
    ),
    Payload: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10485760)),
      ),
    ),
    Type: NotebookType,
    NotebookS3LocationUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_9,
        ),
      ),
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ImportNotebookInput = {
  readonly WorkGroup: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Payload?: typeof Schema_String.Type;
  readonly Type: NotebookType;
  readonly NotebookS3LocationUri?: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
};

export const UpdateNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotebookId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(36),
      schemaPattern_7,
    ),
    Payload: Schema_String.check(isMinLength(1), isMaxCodePoints(10485760)),
    Type: NotebookType,
    SessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdateNotebookInput = {
  readonly NotebookId: typeof Schema_String.Type;
  readonly Payload: typeof Schema_String.Type;
  readonly Type: NotebookType;
  readonly SessionId?: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
};

export const NotebookMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotebookId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(36),
          schemaPattern_7,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_6,
        ),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Type: optionalKey(optionalRestJsonMember(NotebookType)),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NotebookMetadata" }),
);

export type NotebookMetadata = {
  readonly NotebookId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly Type?: NotebookType;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const ListApplicationDPUSizesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApplicationDPUSizes: optionalKey(
        optionalRestJsonMember(Schema_Array(ApplicationDPUSizes)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListApplicationDPUSizesResponseContent = {
  readonly ApplicationDPUSizes?: ReadonlyArray<ApplicationDPUSizes>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListCalculationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SessionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      StateFilter: optionalKey(
        optionalRestJsonMember(CalculationExecutionState),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListCalculationExecutionsRequest = {
  readonly SessionId: typeof Schema_String.Type;
  readonly StateFilter?: CalculationExecutionState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartCalculationExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculationExecutionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(CalculationExecutionState)),
    }),
  );

export type StartCalculationExecutionResponseContent = {
  readonly CalculationExecutionId?: typeof Schema_String.Type;
  readonly State?: CalculationExecutionState;
};

export const StopCalculationExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      State: optionalKey(optionalRestJsonMember(CalculationExecutionState)),
    }),
  );

export type StopCalculationExecutionResponseContent = {
  readonly State?: CalculationExecutionState;
};

export const CalculationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubmissionDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(CalculationExecutionState)),
    StateChangeReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "CalculationStatus" }),
);

export type CalculationStatus = {
  readonly SubmissionDateTime?: typeof Schema_Number.Type;
  readonly CompletionDateTime?: typeof Schema_Number.Type;
  readonly State?: CalculationExecutionState;
  readonly StateChangeReason?: typeof Schema_String.Type;
};

export const ListDatabasesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    AttributesToGet: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DatabaseAttributes).check(isMinLength(0), isMaxLength(1)),
      ),
    ),
  }),
);

export type ListDatabasesInput = {
  readonly CatalogName: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly AttributesToGet?: ReadonlyArray<DatabaseAttributes>;
};

export const ListEngineVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EngineVersions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EngineVersion).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListEngineVersionsResponseContent = {
  readonly EngineVersions?: ReadonlyArray<EngineVersion>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListExecutorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ExecutorStateFilter: optionalKey(optionalRestJsonMember(ExecutorState)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListExecutorsRequest = {
  readonly SessionId: typeof Schema_String.Type;
  readonly ExecutorStateFilter?: ExecutorState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListNotebookMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(optionalRestJsonMember(FilterDefinition)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    WorkGroup: Schema_String.check(schemaPattern_3),
  }),
);

export type ListNotebookMetadataInput = {
  readonly Filters?: FilterDefinition;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup: typeof Schema_String.Type;
};

export const ListNotebookSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookSessionsList: Schema_Array(NotebookSessionSummary).check(
        isMinLength(0),
        isMaxLength(10),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListNotebookSessionsResponseContent = {
  readonly NotebookSessionsList: ReadonlyArray<NotebookSessionSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListPreparedStatementsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PreparedStatements: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PreparedStatementSummary).check(
            isMinLength(0),
            isMaxLength(50),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListPreparedStatementsResponseContent = {
  readonly PreparedStatements?: ReadonlyArray<PreparedStatementSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroup: Schema_String.check(schemaPattern_3),
    StateFilter: optionalKey(optionalRestJsonMember(SessionState)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListSessionsRequest = {
  readonly WorkGroup: typeof Schema_String.Type;
  readonly StateFilter?: SessionState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const StartSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(SessionState)),
    }),
);

export type StartSessionResponseContent = {
  readonly SessionId?: typeof Schema_String.Type;
  readonly State?: SessionState;
};

export const TerminateSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      State: optionalKey(optionalRestJsonMember(SessionState)),
    }),
);

export type TerminateSessionResponseContent = {
  readonly State?: SessionState;
};

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IdleSinceDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(SessionState)),
    StateChangeReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = {
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly LastModifiedDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
  readonly IdleSinceDateTime?: typeof Schema_Number.Type;
  readonly State?: SessionState;
  readonly StateChangeReason?: typeof Schema_String.Type;
};

export const ListTableMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    DatabaseName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Expression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    AttributesToGet: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TableAttributes).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
  }),
);

export type ListTableMetadataInput = {
  readonly CatalogName: typeof Schema_String.Type;
  readonly DatabaseName: typeof Schema_String.Type;
  readonly Expression?: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly AttributesToGet?: ReadonlyArray<TableAttributes>;
};

export const PutCapacityAssignmentConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
      CapacityAssignments: Schema_Array(CapacityAssignment),
    }),
  );

export type PutCapacityAssignmentConfigurationInput = {
  readonly CapacityReservationName: typeof Schema_String.Type;
  readonly CapacityAssignments: ReadonlyArray<CapacityAssignment>;
};

export const CapacityAssignmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CapacityReservationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      CapacityAssignments: optionalKey(
        optionalRestJsonMember(Schema_Array(CapacityAssignment)),
      ),
    }).annotate({ identifier: "CapacityAssignmentConfiguration" }),
);

export type CapacityAssignmentConfiguration = {
  readonly CapacityReservationName?: typeof Schema_String.Type;
  readonly CapacityAssignments?: ReadonlyArray<CapacityAssignment>;
};

export const StartCalculationExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SessionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      CalculationConfiguration: optionalKey(
        optionalRestJsonMember(CalculationConfiguration),
      ),
      CodeBlock: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(68000)),
        ),
      ),
      ClientRequestToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(32), isMaxCodePoints(128)),
        ),
      ),
    }),
  );

export type StartCalculationExecutionRequest = {
  readonly SessionId: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CalculationConfiguration?: CalculationConfiguration;
  readonly CodeBlock?: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
};

export const WorkGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    State: optionalKey(optionalRestJsonMember(WorkGroupState)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EngineVersion: optionalKey(optionalRestJsonMember(EngineVersion)),
    IdentityCenterApplicationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkGroupSummary" }),
);

export type WorkGroupSummary = {
  readonly Name?: typeof Schema_String.Type;
  readonly State?: WorkGroupState;
  readonly Description?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly EngineVersion?: EngineVersion;
  readonly IdentityCenterApplicationArn?: typeof Schema_String.Type;
};

export const DataCatalog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Type: DataCatalogType,
    Parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
    Status: optionalKey(optionalRestJsonMember(DataCatalogStatus)),
    ConnectionType: optionalKey(optionalRestJsonMember(ConnectionType)),
    Error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataCatalog" }),
);

export type DataCatalog = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Type: DataCatalogType;
  readonly Parameters?: ParametersMap;
  readonly Status?: DataCatalogStatus;
  readonly ConnectionType?: ConnectionType;
  readonly Error?: typeof Schema_String.Type;
};

export const DataCatalogSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
    ),
    Type: optionalKey(optionalRestJsonMember(DataCatalogType)),
    Status: optionalKey(optionalRestJsonMember(DataCatalogStatus)),
    ConnectionType: optionalKey(optionalRestJsonMember(ConnectionType)),
    Error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataCatalogSummary" }),
);

export type DataCatalogSummary = {
  readonly CatalogName?: typeof Schema_String.Type;
  readonly Type?: DataCatalogType;
  readonly Status?: DataCatalogStatus;
  readonly ConnectionType?: ConnectionType;
  readonly Error?: typeof Schema_String.Type;
};

export const TableMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    CreateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastAccessTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TableType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    Columns: optionalKey(optionalRestJsonMember(Schema_Array(Column))),
    PartitionKeys: optionalKey(optionalRestJsonMember(Schema_Array(Column))),
    Parameters: optionalKey(optionalRestJsonMember(ParametersMap)),
  }).annotate({ identifier: "TableMetadata" }),
);

export type TableMetadata = {
  readonly Name: typeof Schema_String.Type;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly LastAccessTime?: typeof Schema_Number.Type;
  readonly TableType?: typeof Schema_String.Type;
  readonly Columns?: ReadonlyArray<Column>;
  readonly PartitionKeys?: ReadonlyArray<Column>;
  readonly Parameters?: ParametersMap;
};

export const ExecutorsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutorId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(100000),
      schemaPattern_14,
    ),
    ExecutorType: optionalKey(optionalRestJsonMember(ExecutorType)),
    StartDateTime: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TerminationDateTime: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ExecutorState: optionalKey(optionalRestJsonMember(ExecutorState)),
    ExecutorSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExecutorsSummary" }),
);

export type ExecutorsSummary = {
  readonly ExecutorId: typeof Schema_String.Type;
  readonly ExecutorType?: ExecutorType;
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly TerminationDateTime?: typeof Schema_Number.Type;
  readonly ExecutorState?: ExecutorState;
  readonly ExecutorSize?: typeof Schema_Number.Type;
};

export const SystemTableStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: SystemTableType,
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "SystemTableStatus" }),
);

export type SystemTableStatus = {
  readonly TableName: SystemTableType;
  readonly Enabled: typeof Schema_Boolean.Type;
};

export const ResultReuseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResultReuseByAgeConfiguration: optionalKey(
      optionalRestJsonMember(ResultReuseByAgeConfiguration),
    ),
  }).annotate({ identifier: "ResultReuseConfiguration" }),
);

export type ResultReuseConfiguration = {
  readonly ResultReuseByAgeConfiguration?: ResultReuseByAgeConfiguration;
};

export const NamedQueryCompatibilityResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(38),
            isMaxCodePoints(38),
            schemaPattern,
          ),
        ),
      ),
      TargetQuery: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(CompatibilityStatus)),
      Confidence: optionalKey(optionalRestJsonMember(CompatibilityConfidence)),
      ResultSummary: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
        ),
      ),
    }).annotate({ identifier: "NamedQueryCompatibilityResult" }),
);

export type NamedQueryCompatibilityResult = {
  readonly Id?: typeof Schema_String.Type;
  readonly TargetQuery?: typeof Schema_String.Type;
  readonly Status?: CompatibilityStatus;
  readonly Confidence?: CompatibilityConfidence;
  readonly ResultSummary?: typeof Schema_String.Type;
};

export const CompatibilityResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(38),
          isMaxCodePoints(38),
          schemaPattern,
        ),
      ),
    ),
    TargetQuery: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(CompatibilityStatus)),
    Confidence: optionalKey(optionalRestJsonMember(CompatibilityConfidence)),
    SourceQueryExecutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    TargetQueryExecutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    TargetQueryExecutionAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern,
          ),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    ResultSummary: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
      ),
    ),
  }).annotate({ identifier: "CompatibilityResult" }),
);

export type CompatibilityResult = {
  readonly Id?: typeof Schema_String.Type;
  readonly TargetQuery?: typeof Schema_String.Type;
  readonly Status?: CompatibilityStatus;
  readonly Confidence?: CompatibilityConfidence;
  readonly SourceQueryExecutionId?: typeof Schema_String.Type;
  readonly TargetQueryExecutionId?: typeof Schema_String.Type;
  readonly TargetQueryExecutionAttempts?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly ResultSummary?: typeof Schema_String.Type;
};

export const ManagedQueryResultsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
      EncryptionConfiguration: optionalKey(
        optionalRestJsonMember(ManagedQueryResultsEncryptionConfiguration),
      ),
    }).annotate({ identifier: "ManagedQueryResultsConfiguration" }),
  );

export type ManagedQueryResultsConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly EncryptionConfiguration?: ManagedQueryResultsEncryptionConfiguration;
};

export const ManagedQueryResultsConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      EncryptionConfiguration: optionalKey(
        optionalRestJsonMember(ManagedQueryResultsEncryptionConfiguration),
      ),
      RemoveEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ManagedQueryResultsConfigurationUpdates" }),
  );

export type ManagedQueryResultsConfigurationUpdates = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly EncryptionConfiguration?: ManagedQueryResultsEncryptionConfiguration;
  readonly RemoveEncryptionConfiguration?: typeof Schema_Boolean.Type;
};

export const QueryExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: optionalKey(optionalRestJsonMember(QueryExecutionState)),
    StateChangeReason: optionalKey(optionalRestJsonMember(Schema_String)),
    SubmissionDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CompletionDateTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    AthenaError: optionalKey(optionalRestJsonMember(AthenaError)),
  }).annotate({ identifier: "QueryExecutionStatus" }),
);

export type QueryExecutionStatus = {
  readonly State?: QueryExecutionState;
  readonly StateChangeReason?: typeof Schema_String.Type;
  readonly SubmissionDateTime?: typeof Schema_Number.Type;
  readonly CompletionDateTime?: typeof Schema_Number.Type;
  readonly AthenaError?: AthenaError;
};

export const QueryExecutionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EngineExecutionTimeInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DataScannedInBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DataManifestLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    TotalExecutionTimeInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    QueryQueueTimeInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ServicePreProcessingTimeInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    QueryPlanningTimeInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ServiceProcessingTimeInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    ResultReuseInformation: optionalKey(
      optionalRestJsonMember(ResultReuseInformation),
    ),
    DpuCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DpuConsumedInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "QueryExecutionStatistics" }),
);

export type QueryExecutionStatistics = {
  readonly EngineExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly DataScannedInBytes?: typeof Schema_Number.Type;
  readonly DataManifestLocation?: typeof Schema_String.Type;
  readonly TotalExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly QueryQueueTimeInMillis?: typeof Schema_Number.Type;
  readonly ServicePreProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly QueryPlanningTimeInMillis?: typeof Schema_Number.Type;
  readonly ServiceProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly ResultReuseInformation?: ResultReuseInformation;
  readonly DpuCount?: typeof Schema_Number.Type;
  readonly DpuConsumedInMillis?: typeof Schema_Number.Type;
};

export const QueryResultsS3AccessGrantsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EnableS3AccessGrants: Schema_Boolean,
      CreateUserLevelPrefix: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AuthenticationType: AuthenticationType,
    }).annotate({ identifier: "QueryResultsS3AccessGrantsConfiguration" }),
  );

export type QueryResultsS3AccessGrantsConfiguration = {
  readonly EnableS3AccessGrants: typeof Schema_Boolean.Type;
  readonly CreateUserLevelPrefix?: typeof Schema_Boolean.Type;
  readonly AuthenticationType: AuthenticationType;
};

export const CapacityAllocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: CapacityAllocationStatus,
    StatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RequestCompletionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CapacityAllocation" }),
);

export type CapacityAllocation = {
  readonly Status: CapacityAllocationStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly RequestTime: typeof Schema_Number.Type;
  readonly RequestCompletionTime?: typeof Schema_Number.Type;
};

export const Row = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Data: optionalKey(optionalRestJsonMember(Schema_Array(Datum))),
  }).annotate({ identifier: "Row" }),
);

export type Row = {
  readonly Data?: ReadonlyArray<Datum>;
};

export const QueryStage: Codec<QueryStage> = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StageId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      State: optionalKey(optionalRestJsonMember(Schema_String)),
      OutputBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      OutputRows: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InputBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      InputRows: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ExecutionTime: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      QueryStagePlan: optionalKey(optionalRestJsonMember(QueryStagePlanNode)),
      SubStages: optionalKey(
        optionalRestJsonMember(
          Schema_Array(suspend((): Codec<QueryStage> => QueryStage)),
        ),
      ),
    }).annotate({ identifier: "QueryStage" }),
);

export type QueryStage = {
  readonly StageId?: typeof Schema_Number.Type;
  readonly State?: typeof Schema_String.Type;
  readonly OutputBytes?: typeof Schema_Number.Type;
  readonly OutputRows?: typeof Schema_Number.Type;
  readonly InputBytes?: typeof Schema_Number.Type;
  readonly InputRows?: typeof Schema_Number.Type;
  readonly ExecutionTime?: typeof Schema_Number.Type;
  readonly QueryStagePlan?: QueryStagePlanNode;
  readonly SubStages?: ReadonlyArray<QueryStage>;
};

export const CloudWatchLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean,
      LogGroup: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_18,
          ),
        ),
      ),
      LogStreamNamePrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_19,
          ),
        ),
      ),
      LogTypes: optionalKey(optionalRestJsonMember(LogTypesMap)),
    }).annotate({ identifier: "CloudWatchLoggingConfiguration" }),
);

export type CloudWatchLoggingConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly LogGroup?: typeof Schema_String.Type;
  readonly LogStreamNamePrefix?: typeof Schema_String.Type;
  readonly LogTypes?: LogTypesMap;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptionOption: EncryptionOption,
    KmsKey: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly EncryptionOption: EncryptionOption;
  readonly KmsKey?: typeof Schema_String.Type;
};

export const AclConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3AclOption: S3AclOption,
  }).annotate({ identifier: "AclConfiguration" }),
);

export type AclConfiguration = {
  readonly S3AclOption: S3AclOption;
};

export const ColumnInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CatalogName: optionalKey(optionalRestJsonMember(Schema_String)),
    SchemaName: optionalKey(optionalRestJsonMember(Schema_String)),
    TableName: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_String,
    Label: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_String,
    Precision: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Scale: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Nullable: optionalKey(optionalRestJsonMember(ColumnNullable)),
    CaseSensitive: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "ColumnInfo" }),
);

export type ColumnInfo = {
  readonly CatalogName?: typeof Schema_String.Type;
  readonly SchemaName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly Type: typeof Schema_String.Type;
  readonly Precision?: typeof Schema_Number.Type;
  readonly Scale?: typeof Schema_Number.Type;
  readonly Nullable?: ColumnNullable;
  readonly CaseSensitive?: typeof Schema_Boolean.Type;
};

export const GetDatabaseResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Database: optionalKey(optionalRestJsonMember(Database)),
  }),
);

export type GetDatabaseResponseContent = {
  readonly Database?: Database;
};

export const ListDatabasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatabaseList: optionalKey(optionalRestJsonMember(Schema_Array(Database))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListDatabasesResponseContent = {
  readonly DatabaseList?: ReadonlyArray<Database>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const EngineConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoordinatorDpuSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    MaxConcurrentDpus: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    DefaultExecutorDpuSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    AdditionalConfigs: optionalKey(optionalRestJsonMember(ParametersMap)),
    SparkProperties: optionalKey(optionalRestJsonMember(ParametersMap)),
    Classifications: optionalKey(
      optionalRestJsonMember(Schema_Array(Classification)),
    ),
  }).annotate({ identifier: "EngineConfiguration" }),
);

export type EngineConfiguration = {
  readonly CoordinatorDpuSize?: typeof Schema_Number.Type;
  readonly MaxConcurrentDpus?: typeof Schema_Number.Type;
  readonly DefaultExecutorDpuSize?: typeof Schema_Number.Type;
  readonly AdditionalConfigs?: ParametersMap;
  readonly SparkProperties?: ParametersMap;
  readonly Classifications?: ReadonlyArray<Classification>;
};

export const ExportNotebookResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NotebookMetadata: optionalKey(optionalRestJsonMember(NotebookMetadata)),
      Payload: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(10485760)),
        ),
      ),
    }),
);

export type ExportNotebookResponseContent = {
  readonly NotebookMetadata?: NotebookMetadata;
  readonly Payload?: typeof Schema_String.Type;
};

export const GetNotebookMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NotebookMetadata: optionalKey(optionalRestJsonMember(NotebookMetadata)),
    }),
  );

export type GetNotebookMetadataResponseContent = {
  readonly NotebookMetadata?: NotebookMetadata;
};

export const ListNotebookMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      NotebookMetadataList: optionalKey(
        optionalRestJsonMember(Schema_Array(NotebookMetadata)),
      ),
    }),
  );

export type ListNotebookMetadataResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly NotebookMetadataList?: ReadonlyArray<NotebookMetadata>;
};

export const GetCalculationExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CalculationExecutionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        ),
      ),
      SessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      WorkingDirectory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_9,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(CalculationStatus)),
      Statistics: optionalKey(optionalRestJsonMember(CalculationStatistics)),
      Result: optionalKey(optionalRestJsonMember(CalculationResult)),
    }),
  );

export type GetCalculationExecutionResponseContent = {
  readonly CalculationExecutionId?: typeof Schema_String.Type;
  readonly SessionId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly WorkingDirectory?: typeof Schema_String.Type;
  readonly Status?: CalculationStatus;
  readonly Statistics?: CalculationStatistics;
  readonly Result?: CalculationResult;
};

export const GetCalculationExecutionStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(CalculationStatus)),
      Statistics: optionalKey(optionalRestJsonMember(CalculationStatistics)),
    }),
  );

export type GetCalculationExecutionStatusResponseContent = {
  readonly Status?: CalculationStatus;
  readonly Statistics?: CalculationStatistics;
};

export const CalculationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CalculationExecutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(CalculationStatus)),
  }).annotate({ identifier: "CalculationSummary" }),
);

export type CalculationSummary = {
  readonly CalculationExecutionId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Status?: CalculationStatus;
};

export const GetSessionStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(SessionStatus)),
    }),
);

export type GetSessionStatusResponseContent = {
  readonly SessionId?: typeof Schema_String.Type;
  readonly Status?: SessionStatus;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    EngineVersion: optionalKey(optionalRestJsonMember(EngineVersion)),
    NotebookVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(SessionStatus)),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly SessionId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly EngineVersion?: EngineVersion;
  readonly NotebookVersion?: typeof Schema_String.Type;
  readonly Status?: SessionStatus;
};

export const GetCapacityAssignmentConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityAssignmentConfiguration: CapacityAssignmentConfiguration,
    }),
  );

export type GetCapacityAssignmentConfigurationResponseContent = {
  readonly CapacityAssignmentConfiguration: CapacityAssignmentConfiguration;
};

export const ListWorkGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(WorkGroupSummary).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListWorkGroupsResponseContent = {
  readonly WorkGroups?: ReadonlyArray<WorkGroupSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateDataCatalogResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataCatalog: optionalKey(optionalRestJsonMember(DataCatalog)),
    }),
  );

export type CreateDataCatalogResponseContent = {
  readonly DataCatalog?: DataCatalog;
};

export const DeleteDataCatalogResponseContent =
  CreateDataCatalogResponseContent;

export type DeleteDataCatalogResponseContent = {
  readonly DataCatalog?: DataCatalog;
};

export const GetDataCatalogResponseContent = CreateDataCatalogResponseContent;

export type GetDataCatalogResponseContent = {
  readonly DataCatalog?: DataCatalog;
};

export const ListDataCatalogsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataCatalogsSummary: optionalKey(
        optionalRestJsonMember(Schema_Array(DataCatalogSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type ListDataCatalogsResponseContent = {
  readonly DataCatalogsSummary?: ReadonlyArray<DataCatalogSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetTableMetadataResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableMetadata: optionalKey(optionalRestJsonMember(TableMetadata)),
    }),
);

export type GetTableMetadataResponseContent = {
  readonly TableMetadata?: TableMetadata;
};

export const ListTableMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableMetadataList: optionalKey(
        optionalRestJsonMember(Schema_Array(TableMetadata)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListTableMetadataResponseContent = {
  readonly TableMetadataList?: ReadonlyArray<TableMetadata>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListExecutorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SessionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      ExecutorsSummary: optionalKey(
        optionalRestJsonMember(Schema_Array(ExecutorsSummary)),
      ),
    }),
);

export type ListExecutorsResponseContent = {
  readonly SessionId: typeof Schema_String.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly ExecutorsSummary?: ReadonlyArray<ExecutorsSummary>;
};

export const ListSystemTableStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(SystemTableStatus).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListSystemTableStatusesResponseContent = {
  readonly Items: ReadonlyArray<SystemTableStatus>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const NamedQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Database: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    QueryString: Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
    NamedQueryId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    CompatibilityResult: optionalKey(
      optionalRestJsonMember(NamedQueryCompatibilityResult),
    ),
  }).annotate({ identifier: "NamedQuery" }),
);

export type NamedQuery = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Database: typeof Schema_String.Type;
  readonly QueryString: typeof Schema_String.Type;
  readonly NamedQueryId?: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly CompatibilityResult?: NamedQueryCompatibilityResult;
};

export const CapacityReservation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    Status: CapacityReservationStatus,
    TargetDpus: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(4).annotate({
        expected: "a value greater than or equal to 4",
      }),
    ),
    AllocatedDpus: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    LastAllocation: optionalKey(optionalRestJsonMember(CapacityAllocation)),
    LastSuccessfulAllocationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CapacityReservation" }),
);

export type CapacityReservation = {
  readonly Name: typeof Schema_String.Type;
  readonly Status: CapacityReservationStatus;
  readonly TargetDpus: typeof Schema_Number.Type;
  readonly AllocatedDpus: typeof Schema_Number.Type;
  readonly LastAllocation?: CapacityAllocation;
  readonly LastSuccessfulAllocationTime?: typeof Schema_Number.Type;
  readonly CreationTime: typeof Schema_Number.Type;
};

export const QueryRuntimeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timeline: optionalKey(
      optionalRestJsonMember(QueryRuntimeStatisticsTimeline),
    ),
    Rows: optionalKey(optionalRestJsonMember(QueryRuntimeStatisticsRows)),
    OutputStage: optionalKey(optionalRestJsonMember(QueryStage)),
  }).annotate({ identifier: "QueryRuntimeStatistics" }),
);

export type QueryRuntimeStatistics = {
  readonly Timeline?: QueryRuntimeStatisticsTimeline;
  readonly Rows?: QueryRuntimeStatisticsRows;
  readonly OutputStage?: QueryStage;
};

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLoggingConfiguration: optionalKey(
      optionalRestJsonMember(CloudWatchLoggingConfiguration),
    ),
    ManagedLoggingConfiguration: optionalKey(
      optionalRestJsonMember(ManagedLoggingConfiguration),
    ),
    S3LoggingConfiguration: optionalKey(
      optionalRestJsonMember(S3LoggingConfiguration),
    ),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = {
  readonly CloudWatchLoggingConfiguration?: CloudWatchLoggingConfiguration;
  readonly ManagedLoggingConfiguration?: ManagedLoggingConfiguration;
  readonly S3LoggingConfiguration?: S3LoggingConfiguration;
};

export const SessionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExecutionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    WorkingDirectory: optionalKey(optionalRestJsonMember(Schema_String)),
    IdleTimeoutSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SessionIdleTimeoutInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(480).annotate({
            expected: "a value less than or equal to 480",
          }),
        ),
      ),
    ),
    EncryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
  }).annotate({ identifier: "SessionConfiguration" }),
);

export type SessionConfiguration = {
  readonly ExecutionRole?: typeof Schema_String.Type;
  readonly WorkingDirectory?: typeof Schema_String.Type;
  readonly IdleTimeoutSeconds?: typeof Schema_Number.Type;
  readonly SessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
};

export const ResultConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    EncryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    ExpectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_15,
        ),
      ),
    ),
    AclConfiguration: optionalKey(optionalRestJsonMember(AclConfiguration)),
  }).annotate({ identifier: "ResultConfiguration" }),
);

export type ResultConfiguration = {
  readonly OutputLocation?: typeof Schema_String.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly ExpectedBucketOwner?: typeof Schema_String.Type;
  readonly AclConfiguration?: AclConfiguration;
};

export const ResultConfigurationUpdates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputLocation: optionalKey(optionalRestJsonMember(Schema_String)),
    RemoveOutputLocation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EncryptionConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionConfiguration),
    ),
    RemoveEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ExpectedBucketOwner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_15,
        ),
      ),
    ),
    RemoveExpectedBucketOwner: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    AclConfiguration: optionalKey(optionalRestJsonMember(AclConfiguration)),
    RemoveAclConfiguration: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResultConfigurationUpdates" }),
);

export type ResultConfigurationUpdates = {
  readonly OutputLocation?: typeof Schema_String.Type;
  readonly RemoveOutputLocation?: typeof Schema_Boolean.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly RemoveEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly ExpectedBucketOwner?: typeof Schema_String.Type;
  readonly RemoveExpectedBucketOwner?: typeof Schema_Boolean.Type;
  readonly AclConfiguration?: AclConfiguration;
  readonly RemoveAclConfiguration?: typeof Schema_Boolean.Type;
};

export const ResultSetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ColumnInfo: optionalKey(optionalRestJsonMember(Schema_Array(ColumnInfo))),
  }).annotate({ identifier: "ResultSetMetadata" }),
);

export type ResultSetMetadata = {
  readonly ColumnInfo?: ReadonlyArray<ColumnInfo>;
};

export const ListCalculationExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      Calculations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CalculationSummary).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type ListCalculationExecutionsResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Calculations?: ReadonlyArray<CalculationSummary>;
};

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
        ),
      ),
      Sessions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SessionSummary).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }),
);

export type ListSessionsResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly Sessions?: ReadonlyArray<SessionSummary>;
};

export const BatchGetNamedQueryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NamedQueries: optionalKey(
        optionalRestJsonMember(Schema_Array(NamedQuery)),
      ),
      UnprocessedNamedQueryIds: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedNamedQueryId)),
      ),
    }),
  );

export type BatchGetNamedQueryResponseContent = {
  readonly NamedQueries?: ReadonlyArray<NamedQuery>;
  readonly UnprocessedNamedQueryIds?: ReadonlyArray<UnprocessedNamedQueryId>;
};

export const GetNamedQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NamedQuery: optionalKey(optionalRestJsonMember(NamedQuery)),
    }),
);

export type GetNamedQueryResponseContent = {
  readonly NamedQuery?: NamedQuery;
};

export const GetCapacityReservationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CapacityReservation: CapacityReservation,
    }),
  );

export type GetCapacityReservationResponseContent = {
  readonly CapacityReservation: CapacityReservation;
};

export const ListCapacityReservationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      CapacityReservations: Schema_Array(CapacityReservation),
    }),
  );

export type ListCapacityReservationsResponseContent = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly CapacityReservations: ReadonlyArray<CapacityReservation>;
};

export const GetQueryRuntimeStatisticsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueryRuntimeStatistics: optionalKey(
        optionalRestJsonMember(QueryRuntimeStatistics),
      ),
    }),
  );

export type GetQueryRuntimeStatisticsResponseContent = {
  readonly QueryRuntimeStatistics?: QueryRuntimeStatistics;
};

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    WorkGroup: Schema_String.check(schemaPattern_3),
    EngineConfiguration: EngineConfiguration,
    ExecutionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    MonitoringConfiguration: optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    NotebookVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    SessionIdleTimeoutInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(480).annotate({
            expected: "a value less than or equal to 480",
          }),
        ),
      ),
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(32), isMaxCodePoints(128)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    CopyWorkGroupTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type StartSessionRequest = {
  readonly Description?: typeof Schema_String.Type;
  readonly WorkGroup: typeof Schema_String.Type;
  readonly EngineConfiguration: EngineConfiguration;
  readonly ExecutionRole?: typeof Schema_String.Type;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly NotebookVersion?: typeof Schema_String.Type;
  readonly SessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CopyWorkGroupTags?: typeof Schema_Boolean.Type;
};

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    EngineVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    EngineConfiguration: optionalKey(
      optionalRestJsonMember(EngineConfiguration),
    ),
    NotebookVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    MonitoringConfiguration: optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    SessionConfiguration: optionalKey(
      optionalRestJsonMember(SessionConfiguration),
    ),
    Status: optionalKey(optionalRestJsonMember(SessionStatus)),
    Statistics: optionalKey(optionalRestJsonMember(SessionStatistics)),
  }),
);

export type GetSessionResponseContent = {
  readonly SessionId?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly EngineVersion?: typeof Schema_String.Type;
  readonly EngineConfiguration?: EngineConfiguration;
  readonly NotebookVersion?: typeof Schema_String.Type;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly SessionConfiguration?: SessionConfiguration;
  readonly Status?: SessionStatus;
  readonly Statistics?: SessionStatistics;
};

export const StartQueryExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryString: Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(32), isMaxCodePoints(128)),
      ),
    ),
    QueryExecutionContext: optionalKey(
      optionalRestJsonMember(QueryExecutionContext),
    ),
    ResultConfiguration: optionalKey(
      optionalRestJsonMember(ResultConfiguration),
    ),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    ExecutionParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ).check(isMinLength(1)),
      ),
    ),
    ResultReuseConfiguration: optionalKey(
      optionalRestJsonMember(ResultReuseConfiguration),
    ),
    EngineConfiguration: optionalKey(
      optionalRestJsonMember(EngineConfiguration),
    ),
    EngineVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }),
);

export type StartQueryExecutionInput = {
  readonly QueryString: typeof Schema_String.Type;
  readonly ClientRequestToken?: typeof Schema_String.Type;
  readonly QueryExecutionContext?: QueryExecutionContext;
  readonly ResultConfiguration?: ResultConfiguration;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly ExecutionParameters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ResultReuseConfiguration?: ResultReuseConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
  readonly EngineVersion?: typeof Schema_String.Type;
};

export const QueryExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryExecutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    Query: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
      ),
    ),
    StatementType: optionalKey(optionalRestJsonMember(StatementType)),
    ManagedQueryResultsConfiguration: optionalKey(
      optionalRestJsonMember(ManagedQueryResultsConfiguration),
    ),
    ResultConfiguration: optionalKey(
      optionalRestJsonMember(ResultConfiguration),
    ),
    ResultReuseConfiguration: optionalKey(
      optionalRestJsonMember(ResultReuseConfiguration),
    ),
    QueryExecutionContext: optionalKey(
      optionalRestJsonMember(QueryExecutionContext),
    ),
    Status: optionalKey(optionalRestJsonMember(QueryExecutionStatus)),
    Statistics: optionalKey(optionalRestJsonMember(QueryExecutionStatistics)),
    WorkGroup: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    EngineVersion: optionalKey(optionalRestJsonMember(EngineVersion)),
    ExecutionParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ).check(isMinLength(1)),
      ),
    ),
    SubstatementType: optionalKey(optionalRestJsonMember(Schema_String)),
    QueryResultsS3AccessGrantsConfiguration: optionalKey(
      optionalRestJsonMember(QueryResultsS3AccessGrantsConfiguration),
    ),
    EngineConfiguration: optionalKey(
      optionalRestJsonMember(EngineConfiguration),
    ),
    CompatibilityResult: optionalKey(
      optionalRestJsonMember(CompatibilityResult),
    ),
    CompatibilityContext: optionalKey(
      optionalRestJsonMember(CompatibilityContext),
    ),
  }).annotate({ identifier: "QueryExecution" }),
);

export type QueryExecution = {
  readonly QueryExecutionId?: typeof Schema_String.Type;
  readonly Query?: typeof Schema_String.Type;
  readonly StatementType?: StatementType;
  readonly ManagedQueryResultsConfiguration?: ManagedQueryResultsConfiguration;
  readonly ResultConfiguration?: ResultConfiguration;
  readonly ResultReuseConfiguration?: ResultReuseConfiguration;
  readonly QueryExecutionContext?: QueryExecutionContext;
  readonly Status?: QueryExecutionStatus;
  readonly Statistics?: QueryExecutionStatistics;
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly EngineVersion?: EngineVersion;
  readonly ExecutionParameters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SubstatementType?: typeof Schema_String.Type;
  readonly QueryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
  readonly CompatibilityResult?: CompatibilityResult;
  readonly CompatibilityContext?: CompatibilityContext;
};

export const WorkGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResultConfiguration: optionalKey(
      optionalRestJsonMember(ResultConfiguration),
    ),
    ManagedQueryResultsConfiguration: optionalKey(
      optionalRestJsonMember(ManagedQueryResultsConfiguration),
    ),
    EnforceWorkGroupConfiguration: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    PublishCloudWatchMetricsEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    BytesScannedCutoffPerQuery: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10000000).annotate({
            expected: "a value greater than or equal to 10000000",
          }),
        ),
      ),
    ),
    RequesterPaysEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EngineVersion: optionalKey(optionalRestJsonMember(EngineVersion)),
    AdditionalConfiguration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    ExecutionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    MonitoringConfiguration: optionalKey(
      optionalRestJsonMember(MonitoringConfiguration),
    ),
    EngineConfiguration: optionalKey(
      optionalRestJsonMember(EngineConfiguration),
    ),
    CustomerContentEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(CustomerContentEncryptionConfiguration),
    ),
    EnableMinimumEncryptionConfiguration: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IdentityCenterConfiguration: optionalKey(
      optionalRestJsonMember(IdentityCenterConfiguration),
    ),
    QueryResultsS3AccessGrantsConfiguration: optionalKey(
      optionalRestJsonMember(QueryResultsS3AccessGrantsConfiguration),
    ),
    SystemTableStatuses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SystemTableStatus).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "WorkGroupConfiguration" }),
);

export type WorkGroupConfiguration = {
  readonly ResultConfiguration?: ResultConfiguration;
  readonly ManagedQueryResultsConfiguration?: ManagedQueryResultsConfiguration;
  readonly EnforceWorkGroupConfiguration?: typeof Schema_Boolean.Type;
  readonly PublishCloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly BytesScannedCutoffPerQuery?: typeof Schema_Number.Type;
  readonly RequesterPaysEnabled?: typeof Schema_Boolean.Type;
  readonly EngineVersion?: EngineVersion;
  readonly AdditionalConfiguration?: typeof Schema_String.Type;
  readonly ExecutionRole?: typeof Schema_String.Type;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
  readonly CustomerContentEncryptionConfiguration?: CustomerContentEncryptionConfiguration;
  readonly EnableMinimumEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly IdentityCenterConfiguration?: IdentityCenterConfiguration;
  readonly QueryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  readonly SystemTableStatuses?: ReadonlyArray<SystemTableStatus>;
};

export const WorkGroupConfigurationUpdates = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnforceWorkGroupConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      ResultConfigurationUpdates: optionalKey(
        optionalRestJsonMember(ResultConfigurationUpdates),
      ),
      ManagedQueryResultsConfigurationUpdates: optionalKey(
        optionalRestJsonMember(ManagedQueryResultsConfigurationUpdates),
      ),
      PublishCloudWatchMetricsEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      BytesScannedCutoffPerQuery: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(10000000).annotate({
              expected: "a value greater than or equal to 10000000",
            }),
          ),
        ),
      ),
      RemoveBytesScannedCutoffPerQuery: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      RequesterPaysEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      EngineVersion: optionalKey(optionalRestJsonMember(EngineVersion)),
      RemoveCustomerContentEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      AdditionalConfiguration: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      ExecutionRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_11,
          ),
        ),
      ),
      CustomerContentEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(CustomerContentEncryptionConfiguration),
      ),
      EnableMinimumEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      QueryResultsS3AccessGrantsConfiguration: optionalKey(
        optionalRestJsonMember(QueryResultsS3AccessGrantsConfiguration),
      ),
      MonitoringConfiguration: optionalKey(
        optionalRestJsonMember(MonitoringConfiguration),
      ),
      EngineConfiguration: optionalKey(
        optionalRestJsonMember(EngineConfiguration),
      ),
    }).annotate({ identifier: "WorkGroupConfigurationUpdates" }),
);

export type WorkGroupConfigurationUpdates = {
  readonly EnforceWorkGroupConfiguration?: typeof Schema_Boolean.Type;
  readonly ResultConfigurationUpdates?: ResultConfigurationUpdates;
  readonly ManagedQueryResultsConfigurationUpdates?: ManagedQueryResultsConfigurationUpdates;
  readonly PublishCloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly BytesScannedCutoffPerQuery?: typeof Schema_Number.Type;
  readonly RemoveBytesScannedCutoffPerQuery?: typeof Schema_Boolean.Type;
  readonly RequesterPaysEnabled?: typeof Schema_Boolean.Type;
  readonly EngineVersion?: EngineVersion;
  readonly RemoveCustomerContentEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly AdditionalConfiguration?: typeof Schema_String.Type;
  readonly ExecutionRole?: typeof Schema_String.Type;
  readonly CustomerContentEncryptionConfiguration?: CustomerContentEncryptionConfiguration;
  readonly EnableMinimumEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly QueryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
};

export const ResultSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Rows: optionalKey(optionalRestJsonMember(Schema_Array(Row))),
    ResultSetMetadata: optionalKey(optionalRestJsonMember(ResultSetMetadata)),
  }).annotate({ identifier: "ResultSet" }),
);

export type ResultSet = {
  readonly Rows?: ReadonlyArray<Row>;
  readonly ResultSetMetadata?: ResultSetMetadata;
};

export const BatchGetQueryExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueryExecutions: optionalKey(
        optionalRestJsonMember(Schema_Array(QueryExecution)),
      ),
      UnprocessedQueryExecutionIds: optionalKey(
        optionalRestJsonMember(Schema_Array(UnprocessedQueryExecutionId)),
      ),
    }),
  );

export type BatchGetQueryExecutionResponseContent = {
  readonly QueryExecutions?: ReadonlyArray<QueryExecution>;
  readonly UnprocessedQueryExecutionIds?: ReadonlyArray<UnprocessedQueryExecutionId>;
};

export const GetQueryExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueryExecution: optionalKey(optionalRestJsonMember(QueryExecution)),
    }),
  );

export type GetQueryExecutionResponseContent = {
  readonly QueryExecution?: QueryExecution;
};

export const CreateWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_3),
    Configuration: optionalKey(optionalRestJsonMember(WorkGroupConfiguration)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateWorkGroupInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Configuration?: WorkGroupConfiguration;
  readonly Description?: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const WorkGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_3),
    State: optionalKey(optionalRestJsonMember(WorkGroupState)),
    Configuration: optionalKey(optionalRestJsonMember(WorkGroupConfiguration)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    IdentityCenterApplicationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkGroup" }),
);

export type WorkGroup = {
  readonly Name: typeof Schema_String.Type;
  readonly State?: WorkGroupState;
  readonly Configuration?: WorkGroupConfiguration;
  readonly Description?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly IdentityCenterApplicationArn?: typeof Schema_String.Type;
};

export const UpdateWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WorkGroup: Schema_String.check(schemaPattern_3),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ConfigurationUpdates: optionalKey(
      optionalRestJsonMember(WorkGroupConfigurationUpdates),
    ),
    State: optionalKey(optionalRestJsonMember(WorkGroupState)),
  }),
);

export type UpdateWorkGroupInput = {
  readonly WorkGroup: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ConfigurationUpdates?: WorkGroupConfigurationUpdates;
  readonly State?: WorkGroupState;
};

export const GetQueryResultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UpdateCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ResultSet: optionalKey(optionalRestJsonMember(ResultSet)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
);

export type GetQueryResultsResponseContent = {
  readonly UpdateCount?: typeof Schema_Number.Type;
  readonly ResultSet?: ResultSet;
  readonly NextToken?: typeof Schema_String.Type;
};

export const GetWorkGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WorkGroup: optionalKey(optionalRestJsonMember(WorkGroup)),
    }),
);

export type GetWorkGroupResponseContent = {
  readonly WorkGroup?: WorkGroup;
};
