// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Schema } from "effect";

export type _String2jtuygt2qhjsf = string;

export const _String2jtuygt2qhjsf = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
      identifier: "_String2jtuygt2qhjsf",
    }),
  );

export type _String2pox0cge86s9p = string;

export const _String2pox0cge86s9p = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "_String2pox0cge86s9p",
  }),
);

export type TagMap = { readonly [x: string]: _String2pox0cge86s9p };

export const TagMap = Schema.Record(Schema.String, _String2pox0cge86s9p)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TagMap",
    }),
  );

export type _String2pv4oabjeovhd = string;

export const _String2pv4oabjeovhd = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws.*:kinesis:.*:\\d{12}:stream\\/\\S+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws.*:kinesis:.*:\\d{12}:stream\\/\\S+$",
      identifier: "_String2pv4oabjeovhd",
    }),
  );

export type _String272srg8yytxsf = string;

export const _String272srg8yytxsf = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(24).annotate({
      expected: "a string with at most 24 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-z0-9]{20}-[a-z0-9]{3}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-z0-9]{20}-[a-z0-9]{3}$",
      identifier: "_String272srg8yytxsf",
    }),
  );

export type _Error2ppvw460fl6gx = { readonly message?: string };

export const _Error2ppvw460fl6gx = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2ppvw460fl6gx" });

export type _Error2nqgr10xmxnao = { readonly message?: string };

export const _Error2nqgr10xmxnao = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2nqgr10xmxnao" });

export type ResourceInUseException = { readonly message?: string };

export const ResourceInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResourceInUseException" });

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResourceNotFoundException" });

export type _String252rogrlh8ma2 = string;

export const _String252rogrlh8ma2 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws[-a-z0-9]*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws[-a-z0-9]*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      identifier: "_String252rogrlh8ma2",
    }),
  );

export type RecordFormatType = "GSR_JSON" | "JSON" | "STRING" | "BYTE_ARRAY";

export const RecordFormatType = Schema.Literals([
  "GSR_JSON",
  "JSON",
  "STRING",
  "BYTE_ARRAY",
]).annotate({ identifier: "RecordFormatType" });

export type _String1z31n8xjc9coy = string;

export const _String1z31n8xjc9coy = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws[-a-z0-9]*:glue:[-a-z0-9]+:\\d{12}:schema\\/[-a-zA-Z0-9_$#.]+\\/[-a-zA-Z0-9_$#.]+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws[-a-z0-9]*:glue:[-a-z0-9]+:\\d{12}:schema\\/[-a-zA-Z0-9_$#.]+\\/[-a-zA-Z0-9_$#.]+$",
      identifier: "_String1z31n8xjc9coy",
    }),
  );

export type RecordConfiguration = {
  readonly RecordFormatType: RecordFormatType;
  readonly GSRSchemaARN?: _String1z31n8xjc9coy;
};

export const RecordConfiguration = Schema.Struct({
  RecordFormatType: RecordFormatType,
  GSRSchemaARN: Schema.optionalKey(_String1z31n8xjc9coy),
}).annotate({ identifier: "RecordConfiguration" });

export type ChannelStreamConfiguration = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly RecordConfiguration: RecordConfiguration;
};

export const ChannelStreamConfiguration = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  RecordConfiguration: RecordConfiguration,
}).annotate({ identifier: "ChannelStreamConfiguration" });

export type _String2dkzs7oj2t77y = string;

export const _String2dkzs7oj2t77y = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^arn:aws[-a-z0-9]*:s3:::[a-z0-9._-]{3,63}$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws[-a-z0-9]*:s3:::[a-z0-9._-]{3,63}$",
      identifier: "_String2dkzs7oj2t77y",
    }),
  );

export type _String2gn16v7p0dnjf = string;

export const _String2gn16v7p0dnjf = Schema.String.check(
  Schema.isMinCodePoints(12).annotate({
    expected: "a string with at least 12 code points",
  }),
)
  .check(
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
      identifier: "_String2gn16v7p0dnjf",
    }),
  );

export type _String2j2pxcwv0f4do = string;

export const _String2j2pxcwv0f4do = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[0-9A-Za-z!\\-_'.*()\\/]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[0-9A-Za-z!\\-_'.*()\\/]+$",
      identifier: "_String2j2pxcwv0f4do",
    }),
  );

export type DeadLetterQueueS3Configuration = {
  readonly BucketARN: _String2dkzs7oj2t77y;
  readonly ExpectedBucketOwner: _String2gn16v7p0dnjf;
  readonly ErrorOutputPrefix?: _String2j2pxcwv0f4do;
};

export const DeadLetterQueueS3Configuration = Schema.Struct({
  BucketARN: _String2dkzs7oj2t77y,
  ExpectedBucketOwner: _String2gn16v7p0dnjf,
  ErrorOutputPrefix: Schema.optionalKey(_String2j2pxcwv0f4do),
}).annotate({ identifier: "DeadLetterQueueS3Configuration" });

export type _String2jvwgz5e1xf8d = string;

export const _String2jvwgz5e1xf8d = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[0-9A-Za-z!\\-_'.*()\\/=:{}]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[0-9A-Za-z!\\-_'.*()\\/=:{}]+$",
      identifier: "_String2jvwgz5e1xf8d",
    }),
  );

export type S3StorageClass = "STANDARD" | "INTELLIGENT_TIERING" | "GLACIER_IR";

export const S3StorageClass = Schema.Literals([
  "STANDARD",
  "INTELLIGENT_TIERING",
  "GLACIER_IR",
]).annotate({ identifier: "S3StorageClass" });

export type S3CompressionType = "NONE" | "GZIP" | "ZSTD";

export const S3CompressionType = Schema.Literals([
  "NONE",
  "GZIP",
  "ZSTD",
]).annotate({ identifier: "S3CompressionType" });

export type S3StorageConfiguration = {
  readonly BucketARN: _String2dkzs7oj2t77y;
  readonly ExpectedBucketOwner: _String2gn16v7p0dnjf;
  readonly OutputKeyTemplate?: _String2jvwgz5e1xf8d;
  readonly StorageClass?: S3StorageClass;
  readonly CompressionType: S3CompressionType;
};

export const S3StorageConfiguration = Schema.Struct({
  BucketARN: _String2dkzs7oj2t77y,
  ExpectedBucketOwner: _String2gn16v7p0dnjf,
  OutputKeyTemplate: Schema.optionalKey(_String2jvwgz5e1xf8d),
  StorageClass: Schema.optionalKey(S3StorageClass),
  CompressionType: S3CompressionType,
}).annotate({ identifier: "S3StorageConfiguration" });

export type S3DestinationConfiguration = {
  readonly DataFreshnessInSeconds?: number;
  readonly DeadLetterQueueS3Configuration?: DeadLetterQueueS3Configuration;
  readonly StorageConfiguration: S3StorageConfiguration;
};

export const S3DestinationConfiguration = Schema.Struct({
  DataFreshnessInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  DeadLetterQueueS3Configuration: Schema.optionalKey(
    DeadLetterQueueS3Configuration,
  ),
  StorageConfiguration: S3StorageConfiguration,
}).annotate({ identifier: "S3DestinationConfiguration" });

export type _String2tggksxfj0c8x = string;

export const _String2tggksxfj0c8x = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws[-a-z0-9]*:s3tables:[-a-z0-9]+:\\d{12}:bucket\\/[a-z0-9_-]{3,63}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws[-a-z0-9]*:s3tables:[-a-z0-9]+:\\d{12}:bucket\\/[a-z0-9_-]{3,63}$",
      identifier: "_String2tggksxfj0c8x",
    }),
  );

export type _String2bz23us1p1n38 = string;

export const _String2bz23us1p1n38 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[0-9a-z_]+$",
      identifier: "_String2bz23us1p1n38",
    }),
  );

export type S3TablesCompressionType = "NONE" | "ZSTD" | "SNAPPY";

export const S3TablesCompressionType = Schema.Literals([
  "NONE",
  "ZSTD",
  "SNAPPY",
]).annotate({ identifier: "S3TablesCompressionType" });

export type PartitionTransform = "TIME_HOUR";

export const PartitionTransform = Schema.Literal("TIME_HOUR").annotate({
  identifier: "PartitionTransform",
});

export type _String2hhpuhl6o871w = string;

export const _String2hhpuhl6o871w = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._]+$", "u")).annotate(
      {
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\._]+$",
        identifier: "_String2hhpuhl6o871w",
      },
    ),
  );

export type PartitionField = {
  readonly Transform: PartitionTransform;
  readonly SourceName: _String2hhpuhl6o871w;
};

export const PartitionField = Schema.Struct({
  Transform: PartitionTransform,
  SourceName: _String2hhpuhl6o871w,
}).annotate({ identifier: "PartitionField" });

export type PartitionSpec = {
  readonly PartitionFields: globalThis.ReadonlyArray<PartitionField>;
};

export const PartitionSpec = Schema.Struct({
  PartitionFields: Schema.Array(PartitionField)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "PartitionSpec" });

export type S3TablesConfiguration = {
  readonly TableBucketARN: _String2tggksxfj0c8x;
  readonly Namespace: _String2bz23us1p1n38;
  readonly TableName: _String2bz23us1p1n38;
  readonly CompressionType: S3TablesCompressionType;
  readonly PartitionSpec?: PartitionSpec;
};

export const S3TablesConfiguration = Schema.Struct({
  TableBucketARN: _String2tggksxfj0c8x,
  Namespace: _String2bz23us1p1n38,
  TableName: _String2bz23us1p1n38,
  CompressionType: S3TablesCompressionType,
  PartitionSpec: Schema.optionalKey(PartitionSpec),
}).annotate({ identifier: "S3TablesConfiguration" });

export type S3TablesDestinationConfiguration = {
  readonly DataFreshnessInSeconds?: number;
  readonly DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration;
  readonly S3TablesConfigurationList: globalThis.ReadonlyArray<S3TablesConfiguration>;
};

export const S3TablesDestinationConfiguration = Schema.Struct({
  DataFreshnessInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
  S3TablesConfigurationList: Schema.Array(S3TablesConfiguration)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
}).annotate({ identifier: "S3TablesDestinationConfiguration" });

export type ChannelEncryptionType = "KMS";

export const ChannelEncryptionType = Schema.Literal("KMS").annotate({
  identifier: "ChannelEncryptionType",
});

export type _String2qo1dm7yw2p9q = string;

export const _String2qo1dm7yw2p9q = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "_String2qo1dm7yw2p9q",
  }),
);

export type ChannelEncryptionConfiguration = {
  readonly EncryptionType: ChannelEncryptionType;
  readonly KeyId: _String2qo1dm7yw2p9q;
};

export const ChannelEncryptionConfiguration = Schema.Struct({
  EncryptionType: ChannelEncryptionType,
  KeyId: _String2qo1dm7yw2p9q,
}).annotate({ identifier: "ChannelEncryptionConfiguration" });

export type _String24o12p94yl78t = string;

export const _String24o12p94yl78t = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      identifier: "_String24o12p94yl78t",
    }),
  );

export type _String29g9qqpr8ddws = string;

export const _String29g9qqpr8ddws = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  )
  .check(
    Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[^:*]*$",
      identifier: "_String29g9qqpr8ddws",
    }),
  );

export type CloudWatchLogs = {
  readonly Enabled: boolean;
  readonly LogGroupName?: _String24o12p94yl78t;
  readonly LogStreamName?: _String29g9qqpr8ddws;
};

export const CloudWatchLogs = Schema.Struct({
  Enabled: Schema.Boolean,
  LogGroupName: Schema.optionalKey(_String24o12p94yl78t),
  LogStreamName: Schema.optionalKey(_String29g9qqpr8ddws),
}).annotate({ identifier: "CloudWatchLogs" });

export type ChannelLoggingConfiguration = {
  readonly CloudWatchLogs: CloudWatchLogs;
};

export const ChannelLoggingConfiguration = Schema.Struct({
  CloudWatchLogs: CloudWatchLogs,
}).annotate({ identifier: "ChannelLoggingConfiguration" });

export type _String2lx0zppcqwns9 = string;

export const _String2lx0zppcqwns9 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws.*:kinesis:.*:\\d{12}:channel\\/\\S+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws.*:kinesis:.*:\\d{12}:channel\\/\\S+$",
      identifier: "_String2lx0zppcqwns9",
    }),
  );

export type _String2929ogn0ivgec = string;

export const _String2929ogn0ivgec = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "_String2929ogn0ivgec",
  }),
);

export type ChannelStatus =
  | "CREATING"
  | "ACTIVE"
  | "UPDATING"
  | "DELETING"
  | "FAILED";

export const ChannelStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETING",
  "FAILED",
]).annotate({ identifier: "ChannelStatus" });

export type ChannelStreamDescription = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamCreationTimestamp: number;
  readonly RecordConfiguration: RecordConfiguration;
};

export const ChannelStreamDescription = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  RecordConfiguration: RecordConfiguration,
}).annotate({ identifier: "ChannelStreamDescription" });

export type S3DestinationDescription = {
  readonly DataFreshnessInSeconds: number;
  readonly DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration;
  readonly StorageConfiguration: S3StorageConfiguration;
};

export const S3DestinationDescription = Schema.Struct({
  DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
  StorageConfiguration: S3StorageConfiguration,
}).annotate({ identifier: "S3DestinationDescription" });

export type S3TablesDestinationDescription = {
  readonly DataFreshnessInSeconds: number;
  readonly DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration;
  readonly S3TablesConfigurationList: globalThis.ReadonlyArray<S3TablesConfiguration>;
};

export const S3TablesDestinationDescription = Schema.Struct({
  DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
  S3TablesConfigurationList: Schema.Array(S3TablesConfiguration)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
}).annotate({ identifier: "S3TablesDestinationDescription" });

export type ChannelDescription = {
  readonly ChannelName: _String2jtuygt2qhjsf;
  readonly ChannelARN: _String2lx0zppcqwns9;
  readonly ChannelId: _String2929ogn0ivgec;
  readonly ChannelStatus: ChannelStatus;
  readonly ChannelStatusReason?: _String2qo1dm7yw2p9q;
  readonly ChannelCreationTimestamp: number;
  readonly ServiceExecutionRoleARN: _String252rogrlh8ma2;
  readonly StreamConfigurationList: globalThis.ReadonlyArray<ChannelStreamDescription>;
  readonly S3DestinationConfiguration?: S3DestinationDescription;
  readonly S3TablesDestinationConfiguration?: S3TablesDestinationDescription;
  readonly EncryptionConfiguration?: ChannelEncryptionConfiguration;
  readonly LoggingConfiguration: ChannelLoggingConfiguration;
};

export const ChannelDescription = Schema.Struct({
  ChannelName: _String2jtuygt2qhjsf,
  ChannelARN: _String2lx0zppcqwns9,
  ChannelId: _String2929ogn0ivgec,
  ChannelStatus: ChannelStatus,
  ChannelStatusReason: Schema.optionalKey(_String2qo1dm7yw2p9q),
  ChannelCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ServiceExecutionRoleARN: _String252rogrlh8ma2,
  StreamConfigurationList: Schema.Array(ChannelStreamDescription)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
  S3DestinationConfiguration: Schema.optionalKey(S3DestinationDescription),
  S3TablesDestinationConfiguration: Schema.optionalKey(
    S3TablesDestinationDescription,
  ),
  EncryptionConfiguration: Schema.optionalKey(ChannelEncryptionConfiguration),
  LoggingConfiguration: ChannelLoggingConfiguration,
}).annotate({ identifier: "ChannelDescription" });

export type KMSAccessDeniedException = { readonly message?: string };

export const KMSAccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KMSAccessDeniedException" });

export type KMSDisabledException = { readonly message?: string };

export const KMSDisabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KMSDisabledException" });

export type KMSInvalidStateException = { readonly message?: string };

export const KMSInvalidStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KMSInvalidStateException" });

export type KMSNotFoundException = { readonly message?: string };

export const KMSNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KMSNotFoundException" });

export type KMSOptInRequired = { readonly message?: string };

export const KMSOptInRequired = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KMSOptInRequired" });

export type KMSThrottlingException = { readonly message?: string };

export const KMSThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KMSThrottlingException" });

export type StreamMode = "PROVISIONED" | "ON_DEMAND";

export const StreamMode = Schema.Literals([
  "PROVISIONED",
  "ON_DEMAND",
]).annotate({ identifier: "StreamMode" });

export type StreamModeDetails = { readonly StreamMode: StreamMode };

export const StreamModeDetails = Schema.Struct({
  StreamMode: StreamMode,
}).annotate({ identifier: "StreamModeDetails" });

export type RecordDistributionStrategy = "AUTO" | "USER_PARTITION_KEY";

export const RecordDistributionStrategy = Schema.Literals([
  "AUTO",
  "USER_PARTITION_KEY",
]).annotate({ identifier: "RecordDistributionStrategy" });

export type _String2kz38l6um6nb3 = string;

export const _String2kz38l6um6nb3 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws.*:kinesis:.*:\\d{12}:.*(stream|channel)\\/\\S+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws.*:kinesis:.*:\\d{12}:.*(stream|channel)\\/\\S+$",
      identifier: "_String2kz38l6um6nb3",
    }),
  );

export type _String2qdd4jrj9t761 = string;

export const _String2qdd4jrj9t761 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  )
  .check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^(arn):aws.*:kinesis:.*:\\d{12}:.*stream\\/[a-zA-Z0-9_.-]+\\/consumer\\/[a-zA-Z0-9_.-]+:[0-9]+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^(arn):aws.*:kinesis:.*:\\d{12}:.*stream\\/[a-zA-Z0-9_.-]+\\/consumer\\/[a-zA-Z0-9_.-]+:[0-9]+$",
      identifier: "_String2qdd4jrj9t761",
    }),
  );

export type MinimumThroughputBillingCommitmentOutputStatus =
  | "ENABLED"
  | "DISABLED"
  | "ENABLED_UNTIL_EARLIEST_ALLOWED_END";

export const MinimumThroughputBillingCommitmentOutputStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "ENABLED_UNTIL_EARLIEST_ALLOWED_END",
]).annotate({ identifier: "MinimumThroughputBillingCommitmentOutputStatus" });

export type MinimumThroughputBillingCommitmentOutput = {
  readonly Status: MinimumThroughputBillingCommitmentOutputStatus;
  readonly StartedAt?: number;
  readonly EndedAt?: number;
  readonly EarliestAllowedEndAt?: number;
};

export const MinimumThroughputBillingCommitmentOutput = Schema.Struct({
  Status: MinimumThroughputBillingCommitmentOutputStatus,
  StartedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EndedAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EarliestAllowedEndAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "MinimumThroughputBillingCommitmentOutput" });

export type StreamStatus = "CREATING" | "DELETING" | "ACTIVE" | "UPDATING";

export const StreamStatus = Schema.Literals([
  "CREATING",
  "DELETING",
  "ACTIVE",
  "UPDATING",
]).annotate({ identifier: "StreamStatus" });

export type _String2crlzuc2jowbv = string;

export const _String2crlzuc2jowbv = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^(0|([1-9]\\d{0,38}))$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^(0|([1-9]\\d{0,38}))$",
    identifier: "_String2crlzuc2jowbv",
  }),
);

export type HashKeyRange = {
  readonly StartingHashKey: _String2crlzuc2jowbv;
  readonly EndingHashKey: _String2crlzuc2jowbv;
};

export const HashKeyRange = Schema.Struct({
  StartingHashKey: _String2crlzuc2jowbv,
  EndingHashKey: _String2crlzuc2jowbv,
}).annotate({ identifier: "HashKeyRange" });

export type _String214njuk4txqyv = string;

export const _String214njuk4txqyv = Schema.String.check(
  Schema.isPattern(
    new globalThis.RegExp("^(0|([1-9]\\d{0,128}))$", "u"),
  ).annotate({
    expected: "a string matching the RegExp ^(0|([1-9]\\d{0,128}))$",
    identifier: "_String214njuk4txqyv",
  }),
);

export type SequenceNumberRange = {
  readonly StartingSequenceNumber: _String214njuk4txqyv;
  readonly EndingSequenceNumber?: _String214njuk4txqyv;
};

export const SequenceNumberRange = Schema.Struct({
  StartingSequenceNumber: _String214njuk4txqyv,
  EndingSequenceNumber: Schema.optionalKey(_String214njuk4txqyv),
}).annotate({ identifier: "SequenceNumberRange" });

export type Shard = {
  readonly ShardId: _String2jtuygt2qhjsf;
  readonly ParentShardId?: _String2jtuygt2qhjsf;
  readonly AdjacentParentShardId?: _String2jtuygt2qhjsf;
  readonly HashKeyRange: HashKeyRange;
  readonly SequenceNumberRange: SequenceNumberRange;
};

export const Shard = Schema.Struct({
  ShardId: _String2jtuygt2qhjsf,
  ParentShardId: Schema.optionalKey(_String2jtuygt2qhjsf),
  AdjacentParentShardId: Schema.optionalKey(_String2jtuygt2qhjsf),
  HashKeyRange: HashKeyRange,
  SequenceNumberRange: SequenceNumberRange,
}).annotate({ identifier: "Shard" });

export type MetricsName =
  | "IncomingBytes"
  | "IncomingRecords"
  | "OutgoingBytes"
  | "OutgoingRecords"
  | "WriteProvisionedThroughputExceeded"
  | "ReadProvisionedThroughputExceeded"
  | "IteratorAgeMilliseconds"
  | "ALL";

export const MetricsName = Schema.Literals([
  "IncomingBytes",
  "IncomingRecords",
  "OutgoingBytes",
  "OutgoingRecords",
  "WriteProvisionedThroughputExceeded",
  "ReadProvisionedThroughputExceeded",
  "IteratorAgeMilliseconds",
  "ALL",
]).annotate({ identifier: "MetricsName" });

export type EnhancedMetrics = {
  readonly ShardLevelMetrics?: globalThis.ReadonlyArray<MetricsName>;
};

export const EnhancedMetrics = Schema.Struct({
  ShardLevelMetrics: Schema.optionalKey(
    Schema.Array(MetricsName)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
  ),
}).annotate({ identifier: "EnhancedMetrics" });

export type EncryptionType = "NONE" | "KMS";

export const EncryptionType = Schema.Literals(["NONE", "KMS"]).annotate({
  identifier: "EncryptionType",
});

export type StreamDescription = {
  readonly StreamName: _String2jtuygt2qhjsf;
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamStatus: StreamStatus;
  readonly StreamModeDetails?: StreamModeDetails;
  readonly Shards: globalThis.ReadonlyArray<Shard>;
  readonly HasMoreShards: boolean;
  readonly RetentionPeriodHours: number;
  readonly StreamCreationTimestamp: number;
  readonly EnhancedMonitoring: globalThis.ReadonlyArray<EnhancedMetrics>;
  readonly EncryptionType?: EncryptionType;
  readonly KeyId?: _String2qo1dm7yw2p9q;
};

export const StreamDescription = Schema.Struct({
  StreamName: _String2jtuygt2qhjsf,
  StreamARN: _String2pv4oabjeovhd,
  StreamStatus: StreamStatus,
  StreamModeDetails: Schema.optionalKey(StreamModeDetails),
  Shards: Schema.Array(Shard),
  HasMoreShards: Schema.Boolean,
  RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EnhancedMonitoring: Schema.Array(EnhancedMetrics),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KeyId: Schema.optionalKey(_String2qo1dm7yw2p9q),
}).annotate({ identifier: "StreamDescription" });

export type ConsumerStatus = "CREATING" | "DELETING" | "ACTIVE";

export const ConsumerStatus = Schema.Literals([
  "CREATING",
  "DELETING",
  "ACTIVE",
]).annotate({ identifier: "ConsumerStatus" });

export type ConsumerDescription = {
  readonly ConsumerName: _String2jtuygt2qhjsf;
  readonly ConsumerARN: _String2qdd4jrj9t761;
  readonly ConsumerStatus: ConsumerStatus;
  readonly ConsumerCreationTimestamp: number;
  readonly StreamARN: _String2pv4oabjeovhd;
};

export const ConsumerDescription = Schema.Struct({
  ConsumerName: _String2jtuygt2qhjsf,
  ConsumerARN: _String2qdd4jrj9t761,
  ConsumerStatus: ConsumerStatus,
  ConsumerCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  StreamARN: _String2pv4oabjeovhd,
}).annotate({ identifier: "ConsumerDescription" });

export type WarmThroughputObject = {
  readonly TargetMiBps?: number;
  readonly CurrentMiBps?: number;
};

export const WarmThroughputObject = Schema.Struct({
  TargetMiBps: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  CurrentMiBps: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "WarmThroughputObject" });

export type StreamDescriptionSummary = {
  readonly StreamName: _String2jtuygt2qhjsf;
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly StreamStatus: StreamStatus;
  readonly StreamModeDetails?: StreamModeDetails;
  readonly RetentionPeriodHours: number;
  readonly StreamCreationTimestamp: number;
  readonly EnhancedMonitoring: globalThis.ReadonlyArray<EnhancedMetrics>;
  readonly EncryptionType?: EncryptionType;
  readonly KeyId?: _String2qo1dm7yw2p9q;
  readonly OpenShardCount: number;
  readonly ConsumerCount?: number;
  readonly WarmThroughput?: WarmThroughputObject;
  readonly MaxRecordSizeInKiB?: number;
  readonly ChannelCount?: number;
  readonly RecordDistributionStrategy?: RecordDistributionStrategy;
};

export const StreamDescriptionSummary = Schema.Struct({
  StreamName: _String2jtuygt2qhjsf,
  StreamARN: _String2pv4oabjeovhd,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  StreamStatus: StreamStatus,
  StreamModeDetails: Schema.optionalKey(StreamModeDetails),
  RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EnhancedMonitoring: Schema.Array(EnhancedMetrics),
  EncryptionType: Schema.optionalKey(EncryptionType),
  KeyId: Schema.optionalKey(_String2qo1dm7yw2p9q),
  OpenShardCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
  ConsumerCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
  ),
  WarmThroughput: Schema.optionalKey(WarmThroughputObject),
  MaxRecordSizeInKiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10240).annotate({
          expected: "a value less than or equal to 10240",
        }),
      ),
  ),
  ChannelCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
  ),
  RecordDistributionStrategy: Schema.optionalKey(RecordDistributionStrategy),
}).annotate({ identifier: "StreamDescriptionSummary" });

export type _String20qavqenj0cma = string;

export const _String20qavqenj0cma = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "_String20qavqenj0cma",
  }),
);

export type _String2t06w187udgn9 = string;

export const _String2t06w187udgn9 = Schema.String.annotate({
  contentEncoding: "byte",
})
  .check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
  .check(
    Schema.isMaxCodePoints(10485760).annotate({
      expected: "a string with at most 10485760 code points",
      identifier: "_String2t06w187udgn9",
    }),
  );

export type _String2kf2le5wn1rwd = string;

export const _String2kf2le5wn1rwd = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "_String2kf2le5wn1rwd",
  }),
);

export type Record = {
  readonly SequenceNumber: _String214njuk4txqyv;
  readonly ApproximateArrivalTimestamp?: number;
  readonly Data: _String2t06w187udgn9;
  readonly PartitionKey?: _String2kf2le5wn1rwd;
  readonly EncryptionType?: EncryptionType;
};

export const Record = Schema.Struct({
  SequenceNumber: _String214njuk4txqyv,
  ApproximateArrivalTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Data: _String2t06w187udgn9,
  PartitionKey: Schema.optionalKey(_String2kf2le5wn1rwd),
  EncryptionType: Schema.optionalKey(EncryptionType),
}).annotate({ identifier: "Record" });

export type ChildShard = {
  readonly ShardId: _String2jtuygt2qhjsf;
  readonly ParentShards: globalThis.ReadonlyArray<_String2jtuygt2qhjsf>;
  readonly HashKeyRange: HashKeyRange;
};

export const ChildShard = Schema.Struct({
  ShardId: _String2jtuygt2qhjsf,
  ParentShards: Schema.Array(_String2jtuygt2qhjsf),
  HashKeyRange: HashKeyRange,
}).annotate({ identifier: "ChildShard" });

export type InternalFailureException = { readonly message?: string };

export const InternalFailureException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InternalFailureException" });

export type ShardIteratorType =
  | "AT_SEQUENCE_NUMBER"
  | "AFTER_SEQUENCE_NUMBER"
  | "TRIM_HORIZON"
  | "LATEST"
  | "AT_TIMESTAMP";

export const ShardIteratorType = Schema.Literals([
  "AT_SEQUENCE_NUMBER",
  "AFTER_SEQUENCE_NUMBER",
  "TRIM_HORIZON",
  "LATEST",
  "AT_TIMESTAMP",
]).annotate({ identifier: "ShardIteratorType" });

export type StreamFilter = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamCreationTimestamp?: number;
};

export const StreamFilter = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  StreamCreationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "StreamFilter" });

export type _String2d8emw4blkrvu = string;

export const _String2d8emw4blkrvu = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(1048576).annotate({
    expected: "a string with at most 1048576 code points",
    identifier: "_String2d8emw4blkrvu",
  }),
);

export type ChannelDestinationType = "S3" | "S3_TABLES";

export const ChannelDestinationType = Schema.Literals([
  "S3",
  "S3_TABLES",
]).annotate({ identifier: "ChannelDestinationType" });

export type ChannelStreamIdentifier = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamCreationTimestamp: number;
};

export const ChannelStreamIdentifier = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ChannelStreamIdentifier" });

export type ChannelSummary = {
  readonly ChannelName: _String2jtuygt2qhjsf;
  readonly ChannelARN: _String2lx0zppcqwns9;
  readonly ChannelId: _String2929ogn0ivgec;
  readonly ChannelStatus: ChannelStatus;
  readonly ChannelStatusReason?: _String2qo1dm7yw2p9q;
  readonly ChannelCreationTimestamp: number;
  readonly ChannelDestinationType: ChannelDestinationType;
  readonly Streams: globalThis.ReadonlyArray<ChannelStreamIdentifier>;
};

export const ChannelSummary = Schema.Struct({
  ChannelName: _String2jtuygt2qhjsf,
  ChannelARN: _String2lx0zppcqwns9,
  ChannelId: _String2929ogn0ivgec,
  ChannelStatus: ChannelStatus,
  ChannelStatusReason: Schema.optionalKey(_String2qo1dm7yw2p9q),
  ChannelCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ChannelDestinationType: ChannelDestinationType,
  Streams: Schema.Array(ChannelStreamIdentifier)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
}).annotate({ identifier: "ChannelSummary" });

export type ShardFilterType =
  | "AFTER_SHARD_ID"
  | "AT_TRIM_HORIZON"
  | "FROM_TRIM_HORIZON"
  | "AT_LATEST"
  | "AT_TIMESTAMP"
  | "FROM_TIMESTAMP";

export const ShardFilterType = Schema.Literals([
  "AFTER_SHARD_ID",
  "AT_TRIM_HORIZON",
  "FROM_TRIM_HORIZON",
  "AT_LATEST",
  "AT_TIMESTAMP",
  "FROM_TIMESTAMP",
]).annotate({ identifier: "ShardFilterType" });

export type ShardFilter = {
  readonly Type: ShardFilterType;
  readonly ShardId?: _String2jtuygt2qhjsf;
  readonly Timestamp?: number;
};

export const ShardFilter = Schema.Struct({
  Type: ShardFilterType,
  ShardId: Schema.optionalKey(_String2jtuygt2qhjsf),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ShardFilter" });

export type Consumer = {
  readonly ConsumerName: _String2jtuygt2qhjsf;
  readonly ConsumerARN: _String2qdd4jrj9t761;
  readonly ConsumerStatus: ConsumerStatus;
  readonly ConsumerCreationTimestamp: number;
};

export const Consumer = Schema.Struct({
  ConsumerName: _String2jtuygt2qhjsf,
  ConsumerARN: _String2qdd4jrj9t761,
  ConsumerStatus: ConsumerStatus,
  ConsumerCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "Consumer" });

export type StreamSummary = {
  readonly StreamName: _String2jtuygt2qhjsf;
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamStatus: StreamStatus;
  readonly StreamModeDetails?: StreamModeDetails;
  readonly StreamCreationTimestamp?: number;
};

export const StreamSummary = Schema.Struct({
  StreamName: _String2jtuygt2qhjsf,
  StreamARN: _String2pv4oabjeovhd,
  StreamStatus: StreamStatus,
  StreamModeDetails: Schema.optionalKey(StreamModeDetails),
  StreamCreationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "StreamSummary" });

export type _String2b51q9tud948o = string;

export const _String2b51q9tud948o = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "_String2b51q9tud948o",
  }),
);

export type Tag = {
  readonly Key: _String2b51q9tud948o;
  readonly Value?: _String2pox0cge86s9p;
};

export const Tag = Schema.Struct({
  Key: _String2b51q9tud948o,
  Value: Schema.optionalKey(_String2pox0cge86s9p),
}).annotate({ identifier: "Tag" });

export type PutRecordsRequestEntry = {
  readonly Data: _String2t06w187udgn9;
  readonly ExplicitHashKey?: _String2crlzuc2jowbv;
  readonly PartitionKey?: _String2kf2le5wn1rwd;
};

export const PutRecordsRequestEntry = Schema.Struct({
  Data: _String2t06w187udgn9,
  ExplicitHashKey: Schema.optionalKey(_String2crlzuc2jowbv),
  PartitionKey: Schema.optionalKey(_String2kf2le5wn1rwd),
}).annotate({ identifier: "PutRecordsRequestEntry" });

export type PutRecordsResultEntry = {
  readonly SequenceNumber?: _String214njuk4txqyv;
  readonly ShardId?: _String2jtuygt2qhjsf;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutRecordsResultEntry = Schema.Struct({
  SequenceNumber: Schema.optionalKey(_String214njuk4txqyv),
  ShardId: Schema.optionalKey(_String2jtuygt2qhjsf),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutRecordsResultEntry" });

export type StartingPosition = {
  readonly Type: ShardIteratorType;
  readonly SequenceNumber?: _String214njuk4txqyv;
  readonly Timestamp?: number;
};

export const StartingPosition = Schema.Struct({
  Type: ShardIteratorType,
  SequenceNumber: Schema.optionalKey(_String214njuk4txqyv),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "StartingPosition" });

export type MinimumThroughputBillingCommitmentInputStatus =
  | "ENABLED"
  | "DISABLED";

export const MinimumThroughputBillingCommitmentInputStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "MinimumThroughputBillingCommitmentInputStatus" });

export type MinimumThroughputBillingCommitmentInput = {
  readonly Status: MinimumThroughputBillingCommitmentInputStatus;
};

export const MinimumThroughputBillingCommitmentInput = Schema.Struct({
  Status: MinimumThroughputBillingCommitmentInputStatus,
}).annotate({ identifier: "MinimumThroughputBillingCommitmentInput" });

export type S3DestinationUpdateInput = {
  readonly DataFreshnessInSeconds: number;
};

export const S3DestinationUpdateInput = Schema.Struct({
  DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "S3DestinationUpdateInput" });

export type S3TablesDestinationUpdateInput = {
  readonly DataFreshnessInSeconds: number;
};

export const S3TablesDestinationUpdateInput = Schema.Struct({
  DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "S3TablesDestinationUpdateInput" });

export type CloudWatchLogsUpdateInput = {
  readonly Enabled: boolean;
  readonly LogGroupName?: _String24o12p94yl78t;
  readonly LogStreamName?: _String29g9qqpr8ddws;
};

export const CloudWatchLogsUpdateInput = Schema.Struct({
  Enabled: Schema.Boolean,
  LogGroupName: Schema.optionalKey(_String24o12p94yl78t),
  LogStreamName: Schema.optionalKey(_String29g9qqpr8ddws),
}).annotate({ identifier: "CloudWatchLogsUpdateInput" });

export type ChannelLoggingUpdateInput = {
  readonly CloudWatchLogs: CloudWatchLogsUpdateInput;
};

export const ChannelLoggingUpdateInput = Schema.Struct({
  CloudWatchLogs: CloudWatchLogsUpdateInput,
}).annotate({ identifier: "ChannelLoggingUpdateInput" });

export type ScalingType = "UNIFORM_SCALING";

export const ScalingType = Schema.Literal("UNIFORM_SCALING").annotate({
  identifier: "ScalingType",
});

export type SubscribeToShardEvent = {
  readonly Records: globalThis.ReadonlyArray<Record>;
  readonly ContinuationSequenceNumber: _String214njuk4txqyv;
  readonly MillisBehindLatest: number;
  readonly ChildShards?: globalThis.ReadonlyArray<ChildShard>;
};

export const SubscribeToShardEvent = Schema.Struct({
  Records: Schema.Array(Record),
  ContinuationSequenceNumber: _String214njuk4txqyv,
  MillisBehindLatest: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  ChildShards: Schema.optionalKey(Schema.Array(ChildShard)),
}).annotate({ identifier: "SubscribeToShardEvent" });

export type AddTagsToStreamInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly Tags: TagMap;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const AddTagsToStreamInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  Tags: TagMap,
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type AccessDeniedException = _Error2ppvw460fl6gx;

export const AccessDeniedException = _Error2ppvw460fl6gx;

export type InvalidArgumentException = _Error2nqgr10xmxnao;

export const InvalidArgumentException = _Error2nqgr10xmxnao;

export type LimitExceededException = _Error2nqgr10xmxnao;

export const LimitExceededException = _Error2nqgr10xmxnao;

export type CreateChannelInput = {
  readonly ChannelName: _String2jtuygt2qhjsf;
  readonly ServiceExecutionRoleARN: _String252rogrlh8ma2;
  readonly StreamConfigurationList: globalThis.ReadonlyArray<ChannelStreamConfiguration>;
  readonly S3DestinationConfiguration?: S3DestinationConfiguration;
  readonly S3TablesDestinationConfiguration?: S3TablesDestinationConfiguration;
  readonly EncryptionConfiguration?: ChannelEncryptionConfiguration;
  readonly Tags?: TagMap;
  readonly LoggingConfiguration?: ChannelLoggingConfiguration;
};

export const CreateChannelInput = Schema.Struct({
  ChannelName: _String2jtuygt2qhjsf,
  ServiceExecutionRoleARN: _String252rogrlh8ma2,
  StreamConfigurationList: Schema.Array(ChannelStreamConfiguration)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
  S3DestinationConfiguration: Schema.optionalKey(S3DestinationConfiguration),
  S3TablesDestinationConfiguration: Schema.optionalKey(
    S3TablesDestinationConfiguration,
  ),
  EncryptionConfiguration: Schema.optionalKey(ChannelEncryptionConfiguration),
  Tags: Schema.optionalKey(TagMap),
  LoggingConfiguration: Schema.optionalKey(ChannelLoggingConfiguration),
});

export type CreateChannelOutput = {
  readonly ChannelDescription: ChannelDescription;
};

export const CreateChannelOutput = Schema.Struct({
  ChannelDescription: ChannelDescription,
});

export type ValidationException = _Error2ppvw460fl6gx;

export const ValidationException = _Error2ppvw460fl6gx;

export type CreateStreamInput = {
  readonly StreamName: _String2jtuygt2qhjsf;
  readonly ShardCount?: number;
  readonly StreamModeDetails?: StreamModeDetails;
  readonly Tags?: TagMap;
  readonly WarmThroughputMiBps?: number;
  readonly MaxRecordSizeInKiB?: number;
  readonly RecordDistributionStrategy?: RecordDistributionStrategy;
};

export const CreateStreamInput = Schema.Struct({
  StreamName: _String2jtuygt2qhjsf,
  ShardCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  StreamModeDetails: Schema.optionalKey(StreamModeDetails),
  Tags: Schema.optionalKey(TagMap),
  WarmThroughputMiBps: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  MaxRecordSizeInKiB: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10240).annotate({
          expected: "a value less than or equal to 10240",
        }),
      ),
  ),
  RecordDistributionStrategy: Schema.optionalKey(RecordDistributionStrategy),
});

export type DecreaseStreamRetentionPeriodInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly RetentionPeriodHours: number;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DecreaseStreamRetentionPeriodInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DeleteChannelInput = { readonly ChannelARN: _String2lx0zppcqwns9 };

export const DeleteChannelInput = Schema.Struct({
  ChannelARN: _String2lx0zppcqwns9,
});

export type DeleteResourcePolicyInput = {
  readonly ResourceARN: _String2kz38l6um6nb3;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DeleteResourcePolicyInput = Schema.Struct({
  ResourceARN: _String2kz38l6um6nb3,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DeleteStreamInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly EnforceConsumerDeletion?: boolean;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DeleteStreamInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  EnforceConsumerDeletion: Schema.optionalKey(Schema.Boolean),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DeregisterStreamConsumerInput = {
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly ConsumerName?: _String2jtuygt2qhjsf;
  readonly ConsumerARN?: _String2qdd4jrj9t761;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DeregisterStreamConsumerInput = Schema.Struct({
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  ConsumerName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ConsumerARN: Schema.optionalKey(_String2qdd4jrj9t761),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DescribeAccountSettingsInput = { readonly [x: string]: never };

export const DescribeAccountSettingsInput = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type DescribeAccountSettingsOutput = {
  readonly MinimumThroughputBillingCommitment?: MinimumThroughputBillingCommitmentOutput;
};

export const DescribeAccountSettingsOutput = Schema.Struct({
  MinimumThroughputBillingCommitment: Schema.optionalKey(
    MinimumThroughputBillingCommitmentOutput,
  ),
});

export type DescribeChannelInput = {
  readonly ChannelARN: _String2lx0zppcqwns9;
};

export const DescribeChannelInput = Schema.Struct({
  ChannelARN: _String2lx0zppcqwns9,
});

export type DescribeChannelOutput = {
  readonly ChannelDescription: ChannelDescription;
};

export const DescribeChannelOutput = Schema.Struct({
  ChannelDescription: ChannelDescription,
});

export type DescribeLimitsInput = { readonly [x: string]: never };

export const DescribeLimitsInput = Schema.Record(Schema.String, Schema.Never);

export type DescribeLimitsOutput = {
  readonly ShardLimit: number;
  readonly OpenShardCount: number;
  readonly OnDemandStreamCount: number;
  readonly OnDemandStreamCountLimit: number;
  readonly ChannelCount?: number;
  readonly ChannelCountLimit?: number;
};

export const DescribeLimitsOutput = Schema.Struct({
  ShardLimit: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
  OpenShardCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
  OnDemandStreamCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
  OnDemandStreamCountLimit: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
  ChannelCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
  ),
  ChannelCountLimit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
  ),
});

export type DescribeStreamInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly Limit?: number;
  readonly ExclusiveStartShardId?: _String2jtuygt2qhjsf;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DescribeStreamInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  ExclusiveStartShardId: Schema.optionalKey(_String2jtuygt2qhjsf),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DescribeStreamOutput = {
  readonly StreamDescription: StreamDescription;
};

export const DescribeStreamOutput = Schema.Struct({
  StreamDescription: StreamDescription,
});

export type DescribeStreamConsumerInput = {
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly ConsumerName?: _String2jtuygt2qhjsf;
  readonly ConsumerARN?: _String2qdd4jrj9t761;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DescribeStreamConsumerInput = Schema.Struct({
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  ConsumerName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ConsumerARN: Schema.optionalKey(_String2qdd4jrj9t761),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DescribeStreamConsumerOutput = {
  readonly ConsumerDescription: ConsumerDescription;
};

export const DescribeStreamConsumerOutput = Schema.Struct({
  ConsumerDescription: ConsumerDescription,
});

export type DescribeStreamSummaryInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DescribeStreamSummaryInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type DescribeStreamSummaryOutput = {
  readonly StreamDescriptionSummary: StreamDescriptionSummary;
};

export const DescribeStreamSummaryOutput = Schema.Struct({
  StreamDescriptionSummary: StreamDescriptionSummary,
});

export type DisableEnhancedMonitoringInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly ShardLevelMetrics: globalThis.ReadonlyArray<MetricsName>;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const DisableEnhancedMonitoringInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ShardLevelMetrics: Schema.Array(MetricsName)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(7).annotate({
        expected: "a value with a length of at most 7",
      }),
    ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type EnhancedMonitoringOutput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly CurrentShardLevelMetrics?: globalThis.ReadonlyArray<MetricsName>;
  readonly DesiredShardLevelMetrics?: globalThis.ReadonlyArray<MetricsName>;
  readonly StreamARN?: _String2pv4oabjeovhd;
};

export const EnhancedMonitoringOutput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  CurrentShardLevelMetrics: Schema.optionalKey(
    Schema.Array(MetricsName)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
  ),
  DesiredShardLevelMetrics: Schema.optionalKey(
    Schema.Array(MetricsName)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
});

export type EnableEnhancedMonitoringInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly ShardLevelMetrics: globalThis.ReadonlyArray<MetricsName>;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const EnableEnhancedMonitoringInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ShardLevelMetrics: Schema.Array(MetricsName)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(7).annotate({
        expected: "a value with a length of at most 7",
      }),
    ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type GetRecordsInput = {
  readonly ShardIterator: _String20qavqenj0cma;
  readonly Limit?: number;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly DryRun?: boolean;
};

export const GetRecordsInput = Schema.Struct({
  ShardIterator: _String20qavqenj0cma,
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GetRecordsOutput = {
  readonly Records: globalThis.ReadonlyArray<Record>;
  readonly NextShardIterator?: _String20qavqenj0cma;
  readonly MillisBehindLatest?: number;
  readonly ChildShards?: globalThis.ReadonlyArray<ChildShard>;
};

export const GetRecordsOutput = Schema.Struct({
  Records: Schema.Array(Record),
  NextShardIterator: Schema.optionalKey(_String20qavqenj0cma),
  MillisBehindLatest: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ChildShards: Schema.optionalKey(Schema.Array(ChildShard)),
});

export type DryRunOperationException = _Error2ppvw460fl6gx;

export const DryRunOperationException = _Error2ppvw460fl6gx;

export type ExpiredIteratorException = _Error2nqgr10xmxnao;

export const ExpiredIteratorException = _Error2nqgr10xmxnao;

export type ProvisionedThroughputExceededException = _Error2nqgr10xmxnao;

export const ProvisionedThroughputExceededException = _Error2nqgr10xmxnao;

export type GetResourcePolicyInput = {
  readonly ResourceARN: _String2kz38l6um6nb3;
  readonly StreamId?: _String272srg8yytxsf;
};

export const GetResourcePolicyInput = Schema.Struct({
  ResourceARN: _String2kz38l6um6nb3,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type GetResourcePolicyOutput = { readonly Policy: string };

export const GetResourcePolicyOutput = Schema.Struct({ Policy: Schema.String });

export type GetShardIteratorInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly ShardId: _String2jtuygt2qhjsf;
  readonly ShardIteratorType: ShardIteratorType;
  readonly StartingSequenceNumber?: _String214njuk4txqyv;
  readonly Timestamp?: number;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly DryRun?: boolean;
};

export const GetShardIteratorInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ShardId: _String2jtuygt2qhjsf,
  ShardIteratorType: ShardIteratorType,
  StartingSequenceNumber: Schema.optionalKey(_String214njuk4txqyv),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type GetShardIteratorOutput = {
  readonly ShardIterator?: _String20qavqenj0cma;
};

export const GetShardIteratorOutput = Schema.Struct({
  ShardIterator: Schema.optionalKey(_String20qavqenj0cma),
});

export type IncreaseStreamRetentionPeriodInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly RetentionPeriodHours: number;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const IncreaseStreamRetentionPeriodInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type ListChannelsInput = {
  readonly StreamFilter?: globalThis.ReadonlyArray<StreamFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: _String2d8emw4blkrvu;
};

export const ListChannelsInput = Schema.Struct({
  StreamFilter: Schema.optionalKey(
    Schema.Array(StreamFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
});

export type ListChannelsOutput = {
  readonly ChannelSummaries: globalThis.ReadonlyArray<ChannelSummary>;
  readonly NextToken?: _String2d8emw4blkrvu;
};

export const ListChannelsOutput = Schema.Struct({
  ChannelSummaries: Schema.Array(ChannelSummary),
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
});

export type ExpiredNextTokenException = _Error2ppvw460fl6gx;

export const ExpiredNextTokenException = _Error2ppvw460fl6gx;

export type ListShardsInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly NextToken?: _String2d8emw4blkrvu;
  readonly ExclusiveStartShardId?: _String2jtuygt2qhjsf;
  readonly MaxResults?: number;
  readonly StreamCreationTimestamp?: number;
  readonly ShardFilter?: ShardFilter;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const ListShardsInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
  ExclusiveStartShardId: Schema.optionalKey(_String2jtuygt2qhjsf),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  StreamCreationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ShardFilter: Schema.optionalKey(ShardFilter),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type ListShardsOutput = {
  readonly Shards?: globalThis.ReadonlyArray<Shard>;
  readonly NextToken?: _String2d8emw4blkrvu;
};

export const ListShardsOutput = Schema.Struct({
  Shards: Schema.optionalKey(Schema.Array(Shard)),
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
});

export type ListStreamConsumersInput = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly NextToken?: _String2d8emw4blkrvu;
  readonly MaxResults?: number;
  readonly StreamCreationTimestamp?: number;
  readonly StreamId?: _String272srg8yytxsf;
};

export const ListStreamConsumersInput = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  StreamCreationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type ListStreamConsumersOutput = {
  readonly Consumers?: globalThis.ReadonlyArray<Consumer>;
  readonly NextToken?: _String2d8emw4blkrvu;
};

export const ListStreamConsumersOutput = Schema.Struct({
  Consumers: Schema.optionalKey(Schema.Array(Consumer)),
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
});

export type ListStreamsInput = {
  readonly Limit?: number;
  readonly ExclusiveStartStreamName?: _String2jtuygt2qhjsf;
  readonly NextToken?: _String2d8emw4blkrvu;
};

export const ListStreamsInput = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  ExclusiveStartStreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
});

export type ListStreamsOutput = {
  readonly StreamNames: globalThis.ReadonlyArray<_String2jtuygt2qhjsf>;
  readonly HasMoreStreams: boolean;
  readonly NextToken?: _String2d8emw4blkrvu;
  readonly StreamSummaries?: globalThis.ReadonlyArray<StreamSummary>;
};

export const ListStreamsOutput = Schema.Struct({
  StreamNames: Schema.Array(_String2jtuygt2qhjsf),
  HasMoreStreams: Schema.Boolean,
  NextToken: Schema.optionalKey(_String2d8emw4blkrvu),
  StreamSummaries: Schema.optionalKey(Schema.Array(StreamSummary)),
});

export type ListTagsForResourceInput = {
  readonly ResourceARN: _String2kz38l6um6nb3;
  readonly StreamId?: _String272srg8yytxsf;
};

export const ListTagsForResourceInput = Schema.Struct({
  ResourceARN: _String2kz38l6um6nb3,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type ListTagsForResourceOutput = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceOutput = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type ListTagsForStreamInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly ExclusiveStartTagKey?: _String2b51q9tud948o;
  readonly Limit?: number;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const ListTagsForStreamInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ExclusiveStartTagKey: Schema.optionalKey(_String2b51q9tud948o),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type ListTagsForStreamOutput = {
  readonly Tags: globalThis.ReadonlyArray<Tag>;
  readonly HasMoreTags: boolean;
};

export const ListTagsForStreamOutput = Schema.Struct({
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  HasMoreTags: Schema.Boolean,
});

export type MergeShardsInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly ShardToMerge: _String2jtuygt2qhjsf;
  readonly AdjacentShardToMerge: _String2jtuygt2qhjsf;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const MergeShardsInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ShardToMerge: _String2jtuygt2qhjsf,
  AdjacentShardToMerge: _String2jtuygt2qhjsf,
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type PutRecordInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly Data: _String2t06w187udgn9;
  readonly PartitionKey?: _String2kf2le5wn1rwd;
  readonly ExplicitHashKey?: _String2crlzuc2jowbv;
  readonly SequenceNumberForOrdering?: _String214njuk4txqyv;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly DryRun?: boolean;
};

export const PutRecordInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  Data: _String2t06w187udgn9,
  PartitionKey: Schema.optionalKey(_String2kf2le5wn1rwd),
  ExplicitHashKey: Schema.optionalKey(_String2crlzuc2jowbv),
  SequenceNumberForOrdering: Schema.optionalKey(_String214njuk4txqyv),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type PutRecordOutput = {
  readonly ShardId: _String2jtuygt2qhjsf;
  readonly SequenceNumber: _String214njuk4txqyv;
  readonly EncryptionType?: EncryptionType;
};

export const PutRecordOutput = Schema.Struct({
  ShardId: _String2jtuygt2qhjsf,
  SequenceNumber: _String214njuk4txqyv,
  EncryptionType: Schema.optionalKey(EncryptionType),
});

export type PutRecordsInput = {
  readonly Records: globalThis.ReadonlyArray<PutRecordsRequestEntry>;
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly DryRun?: boolean;
};

export const PutRecordsInput = Schema.Struct({
  Records: Schema.Array(PutRecordsRequestEntry)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(500).annotate({
        expected: "a value with a length of at most 500",
      }),
    ),
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type PutRecordsOutput = {
  readonly FailedRecordCount?: number;
  readonly Records: globalThis.ReadonlyArray<PutRecordsResultEntry>;
  readonly EncryptionType?: EncryptionType;
};

export const PutRecordsOutput = Schema.Struct({
  FailedRecordCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Records: Schema.Array(PutRecordsResultEntry)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(500).annotate({
        expected: "a value with a length of at most 500",
      }),
    ),
  EncryptionType: Schema.optionalKey(EncryptionType),
});

export type PutResourcePolicyInput = {
  readonly ResourceARN: _String2kz38l6um6nb3;
  readonly StreamId?: _String272srg8yytxsf;
  readonly Policy: string;
};

export const PutResourcePolicyInput = Schema.Struct({
  ResourceARN: _String2kz38l6um6nb3,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  Policy: Schema.String,
});

export type RegisterStreamConsumerInput = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly ConsumerName: _String2jtuygt2qhjsf;
  readonly StreamId?: _String272srg8yytxsf;
  readonly Tags?: TagMap;
};

export const RegisterStreamConsumerInput = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  ConsumerName: _String2jtuygt2qhjsf,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  Tags: Schema.optionalKey(TagMap),
});

export type RegisterStreamConsumerOutput = { readonly Consumer: Consumer };

export const RegisterStreamConsumerOutput = Schema.Struct({
  Consumer: Consumer,
});

export type RemoveTagsFromStreamInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly TagKeys: globalThis.ReadonlyArray<_String2b51q9tud948o>;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const RemoveTagsFromStreamInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  TagKeys: Schema.Array(_String2b51q9tud948o)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type SplitShardInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly ShardToSplit: _String2jtuygt2qhjsf;
  readonly NewStartingHashKey: _String2crlzuc2jowbv;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const SplitShardInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  ShardToSplit: _String2jtuygt2qhjsf,
  NewStartingHashKey: _String2crlzuc2jowbv,
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type StartStreamEncryptionInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly EncryptionType: EncryptionType;
  readonly KeyId: _String2qo1dm7yw2p9q;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const StartStreamEncryptionInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  EncryptionType: EncryptionType,
  KeyId: _String2qo1dm7yw2p9q,
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type StopStreamEncryptionInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly EncryptionType: EncryptionType;
  readonly KeyId: _String2qo1dm7yw2p9q;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const StopStreamEncryptionInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  EncryptionType: EncryptionType,
  KeyId: _String2qo1dm7yw2p9q,
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type SubscribeToShardInput = {
  readonly ConsumerARN: _String2qdd4jrj9t761;
  readonly StreamId?: _String272srg8yytxsf;
  readonly ShardId: _String2jtuygt2qhjsf;
  readonly StartingPosition: StartingPosition;
  readonly DryRun?: boolean;
};

export const SubscribeToShardInput = Schema.Struct({
  ConsumerARN: _String2qdd4jrj9t761,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  ShardId: _String2jtuygt2qhjsf,
  StartingPosition: StartingPosition,
  DryRun: Schema.optionalKey(Schema.Boolean),
});

export type TagResourceInput = {
  readonly Tags: TagMap;
  readonly ResourceARN: _String2kz38l6um6nb3;
  readonly StreamId?: _String272srg8yytxsf;
};

export const TagResourceInput = Schema.Struct({
  Tags: TagMap,
  ResourceARN: _String2kz38l6um6nb3,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type UntagResourceInput = {
  readonly TagKeys: globalThis.ReadonlyArray<_String2b51q9tud948o>;
  readonly ResourceARN: _String2kz38l6um6nb3;
  readonly StreamId?: _String272srg8yytxsf;
};

export const UntagResourceInput = Schema.Struct({
  TagKeys: Schema.Array(_String2b51q9tud948o)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  ResourceARN: _String2kz38l6um6nb3,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type UpdateAccountSettingsInput = {
  readonly MinimumThroughputBillingCommitment: MinimumThroughputBillingCommitmentInput;
};

export const UpdateAccountSettingsInput = Schema.Struct({
  MinimumThroughputBillingCommitment: MinimumThroughputBillingCommitmentInput,
});

export type UpdateAccountSettingsOutput = {
  readonly MinimumThroughputBillingCommitment?: MinimumThroughputBillingCommitmentOutput;
};

export const UpdateAccountSettingsOutput = Schema.Struct({
  MinimumThroughputBillingCommitment: Schema.optionalKey(
    MinimumThroughputBillingCommitmentOutput,
  ),
});

export type UpdateChannelInput = {
  readonly ChannelARN: _String2lx0zppcqwns9;
  readonly S3DestinationConfiguration?: S3DestinationUpdateInput;
  readonly S3TablesDestinationConfiguration?: S3TablesDestinationUpdateInput;
  readonly LoggingConfiguration?: ChannelLoggingUpdateInput;
};

export const UpdateChannelInput = Schema.Struct({
  ChannelARN: _String2lx0zppcqwns9,
  S3DestinationConfiguration: Schema.optionalKey(S3DestinationUpdateInput),
  S3TablesDestinationConfiguration: Schema.optionalKey(
    S3TablesDestinationUpdateInput,
  ),
  LoggingConfiguration: Schema.optionalKey(ChannelLoggingUpdateInput),
});

export type UpdateChannelOutput = {
  readonly ChannelDescription: ChannelDescription;
};

export const UpdateChannelOutput = Schema.Struct({
  ChannelDescription: ChannelDescription,
});

export type UpdateMaxRecordSizeInput = {
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly MaxRecordSizeInKiB: number;
};

export const UpdateMaxRecordSizeInput = Schema.Struct({
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  MaxRecordSizeInKiB: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1024).annotate({
        expected: "a value greater than or equal to 1024",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(10240).annotate({
        expected: "a value less than or equal to 10240",
      }),
    ),
});

export type UpdateShardCountInput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly TargetShardCount: number;
  readonly ScalingType: ScalingType;
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
};

export const UpdateShardCountInput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  TargetShardCount: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ScalingType: ScalingType,
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
});

export type UpdateShardCountOutput = {
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly CurrentShardCount?: number;
  readonly TargetShardCount?: number;
  readonly StreamARN?: _String2pv4oabjeovhd;
};

export const UpdateShardCountOutput = Schema.Struct({
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  CurrentShardCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  TargetShardCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
});

export type UpdateStreamModeInput = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly StreamModeDetails: StreamModeDetails;
  readonly WarmThroughputMiBps?: number;
};

export const UpdateStreamModeInput = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  StreamModeDetails: StreamModeDetails,
  WarmThroughputMiBps: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type UpdateStreamRecordDistributionStrategyInput = {
  readonly StreamARN: _String2pv4oabjeovhd;
  readonly StreamId?: _String272srg8yytxsf;
  readonly RecordDistributionStrategy: RecordDistributionStrategy;
};

export const UpdateStreamRecordDistributionStrategyInput = Schema.Struct({
  StreamARN: _String2pv4oabjeovhd,
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  RecordDistributionStrategy: RecordDistributionStrategy,
});

export type UpdateStreamWarmThroughputInput = {
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly StreamId?: _String272srg8yytxsf;
  readonly WarmThroughputMiBps: number;
};

export const UpdateStreamWarmThroughputInput = Schema.Struct({
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  StreamId: Schema.optionalKey(_String272srg8yytxsf),
  WarmThroughputMiBps: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
});

export type UpdateStreamWarmThroughputOutput = {
  readonly StreamARN?: _String2pv4oabjeovhd;
  readonly StreamName?: _String2jtuygt2qhjsf;
  readonly WarmThroughput?: WarmThroughputObject;
};

export const UpdateStreamWarmThroughputOutput = Schema.Struct({
  StreamARN: Schema.optionalKey(_String2pv4oabjeovhd),
  StreamName: Schema.optionalKey(_String2jtuygt2qhjsf),
  WarmThroughput: Schema.optionalKey(WarmThroughputObject),
});
