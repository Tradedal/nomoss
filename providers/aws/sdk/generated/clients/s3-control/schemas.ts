// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type AccessGrantsLocationConfiguration = {
  readonly S3SubPrefix?: string;
};

export const AccessGrantsLocationConfiguration = awsXmlStruct(
  Schema.Struct({
    S3SubPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  }).annotate({ identifier: "AccessGrantsLocationConfiguration" }),
);

export type GranteeType = "DIRECTORY_USER" | "DIRECTORY_GROUP" | "IAM";

export const GranteeType = Schema.Literals([
  "DIRECTORY_USER",
  "DIRECTORY_GROUP",
  "IAM",
]).annotate({ identifier: "GranteeType" });

export type Grantee = {
  readonly GranteeType?: GranteeType;
  readonly GranteeIdentifier?: string;
};

export const Grantee = awsXmlStruct(
  Schema.Struct({
    GranteeType: Schema.optionalKey(GranteeType),
    GranteeIdentifier: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Grantee" }),
);

export type Permission = "READ" | "WRITE" | "READWRITE";

export const Permission = Schema.Literals([
  "READ",
  "WRITE",
  "READWRITE",
]).annotate({ identifier: "Permission" });

export type S3PrefixType = "Object";

export const S3PrefixType = Schema.Literal("Object").annotate({
  identifier: "S3PrefixType",
});

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type VpcConfiguration = { readonly VpcId: string };

export const VpcConfiguration = Schema.Struct({
  VpcId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "VpcConfiguration" });

export type PublicAccessBlockConfiguration = {
  readonly BlockPublicAcls?: boolean;
  readonly IgnorePublicAcls?: boolean;
  readonly BlockPublicPolicy?: boolean;
  readonly RestrictPublicBuckets?: boolean;
};

export const PublicAccessBlockConfiguration = awsXmlStruct(
  Schema.Struct({
    BlockPublicAcls: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    IgnorePublicAcls: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    BlockPublicPolicy: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    RestrictPublicBuckets: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "PublicAccessBlockConfiguration" }),
);

export type ScopePermission =
  | "GetObject"
  | "GetObjectAttributes"
  | "ListMultipartUploadParts"
  | "ListBucket"
  | "ListBucketMultipartUploads"
  | "PutObject"
  | "DeleteObject"
  | "AbortMultipartUpload";

export const ScopePermission = Schema.Literals([
  "GetObject",
  "GetObjectAttributes",
  "ListMultipartUploadParts",
  "ListBucket",
  "ListBucketMultipartUploads",
  "PutObject",
  "DeleteObject",
  "AbortMultipartUpload",
]).annotate({ identifier: "ScopePermission" });

export type Scope = {
  readonly Prefixes?: globalThis.ReadonlyArray<string>;
  readonly Permissions?: globalThis.ReadonlyArray<ScopePermission>;
};

export const Scope = awsXmlStruct(
  Schema.Struct({
    Prefixes: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Prefix"),
    ),
    Permissions: Schema.optionalKey(
      awsXmlList(Schema.Array(ScopePermission), "Permission"),
    ),
  }).annotate({ identifier: "Scope" }),
);

export type ObjectLambdaAllowedFeature =
  | "GetObject-Range"
  | "GetObject-PartNumber"
  | "HeadObject-Range"
  | "HeadObject-PartNumber";

export const ObjectLambdaAllowedFeature = Schema.Literals([
  "GetObject-Range",
  "GetObject-PartNumber",
  "HeadObject-Range",
  "HeadObject-PartNumber",
]).annotate({ identifier: "ObjectLambdaAllowedFeature" });

export type ObjectLambdaTransformationConfigurationAction =
  | "GetObject"
  | "HeadObject"
  | "ListObjects"
  | "ListObjectsV2";

export const ObjectLambdaTransformationConfigurationAction = Schema.Literals([
  "GetObject",
  "HeadObject",
  "ListObjects",
  "ListObjectsV2",
]).annotate({ identifier: "ObjectLambdaTransformationConfigurationAction" });

export type AwsLambdaTransformation = {
  readonly FunctionArn: string;
  readonly FunctionPayload?: string;
};

export const AwsLambdaTransformation = Schema.Struct({
  FunctionArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      }),
    ),
  FunctionPayload: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AwsLambdaTransformation" });

export type ObjectLambdaContentTransformation = {
  readonly AwsLambda: AwsLambdaTransformation;
};

export const ObjectLambdaContentTransformation = Schema.Union(
  [
    Schema.Struct({ AwsLambda: AwsLambdaTransformation }).annotate({
      title: "AwsLambda",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ObjectLambdaContentTransformation" });

export type ObjectLambdaTransformationConfiguration = {
  readonly Actions: globalThis.ReadonlyArray<ObjectLambdaTransformationConfigurationAction>;
  readonly ContentTransformation: ObjectLambdaContentTransformation;
};

export const ObjectLambdaTransformationConfiguration = Schema.Struct({
  Actions: awsXmlList(
    Schema.Array(ObjectLambdaTransformationConfigurationAction),
    "Action",
  ),
  ContentTransformation: ObjectLambdaContentTransformation,
}).annotate({ identifier: "ObjectLambdaTransformationConfiguration" });

export type ObjectLambdaConfiguration = {
  readonly SupportingAccessPoint: string;
  readonly CloudWatchMetricsEnabled?: boolean;
  readonly AllowedFeatures?: globalThis.ReadonlyArray<ObjectLambdaAllowedFeature>;
  readonly TransformationConfigurations: globalThis.ReadonlyArray<ObjectLambdaTransformationConfiguration>;
};

export const ObjectLambdaConfiguration = Schema.Struct({
  SupportingAccessPoint: Schema.String.check(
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
          "^arn:[^:]+:s3:[^:]*:\\d{12}:accesspoint\\/",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[^:]+:s3:[^:]*:\\d{12}:accesspoint\\/",
      }),
    ),
  CloudWatchMetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  AllowedFeatures: Schema.optionalKey(
    awsXmlList(Schema.Array(ObjectLambdaAllowedFeature), "AllowedFeature"),
  ),
  TransformationConfigurations: awsXmlList(
    Schema.Array(ObjectLambdaTransformationConfiguration),
    "TransformationConfiguration",
  ),
}).annotate({ identifier: "ObjectLambdaConfiguration" });

export type ObjectLambdaAccessPointAliasStatus = "PROVISIONING" | "READY";

export const ObjectLambdaAccessPointAliasStatus = Schema.Literals([
  "PROVISIONING",
  "READY",
]).annotate({ identifier: "ObjectLambdaAccessPointAliasStatus" });

export type ObjectLambdaAccessPointAlias = {
  readonly Value?: string;
  readonly Status?: ObjectLambdaAccessPointAliasStatus;
};

export const ObjectLambdaAccessPointAlias = awsXmlStruct(
  Schema.Struct({
    Value: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-z\\\\-]{3,63}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-z\\\\-]{3,63}$",
          }),
        ),
    ),
    Status: Schema.optionalKey(ObjectLambdaAccessPointAliasStatus),
  }).annotate({ identifier: "ObjectLambdaAccessPointAlias" }),
);

export type BucketCannedACL =
  | "private"
  | "public-read"
  | "public-read-write"
  | "authenticated-read";

export const BucketCannedACL = Schema.Literals([
  "private",
  "public-read",
  "public-read-write",
  "authenticated-read",
]).annotate({ identifier: "BucketCannedACL" });

export type BucketLocationConstraint =
  | "EU"
  | "eu-west-1"
  | "us-west-1"
  | "us-west-2"
  | "ap-south-1"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-northeast-1"
  | "sa-east-1"
  | "cn-north-1"
  | "eu-central-1";

export const BucketLocationConstraint = Schema.Literals([
  "EU",
  "eu-west-1",
  "us-west-1",
  "us-west-2",
  "ap-south-1",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-northeast-1",
  "sa-east-1",
  "cn-north-1",
  "eu-central-1",
]).annotate({ identifier: "BucketLocationConstraint" });

export type CreateBucketConfiguration = {
  readonly LocationConstraint?: BucketLocationConstraint;
};

export const CreateBucketConfiguration = awsXmlStruct(
  Schema.Struct({
    LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
  }).annotate({ identifier: "CreateBucketConfiguration" }),
);

export type UserArguments = { readonly [x: string]: string };

export const UserArguments = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "UserArguments",
    }),
  );

export type LambdaInvokeOperation = {
  readonly FunctionArn?: string;
  readonly InvocationSchemaVersion?: string;
  readonly UserArguments?: UserArguments;
};

export const LambdaInvokeOperation = awsXmlStruct(
  Schema.Struct({
    FunctionArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp(
              "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
          }),
        ),
    ),
    InvocationSchemaVersion: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    UserArguments: Schema.optionalKey(
      awsXmlMap(UserArguments, "key", "value", false),
    ),
  }).annotate({ identifier: "LambdaInvokeOperation" }),
);

export type S3CannedAccessControlList =
  | "private"
  | "public-read"
  | "public-read-write"
  | "aws-exec-read"
  | "authenticated-read"
  | "bucket-owner-read"
  | "bucket-owner-full-control";

export const S3CannedAccessControlList = Schema.Literals([
  "private",
  "public-read",
  "public-read-write",
  "aws-exec-read",
  "authenticated-read",
  "bucket-owner-read",
  "bucket-owner-full-control",
]).annotate({ identifier: "S3CannedAccessControlList" });

export type S3GranteeTypeIdentifier = "id" | "emailAddress" | "uri";

export const S3GranteeTypeIdentifier = Schema.Literals([
  "id",
  "emailAddress",
  "uri",
]).annotate({ identifier: "S3GranteeTypeIdentifier" });

export type S3Grantee = {
  readonly TypeIdentifier?: S3GranteeTypeIdentifier;
  readonly Identifier?: string;
  readonly DisplayName?: string;
};

export const S3Grantee = awsXmlStruct(
  Schema.Struct({
    TypeIdentifier: Schema.optionalKey(S3GranteeTypeIdentifier),
    Identifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    DisplayName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "S3Grantee" }),
);

export type S3Permission =
  | "FULL_CONTROL"
  | "READ"
  | "WRITE"
  | "READ_ACP"
  | "WRITE_ACP";

export const S3Permission = Schema.Literals([
  "FULL_CONTROL",
  "READ",
  "WRITE",
  "READ_ACP",
  "WRITE_ACP",
]).annotate({ identifier: "S3Permission" });

export type S3Grant = {
  readonly Grantee?: S3Grantee;
  readonly Permission?: S3Permission;
};

export const S3Grant = awsXmlStruct(
  Schema.Struct({
    Grantee: Schema.optionalKey(S3Grantee),
    Permission: Schema.optionalKey(S3Permission),
  }).annotate({ identifier: "S3Grant" }),
);

export type S3MetadataDirective = "COPY" | "REPLACE";

export const S3MetadataDirective = Schema.Literals([
  "COPY",
  "REPLACE",
]).annotate({ identifier: "S3MetadataDirective" });

export type S3AnnotationDirective = "COPY" | "EXCLUDE";

export const S3AnnotationDirective = Schema.Literals([
  "COPY",
  "EXCLUDE",
]).annotate({ identifier: "S3AnnotationDirective" });

export type S3UserMetadata = { readonly [x: string]: string };

export const S3UserMetadata = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(8192).annotate({
      expected: "a value with at most 8192 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "S3UserMetadata",
    }),
  );

export type S3SSEAlgorithm = "AES256" | "KMS";

export const S3SSEAlgorithm = Schema.Literals(["AES256", "KMS"]).annotate({
  identifier: "S3SSEAlgorithm",
});

export type S3ObjectMetadata = {
  readonly CacheControl?: string;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly UserMetadata?: S3UserMetadata;
  readonly ContentLength?: number;
  readonly ContentMD5?: string;
  readonly ContentType?: string;
  readonly HttpExpiresDate?: string;
  readonly RequesterCharged?: boolean;
  readonly SSEAlgorithm?: S3SSEAlgorithm;
};

export const S3ObjectMetadata = awsXmlStruct(
  Schema.Struct({
    CacheControl: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    ContentDisposition: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    ContentEncoding: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    ContentLanguage: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    UserMetadata: Schema.optionalKey(
      awsXmlMap(S3UserMetadata, "key", "value", false),
    ),
    ContentLength: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ContentMD5: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    ContentType: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    HttpExpiresDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    RequesterCharged: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    SSEAlgorithm: Schema.optionalKey(S3SSEAlgorithm),
  }).annotate({ identifier: "S3ObjectMetadata" }),
);

export type S3Tag = { readonly Key: string; readonly Value: string };

export const S3Tag = Schema.Struct({
  Key: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "S3Tag" });

export type S3StorageClass =
  | "STANDARD"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "GLACIER"
  | "INTELLIGENT_TIERING"
  | "DEEP_ARCHIVE"
  | "GLACIER_IR";

export const S3StorageClass = Schema.Literals([
  "STANDARD",
  "STANDARD_IA",
  "ONEZONE_IA",
  "GLACIER",
  "INTELLIGENT_TIERING",
  "DEEP_ARCHIVE",
  "GLACIER_IR",
]).annotate({ identifier: "S3StorageClass" });

export type S3ObjectLockLegalHoldStatus = "OFF" | "ON";

export const S3ObjectLockLegalHoldStatus = Schema.Literals([
  "OFF",
  "ON",
]).annotate({ identifier: "S3ObjectLockLegalHoldStatus" });

export type S3ObjectLockMode = "COMPLIANCE" | "GOVERNANCE";

export const S3ObjectLockMode = Schema.Literals([
  "COMPLIANCE",
  "GOVERNANCE",
]).annotate({ identifier: "S3ObjectLockMode" });

export type S3ChecksumAlgorithm =
  | "CRC32"
  | "CRC32C"
  | "SHA1"
  | "SHA256"
  | "CRC64NVME"
  | "SHA512"
  | "MD5"
  | "XXHASH64"
  | "XXHASH3"
  | "XXHASH128";

export const S3ChecksumAlgorithm = Schema.Literals([
  "CRC32",
  "CRC32C",
  "SHA1",
  "SHA256",
  "CRC64NVME",
  "SHA512",
  "MD5",
  "XXHASH64",
  "XXHASH3",
  "XXHASH128",
]).annotate({ identifier: "S3ChecksumAlgorithm" });

export type S3ObjectLockEventHold = "ON" | "OFF";

export const S3ObjectLockEventHold = Schema.Literals(["ON", "OFF"]).annotate({
  identifier: "S3ObjectLockEventHold",
});

export type S3ObjectLockEventHoldDuration = {
  readonly Days?: number;
  readonly Years?: number;
};

export const S3ObjectLockEventHoldDuration = awsXmlStruct(
  Schema.Struct({
    Days: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    Years: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "S3ObjectLockEventHoldDuration" }),
);

export type S3CopyObjectOperation = {
  readonly TargetResource?: string;
  readonly CannedAccessControlList?: S3CannedAccessControlList;
  readonly AccessControlGrants?: globalThis.ReadonlyArray<S3Grant>;
  readonly MetadataDirective?: S3MetadataDirective;
  readonly AnnotationDirective?: S3AnnotationDirective;
  readonly ModifiedSinceConstraint?: string;
  readonly NewObjectMetadata?: S3ObjectMetadata;
  readonly NewObjectTagging?: globalThis.ReadonlyArray<S3Tag>;
  readonly RedirectLocation?: string;
  readonly RequesterPays?: boolean;
  readonly StorageClass?: S3StorageClass;
  readonly UnModifiedSinceConstraint?: string;
  readonly SSEAwsKmsKeyId?: string;
  readonly TargetKeyPrefix?: string;
  readonly ObjectLockLegalHoldStatus?: S3ObjectLockLegalHoldStatus;
  readonly ObjectLockMode?: S3ObjectLockMode;
  readonly ObjectLockRetainUntilDate?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly ChecksumAlgorithm?: S3ChecksumAlgorithm;
  readonly ObjectLockEventHold?: S3ObjectLockEventHold;
  readonly ObjectLockEventHoldDuration?: S3ObjectLockEventHoldDuration;
};

export const S3CopyObjectOperation = awsXmlStruct(
  Schema.Struct({
    TargetResource: Schema.optionalKey(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^arn:[^:]+:(s3|s3express):",
          }),
        ),
    ),
    CannedAccessControlList: Schema.optionalKey(S3CannedAccessControlList),
    AccessControlGrants: Schema.optionalKey(
      awsXmlList(Schema.Array(S3Grant), "member"),
    ),
    MetadataDirective: Schema.optionalKey(S3MetadataDirective),
    AnnotationDirective: Schema.optionalKey(S3AnnotationDirective),
    ModifiedSinceConstraint: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    NewObjectMetadata: Schema.optionalKey(S3ObjectMetadata),
    NewObjectTagging: Schema.optionalKey(
      awsXmlList(Schema.Array(S3Tag), "member"),
    ),
    RedirectLocation: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    RequesterPays: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    StorageClass: Schema.optionalKey(S3StorageClass),
    UnModifiedSinceConstraint: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    SSEAwsKmsKeyId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      ),
    ),
    TargetKeyPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    ObjectLockLegalHoldStatus: Schema.optionalKey(S3ObjectLockLegalHoldStatus),
    ObjectLockMode: Schema.optionalKey(S3ObjectLockMode),
    ObjectLockRetainUntilDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    BucketKeyEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    ChecksumAlgorithm: Schema.optionalKey(S3ChecksumAlgorithm),
    ObjectLockEventHold: Schema.optionalKey(S3ObjectLockEventHold),
    ObjectLockEventHoldDuration: Schema.optionalKey(
      S3ObjectLockEventHoldDuration,
    ),
  }).annotate({ identifier: "S3CopyObjectOperation" }),
);

export type S3ObjectOwner = {
  readonly ID?: string;
  readonly DisplayName?: string;
};

export const S3ObjectOwner = awsXmlStruct(
  Schema.Struct({
    ID: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    DisplayName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "S3ObjectOwner" }),
);

export type S3AccessControlList = {
  readonly Owner: S3ObjectOwner;
  readonly Grants?: globalThis.ReadonlyArray<S3Grant>;
};

export const S3AccessControlList = Schema.Struct({
  Owner: S3ObjectOwner,
  Grants: Schema.optionalKey(awsXmlList(Schema.Array(S3Grant), "member")),
}).annotate({ identifier: "S3AccessControlList" });

export type S3AccessControlPolicy = {
  readonly AccessControlList?: S3AccessControlList;
  readonly CannedAccessControlList?: S3CannedAccessControlList;
};

export const S3AccessControlPolicy = awsXmlStruct(
  Schema.Struct({
    AccessControlList: Schema.optionalKey(S3AccessControlList),
    CannedAccessControlList: Schema.optionalKey(S3CannedAccessControlList),
  }).annotate({ identifier: "S3AccessControlPolicy" }),
);

export type S3SetObjectAclOperation = {
  readonly AccessControlPolicy?: S3AccessControlPolicy;
};

export const S3SetObjectAclOperation = awsXmlStruct(
  Schema.Struct({
    AccessControlPolicy: Schema.optionalKey(S3AccessControlPolicy),
  }).annotate({ identifier: "S3SetObjectAclOperation" }),
);

export type S3SetObjectTaggingOperation = {
  readonly TagSet?: globalThis.ReadonlyArray<S3Tag>;
};

export const S3SetObjectTaggingOperation = awsXmlStruct(
  Schema.Struct({
    TagSet: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
  }).annotate({ identifier: "S3SetObjectTaggingOperation" }),
);

export type S3DeleteObjectTaggingOperation = {
  readonly [x: string]: Schema.Json;
};

export const S3DeleteObjectTaggingOperation = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "S3DeleteObjectTaggingOperation" });

export type S3GlacierJobTier = "BULK" | "STANDARD";

export const S3GlacierJobTier = Schema.Literals(["BULK", "STANDARD"]).annotate({
  identifier: "S3GlacierJobTier",
});

export type S3InitiateRestoreObjectOperation = {
  readonly ExpirationInDays?: number;
  readonly GlacierJobTier?: S3GlacierJobTier;
};

export const S3InitiateRestoreObjectOperation = awsXmlStruct(
  Schema.Struct({
    ExpirationInDays: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    GlacierJobTier: Schema.optionalKey(S3GlacierJobTier),
  }).annotate({ identifier: "S3InitiateRestoreObjectOperation" }),
);

export type S3ObjectLockLegalHold = {
  readonly Status: S3ObjectLockLegalHoldStatus;
};

export const S3ObjectLockLegalHold = Schema.Struct({
  Status: S3ObjectLockLegalHoldStatus,
}).annotate({ identifier: "S3ObjectLockLegalHold" });

export type S3SetObjectLegalHoldOperation = {
  readonly LegalHold: S3ObjectLockLegalHold;
};

export const S3SetObjectLegalHoldOperation = Schema.Struct({
  LegalHold: S3ObjectLockLegalHold,
}).annotate({ identifier: "S3SetObjectLegalHoldOperation" });

export type S3ObjectLockRetentionMode = "COMPLIANCE" | "GOVERNANCE";

export const S3ObjectLockRetentionMode = Schema.Literals([
  "COMPLIANCE",
  "GOVERNANCE",
]).annotate({ identifier: "S3ObjectLockRetentionMode" });

export type S3ObjectLockRetentionEventHold = "ON" | "OFF";

export const S3ObjectLockRetentionEventHold = Schema.Literals([
  "ON",
  "OFF",
]).annotate({ identifier: "S3ObjectLockRetentionEventHold" });

export type S3ObjectLockRetentionEventHoldDuration = {
  readonly Days?: number;
  readonly Years?: number;
};

export const S3ObjectLockRetentionEventHoldDuration = awsXmlStruct(
  Schema.Struct({
    Days: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(36500).annotate({
          expected: "a value less than or equal to 36500",
        }),
      ),
    ),
    Years: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "S3ObjectLockRetentionEventHoldDuration" }),
);

export type S3Retention = {
  readonly RetainUntilDate?: string;
  readonly Mode?: S3ObjectLockRetentionMode;
  readonly EventHold?: S3ObjectLockRetentionEventHold;
  readonly EventHoldDuration?: S3ObjectLockRetentionEventHoldDuration;
};

export const S3Retention = awsXmlStruct(
  Schema.Struct({
    RetainUntilDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Mode: Schema.optionalKey(S3ObjectLockRetentionMode),
    EventHold: Schema.optionalKey(S3ObjectLockRetentionEventHold),
    EventHoldDuration: Schema.optionalKey(
      S3ObjectLockRetentionEventHoldDuration,
    ),
  }).annotate({ identifier: "S3Retention" }),
);

export type S3SetObjectRetentionOperation = {
  readonly BypassGovernanceRetention?: boolean;
  readonly Retention: S3Retention;
};

export const S3SetObjectRetentionOperation = Schema.Struct({
  BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
  Retention: S3Retention,
}).annotate({ identifier: "S3SetObjectRetentionOperation" });

export type S3ReplicateObjectOperation = { readonly [x: string]: Schema.Json };

export const S3ReplicateObjectOperation = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "S3ReplicateObjectOperation" });

export type ComputeObjectChecksumAlgorithm =
  | "CRC32"
  | "CRC32C"
  | "CRC64NVME"
  | "MD5"
  | "SHA1"
  | "SHA256"
  | "SHA512"
  | "XXHASH64"
  | "XXHASH3"
  | "XXHASH128";

export const ComputeObjectChecksumAlgorithm = Schema.Literals([
  "CRC32",
  "CRC32C",
  "CRC64NVME",
  "MD5",
  "SHA1",
  "SHA256",
  "SHA512",
  "XXHASH64",
  "XXHASH3",
  "XXHASH128",
]).annotate({ identifier: "ComputeObjectChecksumAlgorithm" });

export type ComputeObjectChecksumType = "FULL_OBJECT" | "COMPOSITE";

export const ComputeObjectChecksumType = Schema.Literals([
  "FULL_OBJECT",
  "COMPOSITE",
]).annotate({ identifier: "ComputeObjectChecksumType" });

export type S3ComputeObjectChecksumOperation = {
  readonly ChecksumAlgorithm?: ComputeObjectChecksumAlgorithm;
  readonly ChecksumType?: ComputeObjectChecksumType;
};

export const S3ComputeObjectChecksumOperation = awsXmlStruct(
  Schema.Struct({
    ChecksumAlgorithm: Schema.optionalKey(ComputeObjectChecksumAlgorithm),
    ChecksumType: Schema.optionalKey(ComputeObjectChecksumType),
  }).annotate({ identifier: "S3ComputeObjectChecksumOperation" }),
);

export type S3UpdateObjectEncryptionSSEKMS = {
  readonly KMSKeyArn: string;
  readonly BucketKeyEnabled?: boolean;
};

export const S3UpdateObjectEncryptionSSEKMS = Schema.Struct({
  KMSKeyArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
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
          "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      }),
    ),
  BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "S3UpdateObjectEncryptionSSEKMS" });

export type ObjectEncryption = {
  readonly SSEKMS?: S3UpdateObjectEncryptionSSEKMS;
};

export const ObjectEncryption = awsXmlStruct(
  Schema.Struct({
    SSEKMS: Schema.optionalKey(S3UpdateObjectEncryptionSSEKMS),
  }).annotate({ identifier: "ObjectEncryption" }),
  {
    SSEKMS: "SSE-KMS",
  },
);

export type S3UpdateObjectEncryptionOperation = {
  readonly ObjectEncryption?: ObjectEncryption;
};

export const S3UpdateObjectEncryptionOperation = awsXmlStruct(
  Schema.Struct({
    ObjectEncryption: Schema.optionalKey(ObjectEncryption),
  }).annotate({ identifier: "S3UpdateObjectEncryptionOperation" }),
);

export type JobOperation = {
  readonly LambdaInvoke?: LambdaInvokeOperation;
  readonly S3PutObjectCopy?: S3CopyObjectOperation;
  readonly S3PutObjectAcl?: S3SetObjectAclOperation;
  readonly S3PutObjectTagging?: S3SetObjectTaggingOperation;
  readonly S3DeleteObjectTagging?: S3DeleteObjectTaggingOperation;
  readonly S3InitiateRestoreObject?: S3InitiateRestoreObjectOperation;
  readonly S3PutObjectLegalHold?: S3SetObjectLegalHoldOperation;
  readonly S3PutObjectRetention?: S3SetObjectRetentionOperation;
  readonly S3ReplicateObject?: S3ReplicateObjectOperation;
  readonly S3ComputeObjectChecksum?: S3ComputeObjectChecksumOperation;
  readonly S3UpdateObjectEncryption?: S3UpdateObjectEncryptionOperation;
};

export const JobOperation = awsXmlStruct(
  Schema.Struct({
    LambdaInvoke: Schema.optionalKey(LambdaInvokeOperation),
    S3PutObjectCopy: Schema.optionalKey(S3CopyObjectOperation),
    S3PutObjectAcl: Schema.optionalKey(S3SetObjectAclOperation),
    S3PutObjectTagging: Schema.optionalKey(S3SetObjectTaggingOperation),
    S3DeleteObjectTagging: Schema.optionalKey(S3DeleteObjectTaggingOperation),
    S3InitiateRestoreObject: Schema.optionalKey(
      S3InitiateRestoreObjectOperation,
    ),
    S3PutObjectLegalHold: Schema.optionalKey(S3SetObjectLegalHoldOperation),
    S3PutObjectRetention: Schema.optionalKey(S3SetObjectRetentionOperation),
    S3ReplicateObject: Schema.optionalKey(S3ReplicateObjectOperation),
    S3ComputeObjectChecksum: Schema.optionalKey(
      S3ComputeObjectChecksumOperation,
    ),
    S3UpdateObjectEncryption: Schema.optionalKey(
      S3UpdateObjectEncryptionOperation,
    ),
  }).annotate({ identifier: "JobOperation" }),
);

export type JobReportFormat = "Report_CSV_20180820";

export const JobReportFormat = Schema.Literal("Report_CSV_20180820").annotate({
  identifier: "JobReportFormat",
});

export type JobReportScope = "AllTasks" | "FailedTasksOnly";

export const JobReportScope = Schema.Literals([
  "AllTasks",
  "FailedTasksOnly",
]).annotate({ identifier: "JobReportScope" });

export type JobReport = {
  readonly Bucket?: string;
  readonly Format?: JobReportFormat;
  readonly Enabled: boolean;
  readonly Prefix?: string;
  readonly ReportScope?: JobReportScope;
  readonly ExpectedBucketOwner?: string;
};

export const JobReport = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.check(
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
        Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")).annotate(
          { expected: "a string matching the RegExp ^arn:[^:]+:s3:" },
        ),
      ),
  ),
  Format: Schema.optionalKey(JobReportFormat),
  Enabled: Schema.Boolean.annotate({ default: false }),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ReportScope: Schema.optionalKey(JobReportScope),
  ExpectedBucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
}).annotate({ identifier: "JobReport" });

export type JobManifestFormat =
  | "S3BatchOperations_CSV_20180820"
  | "S3InventoryReport_CSV_20161130";

export const JobManifestFormat = Schema.Literals([
  "S3BatchOperations_CSV_20180820",
  "S3InventoryReport_CSV_20161130",
]).annotate({ identifier: "JobManifestFormat" });

export type JobManifestFieldName = "Ignore" | "Bucket" | "Key" | "VersionId";

export const JobManifestFieldName = Schema.Literals([
  "Ignore",
  "Bucket",
  "Key",
  "VersionId",
]).annotate({ identifier: "JobManifestFieldName" });

export type JobManifestSpec = {
  readonly Format: JobManifestFormat;
  readonly Fields?: globalThis.ReadonlyArray<JobManifestFieldName>;
};

export const JobManifestSpec = Schema.Struct({
  Format: JobManifestFormat,
  Fields: Schema.optionalKey(
    awsXmlList(Schema.Array(JobManifestFieldName), "member"),
  ),
}).annotate({ identifier: "JobManifestSpec" });

export type JobManifestLocation = {
  readonly ObjectArn: string;
  readonly ObjectVersionId?: string;
  readonly ETag: string;
};

export const JobManifestLocation = Schema.Struct({
  ObjectArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")).annotate({
        expected: "a string matching the RegExp ^arn:[^:]+:s3:",
      }),
    ),
  ObjectVersionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  ETag: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "JobManifestLocation" });

export type JobManifest = {
  readonly Spec: JobManifestSpec;
  readonly Location: JobManifestLocation;
};

export const JobManifest = Schema.Struct({
  Spec: JobManifestSpec,
  Location: JobManifestLocation,
}).annotate({ identifier: "JobManifest" });

export type SSES3Encryption = { readonly [x: string]: Schema.Json };

export const SSES3Encryption = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SSES3Encryption" });

export type SSEKMSEncryption = { readonly KeyId: string };

export const SSEKMSEncryption = Schema.Struct({
  KeyId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2000).annotate({
      expected: "a string with at most 2000 code points",
    }),
  ),
}).annotate({ identifier: "SSEKMSEncryption" });

export type GeneratedManifestEncryption = {
  readonly SSES3?: SSES3Encryption;
  readonly SSEKMS?: SSEKMSEncryption;
};

export const GeneratedManifestEncryption = awsXmlStruct(
  Schema.Struct({
    SSES3: Schema.optionalKey(SSES3Encryption),
    SSEKMS: Schema.optionalKey(SSEKMSEncryption),
  }).annotate({ identifier: "GeneratedManifestEncryption" }),
  {
    SSES3: "SSE-S3",
    SSEKMS: "SSE-KMS",
  },
);

export type GeneratedManifestFormat = "S3InventoryReport_CSV_20211130";

export const GeneratedManifestFormat = Schema.Literal(
  "S3InventoryReport_CSV_20211130",
).annotate({ identifier: "GeneratedManifestFormat" });

export type S3ManifestOutputLocation = {
  readonly ExpectedManifestBucketOwner?: string;
  readonly Bucket: string;
  readonly ManifestPrefix?: string;
  readonly ManifestEncryption?: GeneratedManifestEncryption;
  readonly ManifestFormat: GeneratedManifestFormat;
};

export const S3ManifestOutputLocation = Schema.Struct({
  ExpectedManifestBucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  Bucket: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")).annotate({
        expected: "a string matching the RegExp ^arn:[^:]+:s3:",
      }),
    ),
  ManifestPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ManifestEncryption: Schema.optionalKey(GeneratedManifestEncryption),
  ManifestFormat: GeneratedManifestFormat,
}).annotate({ identifier: "S3ManifestOutputLocation" });

export type ReplicationStatus = "COMPLETED" | "FAILED" | "REPLICA" | "NONE";

export const ReplicationStatus = Schema.Literals([
  "COMPLETED",
  "FAILED",
  "REPLICA",
  "NONE",
]).annotate({ identifier: "ReplicationStatus" });

export type KeyNameConstraint = {
  readonly MatchAnyPrefix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnySuffix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnySubstring?: globalThis.ReadonlyArray<string>;
};

export const KeyNameConstraint = awsXmlStruct(
  Schema.Struct({
    MatchAnyPrefix: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        "member",
      ),
    ),
    MatchAnySuffix: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        "member",
      ),
    ),
    MatchAnySubstring: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        "member",
      ),
    ),
  }).annotate({ identifier: "KeyNameConstraint" }),
);

export type SSES3Filter = { readonly [x: string]: Schema.Json };

export const SSES3Filter = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SSES3Filter" });

export type SSEKMSFilter = {
  readonly KmsKeyArn?: string;
  readonly BucketKeyEnabled?: boolean;
};

export const SSEKMSFilter = awsXmlStruct(
  Schema.Struct({
    KmsKeyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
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
              "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
          }),
        ),
    ),
    BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SSEKMSFilter" }),
);

export type DSSEKMSFilter = { readonly KmsKeyArn?: string };

export const DSSEKMSFilter = awsXmlStruct(
  Schema.Struct({
    KmsKeyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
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
              "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
          }),
        ),
    ),
  }).annotate({ identifier: "DSSEKMSFilter" }),
);

export type SSECFilter = { readonly [x: string]: Schema.Json };

export const SSECFilter = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SSECFilter" });

export type NotSSEFilter = { readonly [x: string]: Schema.Json };

export const NotSSEFilter = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "NotSSEFilter" });

export type ObjectEncryptionFilter =
  | { readonly SSES3: SSES3Filter }
  | { readonly SSEKMS: SSEKMSFilter }
  | { readonly DSSEKMS: DSSEKMSFilter }
  | { readonly SSEC: SSECFilter }
  | { readonly NOTSSE: NotSSEFilter };

export const ObjectEncryptionFilter = Schema.Union(
  [
    awsXmlStruct(
      Schema.Struct({ SSES3: SSES3Filter }).annotate({ title: "SSES3" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
        DSSEKMS: "DSSE-KMS",
        SSEC: "SSE-C",
        NOTSSE: "NOT-SSE",
      },
    ),
    awsXmlStruct(
      Schema.Struct({ SSEKMS: SSEKMSFilter }).annotate({ title: "SSEKMS" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
        DSSEKMS: "DSSE-KMS",
        SSEC: "SSE-C",
        NOTSSE: "NOT-SSE",
      },
    ),
    awsXmlStruct(
      Schema.Struct({ DSSEKMS: DSSEKMSFilter }).annotate({ title: "DSSEKMS" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
        DSSEKMS: "DSSE-KMS",
        SSEC: "SSE-C",
        NOTSSE: "NOT-SSE",
      },
    ),
    awsXmlStruct(
      Schema.Struct({ SSEC: SSECFilter }).annotate({ title: "SSEC" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
        DSSEKMS: "DSSE-KMS",
        SSEC: "SSE-C",
        NOTSSE: "NOT-SSE",
      },
    ),
    awsXmlStruct(
      Schema.Struct({ NOTSSE: NotSSEFilter }).annotate({ title: "NOTSSE" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
        DSSEKMS: "DSSE-KMS",
        SSEC: "SSE-C",
        NOTSSE: "NOT-SSE",
      },
    ),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ObjectEncryptionFilter" });

export type JobManifestGeneratorFilter = {
  readonly EligibleForReplication?: boolean;
  readonly CreatedAfter?: string;
  readonly CreatedBefore?: string;
  readonly ObjectReplicationStatuses?: globalThis.ReadonlyArray<ReplicationStatus>;
  readonly KeyNameConstraint?: KeyNameConstraint;
  readonly ObjectSizeGreaterThanBytes?: number;
  readonly ObjectSizeLessThanBytes?: number;
  readonly MatchAnyStorageClass?: globalThis.ReadonlyArray<S3StorageClass>;
  readonly MatchAnyObjectEncryption?: globalThis.ReadonlyArray<ObjectEncryptionFilter>;
};

export const JobManifestGeneratorFilter = awsXmlStruct(
  Schema.Struct({
    EligibleForReplication: Schema.optionalKey(Schema.Boolean),
    CreatedAfter: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    CreatedBefore: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ObjectReplicationStatuses: Schema.optionalKey(
      awsXmlList(Schema.Array(ReplicationStatus), "member"),
    ),
    KeyNameConstraint: Schema.optionalKey(KeyNameConstraint),
    ObjectSizeGreaterThanBytes: Schema.optionalKey(Schema.Finite),
    ObjectSizeLessThanBytes: Schema.optionalKey(Schema.Finite),
    MatchAnyStorageClass: Schema.optionalKey(
      awsXmlList(Schema.Array(S3StorageClass), "member"),
    ),
    MatchAnyObjectEncryption: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ObjectEncryptionFilter)
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
        "ObjectEncryption",
      ),
    ),
  }).annotate({ identifier: "JobManifestGeneratorFilter" }),
);

export type S3JobManifestGenerator = {
  readonly ExpectedBucketOwner?: string;
  readonly SourceBucket: string;
  readonly ManifestOutputLocation?: S3ManifestOutputLocation;
  readonly Filter?: JobManifestGeneratorFilter;
  readonly EnableManifestOutput: boolean;
};

export const S3JobManifestGenerator = Schema.Struct({
  ExpectedBucketOwner: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  SourceBucket: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")).annotate({
        expected: "a string matching the RegExp ^arn:[^:]+:s3:",
      }),
    ),
  ManifestOutputLocation: Schema.optionalKey(S3ManifestOutputLocation),
  Filter: Schema.optionalKey(JobManifestGeneratorFilter),
  EnableManifestOutput: Schema.Boolean.annotate({ default: false }),
}).annotate({ identifier: "S3JobManifestGenerator" });

export type JobManifestGenerator = {
  readonly S3JobManifestGenerator: S3JobManifestGenerator;
};

export const JobManifestGenerator = Schema.Union(
  [
    Schema.Struct({ S3JobManifestGenerator: S3JobManifestGenerator }).annotate({
      title: "S3JobManifestGenerator",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "JobManifestGenerator" });

export type Region = {
  readonly Bucket: string;
  readonly BucketAccountId?: string;
};

export const Region = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  BucketAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
}).annotate({ identifier: "Region" });

export type CreateMultiRegionAccessPointInput = {
  readonly Name: string;
  readonly PublicAccessBlock?: PublicAccessBlockConfiguration;
  readonly Regions: globalThis.ReadonlyArray<Region>;
};

export const CreateMultiRegionAccessPointInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
      }),
    ),
  PublicAccessBlock: Schema.optionalKey(PublicAccessBlockConfiguration),
  Regions: awsXmlList(Schema.Array(Region), "Region"),
}).annotate({ identifier: "CreateMultiRegionAccessPointInput" });

export type MatchObjectAge = {
  readonly DaysGreaterThan?: number;
  readonly DaysLessThan?: number;
};

export const MatchObjectAge = awsXmlStruct(
  Schema.Struct({
    DaysGreaterThan: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    DaysLessThan: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "MatchObjectAge" }),
);

export type MatchObjectSize = {
  readonly BytesGreaterThan?: number;
  readonly BytesLessThan?: number;
};

export const MatchObjectSize = awsXmlStruct(
  Schema.Struct({
    BytesGreaterThan: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    BytesLessThan: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "MatchObjectSize" }),
);

export type StorageLensGroupAndOperator = {
  readonly MatchAnyPrefix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnySuffix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnyTag?: globalThis.ReadonlyArray<S3Tag>;
  readonly MatchObjectAge?: MatchObjectAge;
  readonly MatchObjectSize?: MatchObjectSize;
};

export const StorageLensGroupAndOperator = awsXmlStruct(
  Schema.Struct({
    MatchAnyPrefix: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Prefix"),
    ),
    MatchAnySuffix: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Suffix"),
    ),
    MatchAnyTag: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "Tag")),
    MatchObjectAge: Schema.optionalKey(MatchObjectAge),
    MatchObjectSize: Schema.optionalKey(MatchObjectSize),
  }).annotate({ identifier: "StorageLensGroupAndOperator" }),
);

export type StorageLensGroupOrOperator = {
  readonly MatchAnyPrefix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnySuffix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnyTag?: globalThis.ReadonlyArray<S3Tag>;
  readonly MatchObjectAge?: MatchObjectAge;
  readonly MatchObjectSize?: MatchObjectSize;
};

export const StorageLensGroupOrOperator = awsXmlStruct(
  Schema.Struct({
    MatchAnyPrefix: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Prefix"),
    ),
    MatchAnySuffix: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Suffix"),
    ),
    MatchAnyTag: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "Tag")),
    MatchObjectAge: Schema.optionalKey(MatchObjectAge),
    MatchObjectSize: Schema.optionalKey(MatchObjectSize),
  }).annotate({ identifier: "StorageLensGroupOrOperator" }),
);

export type StorageLensGroupFilter = {
  readonly MatchAnyPrefix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnySuffix?: globalThis.ReadonlyArray<string>;
  readonly MatchAnyTag?: globalThis.ReadonlyArray<S3Tag>;
  readonly MatchObjectAge?: MatchObjectAge;
  readonly MatchObjectSize?: MatchObjectSize;
  readonly And?: StorageLensGroupAndOperator;
  readonly Or?: StorageLensGroupOrOperator;
};

export const StorageLensGroupFilter = awsXmlStruct(
  Schema.Struct({
    MatchAnyPrefix: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Prefix"),
    ),
    MatchAnySuffix: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Suffix"),
    ),
    MatchAnyTag: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "Tag")),
    MatchObjectAge: Schema.optionalKey(MatchObjectAge),
    MatchObjectSize: Schema.optionalKey(MatchObjectSize),
    And: Schema.optionalKey(StorageLensGroupAndOperator),
    Or: Schema.optionalKey(StorageLensGroupOrOperator),
  }).annotate({ identifier: "StorageLensGroupFilter" }),
);

export type StorageLensGroup = {
  readonly Name: string;
  readonly Filter: StorageLensGroupFilter;
  readonly StorageLensGroupArn?: string;
};

export const StorageLensGroup = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  Filter: StorageLensGroupFilter,
  StorageLensGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
        }),
      ),
  ),
}).annotate({ identifier: "StorageLensGroup" });

export type DeleteMultiRegionAccessPointInput = { readonly Name: string };

export const DeleteMultiRegionAccessPointInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
      }),
    ),
}).annotate({ identifier: "DeleteMultiRegionAccessPointInput" });

export type JobStatus =
  | "Active"
  | "Cancelled"
  | "Cancelling"
  | "Complete"
  | "Completing"
  | "Failed"
  | "Failing"
  | "New"
  | "Paused"
  | "Pausing"
  | "Preparing"
  | "Ready"
  | "Suspended";

export const JobStatus = Schema.Literals([
  "Active",
  "Cancelled",
  "Cancelling",
  "Complete",
  "Completing",
  "Failed",
  "Failing",
  "New",
  "Paused",
  "Pausing",
  "Preparing",
  "Ready",
  "Suspended",
]).annotate({ identifier: "JobStatus" });

export type JobTimers = { readonly ElapsedTimeInActiveSeconds?: number };

export const JobTimers = awsXmlStruct(
  Schema.Struct({
    ElapsedTimeInActiveSeconds: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "JobTimers" }),
);

export type JobProgressSummary = {
  readonly TotalNumberOfTasks?: number;
  readonly NumberOfTasksSucceeded?: number;
  readonly NumberOfTasksFailed?: number;
  readonly Timers?: JobTimers;
};

export const JobProgressSummary = awsXmlStruct(
  Schema.Struct({
    TotalNumberOfTasks: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    NumberOfTasksSucceeded: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    NumberOfTasksFailed: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Timers: Schema.optionalKey(JobTimers),
  }).annotate({ identifier: "JobProgressSummary" }),
);

export type JobFailure = {
  readonly FailureCode?: string;
  readonly FailureReason?: string;
};

export const JobFailure = awsXmlStruct(
  Schema.Struct({
    FailureCode: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    FailureReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "JobFailure" }),
);

export type S3GeneratedManifestDescriptor = {
  readonly Format?: GeneratedManifestFormat;
  readonly Location?: JobManifestLocation;
};

export const S3GeneratedManifestDescriptor = awsXmlStruct(
  Schema.Struct({
    Format: Schema.optionalKey(GeneratedManifestFormat),
    Location: Schema.optionalKey(JobManifestLocation),
  }).annotate({ identifier: "S3GeneratedManifestDescriptor" }),
);

export type JobDescriptor = {
  readonly JobId?: string;
  readonly ConfirmationRequired?: boolean;
  readonly Description?: string;
  readonly JobArn?: string;
  readonly Status?: JobStatus;
  readonly Manifest?: JobManifest;
  readonly Operation?: JobOperation;
  readonly Priority?: number;
  readonly ProgressSummary?: JobProgressSummary;
  readonly StatusUpdateReason?: string;
  readonly FailureReasons?: globalThis.ReadonlyArray<JobFailure>;
  readonly Report?: JobReport;
  readonly CreationTime?: string;
  readonly TerminationDate?: string;
  readonly RoleArn?: string;
  readonly SuspendedDate?: string;
  readonly SuspendedCause?: string;
  readonly ManifestGenerator?: JobManifestGenerator;
  readonly GeneratedManifestDescriptor?: S3GeneratedManifestDescriptor;
};

export const JobDescriptor = awsXmlStruct(
  Schema.Struct({
    JobId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
          }),
        ),
    ),
    ConfirmationRequired: Schema.optionalKey(Schema.Boolean),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    JobArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp(
              "^arn:[^:]+:s3:[a-zA-Z0-9\\-]+:\\d{12}:job\\/",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:s3:[a-zA-Z0-9\\-]+:\\d{12}:job\\/",
          }),
        ),
    ),
    Status: Schema.optionalKey(JobStatus),
    Manifest: Schema.optionalKey(JobManifest),
    Operation: Schema.optionalKey(JobOperation),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
    ),
    ProgressSummary: Schema.optionalKey(JobProgressSummary),
    StatusUpdateReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    FailureReasons: Schema.optionalKey(
      awsXmlList(Schema.Array(JobFailure), "member"),
    ),
    Report: Schema.optionalKey(JobReport),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TerminationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    RoleArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
          }),
        ),
    ),
    SuspendedDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    SuspendedCause: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    ManifestGenerator: Schema.optionalKey(JobManifestGenerator),
    GeneratedManifestDescriptor: Schema.optionalKey(
      S3GeneratedManifestDescriptor,
    ),
  }).annotate({ identifier: "JobDescriptor" }),
);

export type AsyncOperationName =
  | "CreateMultiRegionAccessPoint"
  | "DeleteMultiRegionAccessPoint"
  | "PutMultiRegionAccessPointPolicy";

export const AsyncOperationName = Schema.Literals([
  "CreateMultiRegionAccessPoint",
  "DeleteMultiRegionAccessPoint",
  "PutMultiRegionAccessPointPolicy",
]).annotate({ identifier: "AsyncOperationName" });

export type PutMultiRegionAccessPointPolicyInput = {
  readonly Name: string;
  readonly Policy: string;
};

export const PutMultiRegionAccessPointPolicyInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
      }),
    ),
  Policy: Schema.String,
}).annotate({ identifier: "PutMultiRegionAccessPointPolicyInput" });

export type AsyncRequestParameters = {
  readonly CreateMultiRegionAccessPointRequest?: CreateMultiRegionAccessPointInput;
  readonly DeleteMultiRegionAccessPointRequest?: DeleteMultiRegionAccessPointInput;
  readonly PutMultiRegionAccessPointPolicyRequest?: PutMultiRegionAccessPointPolicyInput;
};

export const AsyncRequestParameters = awsXmlStruct(
  Schema.Struct({
    CreateMultiRegionAccessPointRequest: Schema.optionalKey(
      CreateMultiRegionAccessPointInput,
    ),
    DeleteMultiRegionAccessPointRequest: Schema.optionalKey(
      DeleteMultiRegionAccessPointInput,
    ),
    PutMultiRegionAccessPointPolicyRequest: Schema.optionalKey(
      PutMultiRegionAccessPointPolicyInput,
    ),
  }).annotate({ identifier: "AsyncRequestParameters" }),
);

export type MultiRegionAccessPointRegionalResponse = {
  readonly Name?: string;
  readonly RequestStatus?: string;
};

export const MultiRegionAccessPointRegionalResponse = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    RequestStatus: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MultiRegionAccessPointRegionalResponse" }),
);

export type MultiRegionAccessPointsAsyncResponse = {
  readonly Regions?: globalThis.ReadonlyArray<MultiRegionAccessPointRegionalResponse>;
};

export const MultiRegionAccessPointsAsyncResponse = awsXmlStruct(
  Schema.Struct({
    Regions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(MultiRegionAccessPointRegionalResponse),
        "Region",
      ),
    ),
  }).annotate({ identifier: "MultiRegionAccessPointsAsyncResponse" }),
);

export type AsyncErrorDetails = {
  readonly Code?: string;
  readonly Message?: string;
  readonly Resource?: string;
  readonly RequestId?: string;
};

export const AsyncErrorDetails = awsXmlStruct(
  Schema.Struct({
    Code: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    Resource: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    RequestId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "AsyncErrorDetails" }),
);

export type AsyncResponseDetails = {
  readonly MultiRegionAccessPointDetails?: MultiRegionAccessPointsAsyncResponse;
  readonly ErrorDetails?: AsyncErrorDetails;
};

export const AsyncResponseDetails = awsXmlStruct(
  Schema.Struct({
    MultiRegionAccessPointDetails: Schema.optionalKey(
      MultiRegionAccessPointsAsyncResponse,
    ),
    ErrorDetails: Schema.optionalKey(AsyncErrorDetails),
  }).annotate({ identifier: "AsyncResponseDetails" }),
);

export type AsyncOperation = {
  readonly CreationTime?: string;
  readonly Operation?: AsyncOperationName;
  readonly RequestTokenARN?: string;
  readonly RequestParameters?: AsyncRequestParameters;
  readonly RequestStatus?: string;
  readonly ResponseDetails?: AsyncResponseDetails;
};

export const AsyncOperation = awsXmlStruct(
  Schema.Struct({
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Operation: Schema.optionalKey(AsyncOperationName),
    RequestTokenARN: Schema.optionalKey(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp("^arn:.+$", "u")).annotate({
            expected: "a string matching the RegExp ^arn:.+$",
          }),
        ),
    ),
    RequestParameters: Schema.optionalKey(AsyncRequestParameters),
    RequestStatus: Schema.optionalKey(Schema.String),
    ResponseDetails: Schema.optionalKey(AsyncResponseDetails),
  }).annotate({ identifier: "AsyncOperation" }),
);

export type NetworkOrigin = "Internet" | "VPC";

export const NetworkOrigin = Schema.Literals(["Internet", "VPC"]).annotate({
  identifier: "NetworkOrigin",
});

export type Endpoints = { readonly [x: string]: string };

export const Endpoints = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Endpoints",
  }),
);

export type PolicyStatus = { readonly IsPublic?: boolean };

export const PolicyStatus = awsXmlStruct(
  Schema.Struct({
    IsPublic: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "PolicyStatus" }),
);

export type LifecycleExpiration = {
  readonly Date?: string;
  readonly Days?: number;
  readonly ExpiredObjectDeleteMarker?: boolean;
};

export const LifecycleExpiration = awsXmlStruct(
  Schema.Struct({
    Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
    Days: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpiredObjectDeleteMarker: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "LifecycleExpiration" }),
);

export type LifecycleRuleAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<S3Tag>;
  readonly ObjectSizeGreaterThan?: number;
  readonly ObjectSizeLessThan?: number;
};

export const LifecycleRuleAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
    ObjectSizeGreaterThan: Schema.optionalKey(Schema.Finite),
    ObjectSizeLessThan: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "LifecycleRuleAndOperator" }),
);

export type LifecycleRuleFilter = {
  readonly Prefix?: string;
  readonly Tag?: S3Tag;
  readonly And?: LifecycleRuleAndOperator;
  readonly ObjectSizeGreaterThan?: number;
  readonly ObjectSizeLessThan?: number;
};

export const LifecycleRuleFilter = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tag: Schema.optionalKey(S3Tag),
    And: Schema.optionalKey(LifecycleRuleAndOperator),
    ObjectSizeGreaterThan: Schema.optionalKey(Schema.Finite),
    ObjectSizeLessThan: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "LifecycleRuleFilter" }),
);

export type ExpirationStatus = "Enabled" | "Disabled";

export const ExpirationStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ExpirationStatus" });

export type TransitionStorageClass =
  | "GLACIER"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "INTELLIGENT_TIERING"
  | "DEEP_ARCHIVE";

export const TransitionStorageClass = Schema.Literals([
  "GLACIER",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "DEEP_ARCHIVE",
]).annotate({ identifier: "TransitionStorageClass" });

export type Transition = {
  readonly Date?: string;
  readonly Days?: number;
  readonly StorageClass?: TransitionStorageClass;
};

export const Transition = awsXmlStruct(
  Schema.Struct({
    Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
    Days: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageClass: Schema.optionalKey(TransitionStorageClass),
  }).annotate({ identifier: "Transition" }),
);

export type NoncurrentVersionTransition = {
  readonly NoncurrentDays?: number;
  readonly StorageClass?: TransitionStorageClass;
};

export const NoncurrentVersionTransition = awsXmlStruct(
  Schema.Struct({
    NoncurrentDays: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StorageClass: Schema.optionalKey(TransitionStorageClass),
  }).annotate({ identifier: "NoncurrentVersionTransition" }),
);

export type NoncurrentVersionExpiration = {
  readonly NoncurrentDays?: number;
  readonly NewerNoncurrentVersions?: number;
};

export const NoncurrentVersionExpiration = awsXmlStruct(
  Schema.Struct({
    NoncurrentDays: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    NewerNoncurrentVersions: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "NoncurrentVersionExpiration" }),
);

export type AbortIncompleteMultipartUpload = {
  readonly DaysAfterInitiation?: number;
};

export const AbortIncompleteMultipartUpload = awsXmlStruct(
  Schema.Struct({
    DaysAfterInitiation: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AbortIncompleteMultipartUpload" }),
);

export type LifecycleRule = {
  readonly Expiration?: LifecycleExpiration;
  readonly ID?: string;
  readonly Filter?: LifecycleRuleFilter;
  readonly Status: ExpirationStatus;
  readonly Transitions?: globalThis.ReadonlyArray<Transition>;
  readonly NoncurrentVersionTransitions?: globalThis.ReadonlyArray<NoncurrentVersionTransition>;
  readonly NoncurrentVersionExpiration?: NoncurrentVersionExpiration;
  readonly AbortIncompleteMultipartUpload?: AbortIncompleteMultipartUpload;
};

export const LifecycleRule = Schema.Struct({
  Expiration: Schema.optionalKey(LifecycleExpiration),
  ID: Schema.optionalKey(Schema.String),
  Filter: Schema.optionalKey(LifecycleRuleFilter),
  Status: ExpirationStatus,
  Transitions: Schema.optionalKey(
    awsXmlList(Schema.Array(Transition), "Transition"),
  ),
  NoncurrentVersionTransitions: Schema.optionalKey(
    awsXmlList(
      Schema.Array(NoncurrentVersionTransition),
      "NoncurrentVersionTransition",
    ),
  ),
  NoncurrentVersionExpiration: Schema.optionalKey(NoncurrentVersionExpiration),
  AbortIncompleteMultipartUpload: Schema.optionalKey(
    AbortIncompleteMultipartUpload,
  ),
}).annotate({ identifier: "LifecycleRule" });

export type ReplicationRuleAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<S3Tag>;
};

export const ReplicationRuleAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
  }).annotate({ identifier: "ReplicationRuleAndOperator" }),
);

export type ReplicationRuleFilter = {
  readonly Prefix?: string;
  readonly Tag?: S3Tag;
  readonly And?: ReplicationRuleAndOperator;
};

export const ReplicationRuleFilter = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tag: Schema.optionalKey(S3Tag),
    And: Schema.optionalKey(ReplicationRuleAndOperator),
  }).annotate({ identifier: "ReplicationRuleFilter" }),
);

export type ReplicationRuleStatus = "Enabled" | "Disabled";

export const ReplicationRuleStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicationRuleStatus" });

export type SseKmsEncryptedObjectsStatus = "Enabled" | "Disabled";

export const SseKmsEncryptedObjectsStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "SseKmsEncryptedObjectsStatus" });

export type SseKmsEncryptedObjects = {
  readonly Status: SseKmsEncryptedObjectsStatus;
};

export const SseKmsEncryptedObjects = Schema.Struct({
  Status: SseKmsEncryptedObjectsStatus,
}).annotate({ identifier: "SseKmsEncryptedObjects" });

export type ReplicaModificationsStatus = "Enabled" | "Disabled";

export const ReplicaModificationsStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicaModificationsStatus" });

export type ReplicaModifications = {
  readonly Status: ReplicaModificationsStatus;
};

export const ReplicaModifications = Schema.Struct({
  Status: ReplicaModificationsStatus,
}).annotate({ identifier: "ReplicaModifications" });

export type SourceSelectionCriteria = {
  readonly SseKmsEncryptedObjects?: SseKmsEncryptedObjects;
  readonly ReplicaModifications?: ReplicaModifications;
};

export const SourceSelectionCriteria = awsXmlStruct(
  Schema.Struct({
    SseKmsEncryptedObjects: Schema.optionalKey(SseKmsEncryptedObjects),
    ReplicaModifications: Schema.optionalKey(ReplicaModifications),
  }).annotate({ identifier: "SourceSelectionCriteria" }),
);

export type ExistingObjectReplicationStatus = "Enabled" | "Disabled";

export const ExistingObjectReplicationStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ExistingObjectReplicationStatus" });

export type ExistingObjectReplication = {
  readonly Status: ExistingObjectReplicationStatus;
};

export const ExistingObjectReplication = Schema.Struct({
  Status: ExistingObjectReplicationStatus,
}).annotate({ identifier: "ExistingObjectReplication" });

export type ReplicationTimeStatus = "Enabled" | "Disabled";

export const ReplicationTimeStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicationTimeStatus" });

export type ReplicationTimeValue = { readonly Minutes?: number };

export const ReplicationTimeValue = awsXmlStruct(
  Schema.Struct({ Minutes: Schema.optionalKey(Schema.Finite) }).annotate({
    identifier: "ReplicationTimeValue",
  }),
);

export type ReplicationTime = {
  readonly Status: ReplicationTimeStatus;
  readonly Time: ReplicationTimeValue;
};

export const ReplicationTime = Schema.Struct({
  Status: ReplicationTimeStatus,
  Time: ReplicationTimeValue,
}).annotate({ identifier: "ReplicationTime" });

export type OwnerOverride = "Destination";

export const OwnerOverride = Schema.Literal("Destination").annotate({
  identifier: "OwnerOverride",
});

export type AccessControlTranslation = { readonly Owner: OwnerOverride };

export const AccessControlTranslation = Schema.Struct({
  Owner: OwnerOverride,
}).annotate({ identifier: "AccessControlTranslation" });

export type EncryptionConfiguration = { readonly ReplicaKmsKeyID?: string };

export const EncryptionConfiguration = awsXmlStruct(
  Schema.Struct({
    ReplicaKmsKeyID: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type MetricsStatus = "Enabled" | "Disabled";

export const MetricsStatus = Schema.Literals(["Enabled", "Disabled"]).annotate({
  identifier: "MetricsStatus",
});

export type Metrics = {
  readonly Status: MetricsStatus;
  readonly EventThreshold?: ReplicationTimeValue;
};

export const Metrics = Schema.Struct({
  Status: MetricsStatus,
  EventThreshold: Schema.optionalKey(ReplicationTimeValue),
}).annotate({ identifier: "Metrics" });

export type ReplicationStorageClass =
  | "STANDARD"
  | "REDUCED_REDUNDANCY"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "INTELLIGENT_TIERING"
  | "GLACIER"
  | "DEEP_ARCHIVE"
  | "OUTPOSTS"
  | "GLACIER_IR";

export const ReplicationStorageClass = Schema.Literals([
  "STANDARD",
  "REDUCED_REDUNDANCY",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "GLACIER",
  "DEEP_ARCHIVE",
  "OUTPOSTS",
  "GLACIER_IR",
]).annotate({ identifier: "ReplicationStorageClass" });

export type Destination = {
  readonly Account?: string;
  readonly Bucket: string;
  readonly ReplicationTime?: ReplicationTime;
  readonly AccessControlTranslation?: AccessControlTranslation;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly Metrics?: Metrics;
  readonly StorageClass?: ReplicationStorageClass;
};

export const Destination = Schema.Struct({
  Account: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  Bucket: Schema.String,
  ReplicationTime: Schema.optionalKey(ReplicationTime),
  AccessControlTranslation: Schema.optionalKey(AccessControlTranslation),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  Metrics: Schema.optionalKey(Metrics),
  StorageClass: Schema.optionalKey(ReplicationStorageClass),
}).annotate({ identifier: "Destination" });

export type DeleteMarkerReplicationStatus = "Enabled" | "Disabled";

export const DeleteMarkerReplicationStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "DeleteMarkerReplicationStatus" });

export type DeleteMarkerReplication = {
  readonly Status: DeleteMarkerReplicationStatus;
};

export const DeleteMarkerReplication = Schema.Struct({
  Status: DeleteMarkerReplicationStatus,
}).annotate({ identifier: "DeleteMarkerReplication" });

export type ReplicationRule = {
  readonly ID?: string;
  readonly Priority?: number;
  readonly Prefix?: string;
  readonly Filter?: ReplicationRuleFilter;
  readonly Status: ReplicationRuleStatus;
  readonly SourceSelectionCriteria?: SourceSelectionCriteria;
  readonly ExistingObjectReplication?: ExistingObjectReplication;
  readonly Destination: Destination;
  readonly DeleteMarkerReplication?: DeleteMarkerReplication;
  readonly Bucket: string;
};

export const ReplicationRule = Schema.Struct({
  ID: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String),
  Filter: Schema.optionalKey(ReplicationRuleFilter),
  Status: ReplicationRuleStatus,
  SourceSelectionCriteria: Schema.optionalKey(SourceSelectionCriteria),
  ExistingObjectReplication: Schema.optionalKey(ExistingObjectReplication),
  Destination: Destination,
  DeleteMarkerReplication: Schema.optionalKey(DeleteMarkerReplication),
  Bucket: Schema.String,
}).annotate({ identifier: "ReplicationRule" });

export type ReplicationConfiguration = {
  readonly Role: string;
  readonly Rules: globalThis.ReadonlyArray<ReplicationRule>;
};

export const ReplicationConfiguration = Schema.Struct({
  Role: Schema.String,
  Rules: awsXmlList(Schema.Array(ReplicationRule), "Rule"),
}).annotate({ identifier: "ReplicationConfiguration" });

export type BucketVersioningStatus = "Enabled" | "Suspended";

export const BucketVersioningStatus = Schema.Literals([
  "Enabled",
  "Suspended",
]).annotate({ identifier: "BucketVersioningStatus" });

export type MFADeleteStatus = "Enabled" | "Disabled";

export const MFADeleteStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "MFADeleteStatus" });

export type Privilege = "Minimal" | "Default";

export const Privilege = Schema.Literals(["Minimal", "Default"]).annotate({
  identifier: "Privilege",
});

export type Credentials = {
  readonly AccessKeyId?: string;
  readonly SecretAccessKey?: string;
  readonly SessionToken?: string;
  readonly Expiration?: string;
};

export const Credentials = awsXmlStruct(
  Schema.Struct({
    AccessKeyId: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SecretAccessKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SessionToken: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    Expiration: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ format: "password", identifier: "Credentials" }),
);

export type MultiRegionAccessPointStatus =
  | "READY"
  | "INCONSISTENT_ACROSS_REGIONS"
  | "CREATING"
  | "PARTIALLY_CREATED"
  | "PARTIALLY_DELETED"
  | "DELETING";

export const MultiRegionAccessPointStatus = Schema.Literals([
  "READY",
  "INCONSISTENT_ACROSS_REGIONS",
  "CREATING",
  "PARTIALLY_CREATED",
  "PARTIALLY_DELETED",
  "DELETING",
]).annotate({ identifier: "MultiRegionAccessPointStatus" });

export type RegionReport = {
  readonly Bucket?: string;
  readonly Region?: string;
  readonly BucketAccountId?: string;
};

export const RegionReport = awsXmlStruct(
  Schema.Struct({
    Bucket: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    Region: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    BucketAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    ),
  }).annotate({ identifier: "RegionReport" }),
);

export type MultiRegionAccessPointReport = {
  readonly Name?: string;
  readonly Alias?: string;
  readonly CreatedAt?: string;
  readonly PublicAccessBlock?: PublicAccessBlockConfiguration;
  readonly Status?: MultiRegionAccessPointStatus;
  readonly Regions?: globalThis.ReadonlyArray<RegionReport>;
};

export const MultiRegionAccessPointReport = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
          }),
        ),
    ),
    Alias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z][a-z0-9]*[.]mrap$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-z][a-z0-9]*[.]mrap$",
          }),
        ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PublicAccessBlock: Schema.optionalKey(PublicAccessBlockConfiguration),
    Status: Schema.optionalKey(MultiRegionAccessPointStatus),
    Regions: Schema.optionalKey(
      awsXmlList(Schema.Array(RegionReport), "Region"),
    ),
  }).annotate({ identifier: "MultiRegionAccessPointReport" }),
);

export type EstablishedMultiRegionAccessPointPolicy = {
  readonly Policy?: string;
};

export const EstablishedMultiRegionAccessPointPolicy = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "EstablishedMultiRegionAccessPointPolicy",
  }),
);

export type ProposedMultiRegionAccessPointPolicy = { readonly Policy?: string };

export const ProposedMultiRegionAccessPointPolicy = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "ProposedMultiRegionAccessPointPolicy",
  }),
);

export type MultiRegionAccessPointPolicyDocument = {
  readonly Established?: EstablishedMultiRegionAccessPointPolicy;
  readonly Proposed?: ProposedMultiRegionAccessPointPolicy;
};

export const MultiRegionAccessPointPolicyDocument = awsXmlStruct(
  Schema.Struct({
    Established: Schema.optionalKey(EstablishedMultiRegionAccessPointPolicy),
    Proposed: Schema.optionalKey(ProposedMultiRegionAccessPointPolicy),
  }).annotate({ identifier: "MultiRegionAccessPointPolicyDocument" }),
);

export type MultiRegionAccessPointRoute = {
  readonly Bucket?: string;
  readonly Region?: string;
  readonly TrafficDialPercentage: number;
};

export const MultiRegionAccessPointRoute = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  TrafficDialPercentage: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0).annotate({
      expected: "a value greater than or equal to 0",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(100).annotate({
      expected: "a value less than or equal to 100",
    }),
  ),
}).annotate({ identifier: "MultiRegionAccessPointRoute" });

export type ActivityMetrics = { readonly IsEnabled?: boolean };

export const ActivityMetrics = awsXmlStruct(
  Schema.Struct({
    IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ActivityMetrics" }),
);

export type SelectionCriteria = {
  readonly Delimiter?: string;
  readonly MaxDepth?: number;
  readonly MinStorageBytesPercentage?: number;
};

export const SelectionCriteria = awsXmlStruct(
  Schema.Struct({
    Delimiter: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1).annotate({
          expected: "a string with at most 1 code points",
        }),
      ),
    ),
    MaxDepth: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    MinStorageBytesPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
  }).annotate({ identifier: "SelectionCriteria" }),
);

export type PrefixLevelStorageMetrics = {
  readonly IsEnabled?: boolean;
  readonly SelectionCriteria?: SelectionCriteria;
};

export const PrefixLevelStorageMetrics = awsXmlStruct(
  Schema.Struct({
    IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    SelectionCriteria: Schema.optionalKey(SelectionCriteria),
  }).annotate({ identifier: "PrefixLevelStorageMetrics" }),
);

export type PrefixLevel = {
  readonly StorageMetrics: PrefixLevelStorageMetrics;
};

export const PrefixLevel = Schema.Struct({
  StorageMetrics: PrefixLevelStorageMetrics,
}).annotate({ identifier: "PrefixLevel" });

export type AdvancedCostOptimizationMetrics = { readonly IsEnabled?: boolean };

export const AdvancedCostOptimizationMetrics = awsXmlStruct(
  Schema.Struct({
    IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AdvancedCostOptimizationMetrics" }),
);

export type AdvancedDataProtectionMetrics = { readonly IsEnabled?: boolean };

export const AdvancedDataProtectionMetrics = awsXmlStruct(
  Schema.Struct({
    IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AdvancedDataProtectionMetrics" }),
);

export type DetailedStatusCodesMetrics = { readonly IsEnabled?: boolean };

export const DetailedStatusCodesMetrics = awsXmlStruct(
  Schema.Struct({
    IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "DetailedStatusCodesMetrics" }),
);

export type AdvancedPerformanceMetrics = { readonly IsEnabled?: boolean };

export const AdvancedPerformanceMetrics = awsXmlStruct(
  Schema.Struct({
    IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AdvancedPerformanceMetrics" }),
);

export type BucketLevel = {
  readonly ActivityMetrics?: ActivityMetrics;
  readonly PrefixLevel?: PrefixLevel;
  readonly AdvancedCostOptimizationMetrics?: AdvancedCostOptimizationMetrics;
  readonly AdvancedDataProtectionMetrics?: AdvancedDataProtectionMetrics;
  readonly DetailedStatusCodesMetrics?: DetailedStatusCodesMetrics;
  readonly AdvancedPerformanceMetrics?: AdvancedPerformanceMetrics;
};

export const BucketLevel = awsXmlStruct(
  Schema.Struct({
    ActivityMetrics: Schema.optionalKey(ActivityMetrics),
    PrefixLevel: Schema.optionalKey(PrefixLevel),
    AdvancedCostOptimizationMetrics: Schema.optionalKey(
      AdvancedCostOptimizationMetrics,
    ),
    AdvancedDataProtectionMetrics: Schema.optionalKey(
      AdvancedDataProtectionMetrics,
    ),
    DetailedStatusCodesMetrics: Schema.optionalKey(DetailedStatusCodesMetrics),
    AdvancedPerformanceMetrics: Schema.optionalKey(AdvancedPerformanceMetrics),
  }).annotate({ identifier: "BucketLevel" }),
);

export type StorageLensGroupLevelSelectionCriteria = {
  readonly Include?: globalThis.ReadonlyArray<string>;
  readonly Exclude?: globalThis.ReadonlyArray<string>;
};

export const StorageLensGroupLevelSelectionCriteria = awsXmlStruct(
  Schema.Struct({
    Include: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(4).annotate({
              expected: "a string with at least 4 code points",
            }),
          )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
              }),
            ),
        ),
        "Arn",
      ),
    ),
    Exclude: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(4).annotate({
              expected: "a string with at least 4 code points",
            }),
          )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
              }),
            ),
        ),
        "Arn",
      ),
    ),
  }).annotate({ identifier: "StorageLensGroupLevelSelectionCriteria" }),
);

export type StorageLensGroupLevel = {
  readonly SelectionCriteria?: StorageLensGroupLevelSelectionCriteria;
};

export const StorageLensGroupLevel = awsXmlStruct(
  Schema.Struct({
    SelectionCriteria: Schema.optionalKey(
      StorageLensGroupLevelSelectionCriteria,
    ),
  }).annotate({ identifier: "StorageLensGroupLevel" }),
);

export type AccountLevel = {
  readonly ActivityMetrics?: ActivityMetrics;
  readonly BucketLevel: BucketLevel;
  readonly AdvancedCostOptimizationMetrics?: AdvancedCostOptimizationMetrics;
  readonly AdvancedDataProtectionMetrics?: AdvancedDataProtectionMetrics;
  readonly DetailedStatusCodesMetrics?: DetailedStatusCodesMetrics;
  readonly AdvancedPerformanceMetrics?: AdvancedPerformanceMetrics;
  readonly StorageLensGroupLevel?: StorageLensGroupLevel;
};

export const AccountLevel = Schema.Struct({
  ActivityMetrics: Schema.optionalKey(ActivityMetrics),
  BucketLevel: BucketLevel,
  AdvancedCostOptimizationMetrics: Schema.optionalKey(
    AdvancedCostOptimizationMetrics,
  ),
  AdvancedDataProtectionMetrics: Schema.optionalKey(
    AdvancedDataProtectionMetrics,
  ),
  DetailedStatusCodesMetrics: Schema.optionalKey(DetailedStatusCodesMetrics),
  AdvancedPerformanceMetrics: Schema.optionalKey(AdvancedPerformanceMetrics),
  StorageLensGroupLevel: Schema.optionalKey(StorageLensGroupLevel),
}).annotate({ identifier: "AccountLevel" });

export type Include = {
  readonly Buckets?: globalThis.ReadonlyArray<string>;
  readonly Regions?: globalThis.ReadonlyArray<string>;
};

export const Include = awsXmlStruct(
  Schema.Struct({
    Buckets: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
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
              Schema.isPattern(
                new globalThis.RegExp("^arn:[^:]+:s3:", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^arn:[^:]+:s3:",
              }),
            ),
        ),
        "Arn",
      ),
    ),
    Regions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(5).annotate({
              expected: "a string with at least 5 code points",
            }),
          )
            .check(
              Schema.isMaxCodePoints(30).annotate({
                expected: "a string with at most 30 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp("^[a-z0-9\\-]+$", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^[a-z0-9\\-]+$",
              }),
            ),
        ),
        "Region",
      ),
    ),
  }).annotate({ identifier: "Include" }),
);

export type Exclude = {
  readonly Buckets?: globalThis.ReadonlyArray<string>;
  readonly Regions?: globalThis.ReadonlyArray<string>;
};

export const Exclude = awsXmlStruct(
  Schema.Struct({
    Buckets: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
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
              Schema.isPattern(
                new globalThis.RegExp("^arn:[^:]+:s3:", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^arn:[^:]+:s3:",
              }),
            ),
        ),
        "Arn",
      ),
    ),
    Regions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(5).annotate({
              expected: "a string with at least 5 code points",
            }),
          )
            .check(
              Schema.isMaxCodePoints(30).annotate({
                expected: "a string with at most 30 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp("^[a-z0-9\\-]+$", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^[a-z0-9\\-]+$",
              }),
            ),
        ),
        "Region",
      ),
    ),
  }).annotate({ identifier: "Exclude" }),
);

export type Format = "CSV" | "Parquet";

export const Format = Schema.Literals(["CSV", "Parquet"]).annotate({
  identifier: "Format",
});

export type OutputSchemaVersion = "V_1";

export const OutputSchemaVersion = Schema.Literal("V_1").annotate({
  identifier: "OutputSchemaVersion",
});

export type SSES3 = { readonly [x: string]: Schema.Json };

export const SSES3 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SSES3" });

export type SSEKMS = { readonly KeyId: string };

export const SSEKMS = Schema.Struct({ KeyId: Schema.String }).annotate({
  identifier: "SSEKMS",
});

export type StorageLensDataExportEncryption = {
  readonly SSES3?: SSES3;
  readonly SSEKMS?: SSEKMS;
};

export const StorageLensDataExportEncryption = awsXmlStruct(
  Schema.Struct({
    SSES3: Schema.optionalKey(SSES3),
    SSEKMS: Schema.optionalKey(SSEKMS),
  }).annotate({ identifier: "StorageLensDataExportEncryption" }),
  {
    SSES3: "SSE-S3",
    SSEKMS: "SSE-KMS",
  },
);

export type S3BucketDestination = {
  readonly Format: Format;
  readonly OutputSchemaVersion: OutputSchemaVersion;
  readonly AccountId: string;
  readonly Arn: string;
  readonly Prefix?: string;
  readonly Encryption?: StorageLensDataExportEncryption;
};

export const S3BucketDestination = Schema.Struct({
  Format: Format,
  OutputSchemaVersion: OutputSchemaVersion,
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Arn: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")).annotate({
        expected: "a string matching the RegExp ^arn:[^:]+:s3:",
      }),
    ),
  Prefix: Schema.optionalKey(Schema.String),
  Encryption: Schema.optionalKey(StorageLensDataExportEncryption),
}).annotate({ identifier: "S3BucketDestination" });

export type CloudWatchMetrics = { readonly IsEnabled: boolean };

export const CloudWatchMetrics = Schema.Struct({
  IsEnabled: Schema.Boolean.annotate({ default: false }),
}).annotate({ identifier: "CloudWatchMetrics" });

export type StorageLensTableDestination = {
  readonly IsEnabled: boolean;
  readonly Encryption?: StorageLensDataExportEncryption;
};

export const StorageLensTableDestination = Schema.Struct({
  IsEnabled: Schema.Boolean.annotate({ default: false }),
  Encryption: Schema.optionalKey(StorageLensDataExportEncryption),
}).annotate({ identifier: "StorageLensTableDestination" });

export type StorageLensDataExport = {
  readonly S3BucketDestination?: S3BucketDestination;
  readonly CloudWatchMetrics?: CloudWatchMetrics;
  readonly StorageLensTableDestination?: StorageLensTableDestination;
};

export const StorageLensDataExport = awsXmlStruct(
  Schema.Struct({
    S3BucketDestination: Schema.optionalKey(S3BucketDestination),
    CloudWatchMetrics: Schema.optionalKey(CloudWatchMetrics),
    StorageLensTableDestination: Schema.optionalKey(
      StorageLensTableDestination,
    ),
  }).annotate({ identifier: "StorageLensDataExport" }),
);

export type StorageLensExpandedPrefixesDataExport = {
  readonly S3BucketDestination?: S3BucketDestination;
  readonly StorageLensTableDestination?: StorageLensTableDestination;
};

export const StorageLensExpandedPrefixesDataExport = awsXmlStruct(
  Schema.Struct({
    S3BucketDestination: Schema.optionalKey(S3BucketDestination),
    StorageLensTableDestination: Schema.optionalKey(
      StorageLensTableDestination,
    ),
  }).annotate({ identifier: "StorageLensExpandedPrefixesDataExport" }),
);

export type StorageLensAwsOrg = { readonly Arn: string };

export const StorageLensAwsOrg = Schema.Struct({
  Arn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[a-z\\-]+:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z\\-]+:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
      }),
    ),
}).annotate({ identifier: "StorageLensAwsOrg" });

export type StorageLensConfiguration = {
  readonly Id: string;
  readonly AccountLevel: AccountLevel;
  readonly Include?: Include;
  readonly Exclude?: Exclude;
  readonly DataExport?: StorageLensDataExport;
  readonly ExpandedPrefixesDataExport?: StorageLensExpandedPrefixesDataExport;
  readonly IsEnabled: boolean;
  readonly AwsOrg?: StorageLensAwsOrg;
  readonly StorageLensArn?: string;
  readonly PrefixDelimiter?: string;
};

export const StorageLensConfiguration = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
      }),
    ),
  AccountLevel: AccountLevel,
  Include: Schema.optionalKey(Include),
  Exclude: Schema.optionalKey(Exclude),
  DataExport: Schema.optionalKey(StorageLensDataExport),
  ExpandedPrefixesDataExport: Schema.optionalKey(
    StorageLensExpandedPrefixesDataExport,
  ),
  IsEnabled: Schema.Boolean.annotate({ default: false }),
  AwsOrg: Schema.optionalKey(StorageLensAwsOrg),
  StorageLensArn: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp(
            "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens\\/",
        }),
      ),
  ),
  PrefixDelimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1).annotate({
        expected: "a string with at most 1 code points",
      }),
    ),
  ),
}).annotate({ identifier: "StorageLensConfiguration" });

export type StorageLensTag = { readonly Key: string; readonly Value: string };

export const StorageLensTag = Schema.Struct({
  Key: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "StorageLensTag" });

export type ListAccessGrantEntry = {
  readonly CreatedAt?: string;
  readonly AccessGrantId?: string;
  readonly AccessGrantArn?: string;
  readonly Grantee?: Grantee;
  readonly Permission?: Permission;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationConfiguration?: AccessGrantsLocationConfiguration;
  readonly GrantScope?: string;
  readonly ApplicationArn?: string;
};

export const ListAccessGrantEntry = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    Grantee: Schema.optionalKey(Grantee),
    Permission: Schema.optionalKey(Permission),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationConfiguration: Schema.optionalKey(
      AccessGrantsLocationConfiguration,
    ),
    GrantScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    ApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
  }).annotate({ identifier: "ListAccessGrantEntry" }),
);

export type ListAccessGrantsInstanceEntry = {
  readonly AccessGrantsInstanceId?: string;
  readonly AccessGrantsInstanceArn?: string;
  readonly CreatedAt?: string;
  readonly IdentityCenterArn?: string;
  readonly IdentityCenterInstanceArn?: string;
  readonly IdentityCenterApplicationArn?: string;
};

export const ListAccessGrantsInstanceEntry = awsXmlStruct(
  Schema.Struct({
    AccessGrantsInstanceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsInstanceArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    IdentityCenterArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    IdentityCenterInstanceArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    IdentityCenterApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
  }).annotate({ identifier: "ListAccessGrantsInstanceEntry" }),
);

export type ListAccessGrantsLocationsEntry = {
  readonly CreatedAt?: string;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationArn?: string;
  readonly LocationScope?: string;
  readonly IAMRoleArn?: string;
};

export const ListAccessGrantsLocationsEntry = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    LocationScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    IAMRoleArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
          }),
        ),
    ),
  }).annotate({ identifier: "ListAccessGrantsLocationsEntry" }),
);

export type AccessPoint = {
  readonly Name: string;
  readonly NetworkOrigin: NetworkOrigin;
  readonly VpcConfiguration?: VpcConfiguration;
  readonly Bucket: string;
  readonly AccessPointArn?: string;
  readonly Alias?: string;
  readonly BucketAccountId?: string;
  readonly DataSourceId?: string;
  readonly DataSourceType?: string;
};

export const AccessPoint = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  NetworkOrigin: NetworkOrigin,
  VpcConfiguration: Schema.optionalKey(VpcConfiguration),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  AccessPointArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Alias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-z\\\\-]{63}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9a-z\\\\-]{63}$",
        }),
      ),
  ),
  BucketAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  DataSourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(191).annotate({
        expected: "a string with at most 191 code points",
      }),
    ),
  ),
  DataSourceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AccessPoint" });

export type ObjectLambdaAccessPoint = {
  readonly Name: string;
  readonly ObjectLambdaAccessPointArn?: string;
  readonly Alias?: ObjectLambdaAccessPointAlias;
};

export const ObjectLambdaAccessPoint = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
  ObjectLambdaAccessPointArn: Schema.optionalKey(
    Schema.String.check(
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
            "^arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/",
        }),
      ),
  ),
  Alias: Schema.optionalKey(ObjectLambdaAccessPointAlias),
}).annotate({ identifier: "ObjectLambdaAccessPoint" });

export type ListCallerAccessGrantsEntry = {
  readonly Permission?: Permission;
  readonly GrantScope?: string;
  readonly ApplicationArn?: string;
};

export const ListCallerAccessGrantsEntry = awsXmlStruct(
  Schema.Struct({
    Permission: Schema.optionalKey(Permission),
    GrantScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    ApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
  }).annotate({ identifier: "ListCallerAccessGrantsEntry" }),
);

export type OperationName =
  | "LambdaInvoke"
  | "S3PutObjectCopy"
  | "S3PutObjectAcl"
  | "S3PutObjectTagging"
  | "S3DeleteObjectTagging"
  | "S3InitiateRestoreObject"
  | "S3PutObjectLegalHold"
  | "S3PutObjectRetention"
  | "S3ReplicateObject"
  | "S3ComputeObjectChecksum"
  | "S3UpdateObjectEncryption";

export const OperationName = Schema.Literals([
  "LambdaInvoke",
  "S3PutObjectCopy",
  "S3PutObjectAcl",
  "S3PutObjectTagging",
  "S3DeleteObjectTagging",
  "S3InitiateRestoreObject",
  "S3PutObjectLegalHold",
  "S3PutObjectRetention",
  "S3ReplicateObject",
  "S3ComputeObjectChecksum",
  "S3UpdateObjectEncryption",
]).annotate({ identifier: "OperationName" });

export type JobListDescriptor = {
  readonly JobId?: string;
  readonly Description?: string;
  readonly Operation?: OperationName;
  readonly Priority?: number;
  readonly Status?: JobStatus;
  readonly CreationTime?: string;
  readonly TerminationDate?: string;
  readonly ProgressSummary?: JobProgressSummary;
};

export const JobListDescriptor = awsXmlStruct(
  Schema.Struct({
    JobId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Operation: Schema.optionalKey(OperationName),
    Priority: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
    ),
    Status: Schema.optionalKey(JobStatus),
    CreationTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TerminationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ProgressSummary: Schema.optionalKey(JobProgressSummary),
  }).annotate({ identifier: "JobListDescriptor" }),
);

export type RegionalBucket = {
  readonly Bucket: string;
  readonly BucketArn?: string;
  readonly PublicAccessBlockEnabled: boolean;
  readonly CreationDate: string;
  readonly OutpostId?: string;
};

export const RegionalBucket = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  BucketArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  PublicAccessBlockEnabled: Schema.Boolean.annotate({ default: false }),
  CreationDate: Schema.String.annotate({ format: "date-time" }),
  OutpostId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "RegionalBucket" });

export type ListStorageLensConfigurationEntry = {
  readonly Id: string;
  readonly StorageLensArn: string;
  readonly HomeRegion: string;
  readonly IsEnabled?: boolean;
};

export const ListStorageLensConfigurationEntry = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
      }),
    ),
  StorageLensArn: Schema.String.check(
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
        new globalThis.RegExp(
          "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens\\/",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens\\/",
      }),
    ),
  HomeRegion: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9\\-]+$",
      }),
    ),
  IsEnabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "ListStorageLensConfigurationEntry" });

export type ListStorageLensGroupEntry = {
  readonly Name: string;
  readonly StorageLensGroupArn: string;
  readonly HomeRegion: string;
};

export const ListStorageLensGroupEntry = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  StorageLensGroupArn: Schema.String.check(
    Schema.isMinCodePoints(4).annotate({
      expected: "a string with at least 4 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
      }),
    ),
  HomeRegion: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9\\-]+$",
      }),
    ),
}).annotate({ identifier: "ListStorageLensGroupEntry" });

export type LifecycleConfiguration = {
  readonly Rules?: globalThis.ReadonlyArray<LifecycleRule>;
};

export const LifecycleConfiguration = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(LifecycleRule), "Rule")),
  }).annotate({ identifier: "LifecycleConfiguration" }),
);

export type Tagging = { readonly TagSet: globalThis.ReadonlyArray<S3Tag> };

export const Tagging = Schema.Struct({
  TagSet: awsXmlList(Schema.Array(S3Tag), "member"),
}).annotate({ identifier: "Tagging" });

export type MFADelete = "Enabled" | "Disabled";

export const MFADelete = Schema.Literals(["Enabled", "Disabled"]).annotate({
  identifier: "MFADelete",
});

export type VersioningConfiguration = {
  readonly MFADelete?: MFADelete;
  readonly Status?: BucketVersioningStatus;
};

export const VersioningConfiguration = awsXmlStruct(
  Schema.Struct({
    MFADelete: Schema.optionalKey(MFADelete),
    Status: Schema.optionalKey(BucketVersioningStatus),
  }).annotate({ identifier: "VersioningConfiguration" }),
  {
    MFADelete: "MfaDelete",
  },
);

export type RequestedJobStatus = "Cancelled" | "Ready";

export const RequestedJobStatus = Schema.Literals([
  "Cancelled",
  "Ready",
]).annotate({ identifier: "RequestedJobStatus" });

export type AssociateAccessGrantsIdentityCenterRequest = {
  readonly AccountId: string;
  readonly IdentityCenterArn: string;
};

export const AssociateAccessGrantsIdentityCenterRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    IdentityCenterArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
        }),
      ),
  }),
);

export type CreateAccessGrantRequest = {
  readonly AccountId: string;
  readonly AccessGrantsLocationId: string;
  readonly AccessGrantsLocationConfiguration?: AccessGrantsLocationConfiguration;
  readonly Grantee: Grantee;
  readonly Permission: Permission;
  readonly ApplicationArn?: string;
  readonly S3PrefixType?: S3PrefixType;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAccessGrantRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    AccessGrantsLocationId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
        }),
      ),
    AccessGrantsLocationConfiguration: Schema.optionalKey(
      AccessGrantsLocationConfiguration,
    ),
    Grantee: Grantee,
    Permission: Permission,
    ApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
    S3PrefixType: Schema.optionalKey(S3PrefixType),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
        "Tag",
      ),
    ),
  }),
);

export type CreateAccessGrantResult = {
  readonly CreatedAt?: string;
  readonly AccessGrantId?: string;
  readonly AccessGrantArn?: string;
  readonly Grantee?: Grantee;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationConfiguration?: AccessGrantsLocationConfiguration;
  readonly Permission?: Permission;
  readonly ApplicationArn?: string;
  readonly GrantScope?: string;
};

export const CreateAccessGrantResult = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    Grantee: Schema.optionalKey(Grantee),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationConfiguration: Schema.optionalKey(
      AccessGrantsLocationConfiguration,
    ),
    Permission: Schema.optionalKey(Permission),
    ApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
    GrantScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
  }),
);

export type CreateAccessGrantsInstanceRequest = {
  readonly AccountId: string;
  readonly IdentityCenterArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAccessGrantsInstanceRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    IdentityCenterArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
        "Tag",
      ),
    ),
  }),
);

export type CreateAccessGrantsInstanceResult = {
  readonly CreatedAt?: string;
  readonly AccessGrantsInstanceId?: string;
  readonly AccessGrantsInstanceArn?: string;
  readonly IdentityCenterArn?: string;
  readonly IdentityCenterInstanceArn?: string;
  readonly IdentityCenterApplicationArn?: string;
};

export const CreateAccessGrantsInstanceResult = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantsInstanceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsInstanceArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    IdentityCenterArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    IdentityCenterInstanceArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    IdentityCenterApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
  }),
);

export type CreateAccessGrantsLocationRequest = {
  readonly AccountId: string;
  readonly LocationScope: string;
  readonly IAMRoleArn: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAccessGrantsLocationRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    LocationScope: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
    IAMRoleArn: Schema.String.check(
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
          new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
        }),
      ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
        "Tag",
      ),
    ),
  }),
);

export type CreateAccessGrantsLocationResult = {
  readonly CreatedAt?: string;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationArn?: string;
  readonly LocationScope?: string;
  readonly IAMRoleArn?: string;
};

export const CreateAccessGrantsLocationResult = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    LocationScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    IAMRoleArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
          }),
        ),
    ),
  }),
);

export type CreateAccessPointRequest = {
  readonly AccountId: string;
  readonly Name: string;
  readonly Bucket: string;
  readonly VpcConfiguration?: VpcConfiguration;
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration;
  readonly BucketAccountId?: string;
  readonly Scope?: Scope;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateAccessPointRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    VpcConfiguration: Schema.optionalKey(VpcConfiguration),
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
    BucketAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    ),
    Scope: Schema.optionalKey(Scope),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
        "Tag",
      ),
    ),
  }),
);

export type CreateAccessPointResult = {
  readonly AccessPointArn?: string;
  readonly Alias?: string;
};

export const CreateAccessPointResult = awsXmlStruct(
  Schema.Struct({
    AccessPointArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Alias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-z\\\\-]{63}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-z\\\\-]{63}$",
          }),
        ),
    ),
  }),
);

export type CreateAccessPointForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
  readonly Configuration: ObjectLambdaConfiguration;
};

export const CreateAccessPointForObjectLambdaRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
        }),
      ),
    Configuration: ObjectLambdaConfiguration,
  }),
);

export type CreateAccessPointForObjectLambdaResult = {
  readonly ObjectLambdaAccessPointArn?: string;
  readonly Alias?: ObjectLambdaAccessPointAlias;
};

export const CreateAccessPointForObjectLambdaResult = awsXmlStruct(
  Schema.Struct({
    ObjectLambdaAccessPointArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/",
          }),
        ),
    ),
    Alias: Schema.optionalKey(ObjectLambdaAccessPointAlias),
  }),
);

export type CreateBucketRequest = {
  readonly ACL?: BucketCannedACL;
  readonly Bucket: string;
  readonly CreateBucketConfiguration?: CreateBucketConfiguration;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWrite?: string;
  readonly GrantWriteACP?: string;
  readonly ObjectLockEnabledForBucket?: boolean;
  readonly OutpostId?: string;
};

export const CreateBucketRequest = Schema.Struct({
  ACL: Schema.optionalKey(BucketCannedACL),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  CreateBucketConfiguration: Schema.optionalKey(CreateBucketConfiguration),
  GrantFullControl: Schema.optionalKey(Schema.String),
  GrantRead: Schema.optionalKey(Schema.String),
  GrantReadACP: Schema.optionalKey(Schema.String),
  GrantWrite: Schema.optionalKey(Schema.String),
  GrantWriteACP: Schema.optionalKey(Schema.String),
  ObjectLockEnabledForBucket: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  OutpostId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type CreateBucketResult = {
  readonly Location?: string;
  readonly BucketArn?: string;
};

export const CreateBucketResult = awsXmlStruct(
  Schema.Struct({
    Location: Schema.optionalKey(Schema.String),
    BucketArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
  }),
);

export type BucketAlreadyExists = { readonly [x: string]: Schema.Json };

export const BucketAlreadyExists = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type BucketAlreadyOwnedByYou = { readonly [x: string]: Schema.Json };

export const BucketAlreadyOwnedByYou = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type CreateJobRequest = {
  readonly AccountId: string;
  readonly ConfirmationRequired?: boolean;
  readonly Operation: JobOperation;
  readonly Report: JobReport;
  readonly ClientRequestToken: string;
  readonly Manifest?: JobManifest;
  readonly Description?: string;
  readonly Priority: number;
  readonly RoleArn: string;
  readonly Tags?: globalThis.ReadonlyArray<S3Tag>;
  readonly ManifestGenerator?: JobManifestGenerator;
};

export const CreateJobRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ConfirmationRequired: Schema.optionalKey(Schema.Boolean),
    Operation: JobOperation,
    Report: JobReport,
    ClientRequestToken: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    Manifest: Schema.optionalKey(JobManifest),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Priority: Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    RoleArn: Schema.String.check(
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
          new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
        }),
      ),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
    ManifestGenerator: Schema.optionalKey(JobManifestGenerator),
  }),
);

export type CreateJobResult = { readonly JobId?: string };

export const CreateJobResult = awsXmlStruct(
  Schema.Struct({
    JobId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
          }),
        ),
    ),
  }),
);

export type BadRequestException = { readonly Message?: string };

export const BadRequestException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type IdempotencyException = { readonly Message?: string };

export const IdempotencyException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type InternalServiceException = { readonly Message?: string };

export const InternalServiceException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type TooManyRequestsException = { readonly Message?: string };

export const TooManyRequestsException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type CreateMultiRegionAccessPointRequest = {
  readonly AccountId: string;
  readonly ClientToken: string;
  readonly Details: CreateMultiRegionAccessPointInput;
};

export const CreateMultiRegionAccessPointRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ClientToken: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S+$",
        }),
      ),
    Details: CreateMultiRegionAccessPointInput,
  }),
);

export type CreateMultiRegionAccessPointResult = {
  readonly RequestTokenARN?: string;
};

export const CreateMultiRegionAccessPointResult = awsXmlStruct(
  Schema.Struct({
    RequestTokenARN: Schema.optionalKey(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp("^arn:.+$", "u")).annotate({
            expected: "a string matching the RegExp ^arn:.+$",
          }),
        ),
    ),
  }),
);

export type CreateStorageLensGroupRequest = {
  readonly AccountId: string;
  readonly StorageLensGroup: StorageLensGroup;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateStorageLensGroupRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    StorageLensGroup: StorageLensGroup,
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
        "Tag",
      ),
    ),
  }),
);

export type DeleteAccessGrantRequest = {
  readonly AccountId: string;
  readonly AccessGrantId: string;
};

export const DeleteAccessGrantRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  AccessGrantId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
      }),
    ),
});

export type DeleteAccessGrantsInstanceRequest = { readonly AccountId: string };

export const DeleteAccessGrantsInstanceRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DeleteAccessGrantsInstanceResourcePolicyRequest = {
  readonly AccountId: string;
};

export const DeleteAccessGrantsInstanceResourcePolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DeleteAccessGrantsLocationRequest = {
  readonly AccountId: string;
  readonly AccessGrantsLocationId: string;
};

export const DeleteAccessGrantsLocationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  AccessGrantsLocationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
      }),
    ),
});

export type DeleteAccessPointRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const DeleteAccessPointRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteAccessPointForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const DeleteAccessPointForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
});

export type DeleteAccessPointPolicyRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const DeleteAccessPointPolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteAccessPointPolicyForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const DeleteAccessPointPolicyForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
});

export type DeleteAccessPointScopeRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const DeleteAccessPointScopeRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteBucketRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const DeleteBucketRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteBucketLifecycleConfigurationRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const DeleteBucketLifecycleConfigurationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteBucketPolicyRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const DeleteBucketPolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteBucketReplicationRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const DeleteBucketReplicationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteBucketTaggingRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const DeleteBucketTaggingRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type DeleteJobTaggingRequest = {
  readonly AccountId: string;
  readonly JobId: string;
};

export const DeleteJobTaggingRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  JobId: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
});

export type DeleteJobTaggingResult = { readonly [x: string]: Schema.Json };

export const DeleteJobTaggingResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type NotFoundException = { readonly Message?: string };

export const NotFoundException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type DeleteMultiRegionAccessPointRequest = {
  readonly AccountId: string;
  readonly ClientToken: string;
  readonly Details: DeleteMultiRegionAccessPointInput;
};

export const DeleteMultiRegionAccessPointRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ClientToken: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S+$",
        }),
      ),
    Details: DeleteMultiRegionAccessPointInput,
  }),
);

export type DeleteMultiRegionAccessPointResult = {
  readonly RequestTokenARN?: string;
};

export const DeleteMultiRegionAccessPointResult = awsXmlStruct(
  Schema.Struct({
    RequestTokenARN: Schema.optionalKey(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp("^arn:.+$", "u")).annotate({
            expected: "a string matching the RegExp ^arn:.+$",
          }),
        ),
    ),
  }),
);

export type DeletePublicAccessBlockRequest = { readonly AccountId: string };

export const DeletePublicAccessBlockRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DeleteStorageLensConfigurationRequest = {
  readonly ConfigId: string;
  readonly AccountId: string;
};

export const DeleteStorageLensConfigurationRequest = Schema.Struct({
  ConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DeleteStorageLensConfigurationTaggingRequest = {
  readonly ConfigId: string;
  readonly AccountId: string;
};

export const DeleteStorageLensConfigurationTaggingRequest = Schema.Struct({
  ConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DeleteStorageLensConfigurationTaggingResult = {
  readonly [x: string]: Schema.Json;
};

export const DeleteStorageLensConfigurationTaggingResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteStorageLensGroupRequest = {
  readonly Name: string;
  readonly AccountId: string;
};

export const DeleteStorageLensGroupRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DescribeJobRequest = {
  readonly AccountId: string;
  readonly JobId: string;
};

export const DescribeJobRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  JobId: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
});

export type DescribeJobResult = { readonly Job?: JobDescriptor };

export const DescribeJobResult = awsXmlStruct(
  Schema.Struct({ Job: Schema.optionalKey(JobDescriptor) }),
);

export type DescribeMultiRegionAccessPointOperationRequest = {
  readonly AccountId: string;
  readonly RequestTokenARN: string;
};

export const DescribeMultiRegionAccessPointOperationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  RequestTokenARN: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^arn:.+$", "u")).annotate({
        expected: "a string matching the RegExp ^arn:.+$",
      }),
    ),
});

export type DescribeMultiRegionAccessPointOperationResult = {
  readonly AsyncOperation?: AsyncOperation;
};

export const DescribeMultiRegionAccessPointOperationResult = awsXmlStruct(
  Schema.Struct({ AsyncOperation: Schema.optionalKey(AsyncOperation) }),
);

export type DissociateAccessGrantsIdentityCenterRequest = {
  readonly AccountId: string;
};

export const DissociateAccessGrantsIdentityCenterRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetAccessGrantRequest = {
  readonly AccountId: string;
  readonly AccessGrantId: string;
};

export const GetAccessGrantRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  AccessGrantId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
      }),
    ),
});

export type GetAccessGrantResult = {
  readonly CreatedAt?: string;
  readonly AccessGrantId?: string;
  readonly AccessGrantArn?: string;
  readonly Grantee?: Grantee;
  readonly Permission?: Permission;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationConfiguration?: AccessGrantsLocationConfiguration;
  readonly GrantScope?: string;
  readonly ApplicationArn?: string;
};

export const GetAccessGrantResult = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    Grantee: Schema.optionalKey(Grantee),
    Permission: Schema.optionalKey(Permission),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationConfiguration: Schema.optionalKey(
      AccessGrantsLocationConfiguration,
    ),
    GrantScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    ApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
  }),
);

export type GetAccessGrantsInstanceRequest = { readonly AccountId: string };

export const GetAccessGrantsInstanceRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetAccessGrantsInstanceResult = {
  readonly AccessGrantsInstanceArn?: string;
  readonly AccessGrantsInstanceId?: string;
  readonly IdentityCenterArn?: string;
  readonly IdentityCenterInstanceArn?: string;
  readonly IdentityCenterApplicationArn?: string;
  readonly CreatedAt?: string;
};

export const GetAccessGrantsInstanceResult = awsXmlStruct(
  Schema.Struct({
    AccessGrantsInstanceArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsInstanceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    IdentityCenterArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    IdentityCenterInstanceArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$",
          }),
        ),
    ),
    IdentityCenterApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
          }),
        ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetAccessGrantsInstanceForPrefixRequest = {
  readonly AccountId: string;
  readonly S3Prefix: string;
};

export const GetAccessGrantsInstanceForPrefixRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  S3Prefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
});

export type GetAccessGrantsInstanceForPrefixResult = {
  readonly AccessGrantsInstanceArn?: string;
  readonly AccessGrantsInstanceId?: string;
};

export const GetAccessGrantsInstanceForPrefixResult = awsXmlStruct(
  Schema.Struct({
    AccessGrantsInstanceArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsInstanceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
  }),
);

export type GetAccessGrantsInstanceResourcePolicyRequest = {
  readonly AccountId: string;
};

export const GetAccessGrantsInstanceResourcePolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetAccessGrantsInstanceResourcePolicyResult = {
  readonly Policy?: string;
  readonly Organization?: string;
  readonly CreatedAt?: string;
};

export const GetAccessGrantsInstanceResourcePolicyResult = awsXmlStruct(
  Schema.Struct({
    Policy: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(350000).annotate({
          expected: "a string with at most 350000 code points",
        }),
      ),
    ),
    Organization: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetAccessGrantsLocationRequest = {
  readonly AccountId: string;
  readonly AccessGrantsLocationId: string;
};

export const GetAccessGrantsLocationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  AccessGrantsLocationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
      }),
    ),
});

export type GetAccessGrantsLocationResult = {
  readonly CreatedAt?: string;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationArn?: string;
  readonly LocationScope?: string;
  readonly IAMRoleArn?: string;
};

export const GetAccessGrantsLocationResult = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    LocationScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    IAMRoleArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
          }),
        ),
    ),
  }),
);

export type GetAccessPointRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetAccessPointResult = {
  readonly Name?: string;
  readonly Bucket?: string;
  readonly NetworkOrigin?: NetworkOrigin;
  readonly VpcConfiguration?: VpcConfiguration;
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration;
  readonly CreationDate?: string;
  readonly Alias?: string;
  readonly AccessPointArn?: string;
  readonly Endpoints?: Endpoints;
  readonly BucketAccountId?: string;
  readonly DataSourceId?: string;
  readonly DataSourceType?: string;
};

export const GetAccessPointResult = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    Bucket: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    NetworkOrigin: Schema.optionalKey(NetworkOrigin),
    VpcConfiguration: Schema.optionalKey(VpcConfiguration),
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
    CreationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Alias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-z\\\\-]{63}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-z\\\\-]{63}$",
          }),
        ),
    ),
    AccessPointArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Endpoints: Schema.optionalKey(awsXmlMap(Endpoints, "key", "value", false)),
    BucketAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    ),
    DataSourceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(191).annotate({
          expected: "a string with at most 191 code points",
        }),
      ),
    ),
    DataSourceType: Schema.optionalKey(Schema.String),
  }),
);

export type GetAccessPointConfigurationForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointConfigurationForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
});

export type GetAccessPointConfigurationForObjectLambdaResult = {
  readonly Configuration?: ObjectLambdaConfiguration;
};

export const GetAccessPointConfigurationForObjectLambdaResult = awsXmlStruct(
  Schema.Struct({
    Configuration: Schema.optionalKey(ObjectLambdaConfiguration),
  }),
);

export type GetAccessPointForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
});

export type GetAccessPointForObjectLambdaResult = {
  readonly Name?: string;
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration;
  readonly CreationDate?: string;
  readonly Alias?: ObjectLambdaAccessPointAlias;
};

export const GetAccessPointForObjectLambdaResult = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
          }),
        ),
    ),
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
    CreationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Alias: Schema.optionalKey(ObjectLambdaAccessPointAlias),
  }),
);

export type GetAccessPointPolicyRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointPolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetAccessPointPolicyResult = { readonly Policy?: string };

export const GetAccessPointPolicyResult = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Schema.String) }),
);

export type GetAccessPointPolicyForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointPolicyForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
});

export type GetAccessPointPolicyForObjectLambdaResult = {
  readonly Policy?: string;
};

export const GetAccessPointPolicyForObjectLambdaResult = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Schema.String) }),
);

export type GetAccessPointPolicyStatusRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointPolicyStatusRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetAccessPointPolicyStatusResult = {
  readonly PolicyStatus?: PolicyStatus;
};

export const GetAccessPointPolicyStatusResult = awsXmlStruct(
  Schema.Struct({ PolicyStatus: Schema.optionalKey(PolicyStatus) }),
);

export type GetAccessPointPolicyStatusForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointPolicyStatusForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
      }),
    ),
});

export type GetAccessPointPolicyStatusForObjectLambdaResult = {
  readonly PolicyStatus?: PolicyStatus;
};

export const GetAccessPointPolicyStatusForObjectLambdaResult = awsXmlStruct(
  Schema.Struct({ PolicyStatus: Schema.optionalKey(PolicyStatus) }),
);

export type GetAccessPointScopeRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetAccessPointScopeRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetAccessPointScopeResult = { readonly Scope?: Scope };

export const GetAccessPointScopeResult = awsXmlStruct(
  Schema.Struct({ Scope: Schema.optionalKey(Scope) }),
);

export type GetBucketRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const GetBucketRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetBucketResult = {
  readonly Bucket?: string;
  readonly PublicAccessBlockEnabled?: boolean;
  readonly CreationDate?: string;
};

export const GetBucketResult = awsXmlStruct(
  Schema.Struct({
    Bucket: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    PublicAccessBlockEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    CreationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
);

export type GetBucketLifecycleConfigurationRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const GetBucketLifecycleConfigurationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetBucketLifecycleConfigurationResult = {
  readonly Rules?: globalThis.ReadonlyArray<LifecycleRule>;
};

export const GetBucketLifecycleConfigurationResult = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(LifecycleRule), "Rule")),
  }),
);

export type GetBucketPolicyRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const GetBucketPolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetBucketPolicyResult = { readonly Policy?: string };

export const GetBucketPolicyResult = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Schema.String) }),
);

export type GetBucketReplicationRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const GetBucketReplicationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetBucketReplicationResult = {
  readonly ReplicationConfiguration?: ReplicationConfiguration;
};

export const GetBucketReplicationResult = awsXmlStruct(
  Schema.Struct({
    ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
  }),
);

export type GetBucketTaggingRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const GetBucketTaggingRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetBucketTaggingResult = {
  readonly TagSet: globalThis.ReadonlyArray<S3Tag>;
};

export const GetBucketTaggingResult = Schema.Struct({
  TagSet: awsXmlList(Schema.Array(S3Tag), "member"),
});

export type GetBucketVersioningRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
};

export const GetBucketVersioningRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetBucketVersioningResult = {
  readonly Status?: BucketVersioningStatus;
  readonly MFADelete?: MFADeleteStatus;
};

export const GetBucketVersioningResult = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(BucketVersioningStatus),
    MFADelete: Schema.optionalKey(MFADeleteStatus),
  }),
  {
    MFADelete: "MfaDelete",
  },
);

export type GetDataAccessRequest = {
  readonly AccountId: string;
  readonly Target: string;
  readonly Permission: Permission;
  readonly DurationSeconds?: number;
  readonly Privilege?: Privilege;
  readonly TargetType?: S3PrefixType;
  readonly AuditContext?: string;
};

export const GetDataAccessRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
        expected: "a string matching the RegExp ^.+$",
      }),
    ),
  Permission: Permission,
  DurationSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(900).annotate({
        expected: "a value greater than or equal to 900",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(43200).annotate({
        expected: "a value less than or equal to 43200",
      }),
    ),
  ),
  Privilege: Schema.optionalKey(Privilege),
  TargetType: Schema.optionalKey(S3PrefixType),
  AuditContext: Schema.optionalKey(
    Schema.String.check(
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
            "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
        }),
      ),
  ),
});

export type GetDataAccessResult = {
  readonly Credentials?: Credentials;
  readonly MatchedGrantTarget?: string;
  readonly Grantee?: Grantee;
};

export const GetDataAccessResult = awsXmlStruct(
  Schema.Struct({
    Credentials: Schema.optionalKey(Credentials),
    MatchedGrantTarget: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    Grantee: Schema.optionalKey(Grantee),
  }),
);

export type GetJobTaggingRequest = {
  readonly AccountId: string;
  readonly JobId: string;
};

export const GetJobTaggingRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  JobId: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
});

export type GetJobTaggingResult = {
  readonly Tags?: globalThis.ReadonlyArray<S3Tag>;
};

export const GetJobTaggingResult = awsXmlStruct(
  Schema.Struct({
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
  }),
);

export type GetMultiRegionAccessPointRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetMultiRegionAccessPointRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
      }),
    ),
});

export type GetMultiRegionAccessPointResult = {
  readonly AccessPoint?: MultiRegionAccessPointReport;
};

export const GetMultiRegionAccessPointResult = awsXmlStruct(
  Schema.Struct({
    AccessPoint: Schema.optionalKey(MultiRegionAccessPointReport),
  }),
);

export type GetMultiRegionAccessPointPolicyRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetMultiRegionAccessPointPolicyRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
      }),
    ),
});

export type GetMultiRegionAccessPointPolicyResult = {
  readonly Policy?: MultiRegionAccessPointPolicyDocument;
};

export const GetMultiRegionAccessPointPolicyResult = awsXmlStruct(
  Schema.Struct({
    Policy: Schema.optionalKey(MultiRegionAccessPointPolicyDocument),
  }),
);

export type GetMultiRegionAccessPointPolicyStatusRequest = {
  readonly AccountId: string;
  readonly Name: string;
};

export const GetMultiRegionAccessPointPolicyStatusRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$",
      }),
    ),
});

export type GetMultiRegionAccessPointPolicyStatusResult = {
  readonly Established?: PolicyStatus;
};

export const GetMultiRegionAccessPointPolicyStatusResult = awsXmlStruct(
  Schema.Struct({ Established: Schema.optionalKey(PolicyStatus) }),
);

export type GetMultiRegionAccessPointRoutesRequest = {
  readonly AccountId: string;
  readonly Mrap: string;
};

export const GetMultiRegionAccessPointRoutesRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Mrap: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9:.-]{3,200}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9:.-]{3,200}$",
      }),
    ),
});

export type GetMultiRegionAccessPointRoutesResult = {
  readonly Mrap?: string;
  readonly Routes?: globalThis.ReadonlyArray<MultiRegionAccessPointRoute>;
};

export const GetMultiRegionAccessPointRoutesResult = awsXmlStruct(
  Schema.Struct({
    Mrap: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9:.-]{3,200}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9:.-]{3,200}$",
          }),
        ),
    ),
    Routes: Schema.optionalKey(
      awsXmlList(Schema.Array(MultiRegionAccessPointRoute), "Route"),
    ),
  }),
);

export type GetPublicAccessBlockRequest = { readonly AccountId: string };

export const GetPublicAccessBlockRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetPublicAccessBlockOutput = {
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration;
};

export const GetPublicAccessBlockOutput = awsXmlStruct(
  Schema.Struct({
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
  }),
);

export type NoSuchPublicAccessBlockConfiguration = {
  readonly Message?: string;
};

export const NoSuchPublicAccessBlockConfiguration = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type GetStorageLensConfigurationRequest = {
  readonly ConfigId: string;
  readonly AccountId: string;
};

export const GetStorageLensConfigurationRequest = Schema.Struct({
  ConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetStorageLensConfigurationResult = {
  readonly StorageLensConfiguration?: StorageLensConfiguration;
};

export const GetStorageLensConfigurationResult = awsXmlStruct(
  Schema.Struct({
    StorageLensConfiguration: Schema.optionalKey(StorageLensConfiguration),
  }),
);

export type GetStorageLensConfigurationTaggingRequest = {
  readonly ConfigId: string;
  readonly AccountId: string;
};

export const GetStorageLensConfigurationTaggingRequest = Schema.Struct({
  ConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetStorageLensConfigurationTaggingResult = {
  readonly Tags?: globalThis.ReadonlyArray<StorageLensTag>;
};

export const GetStorageLensConfigurationTaggingResult = awsXmlStruct(
  Schema.Struct({
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(StorageLensTag), "Tag")),
  }),
);

export type GetStorageLensGroupRequest = {
  readonly Name: string;
  readonly AccountId: string;
};

export const GetStorageLensGroupRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type GetStorageLensGroupResult = {
  readonly StorageLensGroup?: StorageLensGroup;
};

export const GetStorageLensGroupResult = awsXmlStruct(
  Schema.Struct({ StorageLensGroup: Schema.optionalKey(StorageLensGroup) }),
);

export type ListAccessGrantsRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly GranteeType?: GranteeType;
  readonly GranteeIdentifier?: string;
  readonly Permission?: Permission;
  readonly GrantScope?: string;
  readonly ApplicationArn?: string;
};

export const ListAccessGrantsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  GranteeType: Schema.optionalKey(GranteeType),
  GranteeIdentifier: Schema.optionalKey(Schema.String),
  Permission: Schema.optionalKey(Permission),
  GrantScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[^:]+:sso::\\d{12}:application\\/.*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]+:sso::\\d{12}:application\\/.*$",
        }),
      ),
  ),
});

export type ListAccessGrantsResult = {
  readonly NextToken?: string;
  readonly AccessGrantsList?: globalThis.ReadonlyArray<ListAccessGrantEntry>;
};

export const ListAccessGrantsResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    AccessGrantsList: Schema.optionalKey(
      awsXmlList(Schema.Array(ListAccessGrantEntry), "AccessGrant"),
    ),
  }),
);

export type ListAccessGrantsInstancesRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccessGrantsInstancesRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListAccessGrantsInstancesResult = {
  readonly NextToken?: string;
  readonly AccessGrantsInstancesList?: globalThis.ReadonlyArray<ListAccessGrantsInstanceEntry>;
};

export const ListAccessGrantsInstancesResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    AccessGrantsInstancesList: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ListAccessGrantsInstanceEntry),
        "AccessGrantsInstance",
      ),
    ),
  }),
);

export type ListAccessGrantsLocationsRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly LocationScope?: string;
};

export const ListAccessGrantsLocationsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  LocationScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
});

export type ListAccessGrantsLocationsResult = {
  readonly NextToken?: string;
  readonly AccessGrantsLocationsList?: globalThis.ReadonlyArray<ListAccessGrantsLocationsEntry>;
};

export const ListAccessGrantsLocationsResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    AccessGrantsLocationsList: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ListAccessGrantsLocationsEntry),
        "AccessGrantsLocation",
      ),
    ),
  }),
);

export type ListAccessPointsRequest = {
  readonly AccountId: string;
  readonly Bucket?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly DataSourceId?: string;
  readonly DataSourceType?: string;
};

export const ListAccessPointsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  DataSourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(191).annotate({
        expected: "a string with at most 191 code points",
      }),
    ),
  ),
  DataSourceType: Schema.optionalKey(Schema.String),
});

export type ListAccessPointsResult = {
  readonly AccessPointList?: globalThis.ReadonlyArray<AccessPoint>;
  readonly NextToken?: string;
};

export const ListAccessPointsResult = awsXmlStruct(
  Schema.Struct({
    AccessPointList: Schema.optionalKey(
      awsXmlList(Schema.Array(AccessPoint), "AccessPoint"),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListAccessPointsForDirectoryBucketsRequest = {
  readonly AccountId: string;
  readonly DirectoryBucket?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccessPointsForDirectoryBucketsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  DirectoryBucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListAccessPointsForDirectoryBucketsResult = {
  readonly AccessPointList?: globalThis.ReadonlyArray<AccessPoint>;
  readonly NextToken?: string;
};

export const ListAccessPointsForDirectoryBucketsResult = awsXmlStruct(
  Schema.Struct({
    AccessPointList: Schema.optionalKey(
      awsXmlList(Schema.Array(AccessPoint), "AccessPoint"),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListAccessPointsForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListAccessPointsForObjectLambdaRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListAccessPointsForObjectLambdaResult = {
  readonly ObjectLambdaAccessPointList?: globalThis.ReadonlyArray<ObjectLambdaAccessPoint>;
  readonly NextToken?: string;
};

export const ListAccessPointsForObjectLambdaResult = awsXmlStruct(
  Schema.Struct({
    ObjectLambdaAccessPointList: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ObjectLambdaAccessPoint),
        "ObjectLambdaAccessPoint",
      ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListCallerAccessGrantsRequest = {
  readonly AccountId: string;
  readonly GrantScope?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly AllowedByApplication?: boolean;
};

export const ListCallerAccessGrantsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  GrantScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
          expected: "a string matching the RegExp ^.+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  AllowedByApplication: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type ListCallerAccessGrantsResult = {
  readonly NextToken?: string;
  readonly CallerAccessGrantsList?: globalThis.ReadonlyArray<ListCallerAccessGrantsEntry>;
};

export const ListCallerAccessGrantsResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    CallerAccessGrantsList: Schema.optionalKey(
      awsXmlList(Schema.Array(ListCallerAccessGrantsEntry), "AccessGrant"),
    ),
  }),
);

export type ListJobsRequest = {
  readonly AccountId: string;
  readonly JobStatuses?: globalThis.ReadonlyArray<JobStatus>;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListJobsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  JobStatuses: Schema.optionalKey(
    awsXmlList(Schema.Array(JobStatus), "member"),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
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
          new globalThis.RegExp("^[A-Za-z0-9\\+:\\/=\\?#-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9\\+:\\/=\\?#-_]+$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
});

export type ListJobsResult = {
  readonly NextToken?: string;
  readonly Jobs?: globalThis.ReadonlyArray<JobListDescriptor>;
};

export const ListJobsResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp("^[A-Za-z0-9\\+:\\/=\\?#-_]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9\\+:\\/=\\?#-_]+$",
          }),
        ),
    ),
    Jobs: Schema.optionalKey(
      awsXmlList(Schema.Array(JobListDescriptor), "member"),
    ),
  }),
);

export type InvalidNextTokenException = { readonly Message?: string };

export const InvalidNextTokenException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type InvalidRequestException = { readonly Message?: string };

export const InvalidRequestException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListMultiRegionAccessPointsRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListMultiRegionAccessPointsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
});

export type ListMultiRegionAccessPointsResult = {
  readonly AccessPoints?: globalThis.ReadonlyArray<MultiRegionAccessPointReport>;
  readonly NextToken?: string;
};

export const ListMultiRegionAccessPointsResult = awsXmlStruct(
  Schema.Struct({
    AccessPoints: Schema.optionalKey(
      awsXmlList(Schema.Array(MultiRegionAccessPointReport), "AccessPoint"),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListRegionalBucketsRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly OutpostId?: string;
};

export const ListRegionalBucketsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0 })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  OutpostId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
});

export type ListRegionalBucketsResult = {
  readonly RegionalBucketList?: globalThis.ReadonlyArray<RegionalBucket>;
  readonly NextToken?: string;
};

export const ListRegionalBucketsResult = awsXmlStruct(
  Schema.Struct({
    RegionalBucketList: Schema.optionalKey(
      awsXmlList(Schema.Array(RegionalBucket), "RegionalBucket"),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListStorageLensConfigurationsRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
};

export const ListStorageLensConfigurationsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListStorageLensConfigurationsResult = {
  readonly NextToken?: string;
  readonly StorageLensConfigurationList?: globalThis.ReadonlyArray<ListStorageLensConfigurationEntry>;
};

export const ListStorageLensConfigurationsResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    StorageLensConfigurationList: Schema.optionalKey(
      awsXmlList(Schema.Array(ListStorageLensConfigurationEntry)),
    ),
  }),
  {
    StorageLensConfigurationList: "StorageLensConfiguration",
  },
);

export type ListStorageLensGroupsRequest = {
  readonly AccountId: string;
  readonly NextToken?: string;
};

export const ListStorageLensGroupsRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListStorageLensGroupsResult = {
  readonly NextToken?: string;
  readonly StorageLensGroupList?: globalThis.ReadonlyArray<ListStorageLensGroupEntry>;
};

export const ListStorageLensGroupsResult = awsXmlStruct(
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    StorageLensGroupList: Schema.optionalKey(
      awsXmlList(Schema.Array(ListStorageLensGroupEntry)),
    ),
  }),
  {
    StorageLensGroupList: "StorageLensGroup",
  },
);

export type ListTagsForResourceRequest = {
  readonly AccountId: string;
  readonly ResourceArn: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
      }),
    ),
});

export type ListTagsForResourceResult = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResult = awsXmlStruct(
  Schema.Struct({
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
        "Tag",
      ),
    ),
  }),
);

export type PutAccessGrantsInstanceResourcePolicyRequest = {
  readonly AccountId: string;
  readonly Policy: string;
  readonly Organization?: string;
};

export const PutAccessGrantsInstanceResourcePolicyRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Policy: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(350000).annotate({
        expected: "a string with at most 350000 code points",
      }),
    ),
    Organization: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
  }),
);

export type PutAccessGrantsInstanceResourcePolicyResult = {
  readonly Policy?: string;
  readonly Organization?: string;
  readonly CreatedAt?: string;
};

export const PutAccessGrantsInstanceResourcePolicyResult = awsXmlStruct(
  Schema.Struct({
    Policy: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(350000).annotate({
          expected: "a string with at most 350000 code points",
        }),
      ),
    ),
    Organization: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(34).annotate({
            expected: "a string with at most 34 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^o-[a-z0-9]{10,32}$",
          }),
        ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }),
);

export type PutAccessPointConfigurationForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
  readonly Configuration: ObjectLambdaConfiguration;
};

export const PutAccessPointConfigurationForObjectLambdaRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
        }),
      ),
    Configuration: ObjectLambdaConfiguration,
  }),
);

export type PutAccessPointPolicyRequest = {
  readonly AccountId: string;
  readonly Name: string;
  readonly Policy: string;
};

export const PutAccessPointPolicyRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    Policy: Schema.String,
  }),
);

export type PutAccessPointPolicyForObjectLambdaRequest = {
  readonly AccountId: string;
  readonly Name: string;
  readonly Policy: string;
};

export const PutAccessPointPolicyForObjectLambdaRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$",
        }),
      ),
    Policy: Schema.String,
  }),
);

export type PutAccessPointScopeRequest = {
  readonly AccountId: string;
  readonly Name: string;
  readonly Scope: Scope;
};

export const PutAccessPointScopeRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    Scope: Scope,
  }),
);

export type PutBucketLifecycleConfigurationRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
  readonly LifecycleConfiguration?: LifecycleConfiguration;
};

export const PutBucketLifecycleConfigurationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
});

export type PutBucketPolicyRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
  readonly ConfirmRemoveSelfBucketAccess?: boolean;
  readonly Policy: string;
};

export const PutBucketPolicyRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    ConfirmRemoveSelfBucketAccess: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Policy: Schema.String,
  }),
);

export type PutBucketReplicationRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
  readonly ReplicationConfiguration: ReplicationConfiguration;
};

export const PutBucketReplicationRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  ReplicationConfiguration: ReplicationConfiguration,
});

export type PutBucketTaggingRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
  readonly Tagging: Tagging;
};

export const PutBucketTaggingRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Tagging: Tagging,
});

export type PutBucketVersioningRequest = {
  readonly AccountId: string;
  readonly Bucket: string;
  readonly MFA?: string;
  readonly VersioningConfiguration: VersioningConfiguration;
};

export const PutBucketVersioningRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  MFA: Schema.optionalKey(Schema.String),
  VersioningConfiguration: VersioningConfiguration,
});

export type PutJobTaggingRequest = {
  readonly AccountId: string;
  readonly JobId: string;
  readonly Tags: globalThis.ReadonlyArray<S3Tag>;
};

export const PutJobTaggingRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    JobId: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
        }),
      ),
    Tags: awsXmlList(Schema.Array(S3Tag), "member"),
  }),
);

export type PutJobTaggingResult = { readonly [x: string]: Schema.Json };

export const PutJobTaggingResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TooManyTagsException = { readonly Message?: string };

export const TooManyTagsException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type PutMultiRegionAccessPointPolicyRequest = {
  readonly AccountId: string;
  readonly ClientToken: string;
  readonly Details: PutMultiRegionAccessPointPolicyInput;
};

export const PutMultiRegionAccessPointPolicyRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ClientToken: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S+$",
        }),
      ),
    Details: PutMultiRegionAccessPointPolicyInput,
  }),
);

export type PutMultiRegionAccessPointPolicyResult = {
  readonly RequestTokenARN?: string;
};

export const PutMultiRegionAccessPointPolicyResult = awsXmlStruct(
  Schema.Struct({
    RequestTokenARN: Schema.optionalKey(
      Schema.String.check(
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
          Schema.isPattern(new globalThis.RegExp("^arn:.+$", "u")).annotate({
            expected: "a string matching the RegExp ^arn:.+$",
          }),
        ),
    ),
  }),
);

export type PutPublicAccessBlockRequest = {
  readonly PublicAccessBlockConfiguration: PublicAccessBlockConfiguration;
  readonly AccountId: string;
};

export const PutPublicAccessBlockRequest = Schema.Struct({
  PublicAccessBlockConfiguration: PublicAccessBlockConfiguration,
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type PutStorageLensConfigurationRequest = {
  readonly ConfigId: string;
  readonly AccountId: string;
  readonly StorageLensConfiguration: StorageLensConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<StorageLensTag>;
};

export const PutStorageLensConfigurationRequest = awsXmlStruct(
  Schema.Struct({
    ConfigId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
        }),
      ),
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    StorageLensConfiguration: StorageLensConfiguration,
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(StorageLensTag), "Tag")),
  }),
);

export type PutStorageLensConfigurationTaggingRequest = {
  readonly ConfigId: string;
  readonly AccountId: string;
  readonly Tags: globalThis.ReadonlyArray<StorageLensTag>;
};

export const PutStorageLensConfigurationTaggingRequest = awsXmlStruct(
  Schema.Struct({
    ConfigId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_\\.]+$",
        }),
      ),
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Tags: awsXmlList(Schema.Array(StorageLensTag), "Tag"),
  }),
);

export type PutStorageLensConfigurationTaggingResult = {
  readonly [x: string]: Schema.Json;
};

export const PutStorageLensConfigurationTaggingResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type SubmitMultiRegionAccessPointRoutesRequest = {
  readonly AccountId: string;
  readonly Mrap: string;
  readonly RouteUpdates: globalThis.ReadonlyArray<MultiRegionAccessPointRoute>;
};

export const SubmitMultiRegionAccessPointRoutesRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    Mrap: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:.-]{3,200}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:.-]{3,200}$",
        }),
      ),
    RouteUpdates: awsXmlList(
      Schema.Array(MultiRegionAccessPointRoute),
      "Route",
    ),
  }),
);

export type SubmitMultiRegionAccessPointRoutesResult = {
  readonly [x: string]: Schema.Json;
};

export const SubmitMultiRegionAccessPointRoutesResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TagResourceRequest = {
  readonly AccountId: string;
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    ResourceArn: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
        }),
      ),
    Tags: awsXmlList(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      "Tag",
    ),
  }),
);

export type TagResourceResult = { readonly [x: string]: Schema.Json };

export const TagResourceResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UntagResourceRequest = {
  readonly AccountId: string;
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
      }),
    ),
  TagKeys: awsXmlList(
    Schema.Array(
      Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    "member",
  ),
});

export type UntagResourceResult = { readonly [x: string]: Schema.Json };

export const UntagResourceResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UpdateAccessGrantsLocationRequest = {
  readonly AccountId: string;
  readonly AccessGrantsLocationId: string;
  readonly IAMRoleArn: string;
};

export const UpdateAccessGrantsLocationRequest = awsXmlStruct(
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    AccessGrantsLocationId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
        }),
      ),
    IAMRoleArn: Schema.String.check(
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
          new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
        }),
      ),
  }),
);

export type UpdateAccessGrantsLocationResult = {
  readonly CreatedAt?: string;
  readonly AccessGrantsLocationId?: string;
  readonly AccessGrantsLocationArn?: string;
  readonly LocationScope?: string;
  readonly IAMRoleArn?: string;
};

export const UpdateAccessGrantsLocationResult = awsXmlStruct(
  Schema.Struct({
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AccessGrantsLocationId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    AccessGrantsLocationArn: Schema.optionalKey(
      Schema.String.check(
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
              "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
          }),
        ),
    ),
    LocationScope: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.+$", "u")).annotate({
            expected: "a string matching the RegExp ^.+$",
          }),
        ),
    ),
    IAMRoleArn: Schema.optionalKey(
      Schema.String.check(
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
            new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:[^:]+:iam::\\d{12}:role\\/",
          }),
        ),
    ),
  }),
);

export type UpdateJobPriorityRequest = {
  readonly AccountId: string;
  readonly JobId: string;
  readonly Priority: number;
};

export const UpdateJobPriorityRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  JobId: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  Priority: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
});

export type UpdateJobPriorityResult = {
  readonly JobId: string;
  readonly Priority: number;
};

export const UpdateJobPriorityResult = Schema.Struct({
  JobId: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  Priority: Schema.Number.annotate({ default: 0 })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
});

export type UpdateJobStatusRequest = {
  readonly AccountId: string;
  readonly JobId: string;
  readonly RequestedJobStatus: RequestedJobStatus;
  readonly StatusUpdateReason?: string;
};

export const UpdateJobStatusRequest = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  JobId: Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
      }),
    ),
  RequestedJobStatus: RequestedJobStatus,
  StatusUpdateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type UpdateJobStatusResult = {
  readonly JobId?: string;
  readonly Status?: JobStatus;
  readonly StatusUpdateReason?: string;
};

export const UpdateJobStatusResult = awsXmlStruct(
  Schema.Struct({
    JobId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
          }),
        ),
    ),
    Status: Schema.optionalKey(JobStatus),
    StatusUpdateReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  }),
);

export type JobStatusException = { readonly Message?: string };

export const JobStatusException = awsXmlStruct(
  Schema.Struct({
    Message: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type UpdateStorageLensGroupRequest = {
  readonly Name: string;
  readonly AccountId: string;
  readonly StorageLensGroup: StorageLensGroup;
};

export const UpdateStorageLensGroupRequest = awsXmlStruct(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9\\-_]+$",
        }),
      ),
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    StorageLensGroup: StorageLensGroup,
  }),
);
