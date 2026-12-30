// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "<p>When you create the dataset, Amazon QuickSight adds the dataset to these folders.</p>",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(10));

const Status = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "Status",
});

const RowLevelPermissionFormatVersion = Schema.Literals([
  "VERSION_1",
  "VERSION_2",
]).annotate({ identifier: "RowLevelPermissionFormatVersion" });

const RowLevelPermissionPolicy = Schema.Literals([
  "GRANT_ACCESS",
  "DENY_ACCESS",
]).annotate({ identifier: "RowLevelPermissionPolicy" });

const RowLevelPermissionDataSet = Schema.Struct({
  Status: Schema.optionalKey(Status),
  FormatVersion: Schema.optionalKey(RowLevelPermissionFormatVersion),
  Arn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("quicksight"),
          resource: Schema.Literal("dataset"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.</p>",
    }),
  ]),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The namespace associated with the dataset that contains permissions for RLS.</p>",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  ),
  PermissionPolicy: RowLevelPermissionPolicy,
}).annotate({
  description:
    '<p>Information about a dataset that contains permissions for row-level security (RLS).\n            The permissions dataset maps fields to users or groups. For more information, see\n            <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User\n                Guide</i>.</p>\n         <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is\n            not supported for new RLS datasets.</p>',
  identifier: "RowLevelPermissionDataSet",
});

const IngestionWaitPolicy = Schema.Struct({
  WaitForSpiceIngestion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>Wait for SPICE ingestion to finish to mark dataset creation/update successful. Default (true).\n  Applicable only when DataSetImportMode mode is set to SPICE.</p>",
    }),
  ),
  IngestionWaitTimeInHours: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The maximum time (in hours) to wait for Ingestion to complete. Default timeout is 36 hours.\n Applicable only when DataSetImportMode mode is set to SPICE and WaitForSpiceIngestion is set to true.</p>",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(36),
    ),
  ),
}).annotate({
  description:
    "<p>Wait policy to use when creating/updating dataset. Default is to wait for SPICE ingestion to finish with timeout of 36 hours.</p>",
  identifier: "IngestionWaitPolicy",
});

const ColumnLevelPermissionRule = Schema.Struct({
  ColumnNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "<p>An array of column names.</p>" })
      .check(Schema.isMinLength(1)),
  ),
  Principals: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "<p>An array of Amazon Resource Names (ARNs) for Amazon QuickSight users or groups.</p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
}).annotate({
  description:
    "<p>A rule defined to grant access on one or more restricted columns.\n            Each dataset can have multiple rules.\n            To create a restricted column, you add it to one or more rules.\n            Each rule must contain at least one column and at least one user or group.\n            To be able to see a restricted column, a user or group needs to be added\n            to a rule for that column.</p>",
  identifier: "ColumnLevelPermissionRule",
});

const ResourceInputItems_1 = Schema.Array(ColumnLevelPermissionRule)
  .annotate({
    description:
      '<p>A set of one or more definitions of a <code>\n               <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a>\n            </code>.</p>',
  })
  .check(Schema.isMinLength(1));

const ResourcePermission = Schema.Struct({
  Actions: Schema.Array(Schema.String)
    .annotate({
      description: "<p>The IAM action to grant or revoke permissions on.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(30)),
  Principal: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the principal. This can be one of the\n            following:</p>\n         <ul>\n            <li>\n               <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight\n                    ARN. Use this option only to share resources (templates) across Amazon Web Services accounts.\n                    (This is less common.) </p>\n            </li>\n         </ul>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "<p>Permission for the resource.</p>",
  identifier: "ResourcePermission",
});

const ResourceInputItems_2 = Schema.Array(ResourcePermission)
  .annotate({
    description: "<p>A list of resource permissions on the dataset.</p>",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(64));

const DataSetUseAs = Schema.Literal("RLS_RULES").annotate({
  identifier: "DataSetUseAs",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputItems_3 = Schema.Array(Tag)
  .annotate({
    description:
      "<p>Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.</p>",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(200));

const InputColumnDataType = Schema.Literals([
  "STRING",
  "INTEGER",
  "DECIMAL",
  "DATETIME",
  "BIT",
  "BOOLEAN",
  "JSON",
  "SEMISTRUCT",
]).annotate({ identifier: "InputColumnDataType" });

const ColumnDataSubType = Schema.Literals(["FLOAT", "FIXED"]).annotate({
  identifier: "ColumnDataSubType",
});

const InputColumn = Schema.Struct({
  Type: InputColumnDataType,
  SubType: Schema.optionalKey(ColumnDataSubType),
  Id: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Name: Schema.String.annotate({
    description:
      "<p>The name of this column in the underlying data source.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
}).annotate({
  description:
    "<p>Metadata for a column that is used as the input of a transform operation.</p>",
  identifier: "InputColumn",
});

const TablePathElement = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "TablePathElement" });

const SaaSTable = Schema.Struct({
  DataSourceArn: Schema.String,
  InputColumns: Schema.Array(InputColumn).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2048),
  ),
  TablePath: Schema.Array(TablePathElement).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(32),
  ),
}).annotate({ identifier: "SaaSTable" });

const RelationalTable = Schema.Struct({
  DataSourceArn: Schema.String.annotate({
    description: "<p>The Amazon Resource Name (ARN) for the data source.</p>",
  }),
  InputColumns: Schema.Array(InputColumn)
    .annotate({ description: "<p>The column schema of the table.</p>" })
    .check(Schema.isMinLength(0), Schema.isMaxLength(2048)),
  Schema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The schema name. This name applies to certain relational database engines.</p>",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Catalog: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The catalog associated with a table.</p>",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Name: Schema.String.annotate({
    description: "<p>The name of the relational table.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "<p>A physical table type for relational data sources.</p>",
  identifier: "RelationalTable",
});

const CustomSql = Schema.Struct({
  DataSourceArn: Schema.String.annotate({
    description: "<p>The Amazon Resource Name (ARN) of the data source.</p>",
  }),
  SqlQuery: Schema.String.annotate({
    description: "<p>The SQL query.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(168000)),
  Columns: Schema.Array(InputColumn)
    .annotate({
      description: "<p>The column schema from the SQL query result set.</p>",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(2048)),
  Name: Schema.String.annotate({
    description: "<p>A display name for the SQL query result.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "<p>A physical table type built from the results of the custom SQL query.</p>",
  identifier: "CustomSql",
});

const TextQualifier = Schema.Literals([
  "DOUBLE_QUOTE",
  "SINGLE_QUOTE",
]).annotate({ identifier: "TextQualifier" });

const FileFormat = Schema.Literals([
  "CSV",
  "TSV",
  "CLF",
  "ELF",
  "XLSX",
  "JSON",
]).annotate({ identifier: "FileFormat" });

const UploadSettings = Schema.Struct({
  ContainsHeader: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>Whether the file has a header row, or the files each have a header row.</p>",
    }),
  ),
  TextQualifier: Schema.optionalKey(TextQualifier),
  Format: Schema.optionalKey(FileFormat),
  StartFromRow: Schema.optionalKey(
    Schema.Number.annotate({
      description: "<p>A row number to start reading data from.</p>",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The delimiter between values in the file.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1)),
  ),
}).annotate({
  description:
    "<p>Information about the format for a source file or files.</p>",
  identifier: "UploadSettings",
});

const S3Source = Schema.Struct({
  DataSourceArn: Schema.String.annotate({
    description: "<p>The Amazon Resource Name (ARN) for the data source.</p>",
  }),
  InputColumns: Schema.Array(InputColumn)
    .annotate({
      description:
        "<p>A physical table type for an S3 data source.</p>\n         <note>\n            <p>For files that aren't JSON, only <code>STRING</code> data types are supported in input columns.</p>\n         </note>",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(2048)),
  UploadSettings: Schema.optionalKey(UploadSettings),
}).annotate({
  description: "<p>A physical table type for an S3 data source.</p>",
  identifier: "S3Source",
});

const PhysicalTable = Schema.Struct({
  SaaSTable: Schema.optionalKey(SaaSTable),
  RelationalTable: Schema.optionalKey(RelationalTable),
  CustomSql: Schema.optionalKey(CustomSql),
  S3Source: Schema.optionalKey(S3Source),
}).annotate({
  description:
    "<p>A view of a data source that contains information about the shape of the data in the\n            underlying source. This is a variant type structure. For this structure to be valid,\n            only one of the attributes can be non-null.</p>",
  identifier: "PhysicalTable",
});

const PhysicalTableMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  PhysicalTable,
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(32).annotate({
    expected: "a value with at most 32 entries",
    identifier: "PhysicalTableMap",
  }),
);

const FieldFolder = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The description for a field folder.</p>",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  Columns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "<p>A folder has a list of columns. A column can only be in one folder.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5000)),
  ),
}).annotate({
  description:
    "<p>A FieldFolder element is a folder that contains fields and nested subfolders.</p>",
  identifier: "FieldFolder",
});

const FieldFolderMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  FieldFolder,
).annotate({ identifier: "FieldFolderMap" });

const UploadedDocumentMetadata = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
}).annotate({ identifier: "UploadedDocumentMetadata" });

const InlineCustomInstruction = Schema.Struct({
  InstructionText: Schema.String.check(Schema.isMaxCodePoints(50000)),
  UploadedDocumentMetadata: Schema.optionalKey(UploadedDocumentMetadata),
}).annotate({ identifier: "InlineCustomInstruction" });

const CustomInstruction = Schema.Struct({
  InlineCustomInstruction: Schema.optionalKey(InlineCustomInstruction),
}).annotate({ identifier: "CustomInstruction" });

const DataSetSemanticDescription = Schema.Struct({
  Text: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
}).annotate({ identifier: "DataSetSemanticDescription" });

const DataSetSemanticMetadata = Schema.Struct({
  CustomInstructions: Schema.optionalKey(
    Schema.Array(CustomInstruction).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(2),
    ),
  ),
  Description: Schema.optionalKey(DataSetSemanticDescription),
}).annotate({ identifier: "DataSetSemanticMetadata" });

const GeoSpatialDataRole = Schema.Literals([
  "COUNTRY",
  "STATE",
  "COUNTY",
  "CITY",
  "POSTCODE",
  "LONGITUDE",
  "LATITUDE",
  "POLITICAL1",
  "CENSUS_TRACT",
  "CENSUS_BLOCK_GROUP",
  "CENSUS_BLOCK",
]).annotate({ identifier: "GeoSpatialDataRole" });

const ColumnSemanticType = Schema.Struct({
  GeographicalRole: Schema.optionalKey(GeoSpatialDataRole),
}).annotate({ identifier: "ColumnSemanticType" });

const ColumnDescription = Schema.Struct({
  Text: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The text of a description for a column.</p>",
    }).check(Schema.isMaxCodePoints(500)),
  ),
}).annotate({
  description: "<p>Metadata that contains a description for a column.</p>",
  identifier: "ColumnDescription",
});

const AdditionalNotes = Schema.Struct({
  Text: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(2000))),
}).annotate({ identifier: "AdditionalNotes" });

const ColumnSemanticProperty = Schema.Struct({
  SemanticType: Schema.optionalKey(ColumnSemanticType),
  Description: Schema.optionalKey(ColumnDescription),
  AdditionalNotes: Schema.optionalKey(AdditionalNotes),
}).annotate({ identifier: "ColumnSemanticProperty" });

const SharedColumnSemanticMetadata = Schema.Struct({
  ColumnNames: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  ),
  ColumnProperties: Schema.Array(ColumnSemanticProperty).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(3),
  ),
}).annotate({ identifier: "SharedColumnSemanticMetadata" });

const TableSemanticMetadata = Schema.Struct({
  ColumnMetadata: Schema.optionalKey(
    Schema.Array(SharedColumnSemanticMetadata).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(2000),
    ),
  ),
}).annotate({ identifier: "TableSemanticMetadata" });

const RowLevelPermissionTagRule = Schema.Struct({
  ColumnName: Schema.String.annotate({
    description: "<p>The column name that a tag key is assigned to.</p>",
  }),
  TagKey: Schema.String.annotate({
    description: "<p>The unique key for a tag.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  MatchAllValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A string that you want to use to filter by all the values in a column in the dataset and don’t want to list the values one by one. For example, you can use an asterisk as your match all value.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  TagMultiValueDelimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>A string that you want to use to delimit the values when you pass the values at run time. For example, you can delimit the values with a comma.</p>",
    }).check(Schema.isMaxCodePoints(10)),
  ),
}).annotate({
  description: "<p>A set of rules associated with a tag.</p>",
  identifier: "RowLevelPermissionTagRule",
});

const RowLevelPermissionTagConfiguration = Schema.Struct({
  Status: Schema.optionalKey(Status),
  TagRules: Schema.Array(RowLevelPermissionTagRule)
    .annotate({
      description:
        "<p>A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  TagRuleConfigurations: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
    )
      .annotate({
        description:
          "<p>A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.</p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
}).annotate({
  description:
    "<p>The configuration of tags on a dataset to set row-level security. </p>",
  identifier: "RowLevelPermissionTagConfiguration",
});

const RowLevelPermissionDataSet_1 = Schema.Struct({
  Status: Schema.optionalKey(Status),
  FormatVersion: Schema.optionalKey(RowLevelPermissionFormatVersion),
  Arn: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.</p>",
  }),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The namespace associated with the dataset that contains permissions for RLS.</p>",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_1),
  ),
  PermissionPolicy: RowLevelPermissionPolicy,
}).annotate({
  description:
    '<p>Information about a dataset that contains permissions for row-level security (RLS).\n            The permissions dataset maps fields to users or groups. For more information, see\n            <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User\n                Guide</i>.</p>\n         <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is\n            not supported for new RLS datasets.</p>',
  identifier: "RowLevelPermissionDataSet_1",
});

const RowLevelPermissionConfiguration = Schema.Struct({
  TagConfiguration: Schema.optionalKey(RowLevelPermissionTagConfiguration),
  RowLevelPermissionDataSet: Schema.optionalKey(RowLevelPermissionDataSet_1),
}).annotate({ identifier: "RowLevelPermissionConfiguration" });

const SemanticTable = Schema.Struct({
  SemanticMetadata: Schema.optionalKey(TableSemanticMetadata),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  DestinationTableId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  RowLevelPermissionConfiguration: Schema.optionalKey(
    RowLevelPermissionConfiguration,
  ),
}).annotate({ identifier: "SemanticTable" });

const SemanticTableMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  SemanticTable,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "SemanticTableMap",
  }),
);

const SemanticModelConfiguration = Schema.Struct({
  SemanticMetadata: Schema.optionalKey(
    Schema.Array(DataSetSemanticMetadata).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  TableMap: Schema.optionalKey(SemanticTableMap),
}).annotate({ identifier: "SemanticModelConfiguration" });

const UniqueKey = Schema.Struct({
  ColumnNames: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({ identifier: "UniqueKey" });

const PerformanceConfiguration = Schema.Struct({
  UniqueKeys: Schema.optionalKey(
    Schema.Array(UniqueKey).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
}).annotate({ identifier: "PerformanceConfiguration" });

const LookbackWindowSizeUnit = Schema.Literals([
  "HOUR",
  "DAY",
  "WEEK",
]).annotate({ identifier: "LookbackWindowSizeUnit" });

const LookbackWindow = Schema.Struct({
  ColumnName: Schema.String.annotate({
    description: "<p>The name of the lookback window column.</p>",
  }),
  SizeUnit: LookbackWindowSizeUnit,
  Size: Schema.Number.annotate({
    description: "<p>The lookback window column size.</p>",
  }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
}).annotate({
  description:
    "<p>The lookback window setup of an incremental refresh configuration.</p>",
  identifier: "LookbackWindow",
});

const IncrementalRefresh = Schema.Struct({
  LookbackWindow: LookbackWindow,
}).annotate({
  description: "<p>The incremental refresh configuration for a dataset.</p>",
  identifier: "IncrementalRefresh",
});

const RefreshConfiguration = Schema.Struct({
  IncrementalRefresh: IncrementalRefresh,
}).annotate({
  description: "<p>The refresh configuration of a dataset.</p>",
  identifier: "RefreshConfiguration",
});

const RefreshFailureAlertStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "RefreshFailureAlertStatus" });

const RefreshFailureEmailAlert = Schema.Struct({
  AlertStatus: Schema.optionalKey(RefreshFailureAlertStatus),
}).annotate({ identifier: "RefreshFailureEmailAlert" });

const RefreshFailureConfiguration = Schema.Struct({
  EmailAlert: Schema.optionalKey(RefreshFailureEmailAlert),
}).annotate({ identifier: "RefreshFailureConfiguration" });

const DataSetRefreshProperties = Schema.Struct({
  RefreshConfiguration: Schema.optionalKey(RefreshConfiguration),
  FailureConfiguration: Schema.optionalKey(RefreshFailureConfiguration),
}).annotate({
  description: "<p>The refresh properties of a dataset.</p>",
  identifier: "DataSetRefreshProperties",
});

const GeoSpatialCountryCode = Schema.Literal("US").annotate({
  identifier: "GeoSpatialCountryCode",
});

const GeoSpatialColumnGroup = Schema.Struct({
  Columns: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  )
    .annotate({ description: "<p>Columns in this hierarchy.</p>" })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
  CountryCode: Schema.optionalKey(GeoSpatialCountryCode),
  Name: Schema.String.annotate({
    description: "<p>A display name for the hierarchy.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
}).annotate({
  description: "<p>Geospatial column group that denotes a hierarchy.</p>",
  identifier: "GeoSpatialColumnGroup",
});

const ColumnGroup = Schema.Struct({
  GeoSpatialColumnGroup: Schema.optionalKey(GeoSpatialColumnGroup),
}).annotate({
  description:
    "<p>Groupings of columns that work together in certain Amazon QuickSight features. This is\n            a variant type structure. For this structure to be valid, only one of the attributes can\n            be non-null.</p>",
  identifier: "ColumnGroup",
});

const ResourceInputItems_4 = Schema.Array(ColumnGroup)
  .annotate({
    description:
      "<p>Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.</p>",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(8));

const DataSetImportMode = Schema.Literals(["SPICE", "DIRECT_QUERY"]).annotate({
  identifier: "DataSetImportMode",
});

const DatasetParameterValueType = Schema.Literals([
  "MULTI_VALUED",
  "SINGLE_VALUED",
]).annotate({ identifier: "DatasetParameterValueType" });

const IntegerDatasetParameterDefaultValues = Schema.Struct({
  StaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({
        description:
          "<p>A list of static default values for a given integer parameter.</p>",
        format: "int64",
      }).check(Schema.isInt()),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given integer parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
}).annotate({
  description: "<p>The default values of an integer parameter.</p>",
  identifier: "IntegerDatasetParameterDefaultValues",
});

const IntegerDatasetParameter = Schema.Struct({
  ValueType: DatasetParameterValueType,
  DefaultValues: Schema.optionalKey(IntegerDatasetParameterDefaultValues),
  Id: Schema.String.annotate({
    description:
      "<p>An identifier for the integer parameter created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Name: Schema.String.annotate({
    description:
      "<p>The name of the integer parameter that is created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
}).annotate({
  description: "<p>An integer parameter for a dataset.</p>",
  identifier: "IntegerDatasetParameter",
});

const TimeGranularity = Schema.Literals([
  "YEAR",
  "QUARTER",
  "MONTH",
  "WEEK",
  "DAY",
  "HOUR",
  "MINUTE",
  "SECOND",
  "MILLISECOND",
]).annotate({ identifier: "TimeGranularity" });

const DateTimeDatasetParameterDefaultValues = Schema.Struct({
  StaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "<p>The default value for the date time parameter.</p>",
      }),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given date time parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
}).annotate({
  description: "<p>The default values of a date time parameter.</p>",
  identifier: "DateTimeDatasetParameterDefaultValues",
});

const DateTimeDatasetParameter = Schema.Struct({
  ValueType: DatasetParameterValueType,
  TimeGranularity: Schema.optionalKey(TimeGranularity),
  DefaultValues: Schema.optionalKey(DateTimeDatasetParameterDefaultValues),
  Id: Schema.String.annotate({
    description:
      "<p>An identifier for the parameter that is created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Name: Schema.String.annotate({
    description:
      "<p>The name of the date time parameter that is created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
}).annotate({
  description: "<p>A date time parameter for a dataset.</p>",
  identifier: "DateTimeDatasetParameter",
});

const DecimalDatasetParameterDefaultValues = Schema.Struct({
  StaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({
        description: "<p>The default value for the decimal parameter.</p>",
      }).check(Schema.isFinite()),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given decimal parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
}).annotate({
  description: "<p>The default values of a decimal parameter.</p>",
  identifier: "DecimalDatasetParameterDefaultValues",
});

const DecimalDatasetParameter = Schema.Struct({
  ValueType: DatasetParameterValueType,
  DefaultValues: Schema.optionalKey(DecimalDatasetParameterDefaultValues),
  Id: Schema.String.annotate({
    description:
      "<p>An identifier for the decimal parameter created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Name: Schema.String.annotate({
    description:
      "<p>The name of the decimal parameter that is created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
}).annotate({
  description: "<p>A decimal parameter for a dataset.</p>",
  identifier: "DecimalDatasetParameter",
});

const StringDatasetParameterDefaultValues = Schema.Struct({
  StaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "<p>The default value for the string parameter.</p>",
      }).check(Schema.isMaxCodePoints(512)),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given string parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
}).annotate({
  description: "<p>The default values of a string parameter.</p>",
  identifier: "StringDatasetParameterDefaultValues",
});

const StringDatasetParameter = Schema.Struct({
  ValueType: DatasetParameterValueType,
  DefaultValues: Schema.optionalKey(StringDatasetParameterDefaultValues),
  Id: Schema.String.annotate({
    description:
      "<p>An identifier for the string parameter that is created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Name: Schema.String.annotate({
    description:
      "<p>The name of the string parameter that is created in the dataset.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
}).annotate({
  description: "<p>A string parameter for a dataset.</p>",
  identifier: "StringDatasetParameter",
});

const DatasetParameter = Schema.Struct({
  IntegerDatasetParameter: Schema.optionalKey(IntegerDatasetParameter),
  DateTimeDatasetParameter: Schema.optionalKey(DateTimeDatasetParameter),
  DecimalDatasetParameter: Schema.optionalKey(DecimalDatasetParameter),
  StringDatasetParameter: Schema.optionalKey(StringDatasetParameter),
}).annotate({
  description: "<p>A dataset parameter.</p>",
  identifier: "DatasetParameter",
});

const ResourceInputItems_5 = Schema.Array(DatasetParameter)
  .annotate({
    description: "<p>The parameter declarations of the dataset.</p>",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(32));

const ColumnTag = Schema.Struct({
  ColumnGeographicRole: Schema.optionalKey(GeoSpatialDataRole),
  ColumnDescription: Schema.optionalKey(ColumnDescription),
}).annotate({
  description:
    '<p>A tag for a column in a\n            <code>\n               <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a>\n            </code>\n            structure. This is a\n            variant type structure. For this structure to be valid, only one of the attributes can\n            be non-null.</p>',
  identifier: "ColumnTag",
});

const TagColumnOperation = Schema.Struct({
  ColumnName: Schema.String.annotate({
    description: "<p>The column that this operation acts on.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Tags: Schema.Array(ColumnTag)
    .annotate({
      description:
        "<p>The dataset column tag, currently only used for geospatial type tagging.</p>\n         <note>\n            <p>This is not tags for the Amazon Web Services tagging feature.</p>\n         </note>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
}).annotate({
  description:
    "<p>A transform operation that tags a column with additional information.</p>",
  identifier: "TagColumnOperation",
});

const ColumnTagName = Schema.Literals([
  "COLUMN_GEOGRAPHIC_ROLE",
  "COLUMN_DESCRIPTION",
]).annotate({ identifier: "ColumnTagName" });

const UntagColumnOperation = Schema.Struct({
  ColumnName: Schema.String.annotate({
    description: "<p>The column that this operation acts on.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  TagNames: Schema.Array(ColumnTagName).annotate({
    description: "<p>The column tags to remove from this column.</p>",
  }),
}).annotate({
  description:
    "<p>A transform operation that removes tags associated with a column.</p>",
  identifier: "UntagColumnOperation",
});

const NewDefaultValues = Schema.Struct({
  DecimalStaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({
        description: "<p>The default value for the decimal parameter.</p>",
      }).check(Schema.isFinite()),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given decimal parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
  IntegerStaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.Number.annotate({
        description: "<p>The default value for the integer parameter.</p>",
        format: "int64",
      }).check(Schema.isInt()),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given integer parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
  StringStaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "<p>The default value for the string parameter.</p>",
      }).check(Schema.isMaxCodePoints(512)),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given string parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
  DateTimeStaticValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "<p>The default value for the date time parameter.</p>",
      }),
    )
      .annotate({
        description:
          "<p>A list of static default values for a given date time parameter.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(32)),
  ),
}).annotate({
  description:
    "<p>The configuration that overrides the existing default values for a dataset parameter that is inherited from another dataset.</p>",
  identifier: "NewDefaultValues",
});

const OverrideDatasetParameterOperation = Schema.Struct({
  NewDefaultValues: Schema.optionalKey(NewDefaultValues),
  ParameterName: Schema.String.annotate({
    description:
      "<p>The name of the parameter to be overridden with different values.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_5,
  ),
  NewParameterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The new name for the parameter.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
}).annotate({
  description:
    "<p>A transform operation that overrides the dataset parameter values that are defined in another dataset.</p>",
  identifier: "OverrideDatasetParameterOperation",
});

const DataSetDateFilterValue = Schema.Struct({
  StaticValue: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "DataSetDateFilterValue" });

const DataSetDateRangeFilterCondition = Schema.Struct({
  IncludeMaximum: Schema.optionalKey(Schema.Boolean),
  RangeMinimum: Schema.optionalKey(DataSetDateFilterValue),
  RangeMaximum: Schema.optionalKey(DataSetDateFilterValue),
  IncludeMinimum: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DataSetDateRangeFilterCondition" });

const DataSetDateComparisonFilterOperator = Schema.Literals([
  "BEFORE",
  "BEFORE_OR_EQUALS_TO",
  "AFTER",
  "AFTER_OR_EQUALS_TO",
]).annotate({ identifier: "DataSetDateComparisonFilterOperator" });

const DataSetDateComparisonFilterCondition = Schema.Struct({
  Operator: DataSetDateComparisonFilterOperator,
  Value: Schema.optionalKey(DataSetDateFilterValue),
}).annotate({ identifier: "DataSetDateComparisonFilterCondition" });

const DataSetDateFilterCondition = Schema.Struct({
  ColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  RangeFilterCondition: Schema.optionalKey(DataSetDateRangeFilterCondition),
  ComparisonFilterCondition: Schema.optionalKey(
    DataSetDateComparisonFilterCondition,
  ),
}).annotate({ identifier: "DataSetDateFilterCondition" });

const DataSetStringComparisonFilterOperator = Schema.Literals([
  "EQUALS",
  "DOES_NOT_EQUAL",
  "CONTAINS",
  "DOES_NOT_CONTAIN",
  "STARTS_WITH",
  "ENDS_WITH",
]).annotate({ identifier: "DataSetStringComparisonFilterOperator" });

const DataSetStringFilterValue = Schema.Struct({
  StaticValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512)),
  ),
}).annotate({ identifier: "DataSetStringFilterValue" });

const DataSetStringComparisonFilterCondition = Schema.Struct({
  Operator: DataSetStringComparisonFilterOperator,
  Value: Schema.optionalKey(DataSetStringFilterValue),
}).annotate({ identifier: "DataSetStringComparisonFilterCondition" });

const DataSetStringListFilterOperator = Schema.Literals([
  "INCLUDE",
  "EXCLUDE",
]).annotate({ identifier: "DataSetStringListFilterOperator" });

const DataSetStringListFilterValue = Schema.Struct({
  StaticValues: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(512))).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1000),
    ),
  ),
}).annotate({ identifier: "DataSetStringListFilterValue" });

const DataSetStringListFilterCondition = Schema.Struct({
  Operator: DataSetStringListFilterOperator,
  Values: Schema.optionalKey(DataSetStringListFilterValue),
}).annotate({ identifier: "DataSetStringListFilterCondition" });

const DataSetStringFilterCondition = Schema.Struct({
  ColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  ComparisonFilterCondition: Schema.optionalKey(
    DataSetStringComparisonFilterCondition,
  ),
  ListFilterCondition: Schema.optionalKey(DataSetStringListFilterCondition),
}).annotate({ identifier: "DataSetStringFilterCondition" });

const DataSetNumericFilterValue = Schema.Struct({
  StaticValue: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DataSetNumericFilterValue" });

const DataSetNumericRangeFilterCondition = Schema.Struct({
  IncludeMaximum: Schema.optionalKey(Schema.Boolean),
  RangeMinimum: Schema.optionalKey(DataSetNumericFilterValue),
  RangeMaximum: Schema.optionalKey(DataSetNumericFilterValue),
  IncludeMinimum: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DataSetNumericRangeFilterCondition" });

const DataSetNumericComparisonFilterOperator = Schema.Literals([
  "EQUALS",
  "DOES_NOT_EQUAL",
  "GREATER_THAN",
  "GREATER_THAN_OR_EQUALS_TO",
  "LESS_THAN",
  "LESS_THAN_OR_EQUALS_TO",
]).annotate({ identifier: "DataSetNumericComparisonFilterOperator" });

const DataSetNumericComparisonFilterCondition = Schema.Struct({
  Operator: DataSetNumericComparisonFilterOperator,
  Value: Schema.optionalKey(DataSetNumericFilterValue),
}).annotate({ identifier: "DataSetNumericComparisonFilterCondition" });

const DataSetNumericFilterCondition = Schema.Struct({
  ColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  RangeFilterCondition: Schema.optionalKey(DataSetNumericRangeFilterCondition),
  ComparisonFilterCondition: Schema.optionalKey(
    DataSetNumericComparisonFilterCondition,
  ),
}).annotate({ identifier: "DataSetNumericFilterCondition" });

const FilterOperation = Schema.Struct({
  DateFilterCondition: Schema.optionalKey(DataSetDateFilterCondition),
  StringFilterCondition: Schema.optionalKey(DataSetStringFilterCondition),
  ConditionExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>An expression that must evaluate to a Boolean value. Rows for which the expression\n            evaluates to true are kept in the dataset.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  NumericFilterCondition: Schema.optionalKey(DataSetNumericFilterCondition),
}).annotate({
  description:
    "<p>A transform operation that filters rows based on a condition.</p>",
  identifier: "FilterOperation",
});

const ColumnDataType = Schema.Literals([
  "STRING",
  "INTEGER",
  "DECIMAL",
  "DATETIME",
]).annotate({ identifier: "ColumnDataType" });

const CastColumnTypeOperation = Schema.Struct({
  ColumnName: Schema.String.annotate({
    description: "<p>Column name.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  SubType: Schema.optionalKey(ColumnDataSubType),
  Format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>When casting a column from string to datetime type, you can supply a string in a\n            format supported by Amazon QuickSight to denote the source data format.</p>",
    }).check(Schema.isMaxCodePoints(32)),
  ),
  NewColumnType: ColumnDataType,
}).annotate({
  description:
    "<p>A transform operation that casts a column to a different type.</p>",
  identifier: "CastColumnTypeOperation",
});

const CalculatedColumn = Schema.Struct({
  ColumnId: Schema.String.annotate({
    description:
      "<p>A unique ID to identify a calculated column. During a dataset update, if the column ID\n            of a calculated column matches that of an existing calculated column, Amazon QuickSight\n            preserves the existing calculated column.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ColumnName: Schema.String.annotate({
    description: "<p>Column name.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Expression: Schema.String.annotate({
    description: "<p>An expression that defines the calculated column.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250000)),
}).annotate({
  description: "<p>A calculated column for a dataset.</p>",
  identifier: "CalculatedColumn",
});

const DataSetColumnIdMapping = Schema.Struct({
  SourceColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  TargetColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
}).annotate({ identifier: "DataSetColumnIdMapping" });

const TransformOperationSource = Schema.Struct({
  TransformOperationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  ColumnIdMappings: Schema.optionalKey(
    Schema.Array(DataSetColumnIdMapping).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(2048),
    ),
  ),
}).annotate({ identifier: "TransformOperationSource" });

const CreateColumnsOperation = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Columns: Schema.Array(CalculatedColumn)
    .annotate({ description: "<p>Calculated columns to create.</p>" })
    .check(Schema.isMinLength(0), Schema.isMaxLength(256)),
  Source: Schema.optionalKey(TransformOperationSource),
}).annotate({
  description:
    "<p>A transform operation that creates calculated columns. Columns created in one such\n            operation form a lexical closure.</p>",
  identifier: "CreateColumnsOperation",
});

const RenameColumnOperation = Schema.Struct({
  NewColumnName: Schema.String.annotate({
    description: "<p>The new name for the column.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ColumnName: Schema.String.annotate({
    description: "<p>The name of the column to be renamed.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
}).annotate({
  description: "<p>A transform operation that renames a column.</p>",
  identifier: "RenameColumnOperation",
});

const ProjectOperation = Schema.Struct({
  Alias: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  ProjectedColumns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({ description: "<p>Projected columns.</p>" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(2048)),
  ),
  Source: Schema.optionalKey(TransformOperationSource),
}).annotate({
  description:
    "<p>A transform operation that projects columns. Operations that come after a projection\n            can only refer to projected columns.</p>",
  identifier: "ProjectOperation",
});

const TransformOperation = Schema.Struct({
  TagColumnOperation: Schema.optionalKey(TagColumnOperation),
  UntagColumnOperation: Schema.optionalKey(UntagColumnOperation),
  OverrideDatasetParameterOperation: Schema.optionalKey(
    OverrideDatasetParameterOperation,
  ),
  FilterOperation: Schema.optionalKey(FilterOperation),
  CastColumnTypeOperation: Schema.optionalKey(CastColumnTypeOperation),
  CreateColumnsOperation: Schema.optionalKey(CreateColumnsOperation),
  RenameColumnOperation: Schema.optionalKey(RenameColumnOperation),
  ProjectOperation: Schema.optionalKey(ProjectOperation),
}).annotate({
  description:
    "<p>A data transformation on a logical table. This is a variant type structure. For this\n            structure to be valid, only one of the attributes can be non-null.</p>",
  identifier: "TransformOperation",
});

const JoinType = Schema.Literals(["INNER", "OUTER", "LEFT", "RIGHT"]).annotate({
  identifier: "JoinType",
});

const JoinKeyProperties = Schema.Struct({
  UniqueKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>A value that indicates that a row in a table is uniquely identified by the columns in\n            a join key. This is used by Amazon QuickSight to optimize query performance.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>Properties associated with the columns participating in a join.</p>",
  identifier: "JoinKeyProperties",
});

const JoinInstruction = Schema.Struct({
  OnClause: Schema.String.annotate({
    description:
      "<p>The join instructions provided in the <code>ON</code> clause of a join.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  Type: JoinType,
  LeftJoinKeyProperties: Schema.optionalKey(JoinKeyProperties),
  LeftOperand: Schema.String.annotate({
    description: "<p>The operand on the left side of a join.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  RightOperand: Schema.String.annotate({
    description: "<p>The operand on the right side of a join.</p>",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  RightJoinKeyProperties: Schema.optionalKey(JoinKeyProperties),
}).annotate({
  description: "<p>The instructions associated with a join. </p>",
  identifier: "JoinInstruction",
});

const LogicalTableSource = Schema.Struct({
  PhysicalTableId: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>Physical table ID.</p>" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  JoinInstruction: Schema.optionalKey(JoinInstruction),
  DataSetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The Amazon Resource Number (ARN) of the parent dataset.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>Information about the source of a logical table. This is a variant type structure. For\n            this structure to be valid, only one of the attributes can be non-null.</p>",
  identifier: "LogicalTableSource",
});

const LogicalTable = Schema.Struct({
  Alias: Schema.String.annotate({
    description: "<p>A display name for the logical table.</p>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  DataTransforms: Schema.optionalKey(
    Schema.Array(TransformOperation)
      .annotate({
        description:
          "<p>Transform operations that act on this logical table. For this structure to be valid, only one of the attributes can be non-null. </p>",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(2048)),
  ),
  Source: LogicalTableSource,
}).annotate({
  description:
    "<p>A <i>logical table</i> is a unit that joins and that data\n            transformations operate on. A logical table has a source, which can be either a physical\n            table or result of a join. When a logical table points to a physical table, the logical\n            table acts as a mutable copy of that physical table through transform operations.</p>",
  identifier: "LogicalTable",
});

const LogicalTableMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  LogicalTable,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(256).annotate({
    expected: "a value with at most 256 entries",
    identifier: "LogicalTableMap",
  }),
);

const DataSetUsageConfiguration = Schema.Struct({
  DisableUseAsImportedSource: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.</p>",
    }),
  ),
  DisableUseAsDirectQuerySource: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "<p>An option that controls whether a child dataset of a direct query can use this dataset as a source.</p>",
    }),
  ),
}).annotate({
  description:
    "<p>The usage configuration to apply to child datasets that reference this dataset as a source.</p>",
  identifier: "DataSetUsageConfiguration",
});

const DestinationTableSource = Schema.Struct({
  TransformOperationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
}).annotate({ identifier: "DestinationTableSource" });

const DestinationTable = Schema.Struct({
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Source: DestinationTableSource,
}).annotate({ identifier: "DestinationTable" });

const DestinationTableMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  DestinationTable,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1).annotate({
    expected: "a value with at most 1 entry",
    identifier: "DestinationTableMap",
  }),
);

const RenameColumnsOperation = Schema.Struct({
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  RenameColumnOperations: Schema.Array(RenameColumnOperation).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2048),
  ),
  Source: TransformOperationSource,
}).annotate({ identifier: "RenameColumnsOperation" });

const CastColumnTypesOperation = Schema.Struct({
  CastColumnTypeOperations: Schema.Array(CastColumnTypeOperation).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2048),
  ),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Source: TransformOperationSource,
}).annotate({ identifier: "CastColumnTypesOperation" });

const ImportTableOperationSource = Schema.Struct({
  SourceTableId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  ColumnIdMappings: Schema.optionalKey(
    Schema.Array(DataSetColumnIdMapping).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(2048),
    ),
  ),
}).annotate({ identifier: "ImportTableOperationSource" });

const ImportTableOperation = Schema.Struct({
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Source: ImportTableOperationSource,
}).annotate({ identifier: "ImportTableOperation" });

const ColumnToUnpivot = Schema.Struct({
  ColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  NewValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2047)),
  ),
}).annotate({ identifier: "ColumnToUnpivot" });

const UnpivotOperation = Schema.Struct({
  UnpivotedLabelColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  ColumnsToUnpivot: Schema.Array(ColumnToUnpivot).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(100),
  ),
  UnpivotedLabelColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  UnpivotedValueColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  UnpivotedValueColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  Source: TransformOperationSource,
}).annotate({ identifier: "UnpivotOperation" });

const JoinOperationType = Schema.Literals([
  "INNER",
  "OUTER",
  "LEFT",
  "RIGHT",
]).annotate({ identifier: "JoinOperationType" });

const OutputColumnNameOverride = Schema.Struct({
  OutputColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  SourceColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
}).annotate({ identifier: "OutputColumnNameOverride" });

const JoinOperandProperties = Schema.Struct({
  OutputColumnNameOverrides: Schema.Array(OutputColumnNameOverride).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2048),
  ),
}).annotate({ identifier: "JoinOperandProperties" });

const JoinOperation = Schema.Struct({
  OnClause: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  Type: JoinOperationType,
  RightOperandProperties: Schema.optionalKey(JoinOperandProperties),
  LeftOperandProperties: Schema.optionalKey(JoinOperandProperties),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  LeftOperand: TransformOperationSource,
  RightOperand: TransformOperationSource,
}).annotate({ identifier: "JoinOperation" });

const AppendedColumn = Schema.Struct({
  ColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  NewColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
}).annotate({ identifier: "AppendedColumn" });

const AppendOperation = Schema.Struct({
  AppendedColumns: Schema.Array(AppendedColumn).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2048),
  ),
  SecondSource: Schema.optionalKey(TransformOperationSource),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  FirstSource: Schema.optionalKey(TransformOperationSource),
}).annotate({ identifier: "AppendOperation" });

const FiltersOperation = Schema.Struct({
  FilterOperations: Schema.Array(FilterOperation).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(128),
  ),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Source: TransformOperationSource,
}).annotate({ identifier: "FiltersOperation" });

const DataPrepPercentileAggregationFunction = Schema.Struct({
  InputColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  PercentileValue: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({ identifier: "DataPrepPercentileAggregationFunction" });

const DataPrepSimpleAggregationFunctionType = Schema.Literals([
  "COUNT",
  "DISTINCT_COUNT",
  "SUM",
  "AVERAGE",
  "MEDIAN",
  "MAX",
  "MIN",
  "VARIANCE",
  "STANDARD_DEVIATION",
]).annotate({ identifier: "DataPrepSimpleAggregationFunctionType" });

const DataPrepSimpleAggregationFunction = Schema.Struct({
  FunctionType: DataPrepSimpleAggregationFunctionType,
  InputColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
}).annotate({ identifier: "DataPrepSimpleAggregationFunction" });

const DataPrepListAggregationFunction = Schema.Struct({
  Distinct: Schema.Boolean,
  InputColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  Separator: Schema.String,
}).annotate({ identifier: "DataPrepListAggregationFunction" });

const DataPrepAggregationFunction = Schema.Struct({
  PercentileAggregation: Schema.optionalKey(
    DataPrepPercentileAggregationFunction,
  ),
  SimpleAggregation: Schema.optionalKey(DataPrepSimpleAggregationFunction),
  ListAggregation: Schema.optionalKey(DataPrepListAggregationFunction),
}).annotate({ identifier: "DataPrepAggregationFunction" });

const Aggregation = Schema.Struct({
  AggregationFunction: DataPrepAggregationFunction,
  NewColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  NewColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
}).annotate({ identifier: "Aggregation" });

const AggregateOperation = Schema.Struct({
  GroupByColumnNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(128)),
  ),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Aggregations: Schema.Array(Aggregation).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(128),
  ),
  Source: TransformOperationSource,
}).annotate({ identifier: "AggregateOperation" });

const PivotedLabel = Schema.Struct({
  NewColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  NewColumnId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  LabelName: Schema.String.check(Schema.isMaxCodePoints(2047)),
}).annotate({ identifier: "PivotedLabel" });

const PivotConfiguration = Schema.Struct({
  LabelColumnName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  PivotedLabels: Schema.Array(PivotedLabel).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(100),
  ),
}).annotate({ identifier: "PivotConfiguration" });

const ValueColumnConfiguration = Schema.Struct({
  AggregationFunction: Schema.optionalKey(DataPrepAggregationFunction),
}).annotate({ identifier: "ValueColumnConfiguration" });

const PivotOperation = Schema.Struct({
  PivotConfiguration: PivotConfiguration,
  GroupByColumnNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(128)),
  ),
  Alias: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ValueColumnConfiguration: ValueColumnConfiguration,
  Source: TransformOperationSource,
}).annotate({ identifier: "PivotOperation" });

const TransformStep = Schema.Struct({
  ProjectStep: Schema.optionalKey(ProjectOperation),
  CreateColumnsStep: Schema.optionalKey(CreateColumnsOperation),
  RenameColumnsStep: Schema.optionalKey(RenameColumnsOperation),
  CastColumnTypesStep: Schema.optionalKey(CastColumnTypesOperation),
  ImportTableStep: Schema.optionalKey(ImportTableOperation),
  UnpivotStep: Schema.optionalKey(UnpivotOperation),
  JoinStep: Schema.optionalKey(JoinOperation),
  AppendStep: Schema.optionalKey(AppendOperation),
  FiltersStep: Schema.optionalKey(FiltersOperation),
  AggregateStep: Schema.optionalKey(AggregateOperation),
  PivotStep: Schema.optionalKey(PivotOperation),
}).annotate({ identifier: "TransformStep" });

const TransformStepMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  TransformStep,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(256).annotate({
    expected: "a value with at most 256 entries",
    identifier: "TransformStepMap",
  }),
);

const ParentDataSet = Schema.Struct({
  InputColumns: Schema.Array(InputColumn).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2048),
  ),
  DataSetArn: Schema.String,
}).annotate({ identifier: "ParentDataSet" });

const SourceTable = Schema.Struct({
  PhysicalTableId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  DataSet: Schema.optionalKey(ParentDataSet),
}).annotate({ identifier: "SourceTable" });

const SourceTableMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  SourceTable,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(32).annotate({
    expected: "a value with at most 32 entries",
    identifier: "SourceTableMap",
  }),
);

const DataPrepConfiguration = Schema.Struct({
  DestinationTableMap: DestinationTableMap,
  TransformStepMap: TransformStepMap,
  SourceTableMap: SourceTableMap,
}).annotate({ identifier: "DataPrepConfiguration" });

const OutputColumn = Schema.Struct({
  Type: Schema.optionalKey(ColumnDataType),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>A description for a column.</p>",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  SubType: Schema.optionalKey(ColumnDataSubType),
  Id: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The display name of the column..</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
}).annotate({
  description: "<p>Output column.</p>",
  identifier: "OutputColumn",
});

export type AWSDataSetProps = typeof AWSDataSetPropsSchema.Type;

export const AWSDataSetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AwsAccountId"], ["DataSetId"]],
  },
  primaryIdentifier: ["/properties/AwsAccountId", "/properties/DataSetId"],
});

export const AWSDataSetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FolderArns: Schema.optionalKey(ResourceInputItems),
    RowLevelPermissionDataSet: Schema.optionalKey(RowLevelPermissionDataSet),
    IngestionWaitPolicy: Schema.optionalKey(IngestionWaitPolicy),
    ColumnLevelPermissionRules: Schema.optionalKey(ResourceInputItems_1),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "<p>The display name for the dataset.</p>",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    ),
    Permissions: Schema.optionalKey(ResourceInputItems_2),
    UseAs: Schema.optionalKey(DataSetUseAs),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    PhysicalTableMap: Schema.optionalKey(PhysicalTableMap),
    FieldFolders: Schema.optionalKey(FieldFolderMap),
    SemanticModelConfiguration: Schema.optionalKey(SemanticModelConfiguration),
    DataSetId: Schema.optionalKey(Schema.String),
    PerformanceConfiguration: Schema.optionalKey(PerformanceConfiguration),
    DataSetRefreshProperties: Schema.optionalKey(DataSetRefreshProperties),
    RowLevelPermissionTagConfiguration: Schema.optionalKey(
      RowLevelPermissionTagConfiguration,
    ),
    ColumnGroups: Schema.optionalKey(ResourceInputItems_4),
    ImportMode: Schema.optionalKey(DataSetImportMode),
    DatasetParameters: Schema.optionalKey(ResourceInputItems_5),
    LogicalTableMap: Schema.optionalKey(LogicalTableMap),
    AwsAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(12),
        Schema.isMaxCodePoints(12),
        resourcePattern_6,
      ),
    ),
    DataSetUsageConfiguration: Schema.optionalKey(DataSetUsageConfiguration),
    DataPrepConfiguration: Schema.optionalKey(DataPrepConfiguration),
  }),
  AWSDataSetResourceSchema,
);

export type AWSDataSetOutputs = typeof AWSDataSetOutputsSchema.Type;

export const AWSDataSetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the resource.</p>",
    }),
  ),
  ConsumedSpiceCapacityInBytes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "<p>The amount of SPICE capacity used by this dataset. This is 0 if the dataset isn't\n            imported into SPICE.</p>",
    }).check(Schema.isFinite()),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that this dataset was created.</p>",
      format: "string",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The last time that this dataset was updated.</p>",
      format: "string",
    }),
  ),
  OutputColumns: Schema.optionalKey(
    Schema.Array(OutputColumn).annotate({
      description:
        "<p>The list of columns after all transforms. These columns are available in templates,\n            analyses, and dashboards.</p>",
    }),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_6,
    ),
  ),
  DataSetId: Schema.optionalKey(Schema.String),
});

export type AWSDataSetRequest = typeof AWSDataSetRequestSchema.Type;

export const AWSDataSetRequestSchema = Schema.Struct({
  FolderArns: Schema.optionalKey(ResourceInputItems),
  RowLevelPermissionDataSet: Schema.optionalKey(RowLevelPermissionDataSet_1),
  IngestionWaitPolicy: Schema.optionalKey(IngestionWaitPolicy),
  ColumnLevelPermissionRules: Schema.optionalKey(ResourceInputItems_1),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The display name for the dataset.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Permissions: Schema.optionalKey(ResourceInputItems_2),
  UseAs: Schema.optionalKey(DataSetUseAs),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  PhysicalTableMap: Schema.optionalKey(PhysicalTableMap),
  FieldFolders: Schema.optionalKey(FieldFolderMap),
  SemanticModelConfiguration: Schema.optionalKey(SemanticModelConfiguration),
  DataSetId: Schema.optionalKey(Schema.String),
  PerformanceConfiguration: Schema.optionalKey(PerformanceConfiguration),
  DataSetRefreshProperties: Schema.optionalKey(DataSetRefreshProperties),
  RowLevelPermissionTagConfiguration: Schema.optionalKey(
    RowLevelPermissionTagConfiguration,
  ),
  ColumnGroups: Schema.optionalKey(ResourceInputItems_4),
  ImportMode: Schema.optionalKey(DataSetImportMode),
  DatasetParameters: Schema.optionalKey(ResourceInputItems_5),
  LogicalTableMap: Schema.optionalKey(LogicalTableMap),
  AwsAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_6,
    ),
  ),
  DataSetUsageConfiguration: Schema.optionalKey(DataSetUsageConfiguration),
  DataPrepConfiguration: Schema.optionalKey(DataPrepConfiguration),
});

/**
 * The AWSDataSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("dataset"),
});

/**
 * The AWSDataSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataSetResource<
  Props = AWSDataSetProps,
> extends ResourceDeclaration<typeof AWSDataSetResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataSetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ConsumedSpiceCapacityInBytes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConsumedSpiceCapacityInBytes() {
    return this.readOutput(
      "ConsumedSpiceCapacityInBytes",
      Schema.requiredKey(
        AWSDataSetOutputsSchema.fields.ConsumedSpiceCapacityInBytes,
      ),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSDataSetOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSDataSetOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The OutputColumns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutputColumns() {
    return this.readOutput(
      "OutputColumns",
      Schema.requiredKey(AWSDataSetOutputsSchema.fields.OutputColumns),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSDataSetOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The DataSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSetId() {
    return this.readOutput(
      "DataSetId",
      Schema.requiredKey(AWSDataSetOutputsSchema.fields.DataSetId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataSetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDataSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataSetResource(fields);
}

/**
 * The AWSDataSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataSet = Effect.fn("AWSDataSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataSetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataSetResourceTypeSchema,
    {
      propsSchema: AWSDataSetPropsSchema,
      requestSchema: AWSDataSetRequestSchema,
      outputsSchema: AWSDataSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataSetResource = createAWSDataSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
