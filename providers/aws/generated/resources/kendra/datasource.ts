// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(https?|ftp|file):\\/\\/([^\\s]*)", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\-0-9a-zA-Z]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\\.)+[a-z]{2,}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s).+@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!(^(https?|ftp|file):\\/\\/))[a-z0-9-]+(\\.service-now\\.com)$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^(https?):\\/\\/([^\\s]*)", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("([^\\s]*)", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("d-[0-9a-fA-F]{10}", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_][a-zA-Z0-9_-]*", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z-]*", "u"),
);

const Name = Schema.String.annotate({
  description: "Name of data source",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Name",
  }),
);

const IndexId = Schema.String.annotate({ description: "ID of Index" }).check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36).annotate({
    expected: "a string with at most 36 code points",
    identifier: "IndexId",
  }),
);

const Type = Schema.Literals([
  "S3",
  "SHAREPOINT",
  "SALESFORCE",
  "ONEDRIVE",
  "SERVICENOW",
  "DATABASE",
  "CUSTOM",
  "CONFLUENCE",
  "GOOGLEDRIVE",
  "WEBCRAWLER",
  "WORKDOCS",
  "TEMPLATE",
]).annotate({ description: "Data source type", identifier: "Type" });

const ResourceInputAlternatives = Schema.Union([
  ResourceReferenceSchema(
    Schema.Struct({
      provider: Schema.Literal("aws"),
      service: Schema.Literal("s3"),
      resource: Schema.Literal("bucket"),
    }),
    {
      value: null,
      outputs: [
        {
          source: ["BucketName"],
          target: [],
        },
      ],
    },
  ).annotate({ expected: "ResourceEntity" }),
]);

const S3BucketName = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(63),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp [a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]",
    identifier: "S3BucketName",
  }),
);

const DataSourceInclusionsExclusionsStrings = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
).check(
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "DataSourceInclusionsExclusionsStrings",
  }),
);

const S3ObjectKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "S3ObjectKey",
  }),
);

const DocumentsMetadataConfiguration = Schema.Struct({
  S3Prefix: Schema.optionalKey(S3ObjectKey),
}).annotate({ identifier: "DocumentsMetadataConfiguration" });

const AccessControlListConfiguration = Schema.Struct({
  KeyPath: Schema.optionalKey(S3ObjectKey),
}).annotate({ identifier: "AccessControlListConfiguration" });

const S3DataSourceConfiguration = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "SHAREPOINT_ONLINE",
  "SHAREPOINT_2013",
  "SHAREPOINT_2016",
]);

const Url = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^(https?|ftp|file):\\/\\/([^\\s]*)",
    identifier: "Url",
  }),
);

const ResourceInputItems = Schema.Array(Url).check(Schema.isMaxLength(100));

const SecretArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1284),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    identifier: "SecretArn",
  }),
);

const DataSourceVpcConfiguration = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
  ).check(Schema.isMaxLength(6)),
  SecurityGroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
  ).check(Schema.isMaxLength(10)),
}).annotate({ identifier: "DataSourceVpcConfiguration" });

const DataSourceFieldName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "DataSourceFieldName",
  }),
);

const DateFieldFormat = Schema.String.check(
  Schema.isMinCodePoints(4),
  Schema.isMaxCodePoints(40).annotate({
    expected: "a string with at most 40 code points",
    identifier: "DateFieldFormat",
  }),
);

const IndexFieldName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(30).annotate({
    expected: "a string with at most 30 code points",
    identifier: "IndexFieldName",
  }),
);

const DataSourceToIndexFieldMapping = Schema.Struct({
  DataSourceFieldName: DataSourceFieldName,
  DateFieldFormat: Schema.optionalKey(DateFieldFormat),
  IndexFieldName: IndexFieldName,
}).annotate({ identifier: "DataSourceToIndexFieldMapping" });

const DataSourceToIndexFieldMappingList = Schema.Array(
  DataSourceToIndexFieldMapping,
).check(
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "DataSourceToIndexFieldMappingList",
  }),
);

const DisableLocalGroups = Schema.Boolean.annotate({
  identifier: "DisableLocalGroups",
});

const ResourceInputAlternatives_2 = Schema.Union([
  ResourceReferenceSchema(
    Schema.Struct({
      provider: Schema.Literal("aws"),
      service: Schema.Literal("s3"),
      resource: Schema.Literal("bucket"),
    }),
    {
      value: null,
      outputs: [
        {
          source: ["BucketName"],
          target: [],
        },
      ],
    },
  ).annotate({ expected: "ResourceEntity" }),
]);

const S3Path = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path" });

const SharePointConfiguration = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration",
});

const SalesforceStandardObjectName = Schema.Literals([
  "ACCOUNT",
  "CAMPAIGN",
  "CASE",
  "CONTACT",
  "CONTRACT",
  "DOCUMENT",
  "GROUP",
  "IDEA",
  "LEAD",
  "OPPORTUNITY",
  "PARTNER",
  "PRICEBOOK",
  "PRODUCT",
  "PROFILE",
  "SOLUTION",
  "TASK",
  "USER",
]).annotate({ identifier: "SalesforceStandardObjectName" });

const SalesforceStandardObjectConfiguration = Schema.Struct({
  Name: SalesforceStandardObjectName,
  DocumentDataFieldName: DataSourceFieldName,
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
}).annotate({ identifier: "SalesforceStandardObjectConfiguration" });

const SalesforceStandardObjectConfigurationList = Schema.Array(
  SalesforceStandardObjectConfiguration,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(17).annotate({
    expected: "a value with a length of at most 17",
    identifier: "SalesforceStandardObjectConfigurationList",
  }),
);

const SalesforceKnowledgeArticleState = Schema.Literals([
  "DRAFT",
  "PUBLISHED",
  "ARCHIVED",
]).annotate({ identifier: "SalesforceKnowledgeArticleState" });

const SalesforceKnowledgeArticleStateList = Schema.Array(
  SalesforceKnowledgeArticleState,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(3).annotate({
    expected: "a value with a length of at most 3",
    identifier: "SalesforceKnowledgeArticleStateList",
  }),
);

const SalesforceStandardKnowledgeArticleTypeConfiguration = Schema.Struct({
  DocumentDataFieldName: DataSourceFieldName,
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
}).annotate({
  identifier: "SalesforceStandardKnowledgeArticleTypeConfiguration",
});

const SalesforceCustomKnowledgeArticleTypeName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "SalesforceCustomKnowledgeArticleTypeName",
  }),
);

const SalesforceCustomKnowledgeArticleTypeConfiguration = Schema.Struct({
  Name: SalesforceCustomKnowledgeArticleTypeName,
  DocumentDataFieldName: DataSourceFieldName,
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
}).annotate({
  identifier: "SalesforceCustomKnowledgeArticleTypeConfiguration",
});

const SalesforceCustomKnowledgeArticleTypeConfigurationList = Schema.Array(
  SalesforceCustomKnowledgeArticleTypeConfiguration,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "SalesforceCustomKnowledgeArticleTypeConfigurationList",
  }),
);

const SalesforceKnowledgeArticleConfiguration = Schema.Struct({
  IncludedStates: SalesforceKnowledgeArticleStateList,
  StandardKnowledgeArticleTypeConfiguration: Schema.optionalKey(
    SalesforceStandardKnowledgeArticleTypeConfiguration,
  ),
  CustomKnowledgeArticleTypeConfigurations: Schema.optionalKey(
    SalesforceCustomKnowledgeArticleTypeConfigurationList,
  ),
}).annotate({ identifier: "SalesforceKnowledgeArticleConfiguration" });

const SalesforceChatterFeedIncludeFilterType = Schema.Literals([
  "ACTIVE_USER",
  "STANDARD_USER",
]).annotate({ identifier: "SalesforceChatterFeedIncludeFilterType" });

const SalesforceChatterFeedIncludeFilterTypes = Schema.Array(
  SalesforceChatterFeedIncludeFilterType,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(2).annotate({
    expected: "a value with a length of at most 2",
    identifier: "SalesforceChatterFeedIncludeFilterTypes",
  }),
);

const SalesforceChatterFeedConfiguration = Schema.Struct({
  DocumentDataFieldName: DataSourceFieldName,
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  IncludeFilterTypes: Schema.optionalKey(
    SalesforceChatterFeedIncludeFilterTypes,
  ),
}).annotate({ identifier: "SalesforceChatterFeedConfiguration" });

const SalesforceStandardObjectAttachmentConfiguration = Schema.Struct({
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
}).annotate({ identifier: "SalesforceStandardObjectAttachmentConfiguration" });

const SalesforceConfiguration = Schema.Struct({
  ServerUrl: Url,
  SecretArn: SecretArn,
  StandardObjectConfigurations: Schema.optionalKey(
    SalesforceStandardObjectConfigurationList,
  ),
  KnowledgeArticleConfiguration: Schema.optionalKey(
    SalesforceKnowledgeArticleConfiguration,
  ),
  ChatterFeedConfiguration: Schema.optionalKey(
    SalesforceChatterFeedConfiguration,
  ),
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  StandardObjectAttachmentConfiguration: Schema.optionalKey(
    SalesforceStandardObjectAttachmentConfiguration,
  ),
  IncludeAttachmentFilePatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  ExcludeAttachmentFilePatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
}).annotate({ identifier: "SalesforceConfiguration" });

const TenantDomain = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\\.)+[a-z]{2,}$",
    identifier: "TenantDomain",
  }),
);

const OneDriveUser = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^(?!\\s).+@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$",
    identifier: "OneDriveUser",
  }),
);

const OneDriveUserList = Schema.Array(OneDriveUser).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "OneDriveUserList",
  }),
);

const ResourceInputAlternatives_3 = Schema.Union([
  ResourceReferenceSchema(
    Schema.Struct({
      provider: Schema.Literal("aws"),
      service: Schema.Literal("s3"),
      resource: Schema.Literal("bucket"),
    }),
    {
      value: null,
      outputs: [
        {
          source: ["BucketName"],
          target: [],
        },
      ],
    },
  ).annotate({ expected: "ResourceEntity" }),
]);

const S3Path_1 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_1" });

const S3Path_2 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_2" });

const OneDriveUsers = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_1),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_2,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers" });

const OneDriveConfiguration = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration" });

const ServiceNowHostUrl = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^(?!(^(https?|ftp|file):\\/\\/))[a-z0-9-]+(\\.service-now\\.com)$",
    identifier: "ServiceNowHostUrl",
  }),
);

const ServiceNowBuildVersionType = Schema.Literals([
  "LONDON",
  "OTHERS",
]).annotate({ identifier: "ServiceNowBuildVersionType" });

const ServiceNowAuthenticationType = Schema.Literals([
  "HTTP_BASIC",
  "OAUTH2",
]).annotate({ identifier: "ServiceNowAuthenticationType" });

const ServiceNowKnowledgeArticleFilterQuery = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ServiceNowKnowledgeArticleFilterQuery",
  }),
);

const ServiceNowKnowledgeArticleConfiguration = Schema.Struct({
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  IncludeAttachmentFilePatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  ExcludeAttachmentFilePatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  DocumentDataFieldName: DataSourceFieldName,
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  FilterQuery: Schema.optionalKey(ServiceNowKnowledgeArticleFilterQuery),
}).annotate({ identifier: "ServiceNowKnowledgeArticleConfiguration" });

const ServiceNowServiceCatalogConfiguration = Schema.Struct({
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  IncludeAttachmentFilePatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  ExcludeAttachmentFilePatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  DocumentDataFieldName: DataSourceFieldName,
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
}).annotate({ identifier: "ServiceNowServiceCatalogConfiguration" });

const ServiceNowConfiguration = Schema.Struct({
  HostUrl: ServiceNowHostUrl,
  SecretArn: SecretArn,
  ServiceNowBuildVersion: ServiceNowBuildVersionType,
  AuthenticationType: Schema.optionalKey(ServiceNowAuthenticationType),
  KnowledgeArticleConfiguration: Schema.optionalKey(
    ServiceNowKnowledgeArticleConfiguration,
  ),
  ServiceCatalogConfiguration: Schema.optionalKey(
    ServiceNowServiceCatalogConfiguration,
  ),
}).annotate({ identifier: "ServiceNowConfiguration" });

const DatabaseEngineType = Schema.Literals([
  "RDS_AURORA_MYSQL",
  "RDS_AURORA_POSTGRESQL",
  "RDS_MYSQL",
  "RDS_POSTGRESQL",
]).annotate({ identifier: "DatabaseEngineType" });

const DatabaseHost = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(253).annotate({
    expected: "a string with at most 253 code points",
    identifier: "DatabaseHost",
  }),
);

const DatabasePort = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "DatabasePort",
  }),
);

const DatabaseName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "DatabaseName",
  }),
);

const TableName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "TableName",
  }),
);

const ConnectionConfiguration = Schema.Struct({
  DatabaseHost: DatabaseHost,
  DatabasePort: DatabasePort,
  DatabaseName: DatabaseName,
  TableName: TableName,
  SecretArn: SecretArn,
}).annotate({ identifier: "ConnectionConfiguration" });

const ColumnName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "ColumnName",
  }),
);

const ChangeDetectingColumns = Schema.Array(ColumnName).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5).annotate({
    expected: "a value with a length of at most 5",
    identifier: "ChangeDetectingColumns",
  }),
);

const ColumnConfiguration = Schema.Struct({
  DocumentIdColumnName: ColumnName,
  DocumentDataColumnName: ColumnName,
  DocumentTitleColumnName: Schema.optionalKey(ColumnName),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  ChangeDetectingColumns: ChangeDetectingColumns,
}).annotate({ identifier: "ColumnConfiguration" });

const AclConfiguration = Schema.Struct({
  AllowedGroupsColumnName: ColumnName,
}).annotate({ identifier: "AclConfiguration" });

const QueryIdentifiersEnclosingOption = Schema.Literals([
  "DOUBLE_QUOTES",
  "NONE",
]).annotate({ identifier: "QueryIdentifiersEnclosingOption" });

const SqlConfiguration = Schema.Struct({
  QueryIdentifiersEnclosingOption: Schema.optionalKey(
    QueryIdentifiersEnclosingOption,
  ),
}).annotate({ identifier: "SqlConfiguration" });

const DatabaseConfiguration = Schema.Struct({
  DatabaseEngineType: DatabaseEngineType,
  ConnectionConfiguration: ConnectionConfiguration,
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  ColumnConfiguration: ColumnConfiguration,
  AclConfiguration: Schema.optionalKey(AclConfiguration),
  SqlConfiguration: Schema.optionalKey(SqlConfiguration),
}).annotate({ identifier: "DatabaseConfiguration" });

const ConfluenceVersion = Schema.Literals(["CLOUD", "SERVER"]).annotate({
  identifier: "ConfluenceVersion",
});

const ConfluenceSpaceIdentifier = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ConfluenceSpaceIdentifier",
  }),
);

const ConfluenceSpaceList = Schema.Array(ConfluenceSpaceIdentifier).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "ConfluenceSpaceList",
  }),
);

const ConfluenceSpaceFieldName = Schema.Literals([
  "DISPLAY_URL",
  "ITEM_TYPE",
  "SPACE_KEY",
  "URL",
]).annotate({ identifier: "ConfluenceSpaceFieldName" });

const ConfluenceSpaceToIndexFieldMapping = Schema.Struct({
  DataSourceFieldName: ConfluenceSpaceFieldName,
  DateFieldFormat: Schema.optionalKey(DateFieldFormat),
  IndexFieldName: IndexFieldName,
}).annotate({ identifier: "ConfluenceSpaceToIndexFieldMapping" });

const ConfluenceSpaceFieldMappingsList = Schema.Array(
  ConfluenceSpaceToIndexFieldMapping,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(4).annotate({
    expected: "a value with a length of at most 4",
    identifier: "ConfluenceSpaceFieldMappingsList",
  }),
);

const ConfluenceSpaceConfiguration = Schema.Struct({
  CrawlPersonalSpaces: Schema.optionalKey(Schema.Boolean),
  CrawlArchivedSpaces: Schema.optionalKey(Schema.Boolean),
  IncludeSpaces: Schema.optionalKey(ConfluenceSpaceList),
  ExcludeSpaces: Schema.optionalKey(ConfluenceSpaceList),
  SpaceFieldMappings: Schema.optionalKey(ConfluenceSpaceFieldMappingsList),
}).annotate({ identifier: "ConfluenceSpaceConfiguration" });

const ConfluencePageFieldName = Schema.Literals([
  "AUTHOR",
  "CONTENT_STATUS",
  "CREATED_DATE",
  "DISPLAY_URL",
  "ITEM_TYPE",
  "LABELS",
  "MODIFIED_DATE",
  "PARENT_ID",
  "SPACE_KEY",
  "SPACE_NAME",
  "URL",
  "VERSION",
]).annotate({ identifier: "ConfluencePageFieldName" });

const ConfluencePageToIndexFieldMapping = Schema.Struct({
  DataSourceFieldName: ConfluencePageFieldName,
  DateFieldFormat: Schema.optionalKey(DateFieldFormat),
  IndexFieldName: IndexFieldName,
}).annotate({ identifier: "ConfluencePageToIndexFieldMapping" });

const ConfluencePageFieldMappingsList = Schema.Array(
  ConfluencePageToIndexFieldMapping,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(12).annotate({
    expected: "a value with a length of at most 12",
    identifier: "ConfluencePageFieldMappingsList",
  }),
);

const ConfluencePageConfiguration = Schema.Struct({
  PageFieldMappings: Schema.optionalKey(ConfluencePageFieldMappingsList),
}).annotate({ identifier: "ConfluencePageConfiguration" });

const ConfluenceBlogFieldName = Schema.Literals([
  "AUTHOR",
  "DISPLAY_URL",
  "ITEM_TYPE",
  "LABELS",
  "PUBLISH_DATE",
  "SPACE_KEY",
  "SPACE_NAME",
  "URL",
  "VERSION",
]).annotate({ identifier: "ConfluenceBlogFieldName" });

const ConfluenceBlogToIndexFieldMapping = Schema.Struct({
  DataSourceFieldName: ConfluenceBlogFieldName,
  DateFieldFormat: Schema.optionalKey(DateFieldFormat),
  IndexFieldName: IndexFieldName,
}).annotate({ identifier: "ConfluenceBlogToIndexFieldMapping" });

const ConfluenceBlogFieldMappingsList = Schema.Array(
  ConfluenceBlogToIndexFieldMapping,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(9).annotate({
    expected: "a value with a length of at most 9",
    identifier: "ConfluenceBlogFieldMappingsList",
  }),
);

const ConfluenceBlogConfiguration = Schema.Struct({
  BlogFieldMappings: Schema.optionalKey(ConfluenceBlogFieldMappingsList),
}).annotate({ identifier: "ConfluenceBlogConfiguration" });

const ConfluenceAttachmentFieldName = Schema.Literals([
  "AUTHOR",
  "CONTENT_TYPE",
  "CREATED_DATE",
  "DISPLAY_URL",
  "FILE_SIZE",
  "ITEM_TYPE",
  "PARENT_ID",
  "SPACE_KEY",
  "SPACE_NAME",
  "URL",
  "VERSION",
]).annotate({ identifier: "ConfluenceAttachmentFieldName" });

const ConfluenceAttachmentToIndexFieldMapping = Schema.Struct({
  DataSourceFieldName: ConfluenceAttachmentFieldName,
  DateFieldFormat: Schema.optionalKey(DateFieldFormat),
  IndexFieldName: IndexFieldName,
}).annotate({ identifier: "ConfluenceAttachmentToIndexFieldMapping" });

const ConfluenceAttachmentFieldMappingsList = Schema.Array(
  ConfluenceAttachmentToIndexFieldMapping,
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(11).annotate({
    expected: "a value with a length of at most 11",
    identifier: "ConfluenceAttachmentFieldMappingsList",
  }),
);

const ConfluenceAttachmentConfiguration = Schema.Struct({
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  AttachmentFieldMappings: Schema.optionalKey(
    ConfluenceAttachmentFieldMappingsList,
  ),
}).annotate({ identifier: "ConfluenceAttachmentConfiguration" });

const ConfluenceConfiguration = Schema.Struct({
  ServerUrl: Url,
  SecretArn: SecretArn,
  Version: ConfluenceVersion,
  SpaceConfiguration: Schema.optionalKey(ConfluenceSpaceConfiguration),
  PageConfiguration: Schema.optionalKey(ConfluencePageConfiguration),
  BlogConfiguration: Schema.optionalKey(ConfluenceBlogConfiguration),
  AttachmentConfiguration: Schema.optionalKey(
    ConfluenceAttachmentConfiguration,
  ),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
}).annotate({ identifier: "ConfluenceConfiguration" });

const MimeType = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "MimeType",
  }),
);

const ExcludeMimeTypesList = Schema.Array(MimeType).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(30).annotate({
    expected: "a value with a length of at most 30",
    identifier: "ExcludeMimeTypesList",
  }),
);

const UserAccount = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "UserAccount",
  }),
);

const ExcludeUserAccountsList = Schema.Array(UserAccount).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "ExcludeUserAccountsList",
  }),
);

const SharedDriveId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "SharedDriveId",
  }),
);

const ExcludeSharedDrivesList = Schema.Array(SharedDriveId).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "ExcludeSharedDrivesList",
  }),
);

const GoogleDriveConfiguration = Schema.Struct({
  SecretArn: SecretArn,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  ExcludeMimeTypes: Schema.optionalKey(ExcludeMimeTypesList),
  ExcludeUserAccounts: Schema.optionalKey(ExcludeUserAccountsList),
  ExcludeSharedDrives: Schema.optionalKey(ExcludeSharedDrivesList),
}).annotate({ identifier: "GoogleDriveConfiguration" });

const WebCrawlerSeedUrl = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^(https?):\\/\\/([^\\s]*)",
    identifier: "WebCrawlerSeedUrl",
  }),
);

const WebCrawlerSeedUrlList = Schema.Array(WebCrawlerSeedUrl).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(100).annotate({
    expected: "a value with a length of at most 100",
    identifier: "WebCrawlerSeedUrlList",
  }),
);

const WebCrawlerSeedUrlConfiguration = Schema.Struct({
  SeedUrls: WebCrawlerSeedUrlList,
  WebCrawlerMode: Schema.optionalKey(
    Schema.Literals(["HOST_ONLY", "SUBDOMAINS", "EVERYTHING"]),
  ),
}).annotate({ identifier: "WebCrawlerSeedUrlConfiguration" });

const WebCrawlerSiteMap = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^(https?):\\/\\/([^\\s]*)",
    identifier: "WebCrawlerSiteMap",
  }),
);

const WebCrawlerSiteMaps = Schema.Array(WebCrawlerSiteMap).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(3).annotate({
    expected: "a value with a length of at most 3",
    identifier: "WebCrawlerSiteMaps",
  }),
);

const WebCrawlerSiteMapsConfiguration = Schema.Struct({
  SiteMaps: WebCrawlerSiteMaps,
}).annotate({ identifier: "WebCrawlerSiteMapsConfiguration" });

const WebCrawlerUrls = Schema.Struct({
  SeedUrlConfiguration: Schema.optionalKey(WebCrawlerSeedUrlConfiguration),
  SiteMapsConfiguration: Schema.optionalKey(WebCrawlerSiteMapsConfiguration),
}).annotate({ identifier: "WebCrawlerUrls" });

const ProxyConfiguration = Schema.Struct({
  Host: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_9,
  ),
  Port: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Credentials: Schema.optionalKey(SecretArn),
}).annotate({ identifier: "ProxyConfiguration" });

const WebCrawlerBasicAuthentication = Schema.Struct({
  Host: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_9,
  ),
  Port: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Credentials: SecretArn,
}).annotate({ identifier: "WebCrawlerBasicAuthentication" });

const WebCrawlerBasicAuthenticationList = Schema.Array(
  WebCrawlerBasicAuthentication,
).check(
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "WebCrawlerBasicAuthenticationList",
  }),
);

const WebCrawlerAuthenticationConfiguration = Schema.Struct({
  BasicAuthentication: Schema.optionalKey(WebCrawlerBasicAuthenticationList),
}).annotate({ identifier: "WebCrawlerAuthenticationConfiguration" });

const WebCrawlerConfiguration = Schema.Struct({
  Urls: WebCrawlerUrls,
  CrawlDepth: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  MaxLinksPerPage: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  MaxContentSizePerPageInMegaBytes: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(50),
    ),
  ),
  MaxUrlsPerMinuteCrawlRate: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(300),
    ),
  ),
  UrlInclusionPatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  UrlExclusionPatterns: Schema.optionalKey(
    DataSourceInclusionsExclusionsStrings,
  ),
  ProxyConfiguration: Schema.optionalKey(ProxyConfiguration),
  AuthenticationConfiguration: Schema.optionalKey(
    WebCrawlerAuthenticationConfiguration,
  ),
}).annotate({ identifier: "WebCrawlerConfiguration" });

const WorkDocsConfiguration = Schema.Struct({
  OrganizationId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_10,
  ),
  CrawlComments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
}).annotate({ identifier: "WorkDocsConfiguration" });

const ResourceInputProperties = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
);

const TemplateConfiguration = Schema.Struct({
  Template: ResourceInputProperties,
}).annotate({ identifier: "TemplateConfiguration" });

const S3DataSourceConfiguration_1 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_1",
});

const S3Path_3 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_3" });

const SharePointConfiguration_1 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_3),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_1",
});

const S3Path_4 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_4" });

const S3Path_5 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_5" });

const OneDriveUsers_1 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_4),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_5,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_1" });

const OneDriveConfiguration_1 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_1,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_1" });

const S3DataSourceConfiguration_2 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_2",
});

const S3Path_6 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_6" });

const SharePointConfiguration_2 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_6),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_2",
});

const S3Path_7 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_7" });

const S3Path_8 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_8" });

const OneDriveUsers_2 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_7),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_8,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_2" });

const OneDriveConfiguration_2 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_2,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_2" });

const S3DataSourceConfiguration_3 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_3",
});

const S3Path_9 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_9" });

const SharePointConfiguration_3 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_9),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_3",
});

const S3Path_10 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_10" });

const S3Path_11 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_11" });

const OneDriveUsers_3 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_10),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_11,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_3" });

const OneDriveConfiguration_3 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_3,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_3" });

const S3DataSourceConfiguration_4 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_4",
});

const S3Path_12 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_12" });

const SharePointConfiguration_4 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_12),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_4",
});

const S3Path_13 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_13" });

const S3Path_14 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_14" });

const OneDriveUsers_4 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_13),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_14,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_4" });

const OneDriveConfiguration_4 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_4,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_4" });

const S3DataSourceConfiguration_5 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_5",
});

const S3Path_15 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_15" });

const SharePointConfiguration_5 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_15),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_5",
});

const S3Path_16 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_16" });

const S3Path_17 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_17" });

const OneDriveUsers_5 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_16),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_17,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_5" });

const OneDriveConfiguration_5 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_5,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_5" });

const S3DataSourceConfiguration_6 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_6",
});

const S3Path_18 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_18" });

const SharePointConfiguration_6 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_18),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_6",
});

const S3Path_19 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_19" });

const S3Path_20 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_20" });

const OneDriveUsers_6 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_19),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_20,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_6" });

const OneDriveConfiguration_6 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_6,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_6" });

const S3DataSourceConfiguration_7 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_7",
});

const S3Path_21 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_21" });

const SharePointConfiguration_7 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_21),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_7",
});

const S3Path_22 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_22" });

const S3Path_23 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_23" });

const OneDriveUsers_7 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_22),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_23,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_7" });

const OneDriveConfiguration_7 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_7,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_7" });

const S3DataSourceConfiguration_8 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_8",
});

const S3Path_24 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_24" });

const SharePointConfiguration_8 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_24),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_8",
});

const S3Path_25 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_25" });

const S3Path_26 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_26" });

const OneDriveUsers_8 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_25),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_26,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_8" });

const OneDriveConfiguration_8 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_8,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_8" });

const S3DataSourceConfiguration_9 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_9",
});

const S3Path_27 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_27" });

const SharePointConfiguration_9 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_27),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_9",
});

const S3Path_28 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_28" });

const S3Path_29 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_29" });

const OneDriveUsers_9 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_28),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_29,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_9" });

const OneDriveConfiguration_9 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_9,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_9" });

const S3DataSourceConfiguration_10 = Schema.Struct({
  BucketName: Schema.Union([ResourceInputAlternatives, S3BucketName]),
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_10",
});

const S3Path_30 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_2, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_30" });

const SharePointConfiguration_10 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_30),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_10",
});

const S3Path_31 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_31" });

const S3Path_32 = Schema.Struct({
  Bucket: Schema.Union([ResourceInputAlternatives_3, S3BucketName]),
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_32" });

const OneDriveUsers_10 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_31),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_32,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_10" });

const OneDriveConfiguration_10 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_10,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_10" });

const TemplateConfiguration_1 = Schema.Struct({
  Template: ResourceInputProperties,
}).annotate({ identifier: "TemplateConfiguration_1" });

const DataSourceConfiguration = Schema.Union(
  [
    Schema.Struct({
      S3Configuration: S3DataSourceConfiguration,
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_1),
      SharePointConfiguration: SharePointConfiguration_1,
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_1),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_2),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_2),
      SalesforceConfiguration: SalesforceConfiguration,
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_2),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_3),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_3),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: OneDriveConfiguration_3,
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_4),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_4),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_4),
      ServiceNowConfiguration: ServiceNowConfiguration,
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_5),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_5),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_5),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: DatabaseConfiguration,
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_6),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_6),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_6),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: ConfluenceConfiguration,
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_7),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_7),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_7),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: GoogleDriveConfiguration,
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_8),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_8),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_8),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: WebCrawlerConfiguration,
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_9),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_9),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_9),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: WorkDocsConfiguration,
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_10),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_10),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_10),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: TemplateConfiguration_1,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DataSourceConfiguration" });

const Description = Schema.String.annotate({
  description: "Description of data source",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const Schedule = Schema.String.annotate({ description: "Schedule" }).check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Schedule",
  }),
);

const RoleArn = Schema.String.annotate({ description: "Role ARN" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1284),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    identifier: "RoleArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging Kendra resources",
  identifier: "Tag",
});

const TagList = Schema.Array(Tag)
  .annotate({ description: "List of tags" })
  .check(
    Schema.isMaxLength(200).annotate({
      expected: "a value with a length of at most 200",
      identifier: "TagList",
    }),
  );

const DocumentAttributeKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(200),
  resourcePattern_11.annotate({
    expected: "a string matching the RegExp [a-zA-Z0-9_][a-zA-Z0-9_-]*",
    identifier: "DocumentAttributeKey",
  }),
);

const ConditionOperator = Schema.Literals([
  "GreaterThan",
  "GreaterThanOrEquals",
  "LessThan",
  "LessThanOrEquals",
  "Equals",
  "NotEquals",
  "Contains",
  "NotContains",
  "Exists",
  "NotExists",
  "BeginsWith",
]).annotate({ identifier: "ConditionOperator" });

const Long = Schema.Number.annotate({ format: "int64" }).check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Long" }),
);

const Timestamp = Schema.String.annotate({ identifier: "Timestamp" });

const DocumentAttributeValue = Schema.Struct({
  StringValue: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  StringListValue: Schema.optionalKey(Schema.Array(Schema.String)),
  LongValue: Schema.optionalKey(Long),
  DateValue: Schema.optionalKey(Timestamp),
}).annotate({ identifier: "DocumentAttributeValue" });

const DocumentAttributeCondition = Schema.Struct({
  ConditionDocumentAttributeKey: DocumentAttributeKey,
  Operator: ConditionOperator,
  ConditionOnValue: Schema.optionalKey(DocumentAttributeValue),
}).annotate({ identifier: "DocumentAttributeCondition" });

const DocumentAttributeTarget = Schema.Struct({
  TargetDocumentAttributeKey: DocumentAttributeKey,
  TargetDocumentAttributeValueDeletion: Schema.optionalKey(Schema.Boolean),
  TargetDocumentAttributeValue: Schema.optionalKey(DocumentAttributeValue),
}).annotate({ identifier: "DocumentAttributeTarget" });

const InlineCustomDocumentEnrichmentConfiguration = Schema.Struct({
  Condition: Schema.optionalKey(DocumentAttributeCondition),
  Target: Schema.optionalKey(DocumentAttributeTarget),
  DocumentContentDeletion: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "InlineCustomDocumentEnrichmentConfiguration" });

const InlineConfigurations = Schema.Array(
  InlineCustomDocumentEnrichmentConfiguration,
)
  .annotate({
    description: "List of InlineCustomDocumentEnrichmentConfigurations",
  })
  .check(
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "InlineConfigurations",
    }),
  );

const LambdaArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "LambdaArn",
  }),
);

const HookConfiguration = Schema.Struct({
  InvocationCondition: Schema.optionalKey(DocumentAttributeCondition),
  LambdaArn: LambdaArn,
  S3Bucket: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    S3BucketName,
  ]),
}).annotate({ identifier: "HookConfiguration" });

const HookConfiguration_1 = Schema.Struct({
  InvocationCondition: Schema.optionalKey(DocumentAttributeCondition),
  LambdaArn: LambdaArn,
  S3Bucket: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    S3BucketName,
  ]),
}).annotate({ identifier: "HookConfiguration_1" });

const CustomDocumentEnrichmentConfiguration = Schema.Struct({
  InlineConfigurations: Schema.optionalKey(InlineConfigurations),
  PreExtractionHookConfiguration: Schema.optionalKey(HookConfiguration),
  PostExtractionHookConfiguration: Schema.optionalKey(HookConfiguration_1),
  RoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
      RoleArn,
    ]),
  ),
}).annotate({ identifier: "CustomDocumentEnrichmentConfiguration" });

const LanguageCode = Schema.String.annotate({
  description: "The code for a language.",
}).check(
  Schema.isMinCodePoints(2),
  Schema.isMaxCodePoints(10),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp [a-zA-Z-]*",
    identifier: "LanguageCode",
  }),
);

const Id = Schema.String.annotate({ description: "ID of data source" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "Id",
  }),
);

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Arn",
  }),
);

const S3DataSourceConfiguration_11 = Schema.Struct({
  BucketName: S3BucketName,
  InclusionPrefixes: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  DocumentsMetadataConfiguration: Schema.optionalKey(
    DocumentsMetadataConfiguration,
  ),
  AccessControlListConfiguration: Schema.optionalKey(
    AccessControlListConfiguration,
  ),
}).annotate({
  description: "S3 data source configuration",
  identifier: "S3DataSourceConfiguration_11",
});

const S3Path_33 = Schema.Struct({
  Bucket: S3BucketName,
  Key: S3ObjectKey,
}).annotate({ identifier: "S3Path_33" });

const SharePointConfiguration_11 = Schema.Struct({
  SharePointVersion: ResourceInputAlternatives_1,
  Urls: ResourceInputItems,
  SecretArn: SecretArn,
  CrawlAttachments: Schema.optionalKey(Schema.Boolean),
  UseChangeLog: Schema.optionalKey(Schema.Boolean),
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  VpcConfiguration: Schema.optionalKey(DataSourceVpcConfiguration),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DocumentTitleFieldName: Schema.optionalKey(DataSourceFieldName),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
  SslCertificateS3Path: Schema.optionalKey(S3Path_33),
}).annotate({
  description: "SharePoint configuration",
  identifier: "SharePointConfiguration_11",
});

const OneDriveUsers_11 = Schema.Union(
  [
    Schema.Struct({
      OneDriveUserList: OneDriveUserList,
      OneDriveUserS3Path: Schema.optionalKey(S3Path_33),
    }),
    Schema.Struct({
      OneDriveUserList: Schema.optionalKey(OneDriveUserList),
      OneDriveUserS3Path: S3Path_33,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OneDriveUsers_11" });

const OneDriveConfiguration_11 = Schema.Struct({
  TenantDomain: TenantDomain,
  SecretArn: SecretArn,
  OneDriveUsers: OneDriveUsers_11,
  InclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  ExclusionPatterns: Schema.optionalKey(DataSourceInclusionsExclusionsStrings),
  FieldMappings: Schema.optionalKey(DataSourceToIndexFieldMappingList),
  DisableLocalGroups: Schema.optionalKey(DisableLocalGroups),
}).annotate({ identifier: "OneDriveConfiguration_11" });

const TemplateConfiguration_2 = Schema.Struct({
  Template: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
}).annotate({ identifier: "TemplateConfiguration_2" });

const DataSourceConfiguration_1 = Schema.Union(
  [
    Schema.Struct({
      S3Configuration: S3DataSourceConfiguration_11,
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: SharePointConfiguration_11,
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: SalesforceConfiguration,
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: OneDriveConfiguration_11,
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: ServiceNowConfiguration,
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: DatabaseConfiguration,
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: ConfluenceConfiguration,
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: GoogleDriveConfiguration,
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: WebCrawlerConfiguration,
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: WorkDocsConfiguration,
      TemplateConfiguration: Schema.optionalKey(TemplateConfiguration_2),
    }),
    Schema.Struct({
      S3Configuration: Schema.optionalKey(S3DataSourceConfiguration_11),
      SharePointConfiguration: Schema.optionalKey(SharePointConfiguration_11),
      SalesforceConfiguration: Schema.optionalKey(SalesforceConfiguration),
      OneDriveConfiguration: Schema.optionalKey(OneDriveConfiguration_11),
      ServiceNowConfiguration: Schema.optionalKey(ServiceNowConfiguration),
      DatabaseConfiguration: Schema.optionalKey(DatabaseConfiguration),
      ConfluenceConfiguration: Schema.optionalKey(ConfluenceConfiguration),
      GoogleDriveConfiguration: Schema.optionalKey(GoogleDriveConfiguration),
      WebCrawlerConfiguration: Schema.optionalKey(WebCrawlerConfiguration),
      WorkDocsConfiguration: Schema.optionalKey(WorkDocsConfiguration),
      TemplateConfiguration: TemplateConfiguration_2,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DataSourceConfiguration_1" });

const HookConfiguration_2 = Schema.Struct({
  InvocationCondition: Schema.optionalKey(DocumentAttributeCondition),
  LambdaArn: LambdaArn,
  S3Bucket: S3BucketName,
}).annotate({ identifier: "HookConfiguration_2" });

const CustomDocumentEnrichmentConfiguration_1 = Schema.Struct({
  InlineConfigurations: Schema.optionalKey(InlineConfigurations),
  PreExtractionHookConfiguration: Schema.optionalKey(HookConfiguration_2),
  PostExtractionHookConfiguration: Schema.optionalKey(HookConfiguration_2),
  RoleArn: Schema.optionalKey(RoleArn),
}).annotate({ identifier: "CustomDocumentEnrichmentConfiguration_1" });

export type AWSDataSourceProps = typeof AWSDataSourcePropsSchema.Type;

export const AWSDataSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kendra",
  resource: "datasource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Type"], ["IndexId"]],
  },
  primaryIdentifier: ["/properties/Id", "/properties/IndexId"],
});

export const AWSDataSourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Name,
    IndexId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kendra"),
            resource: Schema.Literal("index"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      IndexId,
    ]),
    Type: Type,
    DataSourceConfiguration: Schema.optionalKey(DataSourceConfiguration),
    Description: Schema.optionalKey(Description),
    Schedule: Schema.optionalKey(Schedule),
    RoleArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
        RoleArn,
      ]),
    ),
    Tags: Schema.optionalKey(TagList),
    CustomDocumentEnrichmentConfiguration: Schema.optionalKey(
      CustomDocumentEnrichmentConfiguration,
    ),
    LanguageCode: Schema.optionalKey(LanguageCode),
  }),
  AWSDataSourceResourceSchema,
);

export type AWSDataSourceOutputs = typeof AWSDataSourceOutputsSchema.Type;

export const AWSDataSourceOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(Arn),
  IndexId: IndexId,
});

export type AWSDataSourceRequest = typeof AWSDataSourceRequestSchema.Type;

export const AWSDataSourceRequestSchema = Schema.Struct({
  Name: Name,
  IndexId: IndexId,
  Type: Type,
  DataSourceConfiguration: Schema.optionalKey(DataSourceConfiguration_1),
  Description: Schema.optionalKey(Description),
  Schedule: Schema.optionalKey(Schedule),
  RoleArn: Schema.optionalKey(RoleArn),
  Tags: Schema.optionalKey(TagList),
  CustomDocumentEnrichmentConfiguration: Schema.optionalKey(
    CustomDocumentEnrichmentConfiguration_1,
  ),
  LanguageCode: Schema.optionalKey(LanguageCode),
});

/**
 * The AWSDataSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kendra"),
  resource: Schema.tag("datasource"),
});

/**
 * The AWSDataSourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataSourceResource<
  Props = AWSDataSourceProps,
> extends ResourceDeclaration<
  typeof AWSDataSourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The IndexId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexId() {
    return this.readOutput(
      "IndexId",
      AWSDataSourceOutputsSchema.fields.IndexId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataSourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataSourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataSourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataSourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataSourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataSourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataSourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataSourceResource(fields);
}

/**
 * The AWSDataSource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataSource = Effect.fn("AWSDataSource")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataSourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataSourcePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataSourceResourceTypeSchema,
    {
      propsSchema: AWSDataSourcePropsSchema,
      requestSchema: AWSDataSourceRequestSchema,
      outputsSchema: AWSDataSourceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataSourceResource = createAWSDataSourceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
