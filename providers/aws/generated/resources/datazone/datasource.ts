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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(?![0-9_])\\w+$|^_\\w*[a-zA-Z0-9]\\w*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!\\.)[\\w\\.]*\\w$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:iam::\\d{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)*\\/[a-zA-Z0-9+=,.@_-]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:secretsmanager:[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]:\\d{12}:secret:.*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-z].[a-z0-9\\-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^.{1,64}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:sagemaker:[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]:\\d{12}:[\\w+=,.@-]{1,128}\\/[\\w+=,.@-]{1,256}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "cron\\((\\b[0-5]?[0-9]\\b) (\\b2[0-3]\\b|\\b[0-1]?[0-9]\\b) (.*){1,5} (.*){1,5} (.*){1,5} (.*){1,5}\\)",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const FormName = Schema.String.annotate({
  description: "The name of the metadata form.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^(?![0-9_])\\w+$|^_\\w*[a-zA-Z0-9]\\w*$",
    identifier: "FormName",
  }),
);

const TypeRevision = Schema.String.annotate({
  description: "The revision of the metadata form type.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "TypeRevision",
  }),
);

const FormInput = Schema.Struct({
  FormName: FormName,
  TypeIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the metadata form type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(385),
      resourcePattern_2,
    ),
  ),
  TypeRevision: Schema.optionalKey(TypeRevision),
  Content: Schema.optionalKey(
    Schema.String.annotate({
      description: "The content of the metadata form.",
    }).check(Schema.isMaxCodePoints(75000)),
  ),
}).annotate({
  description: "The details of a metadata form.",
  identifier: "FormInput",
});

const EnableSetting = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "Specifies whether the data source is enabled.",
  identifier: "EnableSetting",
});

const DataAccessRole = Schema.String.annotate({
  description:
    "The data access role included in the configuration details of the AWS Glue data source.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[^:]*:iam::\\d{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)*\\/[a-zA-Z0-9+=,.@_-]+$",
    identifier: "DataAccessRole",
  }),
);

const FilterExpressionType = Schema.Literals(["INCLUDE", "EXCLUDE"]).annotate({
  description: "The search filter expression type.",
  identifier: "FilterExpressionType",
});

const FilterExpression = Schema.Struct({
  Type: FilterExpressionType,
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({
  description: "The search filter expression.",
  identifier: "FilterExpression",
});

const RelationalFilterConfiguration = Schema.Struct({
  DatabaseName: Schema.String.annotate({
    description:
      "The database name specified in the relational filter configuration for the data source.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  SchemaName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The schema name specified in the relational filter configuration for the data source.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  FilterExpressions: Schema.optionalKey(
    Schema.Array(FilterExpression).annotate({
      description:
        "The filter expressions specified in the relational filter configuration for the data source.",
    }),
  ),
}).annotate({
  description: "The relational filter configuration for the data source.",
  identifier: "RelationalFilterConfiguration",
});

const GlueRunConfigurationInput = Schema.Struct({
  AutoImportDataQualityResult: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to automatically import data quality metrics as part of the data source run.",
    }),
  ),
  CatalogName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The catalog name in the AWS Glue run configuration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  DataAccessRole: Schema.optionalKey(DataAccessRole),
  RelationalFilterConfigurations: Schema.Array(
    RelationalFilterConfiguration,
  ).annotate({
    description:
      "The relational filter configurations included in the configuration details of the AWS Glue data source.",
  }),
}).annotate({ identifier: "GlueRunConfigurationInput" });

const RelationalFilterConfigurations = Schema.Array(
  RelationalFilterConfiguration,
).annotate({
  description:
    "The relational filter configurations included in the configuration details of the Amazon Redshift data source.",
  identifier: "RelationalFilterConfigurations",
});

const RedshiftCredentialConfiguration = Schema.Struct({
  SecretManagerArn: Schema.String.annotate({
    description: "The ARN of a secret manager for an Amazon Redshift cluster.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({
  description: "The ARN of a secret manager for an Amazon Redshift cluster.",
  identifier: "RedshiftCredentialConfiguration",
});

const RedshiftClusterStorage = Schema.Struct({
  ClusterName: Schema.String.annotate({
    description: "The name of an Amazon Redshift cluster.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_5,
  ),
}).annotate({
  description: "The name of an Amazon Redshift cluster.",
  identifier: "RedshiftClusterStorage",
});

const RedshiftServerlessStorage = Schema.Struct({
  WorkgroupName: Schema.String.annotate({
    description: "The name of the Amazon Redshift Serverless workgroup.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_6,
  ),
}).annotate({
  description:
    "The details of the Amazon Redshift Serverless workgroup storage.",
  identifier: "RedshiftServerlessStorage",
});

const RedshiftStorage = Schema.Union(
  [
    Schema.Struct({ RedshiftClusterSource: RedshiftClusterStorage }).annotate({
      title: "RedshiftClusterSource",
      description: "The details of the Amazon Redshift cluster source.",
    }),
    Schema.Struct({
      RedshiftServerlessSource: RedshiftServerlessStorage,
    }).annotate({
      title: "RedshiftServerlessSource",
      description:
        "The details of the Amazon Redshift Serverless workgroup source.",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "The details of the Amazon Redshift storage as part of the configuration of an Amazon Redshift data source run.",
  identifier: "RedshiftStorage",
});

const RedshiftRunConfigurationInput = Schema.Struct({
  DataAccessRole: Schema.optionalKey(DataAccessRole),
  RelationalFilterConfigurations: RelationalFilterConfigurations,
  RedshiftCredentialConfiguration: Schema.optionalKey(
    RedshiftCredentialConfiguration,
  ),
  RedshiftStorage: Schema.optionalKey(RedshiftStorage),
}).annotate({
  description: "The configuration details of the Amazon Redshift data source.",
  identifier: "RedshiftRunConfigurationInput",
});

const TrackingAssets = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.Array(Schema.String.check(resourcePattern_8)).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(500),
  ),
)
  .annotate({ description: "The tracking assets of the Amazon SageMaker run." })
  .check(
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
      identifier: "TrackingAssets",
    }),
  );

const SageMakerRunConfigurationInput = Schema.Struct({
  TrackingAssets: TrackingAssets,
}).annotate({
  description: "The configuration details of the Amazon SageMaker data source.",
  identifier: "SageMakerRunConfigurationInput",
});

const DataSourceConfigurationInput = Schema.Union(
  [
    Schema.Struct({
      GlueRunConfiguration: Schema.optionalKey(GlueRunConfigurationInput),
    }).annotate({ title: "GlueRunConfiguration" }),
    Schema.Struct({
      RedshiftRunConfiguration: Schema.optionalKey(
        RedshiftRunConfigurationInput,
      ),
    }).annotate({ title: "RedshiftRunConfiguration" }),
    Schema.Struct({
      SageMakerRunConfiguration: Schema.optionalKey(
        SageMakerRunConfigurationInput,
      ),
    }).annotate({ title: "SageMakerRunConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Specifies the configuration of the data source. It can be set to either glueRunConfiguration or redshiftRunConfiguration or sageMakerRunConfiguration.",
  identifier: "DataSourceConfigurationInput",
});

const RecommendationConfiguration = Schema.Struct({
  EnableBusinessNameGeneration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether automatic business name generation is to be enabled or not as part of the recommendation configuration.",
    }),
  ),
}).annotate({
  description:
    "The recommendation to be updated as part of the UpdateDataSource action.",
  identifier: "RecommendationConfiguration",
});

const Timezone = Schema.String.annotate({ identifier: "Timezone" });

const ScheduleConfiguration = Schema.Struct({
  Timezone: Schema.optionalKey(Timezone),
  Schedule: Schema.optionalKey(
    Schema.String.annotate({
      description: "The schedule of the data source runs.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_9,
    ),
  ),
}).annotate({
  description: "The schedule of the data source runs.",
  identifier: "ScheduleConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  AssetFormsInput: Schema.optionalKey(
    Schema.Array(FormInput)
      .annotate({
        description:
          "The metadata forms that are to be attached to the assets that this data source works with.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  ConnectionIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of a connection used to fetch relevant parameters from connection during Datasource run",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the data source.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone domain where the data source is created.",
  }).check(resourcePattern_10),
  EnableSetting: Schema.optionalKey(EnableSetting),
  EnvironmentIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the Amazon DataZone environment to which the data source publishes assets.",
    }),
  ),
  Configuration: Schema.optionalKey(DataSourceConfigurationInput),
  Name: Schema.String.annotate({
    description: "The name of the data source.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ProjectIdentifier: Schema.String.annotate({
    description:
      "The identifier of the Amazon DataZone project in which you want to add the data source.",
  }),
  PublishOnImport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the assets that this data source creates in the inventory are to be also automatically published to the catalog.",
    }),
  ),
  Recommendation: Schema.optionalKey(RecommendationConfiguration),
  Schedule: Schema.optionalKey(ScheduleConfiguration),
  Type: Schema.String.annotate({
    description: "The type of the data source.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
});

const DataSourceStatus = Schema.Literals([
  "CREATING",
  "FAILED_CREATION",
  "READY",
  "UPDATING",
  "FAILED_UPDATE",
  "RUNNING",
  "DELETING",
  "FAILED_DELETION",
]).annotate({
  description: "The status of the data source.",
  identifier: "DataSourceStatus",
});

export type AWSDataSourceProps = typeof AWSDataSourcePropsSchema.Type;

export const AWSDataSourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "datasource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ConnectionIdentifier"],
      ["EnvironmentIdentifier"],
      ["DomainIdentifier"],
      ["ProjectIdentifier"],
      ["Type"],
    ],
  },
  primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
});

export const AWSDataSourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataSourceResourceSchema,
);

export type AWSDataSourceOutputs = typeof AWSDataSourceOutputsSchema.Type;

export const AWSDataSourceOutputsSchema = Schema.Struct({
  ConnectionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of a connection used to fetch relevant parameters from connection during Datasource run",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the data source was created.",
      format: "date-time",
    }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon DataZone domain where the data source is created.",
    }).check(resourcePattern_10),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the Amazon DataZone environment to which the data source publishes assets.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the data source.",
    }).check(resourcePattern_11),
  ),
  LastRunAssetCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of assets created by the data source during its last run.",
    }).check(Schema.isFinite()),
  ),
  LastRunAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp that specifies when the data source was last run.",
    }),
  ),
  LastRunStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the last run of this data source.",
    }),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon DataZone project to which the data source is added.",
    }).check(resourcePattern_11),
  ),
  Status: Schema.optionalKey(DataSourceStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when this data source was updated.",
      format: "date-time",
    }),
  ),
});

export type AWSDataSourceRequest = typeof AWSDataSourceRequestSchema.Type;

export const AWSDataSourceRequestSchema = ResourceInputProperties;

/**
 * The AWSDataSourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataSourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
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
   * The ConnectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectionId() {
    return this.readOutput(
      "ConnectionId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.ConnectionId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.EnvironmentId),
    );
  }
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
   * The LastRunAssetCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastRunAssetCount() {
    return this.readOutput(
      "LastRunAssetCount",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.LastRunAssetCount),
    );
  }
  /**
   * The LastRunAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastRunAt() {
    return this.readOutput(
      "LastRunAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.LastRunAt),
    );
  }
  /**
   * The LastRunStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastRunStatus() {
    return this.readOutput(
      "LastRunStatus",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.LastRunStatus),
    );
  }
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDataSourceOutputsSchema.fields.UpdatedAt),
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
