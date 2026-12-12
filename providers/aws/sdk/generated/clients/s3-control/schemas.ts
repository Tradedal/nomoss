// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:[^:]+:sso::\\d{12}:application\\/.*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z\\\\-]{63}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:.-]{3,200}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9\\+:\\/=\\?#-_]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:[^:]+:s3:[^:]*:\\d{12}:accesspoint\\/", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z\\\\-]{3,63}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:[^:]+:s3:[a-zA-Z0-9\\-]+:\\d{12}:job\\/", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*[.]mrap$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens\\/",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

export const AssociateAccessGrantsIdentityCenterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        IdentityCenterArn: Schema.String.check(
          Schema.isMinCodePoints(10).annotate({
            expected: "a string with at least 10 code points",
          }),
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_2,
        ),
      }),
    ),
  );

export type AssociateAccessGrantsIdentityCenterRequest =
  typeof AssociateAccessGrantsIdentityCenterRequest.Type;

export const CreateAccessGrantsInstanceResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CreatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AccessGrantsInstanceId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern_3,
          ),
        ),
        AccessGrantsInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_7,
          ),
        ),
        IdentityCenterArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        IdentityCenterInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        IdentityCenterApplicationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_4,
          ),
        ),
      }),
    ),
  );

export type CreateAccessGrantsInstanceResult =
  typeof CreateAccessGrantsInstanceResult.Type;

export const CreateAccessGrantsLocationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CreatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AccessGrantsLocationId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern_3,
          ),
        ),
        AccessGrantsLocationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_9,
          ),
        ),
        LocationScope: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2000).annotate({
              expected: "a string with at most 2000 code points",
            }),
            schemaPattern_6,
          ),
        ),
        IAMRoleArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_8,
          ),
        ),
      }),
    ),
  );

export type CreateAccessGrantsLocationResult =
  typeof CreateAccessGrantsLocationResult.Type;

export const CreateAccessPointResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccessPointArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(4).annotate({
            expected: "a string with at least 4 code points",
          }),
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
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
          schemaPattern_10,
        ),
      ),
    }),
  ),
);

export type CreateAccessPointResult = typeof CreateAccessPointResult.Type;

export const CreateBucketResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Location: Schema.optionalKey(Schema.String),
      BucketArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(4).annotate({
            expected: "a string with at least 4 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
    }),
  ),
);

export type CreateBucketResult = typeof CreateBucketResult.Type;

export const BucketAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
);

export type BucketAlreadyExists = typeof BucketAlreadyExists.Type;

export const BucketAlreadyOwnedByYou = BucketAlreadyExists;

export type BucketAlreadyOwnedByYou = typeof BucketAlreadyOwnedByYou.Type;

export const CreateJobResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      JobId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
          schemaPattern_13,
        ),
      ),
    }),
  ),
);

export type CreateJobResult = typeof CreateJobResult.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Message: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }),
  ),
);

export type BadRequestException = typeof BadRequestException.Type;

export const IdempotencyException = BadRequestException;

export type IdempotencyException = typeof IdempotencyException.Type;

export const InternalServiceException = BadRequestException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateMultiRegionAccessPointResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        RequestTokenARN: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
            schemaPattern_15,
          ),
        ),
      }),
    ),
  );

export type CreateMultiRegionAccessPointResult =
  typeof CreateMultiRegionAccessPointResult.Type;

export const DeleteAccessGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    AccessGrantId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessGrantRequest = typeof DeleteAccessGrantRequest.Type;

export const DeleteAccessGrantsInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    }),
  );

export type DeleteAccessGrantsInstanceRequest =
  typeof DeleteAccessGrantsInstanceRequest.Type;

export const DeleteAccessGrantsInstanceResourcePolicyRequest =
  DeleteAccessGrantsInstanceRequest;

export type DeleteAccessGrantsInstanceResourcePolicyRequest =
  typeof DeleteAccessGrantsInstanceResourcePolicyRequest.Type;

export const DeleteAccessGrantsLocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      AccessGrantsLocationId: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_3,
      ),
    }),
  );

export type DeleteAccessGrantsLocationRequest =
  typeof DeleteAccessGrantsLocationRequest.Type;

export const DeleteAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  }),
);

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequest.Type;

export const DeleteAccessPointForObjectLambdaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
        schemaPattern_11,
      ),
    }),
  );

export type DeleteAccessPointForObjectLambdaRequest =
  typeof DeleteAccessPointForObjectLambdaRequest.Type;

export const DeleteAccessPointPolicyRequest = DeleteAccessPointRequest;

export type DeleteAccessPointPolicyRequest =
  typeof DeleteAccessPointPolicyRequest.Type;

export const DeleteAccessPointPolicyForObjectLambdaRequest =
  DeleteAccessPointForObjectLambdaRequest;

export type DeleteAccessPointPolicyForObjectLambdaRequest =
  typeof DeleteAccessPointPolicyForObjectLambdaRequest.Type;

export const DeleteAccessPointScopeRequest = DeleteAccessPointRequest;

export type DeleteAccessPointScopeRequest =
  typeof DeleteAccessPointScopeRequest.Type;

export const DeleteBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  }),
);

export type DeleteBucketRequest = typeof DeleteBucketRequest.Type;

export const DeleteBucketLifecycleConfigurationRequest = DeleteBucketRequest;

export type DeleteBucketLifecycleConfigurationRequest =
  typeof DeleteBucketLifecycleConfigurationRequest.Type;

export const DeleteBucketPolicyRequest = DeleteBucketRequest;

export type DeleteBucketPolicyRequest = typeof DeleteBucketPolicyRequest.Type;

export const DeleteBucketReplicationRequest = DeleteBucketRequest;

export type DeleteBucketReplicationRequest =
  typeof DeleteBucketReplicationRequest.Type;

export const DeleteBucketTaggingRequest = DeleteBucketRequest;

export type DeleteBucketTaggingRequest = typeof DeleteBucketTaggingRequest.Type;

export const DeleteJobTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    JobId: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_13,
    ),
  }),
);

export type DeleteJobTaggingRequest = typeof DeleteJobTaggingRequest.Type;

export const DeleteJobTaggingResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(Schema.Record(Schema.String, Schema.Never)),
);

export type DeleteJobTaggingResult = typeof DeleteJobTaggingResult.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const DeleteMultiRegionAccessPointResult =
  CreateMultiRegionAccessPointResult;

export type DeleteMultiRegionAccessPointResult =
  typeof DeleteMultiRegionAccessPointResult.Type;

export const DeletePublicAccessBlockRequest = DeleteAccessGrantsInstanceRequest;

export type DeletePublicAccessBlockRequest =
  typeof DeletePublicAccessBlockRequest.Type;

export const DeleteStorageLensConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigId: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_16,
      ),
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    }),
  );

export type DeleteStorageLensConfigurationRequest =
  typeof DeleteStorageLensConfigurationRequest.Type;

export const DeleteStorageLensConfigurationTaggingRequest =
  DeleteStorageLensConfigurationRequest;

export type DeleteStorageLensConfigurationTaggingRequest =
  typeof DeleteStorageLensConfigurationTaggingRequest.Type;

export const DeleteStorageLensConfigurationTaggingResult =
  DeleteJobTaggingResult;

export type DeleteStorageLensConfigurationTaggingResult =
  typeof DeleteStorageLensConfigurationTaggingResult.Type;

export const DeleteStorageLensGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_13,
      ),
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    }),
);

export type DeleteStorageLensGroupRequest =
  typeof DeleteStorageLensGroupRequest.Type;

export const DescribeJobRequest = DeleteJobTaggingRequest;

export type DescribeJobRequest = typeof DescribeJobRequest.Type;

export const DescribeMultiRegionAccessPointOperationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      RequestTokenARN: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
        schemaPattern_15,
      ),
    }),
  );

export type DescribeMultiRegionAccessPointOperationRequest =
  typeof DescribeMultiRegionAccessPointOperationRequest.Type;

export const DissociateAccessGrantsIdentityCenterRequest =
  DeleteAccessGrantsInstanceRequest;

export type DissociateAccessGrantsIdentityCenterRequest =
  typeof DissociateAccessGrantsIdentityCenterRequest.Type;

export const GetAccessGrantRequest = DeleteAccessGrantRequest;

export type GetAccessGrantRequest = typeof GetAccessGrantRequest.Type;

export const GetAccessGrantsInstanceRequest = DeleteAccessGrantsInstanceRequest;

export type GetAccessGrantsInstanceRequest =
  typeof GetAccessGrantsInstanceRequest.Type;

export const GetAccessGrantsInstanceResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AccessGrantsInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_7,
          ),
        ),
        AccessGrantsInstanceId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern_3,
          ),
        ),
        IdentityCenterArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        IdentityCenterInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        IdentityCenterApplicationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_4,
          ),
        ),
        CreatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
      }),
    ),
);

export type GetAccessGrantsInstanceResult =
  typeof GetAccessGrantsInstanceResult.Type;

export const GetAccessGrantsInstanceForPrefixRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      S3Prefix: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
        schemaPattern_6,
      ),
    }),
  );

export type GetAccessGrantsInstanceForPrefixRequest =
  typeof GetAccessGrantsInstanceForPrefixRequest.Type;

export const GetAccessGrantsInstanceForPrefixResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccessGrantsInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_7,
          ),
        ),
        AccessGrantsInstanceId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern_3,
          ),
        ),
      }),
    ),
  );

export type GetAccessGrantsInstanceForPrefixResult =
  typeof GetAccessGrantsInstanceForPrefixResult.Type;

export const GetAccessGrantsInstanceResourcePolicyRequest =
  DeleteAccessGrantsInstanceRequest;

export type GetAccessGrantsInstanceResourcePolicyRequest =
  typeof GetAccessGrantsInstanceResourcePolicyRequest.Type;

export const GetAccessGrantsInstanceResourcePolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Policy: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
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
            Schema.isMaxCodePoints(34).annotate({
              expected: "a string with at most 34 code points",
            }),
            schemaPattern_17,
          ),
        ),
        CreatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
      }),
    ),
  );

export type GetAccessGrantsInstanceResourcePolicyResult =
  typeof GetAccessGrantsInstanceResourcePolicyResult.Type;

export const GetAccessGrantsLocationRequest = DeleteAccessGrantsLocationRequest;

export type GetAccessGrantsLocationRequest =
  typeof GetAccessGrantsLocationRequest.Type;

export const GetAccessGrantsLocationResult = CreateAccessGrantsLocationResult;

export type GetAccessGrantsLocationResult =
  typeof GetAccessGrantsLocationResult.Type;

export const GetAccessPointRequest = DeleteAccessPointRequest;

export type GetAccessPointRequest = typeof GetAccessPointRequest.Type;

export const GetAccessPointConfigurationForObjectLambdaRequest =
  DeleteAccessPointForObjectLambdaRequest;

export type GetAccessPointConfigurationForObjectLambdaRequest =
  typeof GetAccessPointConfigurationForObjectLambdaRequest.Type;

export const GetAccessPointForObjectLambdaRequest =
  DeleteAccessPointForObjectLambdaRequest;

export type GetAccessPointForObjectLambdaRequest =
  typeof GetAccessPointForObjectLambdaRequest.Type;

export const GetAccessPointPolicyRequest = DeleteAccessPointRequest;

export type GetAccessPointPolicyRequest =
  typeof GetAccessPointPolicyRequest.Type;

export const GetAccessPointPolicyResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Policy: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetAccessPointPolicyResult = typeof GetAccessPointPolicyResult.Type;

export const GetAccessPointPolicyForObjectLambdaRequest =
  DeleteAccessPointForObjectLambdaRequest;

export type GetAccessPointPolicyForObjectLambdaRequest =
  typeof GetAccessPointPolicyForObjectLambdaRequest.Type;

export const GetAccessPointPolicyForObjectLambdaResult =
  GetAccessPointPolicyResult;

export type GetAccessPointPolicyForObjectLambdaResult =
  typeof GetAccessPointPolicyForObjectLambdaResult.Type;

export const GetAccessPointPolicyStatusRequest = DeleteAccessPointRequest;

export type GetAccessPointPolicyStatusRequest =
  typeof GetAccessPointPolicyStatusRequest.Type;

export const GetAccessPointPolicyStatusForObjectLambdaRequest =
  DeleteAccessPointForObjectLambdaRequest;

export type GetAccessPointPolicyStatusForObjectLambdaRequest =
  typeof GetAccessPointPolicyStatusForObjectLambdaRequest.Type;

export const GetAccessPointScopeRequest = DeleteAccessPointRequest;

export type GetAccessPointScopeRequest = typeof GetAccessPointScopeRequest.Type;

export const GetBucketRequest = DeleteBucketRequest;

export type GetBucketRequest = typeof GetBucketRequest.Type;

export const GetBucketResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Bucket: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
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
  ),
);

export type GetBucketResult = typeof GetBucketResult.Type;

export const GetBucketLifecycleConfigurationRequest = DeleteBucketRequest;

export type GetBucketLifecycleConfigurationRequest =
  typeof GetBucketLifecycleConfigurationRequest.Type;

export const GetBucketPolicyRequest = DeleteBucketRequest;

export type GetBucketPolicyRequest = typeof GetBucketPolicyRequest.Type;

export const GetBucketPolicyResult = GetAccessPointPolicyResult;

export type GetBucketPolicyResult = typeof GetBucketPolicyResult.Type;

export const GetBucketReplicationRequest = DeleteBucketRequest;

export type GetBucketReplicationRequest =
  typeof GetBucketReplicationRequest.Type;

export const GetBucketTaggingRequest = DeleteBucketRequest;

export type GetBucketTaggingRequest = typeof GetBucketTaggingRequest.Type;

export const GetBucketVersioningRequest = DeleteBucketRequest;

export type GetBucketVersioningRequest = typeof GetBucketVersioningRequest.Type;

export const GetJobTaggingRequest = DeleteJobTaggingRequest;

export type GetJobTaggingRequest = typeof GetJobTaggingRequest.Type;

export const GetMultiRegionAccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_19,
      ),
    }),
  );

export type GetMultiRegionAccessPointRequest =
  typeof GetMultiRegionAccessPointRequest.Type;

export const GetMultiRegionAccessPointPolicyRequest =
  GetMultiRegionAccessPointRequest;

export type GetMultiRegionAccessPointPolicyRequest =
  typeof GetMultiRegionAccessPointPolicyRequest.Type;

export const GetMultiRegionAccessPointPolicyStatusRequest =
  GetMultiRegionAccessPointRequest;

export type GetMultiRegionAccessPointPolicyStatusRequest =
  typeof GetMultiRegionAccessPointPolicyStatusRequest.Type;

export const GetMultiRegionAccessPointRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Mrap: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
        schemaPattern_20,
      ),
    }),
  );

export type GetMultiRegionAccessPointRoutesRequest =
  typeof GetMultiRegionAccessPointRoutesRequest.Type;

export const GetPublicAccessBlockRequest = DeleteAccessGrantsInstanceRequest;

export type GetPublicAccessBlockRequest =
  typeof GetPublicAccessBlockRequest.Type;

export const NoSuchPublicAccessBlockConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type NoSuchPublicAccessBlockConfiguration =
  typeof NoSuchPublicAccessBlockConfiguration.Type;

export const GetStorageLensConfigurationRequest =
  DeleteStorageLensConfigurationRequest;

export type GetStorageLensConfigurationRequest =
  typeof GetStorageLensConfigurationRequest.Type;

export const GetStorageLensConfigurationTaggingRequest =
  DeleteStorageLensConfigurationRequest;

export type GetStorageLensConfigurationTaggingRequest =
  typeof GetStorageLensConfigurationTaggingRequest.Type;

export const GetStorageLensGroupRequest = DeleteStorageLensGroupRequest;

export type GetStorageLensGroupRequest = typeof GetStorageLensGroupRequest.Type;

export const ListAccessGrantsInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListAccessGrantsInstancesRequest =
  typeof ListAccessGrantsInstancesRequest.Type;

export const ListAccessGrantsLocationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type ListAccessGrantsLocationsRequest =
  typeof ListAccessGrantsLocationsRequest.Type;

export const ListAccessPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Bucket: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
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
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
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
        Schema.isMaxCodePoints(191).annotate({
          expected: "a string with at most 191 code points",
        }),
      ),
    ),
    DataSourceType: Schema.optionalKey(Schema.String),
  }),
);

export type ListAccessPointsRequest = typeof ListAccessPointsRequest.Type;

export const ListAccessPointsForDirectoryBucketsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      DirectoryBucket: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListAccessPointsForDirectoryBucketsRequest =
  typeof ListAccessPointsForDirectoryBucketsRequest.Type;

export const ListAccessPointsForObjectLambdaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListAccessPointsForObjectLambdaRequest =
  typeof ListAccessPointsForObjectLambdaRequest.Type;

export const ListCallerAccessGrantsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      GrantScope: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      AllowedByApplication: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type ListCallerAccessGrantsRequest =
  typeof ListCallerAccessGrantsRequest.Type;

export const InvalidNextTokenException = BadRequestException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const InvalidRequestException = BadRequestException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ListMultiRegionAccessPointsRequest =
  ListAccessPointsForObjectLambdaRequest;

export type ListMultiRegionAccessPointsRequest =
  typeof ListMultiRegionAccessPointsRequest.Type;

export const ListRegionalBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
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
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  }),
);

export type ListRegionalBucketsRequest = typeof ListRegionalBucketsRequest.Type;

export const ListStorageLensConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListStorageLensConfigurationsRequest =
  typeof ListStorageLensConfigurationsRequest.Type;

export const ListStorageLensGroupsRequest =
  ListStorageLensConfigurationsRequest;

export type ListStorageLensGroupsRequest =
  typeof ListStorageLensGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    ResourceArn: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
      schemaPattern_22,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAccessGrantsInstanceResourcePolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        Policy: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(350000).annotate({
            expected: "a string with at most 350000 code points",
          }),
        ),
        Organization: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(12).annotate({
              expected: "a string with at least 12 code points",
            }),
            Schema.isMaxCodePoints(34).annotate({
              expected: "a string with at most 34 code points",
            }),
            schemaPattern_17,
          ),
        ),
      }),
    ),
  );

export type PutAccessGrantsInstanceResourcePolicyRequest =
  typeof PutAccessGrantsInstanceResourcePolicyRequest.Type;

export const PutAccessGrantsInstanceResourcePolicyResult =
  GetAccessGrantsInstanceResourcePolicyResult;

export type PutAccessGrantsInstanceResourcePolicyResult =
  typeof PutAccessGrantsInstanceResourcePolicyResult.Type;

export const PutAccessPointPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        Name: Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
        Policy: Schema.String,
      }),
    ),
);

export type PutAccessPointPolicyRequest =
  typeof PutAccessPointPolicyRequest.Type;

export const PutAccessPointPolicyForObjectLambdaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        Name: Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
          schemaPattern_11,
        ),
        Policy: Schema.String,
      }),
    ),
  );

export type PutAccessPointPolicyForObjectLambdaRequest =
  typeof PutAccessPointPolicyForObjectLambdaRequest.Type;

export const PutBucketPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Bucket: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      ConfirmRemoveSelfBucketAccess: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Policy: Schema.String,
    }),
  ),
);

export type PutBucketPolicyRequest = typeof PutBucketPolicyRequest.Type;

export const PutJobTaggingResult = DeleteJobTaggingResult;

export type PutJobTaggingResult = typeof PutJobTaggingResult.Type;

export const TooManyTagsException = BadRequestException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const PutMultiRegionAccessPointPolicyResult =
  CreateMultiRegionAccessPointResult;

export type PutMultiRegionAccessPointPolicyResult =
  typeof PutMultiRegionAccessPointPolicyResult.Type;

export const PutStorageLensConfigurationTaggingResult = DeleteJobTaggingResult;

export type PutStorageLensConfigurationTaggingResult =
  typeof PutStorageLensConfigurationTaggingResult.Type;

export const SubmitMultiRegionAccessPointRoutesResult = DeleteJobTaggingResult;

export type SubmitMultiRegionAccessPointRoutesResult =
  typeof SubmitMultiRegionAccessPointRoutesResult.Type;

export const TagResourceResult = DeleteJobTaggingResult;

export type TagResourceResult = typeof TagResourceResult.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    ResourceArn: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
      schemaPattern_22,
    ),
    TagKeys: awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern_23,
        ),
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UntagResourceResult = DeleteJobTaggingResult;

export type UntagResourceResult = typeof UntagResourceResult.Type;

export const UpdateAccessGrantsLocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        AccessGrantsLocationId: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
        IAMRoleArn: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_8,
        ),
      }),
    ),
  );

export type UpdateAccessGrantsLocationRequest =
  typeof UpdateAccessGrantsLocationRequest.Type;

export const UpdateAccessGrantsLocationResult =
  CreateAccessGrantsLocationResult;

export type UpdateAccessGrantsLocationResult =
  typeof UpdateAccessGrantsLocationResult.Type;

export const UpdateJobPriorityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    JobId: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_13,
    ),
    Priority: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }),
);

export type UpdateJobPriorityRequest = typeof UpdateJobPriorityRequest.Type;

export const UpdateJobPriorityResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JobId: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_13,
    ),
    Priority: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }),
);

export type UpdateJobPriorityResult = typeof UpdateJobPriorityResult.Type;

export const JobStatusException = BadRequestException;

export type JobStatusException = typeof JobStatusException.Type;

export const AccessGrantsLocationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        S3SubPrefix: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2000).annotate({
              expected: "a string with at most 2000 code points",
            }),
            schemaPattern_6,
          ),
        ),
      }).annotate({ identifier: "AccessGrantsLocationConfiguration" }),
    ),
  );

export type AccessGrantsLocationConfiguration =
  typeof AccessGrantsLocationConfiguration.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("READ"),
    Schema.Literal("WRITE"),
    Schema.Literal("READWRITE"),
  ]).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const S3PrefixType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Object").annotate({ identifier: "S3PrefixType" }),
);

export type S3PrefixType = typeof S3PrefixType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_23,
    ),
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const PublicAccessBlockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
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
    ),
);

export type PublicAccessBlockConfiguration =
  typeof PublicAccessBlockConfiguration.Type;

export const BucketCannedACL = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("private"),
    Schema.Literal("public-read"),
    Schema.Literal("public-read-write"),
    Schema.Literal("authenticated-read"),
  ]).annotate({ identifier: "BucketCannedACL" }),
);

export type BucketCannedACL = typeof BucketCannedACL.Type;

export const S3Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_23,
    ),
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "S3Tag" }),
);

export type S3Tag = typeof S3Tag.Type;

export const DeleteMultiRegionAccessPointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_19,
      ),
    }).annotate({ identifier: "DeleteMultiRegionAccessPointInput" }),
  );

export type DeleteMultiRegionAccessPointInput =
  typeof DeleteMultiRegionAccessPointInput.Type;

export const NetworkOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Internet"), Schema.Literal("VPC")]).annotate({
    identifier: "NetworkOrigin",
  }),
);

export type NetworkOrigin = typeof NetworkOrigin.Type;

export const Endpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "Endpoints",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Endpoints = typeof Endpoints.Type;

export const PolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsPublic: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    }).annotate({ identifier: "PolicyStatus" }),
  ),
);

export type PolicyStatus = typeof PolicyStatus.Type;

export const BucketVersioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Suspended"),
  ]).annotate({ identifier: "BucketVersioningStatus" }),
);

export type BucketVersioningStatus = typeof BucketVersioningStatus.Type;

export const MFADeleteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "MFADeleteStatus" }),
);

export type MFADeleteStatus = typeof MFADeleteStatus.Type;

export const Privilege = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Minimal"), Schema.Literal("Default")]).annotate(
    { identifier: "Privilege" },
  ),
);

export type Privilege = typeof Privilege.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
    }).annotate({ identifier: "Credentials", format: "password" }),
  ),
);

export type Credentials = typeof Credentials.Type;

export const MultiRegionAccessPointRoute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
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
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      TrafficDialPercentage: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "MultiRegionAccessPointRoute" }),
);

export type MultiRegionAccessPointRoute =
  typeof MultiRegionAccessPointRoute.Type;

export const StorageLensTag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_23,
    ),
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_23,
    ),
  }).annotate({ identifier: "StorageLensTag" }),
);

export type StorageLensTag = typeof StorageLensTag.Type;

export const GranteeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DIRECTORY_USER"),
    Schema.Literal("DIRECTORY_GROUP"),
    Schema.Literal("IAM"),
  ]).annotate({ identifier: "GranteeType" }),
);

export type GranteeType = typeof GranteeType.Type;

export const ListAccessGrantsInstanceEntry = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AccessGrantsInstanceId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern_3,
          ),
        ),
        AccessGrantsInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_7,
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
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        IdentityCenterInstanceArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        IdentityCenterApplicationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_4,
          ),
        ),
      }).annotate({ identifier: "ListAccessGrantsInstanceEntry" }),
    ),
);

export type ListAccessGrantsInstanceEntry =
  typeof ListAccessGrantsInstanceEntry.Type;

export const ListAccessGrantsLocationsEntry = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        CreatedAt: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AccessGrantsLocationId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern_3,
          ),
        ),
        AccessGrantsLocationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_9,
          ),
        ),
        LocationScope: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2000).annotate({
              expected: "a string with at most 2000 code points",
            }),
            schemaPattern_6,
          ),
        ),
        IAMRoleArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_8,
          ),
        ),
      }).annotate({ identifier: "ListAccessGrantsLocationsEntry" }),
    ),
);

export type ListAccessGrantsLocationsEntry =
  typeof ListAccessGrantsLocationsEntry.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Active"),
    Schema.Literal("Cancelled"),
    Schema.Literal("Cancelling"),
    Schema.Literal("Complete"),
    Schema.Literal("Completing"),
    Schema.Literal("Failed"),
    Schema.Literal("Failing"),
    Schema.Literal("New"),
    Schema.Literal("Paused"),
    Schema.Literal("Pausing"),
    Schema.Literal("Preparing"),
    Schema.Literal("Ready"),
    Schema.Literal("Suspended"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const RegionalBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    BucketArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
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
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "RegionalBucket" }),
);

export type RegionalBucket = typeof RegionalBucket.Type;

export const ListStorageLensConfigurationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_16,
      ),
      StorageLensArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
        schemaPattern_30,
      ),
      HomeRegion: Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
        schemaPattern_31,
      ),
      IsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ListStorageLensConfigurationEntry" }),
  );

export type ListStorageLensConfigurationEntry =
  typeof ListStorageLensConfigurationEntry.Type;

export const ListStorageLensGroupEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_13,
    ),
    StorageLensGroupArn: Schema.String.check(
      Schema.isMinCodePoints(4).annotate({
        expected: "a string with at least 4 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern_27,
    ),
    HomeRegion: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
      schemaPattern_31,
    ),
  }).annotate({ identifier: "ListStorageLensGroupEntry" }),
);

export type ListStorageLensGroupEntry = typeof ListStorageLensGroupEntry.Type;

export const PutMultiRegionAccessPointPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_19,
      ),
      Policy: Schema.String,
    }).annotate({ identifier: "PutMultiRegionAccessPointPolicyInput" }),
  );

export type PutMultiRegionAccessPointPolicyInput =
  typeof PutMultiRegionAccessPointPolicyInput.Type;

export const RequestedJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Cancelled"), Schema.Literal("Ready")]).annotate(
    { identifier: "RequestedJobStatus" },
  ),
);

export type RequestedJobStatus = typeof RequestedJobStatus.Type;

export const ScopePermission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GetObject"),
    Schema.Literal("GetObjectAttributes"),
    Schema.Literal("ListMultipartUploadParts"),
    Schema.Literal("ListBucket"),
    Schema.Literal("ListBucketMultipartUploads"),
    Schema.Literal("PutObject"),
    Schema.Literal("DeleteObject"),
    Schema.Literal("AbortMultipartUpload"),
  ]).annotate({ identifier: "ScopePermission" }),
);

export type ScopePermission = typeof ScopePermission.Type;

export const ObjectLambdaAllowedFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GetObject-Range"),
    Schema.Literal("GetObject-PartNumber"),
    Schema.Literal("HeadObject-Range"),
    Schema.Literal("HeadObject-PartNumber"),
  ]).annotate({ identifier: "ObjectLambdaAllowedFeature" }),
);

export type ObjectLambdaAllowedFeature = typeof ObjectLambdaAllowedFeature.Type;

export const ObjectLambdaAccessPointAliasStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("PROVISIONING"),
      Schema.Literal("READY"),
    ]).annotate({ identifier: "ObjectLambdaAccessPointAliasStatus" }),
  );

export type ObjectLambdaAccessPointAliasStatus =
  typeof ObjectLambdaAccessPointAliasStatus.Type;

export const BucketLocationConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EU"),
    Schema.Literal("eu-west-1"),
    Schema.Literal("us-west-1"),
    Schema.Literal("us-west-2"),
    Schema.Literal("ap-south-1"),
    Schema.Literal("ap-southeast-1"),
    Schema.Literal("ap-southeast-2"),
    Schema.Literal("ap-northeast-1"),
    Schema.Literal("sa-east-1"),
    Schema.Literal("cn-north-1"),
    Schema.Literal("eu-central-1"),
  ]).annotate({ identifier: "BucketLocationConstraint" }),
);

export type BucketLocationConstraint = typeof BucketLocationConstraint.Type;

export const S3DeleteObjectTaggingOperation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlEmptyStructure(
      Schema.Record(Schema.String, Schema.Never).annotate({
        identifier: "S3DeleteObjectTaggingOperation",
      }),
    ),
);

export type S3DeleteObjectTaggingOperation =
  typeof S3DeleteObjectTaggingOperation.Type;

export const S3ReplicateObjectOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "S3ReplicateObjectOperation",
    }),
  ),
);

export type S3ReplicateObjectOperation = typeof S3ReplicateObjectOperation.Type;

export const JobReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Report_CSV_20180820").annotate({
    identifier: "JobReportFormat",
  }),
);

export type JobReportFormat = typeof JobReportFormat.Type;

export const JobReportScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AllTasks"),
    Schema.Literal("FailedTasksOnly"),
  ]).annotate({ identifier: "JobReportScope" }),
);

export type JobReportScope = typeof JobReportScope.Type;

export const JobManifestLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ObjectArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
      schemaPattern_26,
    ),
    ObjectVersionId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      ),
    ),
    ETag: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  }).annotate({ identifier: "JobManifestLocation" }),
);

export type JobManifestLocation = typeof JobManifestLocation.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    BucketAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const JobFailure = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FailureCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "JobFailure" }),
  ),
);

export type JobFailure = typeof JobFailure.Type;

export const AsyncOperationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CreateMultiRegionAccessPoint"),
    Schema.Literal("DeleteMultiRegionAccessPoint"),
    Schema.Literal("PutMultiRegionAccessPointPolicy"),
  ]).annotate({ identifier: "AsyncOperationName" }),
);

export type AsyncOperationName = typeof AsyncOperationName.Type;

export const LifecycleExpiration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type LifecycleExpiration = typeof LifecycleExpiration.Type;

export const ExpirationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ExpirationStatus" }),
);

export type ExpirationStatus = typeof ExpirationStatus.Type;

export const NoncurrentVersionExpiration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NoncurrentDays: Schema.optionalKey(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        NewerNoncurrentVersions: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "NoncurrentVersionExpiration" }),
    ),
);

export type NoncurrentVersionExpiration =
  typeof NoncurrentVersionExpiration.Type;

export const AbortIncompleteMultipartUpload = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DaysAfterInitiation: Schema.optionalKey(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }).annotate({ identifier: "AbortIncompleteMultipartUpload" }),
    ),
);

export type AbortIncompleteMultipartUpload =
  typeof AbortIncompleteMultipartUpload.Type;

export const MultiRegionAccessPointStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("READY"),
      Schema.Literal("INCONSISTENT_ACROSS_REGIONS"),
      Schema.Literal("CREATING"),
      Schema.Literal("PARTIALLY_CREATED"),
      Schema.Literal("PARTIALLY_DELETED"),
      Schema.Literal("DELETING"),
    ]).annotate({ identifier: "MultiRegionAccessPointStatus" }),
);

export type MultiRegionAccessPointStatus =
  typeof MultiRegionAccessPointStatus.Type;

export const RegionReport = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Bucket: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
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
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    }).annotate({ identifier: "RegionReport" }),
  ),
);

export type RegionReport = typeof RegionReport.Type;

export const EstablishedMultiRegionAccessPointPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Policy: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "EstablishedMultiRegionAccessPointPolicy" }),
    ),
  );

export type EstablishedMultiRegionAccessPointPolicy =
  typeof EstablishedMultiRegionAccessPointPolicy.Type;

export const ProposedMultiRegionAccessPointPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Policy: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "ProposedMultiRegionAccessPointPolicy" }),
    ),
  );

export type ProposedMultiRegionAccessPointPolicy =
  typeof ProposedMultiRegionAccessPointPolicy.Type;

export const Include = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Buckets: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
              schemaPattern_26,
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
              Schema.isMaxCodePoints(30).annotate({
                expected: "a string with at most 30 code points",
              }),
              schemaPattern_31,
            ),
          ),
          "Region",
        ),
      ),
    }).annotate({ identifier: "Include" }),
  ),
);

export type Include = typeof Include.Type;

export const Exclude = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Buckets: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
              schemaPattern_26,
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
              Schema.isMaxCodePoints(30).annotate({
                expected: "a string with at most 30 code points",
              }),
              schemaPattern_31,
            ),
          ),
          "Region",
        ),
      ),
    }).annotate({ identifier: "Exclude" }),
  ),
);

export type Exclude = typeof Exclude.Type;

export const StorageLensAwsOrg = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern_34,
    ),
  }).annotate({ identifier: "StorageLensAwsOrg" }),
);

export type StorageLensAwsOrg = typeof StorageLensAwsOrg.Type;

export const OperationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LambdaInvoke"),
    Schema.Literal("S3PutObjectCopy"),
    Schema.Literal("S3PutObjectAcl"),
    Schema.Literal("S3PutObjectTagging"),
    Schema.Literal("S3DeleteObjectTagging"),
    Schema.Literal("S3InitiateRestoreObject"),
    Schema.Literal("S3PutObjectLegalHold"),
    Schema.Literal("S3PutObjectRetention"),
    Schema.Literal("S3ReplicateObject"),
    Schema.Literal("S3ComputeObjectChecksum"),
    Schema.Literal("S3UpdateObjectEncryption"),
  ]).annotate({ identifier: "OperationName" }),
);

export type OperationName = typeof OperationName.Type;

export const MFADelete = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "MFADelete" }),
);

export type MFADelete = typeof MFADelete.Type;

export const ObjectLambdaTransformationConfigurationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("GetObject"),
      Schema.Literal("HeadObject"),
      Schema.Literal("ListObjects"),
      Schema.Literal("ListObjectsV2"),
    ]).annotate({
      identifier: "ObjectLambdaTransformationConfigurationAction",
    }),
  );

export type ObjectLambdaTransformationConfigurationAction =
  typeof ObjectLambdaTransformationConfigurationAction.Type;

export const UserArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ).annotate({
      identifier: "UserArguments",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UserArguments = typeof UserArguments.Type;

export const S3CannedAccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("private"),
    Schema.Literal("public-read"),
    Schema.Literal("public-read-write"),
    Schema.Literal("aws-exec-read"),
    Schema.Literal("authenticated-read"),
    Schema.Literal("bucket-owner-read"),
    Schema.Literal("bucket-owner-full-control"),
  ]).annotate({ identifier: "S3CannedAccessControlList" }),
);

export type S3CannedAccessControlList = typeof S3CannedAccessControlList.Type;

export const S3MetadataDirective = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("COPY"), Schema.Literal("REPLACE")]).annotate({
    identifier: "S3MetadataDirective",
  }),
);

export type S3MetadataDirective = typeof S3MetadataDirective.Type;

export const S3AnnotationDirective = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("COPY"), Schema.Literal("EXCLUDE")]).annotate({
    identifier: "S3AnnotationDirective",
  }),
);

export type S3AnnotationDirective = typeof S3AnnotationDirective.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("GLACIER"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("GLACIER_IR"),
  ]).annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const S3ObjectLockLegalHoldStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("OFF"), Schema.Literal("ON")]).annotate({
      identifier: "S3ObjectLockLegalHoldStatus",
    }),
);

export type S3ObjectLockLegalHoldStatus =
  typeof S3ObjectLockLegalHoldStatus.Type;

export const S3ObjectLockMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANCE"),
    Schema.Literal("GOVERNANCE"),
  ]).annotate({ identifier: "S3ObjectLockMode" }),
);

export type S3ObjectLockMode = typeof S3ObjectLockMode.Type;

export const S3ChecksumAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CRC32"),
    Schema.Literal("CRC32C"),
    Schema.Literal("SHA1"),
    Schema.Literal("SHA256"),
    Schema.Literal("CRC64NVME"),
    Schema.Literal("SHA512"),
    Schema.Literal("MD5"),
    Schema.Literal("XXHASH64"),
    Schema.Literal("XXHASH3"),
    Schema.Literal("XXHASH128"),
  ]).annotate({ identifier: "S3ChecksumAlgorithm" }),
);

export type S3ChecksumAlgorithm = typeof S3ChecksumAlgorithm.Type;

export const S3ObjectLockEventHold = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ON"), Schema.Literal("OFF")]).annotate({
    identifier: "S3ObjectLockEventHold",
  }),
);

export type S3ObjectLockEventHold = typeof S3ObjectLockEventHold.Type;

export const S3ObjectLockEventHoldDuration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Days: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(36500).annotate({
              expected: "a value less than or equal to 36500",
            }),
          ),
        ),
        Years: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }).annotate({ identifier: "S3ObjectLockEventHoldDuration" }),
    ),
);

export type S3ObjectLockEventHoldDuration =
  typeof S3ObjectLockEventHoldDuration.Type;

export const S3GlacierJobTier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("BULK"), Schema.Literal("STANDARD")]).annotate({
    identifier: "S3GlacierJobTier",
  }),
);

export type S3GlacierJobTier = typeof S3GlacierJobTier.Type;

export const ComputeObjectChecksumAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("CRC32"),
      Schema.Literal("CRC32C"),
      Schema.Literal("CRC64NVME"),
      Schema.Literal("MD5"),
      Schema.Literal("SHA1"),
      Schema.Literal("SHA256"),
      Schema.Literal("SHA512"),
      Schema.Literal("XXHASH64"),
      Schema.Literal("XXHASH3"),
      Schema.Literal("XXHASH128"),
    ]).annotate({ identifier: "ComputeObjectChecksumAlgorithm" }),
);

export type ComputeObjectChecksumAlgorithm =
  typeof ComputeObjectChecksumAlgorithm.Type;

export const ComputeObjectChecksumType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FULL_OBJECT"),
    Schema.Literal("COMPOSITE"),
  ]).annotate({ identifier: "ComputeObjectChecksumType" }),
);

export type ComputeObjectChecksumType = typeof ComputeObjectChecksumType.Type;

export const JobManifestFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("S3BatchOperations_CSV_20180820"),
    Schema.Literal("S3InventoryReport_CSV_20161130"),
  ]).annotate({ identifier: "JobManifestFormat" }),
);

export type JobManifestFormat = typeof JobManifestFormat.Type;

export const JobManifestFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Ignore"),
    Schema.Literal("Bucket"),
    Schema.Literal("Key"),
    Schema.Literal("VersionId"),
  ]).annotate({ identifier: "JobManifestFieldName" }),
);

export type JobManifestFieldName = typeof JobManifestFieldName.Type;

export const MatchObjectAge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type MatchObjectAge = typeof MatchObjectAge.Type;

export const MatchObjectSize = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type MatchObjectSize = typeof MatchObjectSize.Type;

export const JobTimers = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ElapsedTimeInActiveSeconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "JobTimers" }),
  ),
);

export type JobTimers = typeof JobTimers.Type;

export const GeneratedManifestFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("S3InventoryReport_CSV_20211130").annotate({
    identifier: "GeneratedManifestFormat",
  }),
);

export type GeneratedManifestFormat = typeof GeneratedManifestFormat.Type;

export const AsyncErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Code: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "AsyncErrorDetails" }),
  ),
);

export type AsyncErrorDetails = typeof AsyncErrorDetails.Type;

export const TransitionStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GLACIER"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("DEEP_ARCHIVE"),
  ]).annotate({ identifier: "TransitionStorageClass" }),
);

export type TransitionStorageClass = typeof TransitionStorageClass.Type;

export const ReplicationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ReplicationRuleStatus" }),
);

export type ReplicationRuleStatus = typeof ReplicationRuleStatus.Type;

export const ActivityMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ActivityMetrics" }),
  ),
);

export type ActivityMetrics = typeof ActivityMetrics.Type;

export const AdvancedCostOptimizationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        IsEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "AdvancedCostOptimizationMetrics" }),
    ),
);

export type AdvancedCostOptimizationMetrics =
  typeof AdvancedCostOptimizationMetrics.Type;

export const AdvancedDataProtectionMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        IsEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "AdvancedDataProtectionMetrics" }),
    ),
);

export type AdvancedDataProtectionMetrics =
  typeof AdvancedDataProtectionMetrics.Type;

export const DetailedStatusCodesMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "DetailedStatusCodesMetrics" }),
  ),
);

export type DetailedStatusCodesMetrics = typeof DetailedStatusCodesMetrics.Type;

export const AdvancedPerformanceMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "AdvancedPerformanceMetrics" }),
  ),
);

export type AdvancedPerformanceMetrics = typeof AdvancedPerformanceMetrics.Type;

export const CloudWatchMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IsEnabled: Schema.Boolean.annotate({ default: false }),
  }).annotate({ identifier: "CloudWatchMetrics" }),
);

export type CloudWatchMetrics = typeof CloudWatchMetrics.Type;

export const AwsLambdaTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FunctionArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
      schemaPattern_32,
    ),
    FunctionPayload: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AwsLambdaTransformation" }),
);

export type AwsLambdaTransformation = typeof AwsLambdaTransformation.Type;

export const S3Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FULL_CONTROL"),
    Schema.Literal("READ"),
    Schema.Literal("WRITE"),
    Schema.Literal("READ_ACP"),
    Schema.Literal("WRITE_ACP"),
  ]).annotate({ identifier: "S3Permission" }),
);

export type S3Permission = typeof S3Permission.Type;

export const S3UserMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(8192).annotate({
      expected: "a value with at most 8192 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      identifier: "S3UserMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type S3UserMetadata = typeof S3UserMetadata.Type;

export const S3SSEAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AES256"), Schema.Literal("KMS")]).annotate({
    identifier: "S3SSEAlgorithm",
  }),
);

export type S3SSEAlgorithm = typeof S3SSEAlgorithm.Type;

export const S3ObjectLockRetentionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANCE"),
    Schema.Literal("GOVERNANCE"),
  ]).annotate({ identifier: "S3ObjectLockRetentionMode" }),
);

export type S3ObjectLockRetentionMode = typeof S3ObjectLockRetentionMode.Type;

export const S3ObjectLockRetentionEventHold = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("ON"), Schema.Literal("OFF")]).annotate({
      identifier: "S3ObjectLockRetentionEventHold",
    }),
);

export type S3ObjectLockRetentionEventHold =
  typeof S3ObjectLockRetentionEventHold.Type;

export const S3ObjectLockRetentionEventHoldDuration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Days: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(36500).annotate({
              expected: "a value less than or equal to 36500",
            }),
          ),
        ),
        Years: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      }).annotate({ identifier: "S3ObjectLockRetentionEventHoldDuration" }),
    ),
  );

export type S3ObjectLockRetentionEventHoldDuration =
  typeof S3ObjectLockRetentionEventHoldDuration.Type;

export const S3UpdateObjectEncryptionSSEKMS = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      KMSKeyArn: Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_35,
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "S3UpdateObjectEncryptionSSEKMS" }),
);

export type S3UpdateObjectEncryptionSSEKMS =
  typeof S3UpdateObjectEncryptionSSEKMS.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETED"),
    Schema.Literal("FAILED"),
    Schema.Literal("REPLICA"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const KeyNameConstraint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MatchAnyPrefix: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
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
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            ),
          ),
          "member",
        ),
      ),
    }).annotate({ identifier: "KeyNameConstraint" }),
  ),
);

export type KeyNameConstraint = typeof KeyNameConstraint.Type;

export const MultiRegionAccessPointRegionalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
          ),
        ),
        RequestStatus: Schema.optionalKey(Schema.String),
      }).annotate({ identifier: "MultiRegionAccessPointRegionalResponse" }),
    ),
  );

export type MultiRegionAccessPointRegionalResponse =
  typeof MultiRegionAccessPointRegionalResponse.Type;

export const ExistingObjectReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "ExistingObjectReplicationStatus" }),
);

export type ExistingObjectReplicationStatus =
  typeof ExistingObjectReplicationStatus.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ReplicaKmsKeyID: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "EncryptionConfiguration" }),
  ),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const ReplicationStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("REDUCED_REDUNDANCY"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("GLACIER"),
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("OUTPOSTS"),
    Schema.Literal("GLACIER_IR"),
  ]).annotate({ identifier: "ReplicationStorageClass" }),
);

export type ReplicationStorageClass = typeof ReplicationStorageClass.Type;

export const DeleteMarkerReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "DeleteMarkerReplicationStatus" }),
);

export type DeleteMarkerReplicationStatus =
  typeof DeleteMarkerReplicationStatus.Type;

export const StorageLensGroupLevelSelectionCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Include: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinCodePoints(4).annotate({
                  expected: "a string with at least 4 code points",
                }),
                Schema.isMaxCodePoints(1024).annotate({
                  expected: "a string with at most 1024 code points",
                }),
                schemaPattern_27,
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
                Schema.isMaxCodePoints(1024).annotate({
                  expected: "a string with at most 1024 code points",
                }),
                schemaPattern_27,
              ),
            ),
            "Arn",
          ),
        ),
      }).annotate({ identifier: "StorageLensGroupLevelSelectionCriteria" }),
    ),
  );

export type StorageLensGroupLevelSelectionCriteria =
  typeof StorageLensGroupLevelSelectionCriteria.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("CSV"), Schema.Literal("Parquet")]).annotate({
    identifier: "Format",
  }),
);

export type Format = typeof Format.Type;

export const OutputSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("V_1").annotate({ identifier: "OutputSchemaVersion" }),
);

export type OutputSchemaVersion = typeof OutputSchemaVersion.Type;

export const S3GranteeTypeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("id"),
    Schema.Literal("emailAddress"),
    Schema.Literal("uri"),
  ]).annotate({ identifier: "S3GranteeTypeIdentifier" }),
);

export type S3GranteeTypeIdentifier = typeof S3GranteeTypeIdentifier.Type;

export const S3ObjectOwner = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "S3ObjectOwner" }),
  ),
);

export type S3ObjectOwner = typeof S3ObjectOwner.Type;

export const SSES3Encryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "SSES3Encryption",
    }),
  ),
);

export type SSES3Encryption = typeof SSES3Encryption.Type;

export const SSEKMSEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  }).annotate({ identifier: "SSEKMSEncryption" }),
);

export type SSEKMSEncryption = typeof SSEKMSEncryption.Type;

export const SSES3Filter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "SSES3Filter",
    }),
  ),
);

export type SSES3Filter = typeof SSES3Filter.Type;

export const SSEKMSFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KmsKeyArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_35,
        ),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "SSEKMSFilter" }),
  ),
);

export type SSEKMSFilter = typeof SSEKMSFilter.Type;

export const DSSEKMSFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KmsKeyArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_35,
        ),
      ),
    }).annotate({ identifier: "DSSEKMSFilter" }),
  ),
);

export type DSSEKMSFilter = typeof DSSEKMSFilter.Type;

export const SSECFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "SSECFilter",
    }),
  ),
);

export type SSECFilter = typeof SSECFilter.Type;

export const NotSSEFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "NotSSEFilter",
    }),
  ),
);

export type NotSSEFilter = typeof NotSSEFilter.Type;

export const SseKmsEncryptedObjectsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "SseKmsEncryptedObjectsStatus" }),
);

export type SseKmsEncryptedObjectsStatus =
  typeof SseKmsEncryptedObjectsStatus.Type;

export const ReplicaModificationsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ReplicaModificationsStatus" }),
);

export type ReplicaModificationsStatus = typeof ReplicaModificationsStatus.Type;

export const ReplicationTimeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ReplicationTimeStatus" }),
);

export type ReplicationTimeStatus = typeof ReplicationTimeStatus.Type;

export const ReplicationTimeValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Minutes: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ReplicationTimeValue" }),
  ),
);

export type ReplicationTimeValue = typeof ReplicationTimeValue.Type;

export const OwnerOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Destination").annotate({ identifier: "OwnerOverride" }),
);

export type OwnerOverride = typeof OwnerOverride.Type;

export const MetricsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "MetricsStatus" }),
);

export type MetricsStatus = typeof MetricsStatus.Type;

export const SSES3 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "SSES3",
    }),
  ),
);

export type SSES3 = typeof SSES3.Type;

export const SSEKMS = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.String,
  }).annotate({ identifier: "SSEKMS" }),
);

export type SSEKMS = typeof SSEKMS.Type;

export const SelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Delimiter: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1).annotate({
            expected: "a string with at most 1 code points",
          }),
        ),
      ),
      MaxDepth: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      MinStorageBytesPercentage: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "SelectionCriteria" }),
  ),
);

export type SelectionCriteria = typeof SelectionCriteria.Type;

export const ListCallerAccessGrantsEntry = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Permission: Schema.optionalKey(Permission),
        GrantScope: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2000).annotate({
              expected: "a string with at most 2000 code points",
            }),
            schemaPattern_6,
          ),
        ),
        ApplicationArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_4,
          ),
        ),
      }).annotate({ identifier: "ListCallerAccessGrantsEntry" }),
    ),
);

export type ListCallerAccessGrantsEntry =
  typeof ListCallerAccessGrantsEntry.Type;

export const CreateAccessGrantsInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        IdentityCenterArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_2,
          ),
        ),
        Tags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(50).annotate({
                expected: "a value with a length of at most 50",
              }),
            ),
            "Tag",
          ),
        ),
      }),
    ),
  );

export type CreateAccessGrantsInstanceRequest =
  typeof CreateAccessGrantsInstanceRequest.Type;

export const CreateAccessGrantsLocationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        LocationScope: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
        IAMRoleArn: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_8,
        ),
        Tags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(50).annotate({
                expected: "a value with a length of at most 50",
              }),
            ),
            "Tag",
          ),
        ),
      }),
    ),
  );

export type CreateAccessGrantsLocationRequest =
  typeof CreateAccessGrantsLocationRequest.Type;

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "Tag",
        ),
      ),
    }),
  ),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      ResourceArn: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
        schemaPattern_22,
      ),
      Tags: awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "Tag",
      ),
    }),
  ),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetPublicAccessBlockOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicAccessBlockConfiguration: Schema.optionalKey(
        PublicAccessBlockConfiguration,
      ),
    }),
  ),
);

export type GetPublicAccessBlockOutput = typeof GetPublicAccessBlockOutput.Type;

export const PutPublicAccessBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PublicAccessBlockConfiguration: PublicAccessBlockConfiguration,
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    }),
);

export type PutPublicAccessBlockRequest =
  typeof PutPublicAccessBlockRequest.Type;

export const GetBucketTaggingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSet: awsXmlList(Schema.Array(S3Tag), "member"),
  }),
);

export type GetBucketTaggingResult = typeof GetBucketTaggingResult.Type;

export const GetJobTaggingResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
    }),
  ),
);

export type GetJobTaggingResult = typeof GetJobTaggingResult.Type;

export const PutJobTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      JobId: Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
        schemaPattern_13,
      ),
      Tags: awsXmlList(Schema.Array(S3Tag), "member"),
    }),
  ),
);

export type PutJobTaggingRequest = typeof PutJobTaggingRequest.Type;

export const Tagging = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSet: awsXmlList(Schema.Array(S3Tag), "member"),
  }).annotate({ identifier: "Tagging" }),
);

export type Tagging = typeof Tagging.Type;

export const S3SetObjectTaggingOperation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        TagSet: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
      }).annotate({ identifier: "S3SetObjectTaggingOperation" }),
    ),
);

export type S3SetObjectTaggingOperation =
  typeof S3SetObjectTaggingOperation.Type;

export const LifecycleRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
      ObjectSizeGreaterThan: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ObjectSizeLessThan: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "LifecycleRuleAndOperator" }),
  ),
);

export type LifecycleRuleAndOperator = typeof LifecycleRuleAndOperator.Type;

export const ReplicationRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
    }).annotate({ identifier: "ReplicationRuleAndOperator" }),
  ),
);

export type ReplicationRuleAndOperator = typeof ReplicationRuleAndOperator.Type;

export const DeleteMultiRegionAccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        ClientToken: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_14,
        ),
        Details: DeleteMultiRegionAccessPointInput,
      }),
    ),
  );

export type DeleteMultiRegionAccessPointRequest =
  typeof DeleteMultiRegionAccessPointRequest.Type;

export const AccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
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
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    AccessPointArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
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
        Schema.isMaxCodePoints(63).annotate({
          expected: "a string with at most 63 code points",
        }),
        schemaPattern_10,
      ),
    ),
    BucketAccountId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    ),
    DataSourceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(191).annotate({
          expected: "a string with at most 191 code points",
        }),
      ),
    ),
    DataSourceType: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AccessPoint" }),
);

export type AccessPoint = typeof AccessPoint.Type;

export const GetAccessPointResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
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
          Schema.isMaxCodePoints(63).annotate({
            expected: "a string with at most 63 code points",
          }),
          schemaPattern_10,
        ),
      ),
      AccessPointArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(4).annotate({
            expected: "a string with at least 4 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      Endpoints: Schema.optionalKey(
        awsXmlMap(Endpoints, "key", "value", false),
      ),
      BucketAccountId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
      DataSourceId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(191).annotate({
            expected: "a string with at most 191 code points",
          }),
        ),
      ),
      DataSourceType: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetAccessPointResult = typeof GetAccessPointResult.Type;

export const GetAccessPointPolicyStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        PolicyStatus: Schema.optionalKey(PolicyStatus),
      }),
    ),
  );

export type GetAccessPointPolicyStatusResult =
  typeof GetAccessPointPolicyStatusResult.Type;

export const GetAccessPointPolicyStatusForObjectLambdaResult =
  GetAccessPointPolicyStatusResult;

export type GetAccessPointPolicyStatusForObjectLambdaResult =
  typeof GetAccessPointPolicyStatusForObjectLambdaResult.Type;

export const GetMultiRegionAccessPointPolicyStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Established: Schema.optionalKey(PolicyStatus),
      }),
    ),
  );

export type GetMultiRegionAccessPointPolicyStatusResult =
  typeof GetMultiRegionAccessPointPolicyStatusResult.Type;

export const GetBucketVersioningResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(BucketVersioningStatus),
      MFADelete: Schema.optionalKey(MFADeleteStatus),
    }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type GetBucketVersioningResult = typeof GetBucketVersioningResult.Type;

export const GetDataAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Target: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
      schemaPattern_6,
    ),
    Permission: Permission,
    DurationSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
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
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_18,
      ),
    ),
  }),
);

export type GetDataAccessRequest = typeof GetDataAccessRequest.Type;

export const GetMultiRegionAccessPointRoutesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Mrap: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
            schemaPattern_20,
          ),
        ),
        Routes: Schema.optionalKey(
          awsXmlList(Schema.Array(MultiRegionAccessPointRoute), "Route"),
        ),
      }),
    ),
  );

export type GetMultiRegionAccessPointRoutesResult =
  typeof GetMultiRegionAccessPointRoutesResult.Type;

export const SubmitMultiRegionAccessPointRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        Mrap: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
          schemaPattern_20,
        ),
        RouteUpdates: awsXmlList(
          Schema.Array(MultiRegionAccessPointRoute),
          "Route",
        ),
      }),
    ),
  );

export type SubmitMultiRegionAccessPointRoutesRequest =
  typeof SubmitMultiRegionAccessPointRoutesRequest.Type;

export const GetStorageLensConfigurationTaggingResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Tags: Schema.optionalKey(
          awsXmlList(Schema.Array(StorageLensTag), "Tag"),
        ),
      }),
    ),
  );

export type GetStorageLensConfigurationTaggingResult =
  typeof GetStorageLensConfigurationTaggingResult.Type;

export const PutStorageLensConfigurationTaggingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ConfigId: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_16,
        ),
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        Tags: awsXmlList(Schema.Array(StorageLensTag), "Tag"),
      }),
    ),
  );

export type PutStorageLensConfigurationTaggingRequest =
  typeof PutStorageLensConfigurationTaggingRequest.Type;

export const ListAccessGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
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
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
        schemaPattern_6,
      ),
    ),
    ApplicationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
        schemaPattern_4,
      ),
    ),
  }),
);

export type ListAccessGrantsRequest = typeof ListAccessGrantsRequest.Type;

export const Grantee = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      GranteeType: Schema.optionalKey(GranteeType),
      GranteeIdentifier: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Grantee" }),
  ),
);

export type Grantee = typeof Grantee.Type;

export const ListAccessGrantsInstancesResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        AccessGrantsInstancesList: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ListAccessGrantsInstanceEntry),
            "AccessGrantsInstance",
          ),
        ),
      }),
    ),
);

export type ListAccessGrantsInstancesResult =
  typeof ListAccessGrantsInstancesResult.Type;

export const ListAccessGrantsLocationsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        AccessGrantsLocationsList: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ListAccessGrantsLocationsEntry),
            "AccessGrantsLocation",
          ),
        ),
      }),
    ),
);

export type ListAccessGrantsLocationsResult =
  typeof ListAccessGrantsLocationsResult.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    JobStatuses: Schema.optionalKey(
      awsXmlList(Schema.Array(JobStatus), "member"),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
        schemaPattern_21,
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const UpdateJobStatusResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      JobId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
          schemaPattern_13,
        ),
      ),
      Status: Schema.optionalKey(JobStatus),
      StatusUpdateReason: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    }),
  ),
);

export type UpdateJobStatusResult = typeof UpdateJobStatusResult.Type;

export const ListRegionalBucketsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RegionalBucketList: Schema.optionalKey(
        awsXmlList(Schema.Array(RegionalBucket), "RegionalBucket"),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }),
  ),
);

export type ListRegionalBucketsResult = typeof ListRegionalBucketsResult.Type;

export const ListStorageLensConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        StorageLensConfigurationList: Schema.optionalKey(
          awsXmlList(Schema.Array(ListStorageLensConfigurationEntry)),
        ),
      }),
      {
        StorageLensConfigurationList: "StorageLensConfiguration",
      },
    ),
  );

export type ListStorageLensConfigurationsResult =
  typeof ListStorageLensConfigurationsResult.Type;

export const ListStorageLensGroupsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        StorageLensGroupList: Schema.optionalKey(
          awsXmlList(Schema.Array(ListStorageLensGroupEntry)),
        ),
      }),
      {
        StorageLensGroupList: "StorageLensGroup",
      },
    ),
);

export type ListStorageLensGroupsResult =
  typeof ListStorageLensGroupsResult.Type;

export const PutMultiRegionAccessPointPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        ClientToken: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_14,
        ),
        Details: PutMultiRegionAccessPointPolicyInput,
      }),
    ),
  );

export type PutMultiRegionAccessPointPolicyRequest =
  typeof PutMultiRegionAccessPointPolicyRequest.Type;

export const UpdateJobStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    JobId: Schema.String.check(
      Schema.isMinCodePoints(5).annotate({
        expected: "a string with at least 5 code points",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
      schemaPattern_13,
    ),
    RequestedJobStatus: RequestedJobStatus,
    StatusUpdateReason: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  }),
);

export type UpdateJobStatusRequest = typeof UpdateJobStatusRequest.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefixes: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "Prefix"),
      ),
      Permissions: Schema.optionalKey(
        awsXmlList(Schema.Array(ScopePermission), "Permission"),
      ),
    }).annotate({ identifier: "Scope" }),
  ),
);

export type Scope = typeof Scope.Type;

export const ObjectLambdaAccessPointAlias = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Value: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(3).annotate({
              expected: "a string with at least 3 code points",
            }),
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
            schemaPattern_25,
          ),
        ),
        Status: Schema.optionalKey(ObjectLambdaAccessPointAliasStatus),
      }).annotate({ identifier: "ObjectLambdaAccessPointAlias" }),
    ),
);

export type ObjectLambdaAccessPointAlias =
  typeof ObjectLambdaAccessPointAlias.Type;

export const CreateBucketConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
    }).annotate({ identifier: "CreateBucketConfiguration" }),
  ),
);

export type CreateBucketConfiguration = typeof CreateBucketConfiguration.Type;

export const JobReport = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_26,
      ),
    ),
    Format: Schema.optionalKey(JobReportFormat),
    Enabled: Schema.Boolean.annotate({ default: false }),
    Prefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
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
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    ),
  }).annotate({ identifier: "JobReport" }),
);

export type JobReport = typeof JobReport.Type;

export const CreateMultiRegionAccessPointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_19,
      ),
      PublicAccessBlock: Schema.optionalKey(PublicAccessBlockConfiguration),
      Regions: awsXmlList(Schema.Array(Region), "Region"),
    }).annotate({ identifier: "CreateMultiRegionAccessPointInput" }),
  );

export type CreateMultiRegionAccessPointInput =
  typeof CreateMultiRegionAccessPointInput.Type;

export const MultiRegionAccessPointReport = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(50).annotate({
              expected: "a string with at most 50 code points",
            }),
            schemaPattern_19,
          ),
        ),
        Alias: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(63).annotate({
              expected: "a string with at most 63 code points",
            }),
            schemaPattern_29,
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
    ),
);

export type MultiRegionAccessPointReport =
  typeof MultiRegionAccessPointReport.Type;

export const MultiRegionAccessPointPolicyDocument =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Established: Schema.optionalKey(
          EstablishedMultiRegionAccessPointPolicy,
        ),
        Proposed: Schema.optionalKey(ProposedMultiRegionAccessPointPolicy),
      }).annotate({ identifier: "MultiRegionAccessPointPolicyDocument" }),
    ),
  );

export type MultiRegionAccessPointPolicyDocument =
  typeof MultiRegionAccessPointPolicyDocument.Type;

export const VersioningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MFADelete: Schema.optionalKey(MFADelete),
      Status: Schema.optionalKey(BucketVersioningStatus),
    }).annotate({ identifier: "VersioningConfiguration" }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type VersioningConfiguration = typeof VersioningConfiguration.Type;

export const LambdaInvokeOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FunctionArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_32,
        ),
      ),
      InvocationSchemaVersion: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      UserArguments: Schema.optionalKey(
        awsXmlMap(UserArguments, "key", "value", false),
      ),
    }).annotate({ identifier: "LambdaInvokeOperation" }),
  ),
);

export type LambdaInvokeOperation = typeof LambdaInvokeOperation.Type;

export const S3ObjectLockLegalHold = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: S3ObjectLockLegalHoldStatus,
  }).annotate({ identifier: "S3ObjectLockLegalHold" }),
);

export type S3ObjectLockLegalHold = typeof S3ObjectLockLegalHold.Type;

export const S3InitiateRestoreObjectOperation =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ExpirationInDays: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        GlacierJobTier: Schema.optionalKey(S3GlacierJobTier),
      }).annotate({ identifier: "S3InitiateRestoreObjectOperation" }),
    ),
  );

export type S3InitiateRestoreObjectOperation =
  typeof S3InitiateRestoreObjectOperation.Type;

export const S3ComputeObjectChecksumOperation =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ChecksumAlgorithm: Schema.optionalKey(ComputeObjectChecksumAlgorithm),
        ChecksumType: Schema.optionalKey(ComputeObjectChecksumType),
      }).annotate({ identifier: "S3ComputeObjectChecksumOperation" }),
    ),
  );

export type S3ComputeObjectChecksumOperation =
  typeof S3ComputeObjectChecksumOperation.Type;

export const JobManifestSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Format: JobManifestFormat,
    Fields: Schema.optionalKey(
      awsXmlList(Schema.Array(JobManifestFieldName), "member"),
    ),
  }).annotate({ identifier: "JobManifestSpec" }),
);

export type JobManifestSpec = typeof JobManifestSpec.Type;

export const StorageLensGroupAndOperator = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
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
    ),
);

export type StorageLensGroupAndOperator =
  typeof StorageLensGroupAndOperator.Type;

export const StorageLensGroupOrOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type StorageLensGroupOrOperator = typeof StorageLensGroupOrOperator.Type;

export const JobProgressSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TotalNumberOfTasks: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NumberOfTasksSucceeded: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NumberOfTasksFailed: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Timers: Schema.optionalKey(JobTimers),
    }).annotate({ identifier: "JobProgressSummary" }),
  ),
);

export type JobProgressSummary = typeof JobProgressSummary.Type;

export const S3GeneratedManifestDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Format: Schema.optionalKey(GeneratedManifestFormat),
        Location: Schema.optionalKey(JobManifestLocation),
      }).annotate({ identifier: "S3GeneratedManifestDescriptor" }),
    ),
);

export type S3GeneratedManifestDescriptor =
  typeof S3GeneratedManifestDescriptor.Type;

export const Transition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
      Days: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      StorageClass: Schema.optionalKey(TransitionStorageClass),
    }).annotate({ identifier: "Transition" }),
  ),
);

export type Transition = typeof Transition.Type;

export const NoncurrentVersionTransition = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NoncurrentDays: Schema.optionalKey(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
        StorageClass: Schema.optionalKey(TransitionStorageClass),
      }).annotate({ identifier: "NoncurrentVersionTransition" }),
    ),
);

export type NoncurrentVersionTransition =
  typeof NoncurrentVersionTransition.Type;

export const ObjectLambdaContentTransformation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
          AwsLambda: AwsLambdaTransformation,
        }).annotate({ title: "AwsLambda" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ObjectLambdaContentTransformation" }),
  );

export type ObjectLambdaContentTransformation =
  typeof ObjectLambdaContentTransformation.Type;

export const S3ObjectMetadata = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CacheControl: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      UserMetadata: Schema.optionalKey(
        awsXmlMap(S3UserMetadata, "key", "value", false),
      ),
      ContentLength: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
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
  ),
);

export type S3ObjectMetadata = typeof S3ObjectMetadata.Type;

export const S3Retention = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type S3Retention = typeof S3Retention.Type;

export const ObjectEncryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SSEKMS: Schema.optionalKey(S3UpdateObjectEncryptionSSEKMS),
    }).annotate({ identifier: "ObjectEncryption" }),
    {
      SSEKMS: "SSE-KMS",
    },
  ),
);

export type ObjectEncryption = typeof ObjectEncryption.Type;

export const MultiRegionAccessPointsAsyncResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Regions: Schema.optionalKey(
          awsXmlList(
            Schema.Array(MultiRegionAccessPointRegionalResponse),
            "Region",
          ),
        ),
      }).annotate({ identifier: "MultiRegionAccessPointsAsyncResponse" }),
    ),
  );

export type MultiRegionAccessPointsAsyncResponse =
  typeof MultiRegionAccessPointsAsyncResponse.Type;

export const ExistingObjectReplication = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ExistingObjectReplicationStatus,
  }).annotate({ identifier: "ExistingObjectReplication" }),
);

export type ExistingObjectReplication = typeof ExistingObjectReplication.Type;

export const DeleteMarkerReplication = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: DeleteMarkerReplicationStatus,
  }).annotate({ identifier: "DeleteMarkerReplication" }),
);

export type DeleteMarkerReplication = typeof DeleteMarkerReplication.Type;

export const StorageLensGroupLevel = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SelectionCriteria: Schema.optionalKey(
        StorageLensGroupLevelSelectionCriteria,
      ),
    }).annotate({ identifier: "StorageLensGroupLevel" }),
  ),
);

export type StorageLensGroupLevel = typeof StorageLensGroupLevel.Type;

export const S3Grantee = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TypeIdentifier: Schema.optionalKey(S3GranteeTypeIdentifier),
      Identifier: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "S3Grantee" }),
  ),
);

export type S3Grantee = typeof S3Grantee.Type;

export const GeneratedManifestEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        SSES3: Schema.optionalKey(SSES3Encryption),
        SSEKMS: Schema.optionalKey(SSEKMSEncryption),
      }).annotate({ identifier: "GeneratedManifestEncryption" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
      },
    ),
);

export type GeneratedManifestEncryption =
  typeof GeneratedManifestEncryption.Type;

export const ObjectEncryptionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      awsXmlStruct(
        Schema.Struct({
          SSES3: SSES3Filter,
        }).annotate({ title: "SSES3" }),
        {
          SSES3: "SSE-S3",
          SSEKMS: "SSE-KMS",
          DSSEKMS: "DSSE-KMS",
          SSEC: "SSE-C",
          NOTSSE: "NOT-SSE",
        },
      ),
      awsXmlStruct(
        Schema.Struct({
          SSEKMS: SSEKMSFilter,
        }).annotate({ title: "SSEKMS" }),
        {
          SSES3: "SSE-S3",
          SSEKMS: "SSE-KMS",
          DSSEKMS: "DSSE-KMS",
          SSEC: "SSE-C",
          NOTSSE: "NOT-SSE",
        },
      ),
      awsXmlStruct(
        Schema.Struct({
          DSSEKMS: DSSEKMSFilter,
        }).annotate({ title: "DSSEKMS" }),
        {
          SSES3: "SSE-S3",
          SSEKMS: "SSE-KMS",
          DSSEKMS: "DSSE-KMS",
          SSEC: "SSE-C",
          NOTSSE: "NOT-SSE",
        },
      ),
      awsXmlStruct(
        Schema.Struct({
          SSEC: SSECFilter,
        }).annotate({ title: "SSEC" }),
        {
          SSES3: "SSE-S3",
          SSEKMS: "SSE-KMS",
          DSSEKMS: "DSSE-KMS",
          SSEC: "SSE-C",
          NOTSSE: "NOT-SSE",
        },
      ),
      awsXmlStruct(
        Schema.Struct({
          NOTSSE: NotSSEFilter,
        }).annotate({ title: "NOTSSE" }),
        {
          SSES3: "SSE-S3",
          SSEKMS: "SSE-KMS",
          DSSEKMS: "DSSE-KMS",
          SSEC: "SSE-C",
          NOTSSE: "NOT-SSE",
        },
      ),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ObjectEncryptionFilter" }),
);

export type ObjectEncryptionFilter = typeof ObjectEncryptionFilter.Type;

export const SseKmsEncryptedObjects = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: SseKmsEncryptedObjectsStatus,
  }).annotate({ identifier: "SseKmsEncryptedObjects" }),
);

export type SseKmsEncryptedObjects = typeof SseKmsEncryptedObjects.Type;

export const ReplicaModifications = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ReplicaModificationsStatus,
  }).annotate({ identifier: "ReplicaModifications" }),
);

export type ReplicaModifications = typeof ReplicaModifications.Type;

export const ReplicationTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ReplicationTimeStatus,
    Time: ReplicationTimeValue,
  }).annotate({ identifier: "ReplicationTime" }),
);

export type ReplicationTime = typeof ReplicationTime.Type;

export const AccessControlTranslation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Owner: OwnerOverride,
  }).annotate({ identifier: "AccessControlTranslation" }),
);

export type AccessControlTranslation = typeof AccessControlTranslation.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: MetricsStatus,
    EventThreshold: Schema.optionalKey(ReplicationTimeValue),
  }).annotate({ identifier: "Metrics" }),
);

export type Metrics = typeof Metrics.Type;

export const StorageLensDataExportEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        SSES3: Schema.optionalKey(SSES3),
        SSEKMS: Schema.optionalKey(SSEKMS),
      }).annotate({ identifier: "StorageLensDataExportEncryption" }),
      {
        SSES3: "SSE-S3",
        SSEKMS: "SSE-KMS",
      },
    ),
);

export type StorageLensDataExportEncryption =
  typeof StorageLensDataExportEncryption.Type;

export const PrefixLevelStorageMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      SelectionCriteria: Schema.optionalKey(SelectionCriteria),
    }).annotate({ identifier: "PrefixLevelStorageMetrics" }),
  ),
);

export type PrefixLevelStorageMetrics = typeof PrefixLevelStorageMetrics.Type;

export const ListCallerAccessGrantsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(Schema.String),
        CallerAccessGrantsList: Schema.optionalKey(
          awsXmlList(Schema.Array(ListCallerAccessGrantsEntry), "AccessGrant"),
        ),
      }),
    ),
);

export type ListCallerAccessGrantsResult =
  typeof ListCallerAccessGrantsResult.Type;

export const PutBucketTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    Tagging: Tagging,
  }),
);

export type PutBucketTaggingRequest = typeof PutBucketTaggingRequest.Type;

export const LifecycleRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tag: Schema.optionalKey(S3Tag),
      And: Schema.optionalKey(LifecycleRuleAndOperator),
      ObjectSizeGreaterThan: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ObjectSizeLessThan: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "LifecycleRuleFilter" }),
  ),
);

export type LifecycleRuleFilter = typeof LifecycleRuleFilter.Type;

export const ReplicationRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tag: Schema.optionalKey(S3Tag),
      And: Schema.optionalKey(ReplicationRuleAndOperator),
    }).annotate({ identifier: "ReplicationRuleFilter" }),
  ),
);

export type ReplicationRuleFilter = typeof ReplicationRuleFilter.Type;

export const ListAccessPointsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccessPointList: Schema.optionalKey(
        awsXmlList(Schema.Array(AccessPoint), "AccessPoint"),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }),
  ),
);

export type ListAccessPointsResult = typeof ListAccessPointsResult.Type;

export const ListAccessPointsForDirectoryBucketsResult = ListAccessPointsResult;

export type ListAccessPointsForDirectoryBucketsResult =
  typeof ListAccessPointsForDirectoryBucketsResult.Type;

export const CreateAccessGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      AccessGrantsLocationId: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_3,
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
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_4,
        ),
      ),
      S3PrefixType: Schema.optionalKey(S3PrefixType),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "Tag",
        ),
      ),
    }),
  ),
);

export type CreateAccessGrantRequest = typeof CreateAccessGrantRequest.Type;

export const CreateAccessGrantResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CreatedAt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AccessGrantId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
      AccessGrantArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_5,
        ),
      ),
      Grantee: Schema.optionalKey(Grantee),
      AccessGrantsLocationId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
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
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_4,
        ),
      ),
      GrantScope: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
      ),
    }),
  ),
);

export type CreateAccessGrantResult = typeof CreateAccessGrantResult.Type;

export const GetAccessGrantResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CreatedAt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AccessGrantId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
      AccessGrantArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_5,
        ),
      ),
      Grantee: Schema.optionalKey(Grantee),
      Permission: Schema.optionalKey(Permission),
      AccessGrantsLocationId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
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
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
      ),
      ApplicationArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(10).annotate({
            expected: "a string with at least 10 code points",
          }),
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_4,
        ),
      ),
    }),
  ),
);

export type GetAccessGrantResult = typeof GetAccessGrantResult.Type;

export const GetDataAccessResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Credentials: Schema.optionalKey(Credentials),
      MatchedGrantTarget: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
      ),
      Grantee: Schema.optionalKey(Grantee),
    }),
  ),
);

export type GetDataAccessResult = typeof GetDataAccessResult.Type;

export const ListAccessGrantEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CreatedAt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AccessGrantId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
      AccessGrantArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_5,
        ),
      ),
      Grantee: Schema.optionalKey(Grantee),
      Permission: Schema.optionalKey(Permission),
      AccessGrantsLocationId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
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
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
          schemaPattern_6,
        ),
      ),
      ApplicationArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(10).annotate({
            expected: "a string with at least 10 code points",
          }),
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_4,
        ),
      ),
    }).annotate({ identifier: "ListAccessGrantEntry" }),
  ),
);

export type ListAccessGrantEntry = typeof ListAccessGrantEntry.Type;

export const CreateAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      Bucket: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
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
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
      Scope: Schema.optionalKey(Scope),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "Tag",
        ),
      ),
    }),
  ),
);

export type CreateAccessPointRequest = typeof CreateAccessPointRequest.Type;

export const GetAccessPointScopeResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Scope: Schema.optionalKey(Scope),
    }),
  ),
);

export type GetAccessPointScopeResult = typeof GetAccessPointScopeResult.Type;

export const PutAccessPointScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      Scope: Scope,
    }),
  ),
);

export type PutAccessPointScopeRequest = typeof PutAccessPointScopeRequest.Type;

export const CreateAccessPointForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ObjectLambdaAccessPointArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_12,
          ),
        ),
        Alias: Schema.optionalKey(ObjectLambdaAccessPointAlias),
      }),
    ),
  );

export type CreateAccessPointForObjectLambdaResult =
  typeof CreateAccessPointForObjectLambdaResult.Type;

export const GetAccessPointForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(3).annotate({
              expected: "a string with at least 3 code points",
            }),
            Schema.isMaxCodePoints(45).annotate({
              expected: "a string with at most 45 code points",
            }),
            schemaPattern_11,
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
    ),
  );

export type GetAccessPointForObjectLambdaResult =
  typeof GetAccessPointForObjectLambdaResult.Type;

export const ObjectLambdaAccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(45).annotate({
        expected: "a string with at most 45 code points",
      }),
      schemaPattern_11,
    ),
    ObjectLambdaAccessPointArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_12,
      ),
    ),
    Alias: Schema.optionalKey(ObjectLambdaAccessPointAlias),
  }).annotate({ identifier: "ObjectLambdaAccessPoint" }),
);

export type ObjectLambdaAccessPoint = typeof ObjectLambdaAccessPoint.Type;

export const CreateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ACL: Schema.optionalKey(BucketCannedACL),
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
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
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  }),
);

export type CreateBucketRequest = typeof CreateBucketRequest.Type;

export const CreateMultiRegionAccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        ClientToken: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_14,
        ),
        Details: CreateMultiRegionAccessPointInput,
      }),
    ),
  );

export type CreateMultiRegionAccessPointRequest =
  typeof CreateMultiRegionAccessPointRequest.Type;

export const AsyncRequestParameters = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type AsyncRequestParameters = typeof AsyncRequestParameters.Type;

export const GetMultiRegionAccessPointResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AccessPoint: Schema.optionalKey(MultiRegionAccessPointReport),
      }),
    ),
);

export type GetMultiRegionAccessPointResult =
  typeof GetMultiRegionAccessPointResult.Type;

export const ListMultiRegionAccessPointsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccessPoints: Schema.optionalKey(
          awsXmlList(Schema.Array(MultiRegionAccessPointReport), "AccessPoint"),
        ),
        NextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
      }),
    ),
  );

export type ListMultiRegionAccessPointsResult =
  typeof ListMultiRegionAccessPointsResult.Type;

export const GetMultiRegionAccessPointPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Policy: Schema.optionalKey(MultiRegionAccessPointPolicyDocument),
      }),
    ),
  );

export type GetMultiRegionAccessPointPolicyResult =
  typeof GetMultiRegionAccessPointPolicyResult.Type;

export const PutBucketVersioningRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Bucket: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    MFA: Schema.optionalKey(Schema.String),
    VersioningConfiguration: VersioningConfiguration,
  }),
);

export type PutBucketVersioningRequest = typeof PutBucketVersioningRequest.Type;

export const S3SetObjectLegalHoldOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LegalHold: S3ObjectLockLegalHold,
    }).annotate({ identifier: "S3SetObjectLegalHoldOperation" }),
);

export type S3SetObjectLegalHoldOperation =
  typeof S3SetObjectLegalHoldOperation.Type;

export const JobManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Spec: JobManifestSpec,
    Location: JobManifestLocation,
  }).annotate({ identifier: "JobManifest" }),
);

export type JobManifest = typeof JobManifest.Type;

export const StorageLensGroupFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type StorageLensGroupFilter = typeof StorageLensGroupFilter.Type;

export const JobListDescriptor = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      JobId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
          schemaPattern_13,
        ),
      ),
      Description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
      Operation: Schema.optionalKey(OperationName),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
  ),
);

export type JobListDescriptor = typeof JobListDescriptor.Type;

export const ObjectLambdaTransformationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Actions: awsXmlList(
        Schema.Array(ObjectLambdaTransformationConfigurationAction),
        "Action",
      ),
      ContentTransformation: ObjectLambdaContentTransformation,
    }).annotate({ identifier: "ObjectLambdaTransformationConfiguration" }),
  );

export type ObjectLambdaTransformationConfiguration =
  typeof ObjectLambdaTransformationConfiguration.Type;

export const S3SetObjectRetentionOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
      Retention: S3Retention,
    }).annotate({ identifier: "S3SetObjectRetentionOperation" }),
);

export type S3SetObjectRetentionOperation =
  typeof S3SetObjectRetentionOperation.Type;

export const S3UpdateObjectEncryptionOperation =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ObjectEncryption: Schema.optionalKey(ObjectEncryption),
      }).annotate({ identifier: "S3UpdateObjectEncryptionOperation" }),
    ),
  );

export type S3UpdateObjectEncryptionOperation =
  typeof S3UpdateObjectEncryptionOperation.Type;

export const AsyncResponseDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MultiRegionAccessPointDetails: Schema.optionalKey(
        MultiRegionAccessPointsAsyncResponse,
      ),
      ErrorDetails: Schema.optionalKey(AsyncErrorDetails),
    }).annotate({ identifier: "AsyncResponseDetails" }),
  ),
);

export type AsyncResponseDetails = typeof AsyncResponseDetails.Type;

export const S3Grant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Grantee: Schema.optionalKey(S3Grantee),
      Permission: Schema.optionalKey(S3Permission),
    }).annotate({ identifier: "S3Grant" }),
  ),
);

export type S3Grant = typeof S3Grant.Type;

export const S3ManifestOutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExpectedManifestBucketOwner: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    ),
    Bucket: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_26,
    ),
    ManifestPrefix: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
    ManifestEncryption: Schema.optionalKey(GeneratedManifestEncryption),
    ManifestFormat: GeneratedManifestFormat,
  }).annotate({ identifier: "S3ManifestOutputLocation" }),
);

export type S3ManifestOutputLocation = typeof S3ManifestOutputLocation.Type;

export const JobManifestGeneratorFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
      ObjectSizeGreaterThanBytes: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ObjectSizeLessThanBytes: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      MatchAnyStorageClass: Schema.optionalKey(
        awsXmlList(Schema.Array(S3StorageClass), "member"),
      ),
      MatchAnyObjectEncryption: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ObjectEncryptionFilter).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(1).annotate({
              expected: "a value with a length of at most 1",
            }),
          ),
          "ObjectEncryption",
        ),
      ),
    }).annotate({ identifier: "JobManifestGeneratorFilter" }),
  ),
);

export type JobManifestGeneratorFilter = typeof JobManifestGeneratorFilter.Type;

export const SourceSelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SseKmsEncryptedObjects: Schema.optionalKey(SseKmsEncryptedObjects),
      ReplicaModifications: Schema.optionalKey(ReplicaModifications),
    }).annotate({ identifier: "SourceSelectionCriteria" }),
  ),
);

export type SourceSelectionCriteria = typeof SourceSelectionCriteria.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Account: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    ),
    Bucket: Schema.String,
    ReplicationTime: Schema.optionalKey(ReplicationTime),
    AccessControlTranslation: Schema.optionalKey(AccessControlTranslation),
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    Metrics: Schema.optionalKey(Metrics),
    StorageClass: Schema.optionalKey(ReplicationStorageClass),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const S3BucketDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Format: Format,
    OutputSchemaVersion: OutputSchemaVersion,
    AccountId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Arn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_26,
    ),
    Prefix: Schema.optionalKey(Schema.String),
    Encryption: Schema.optionalKey(StorageLensDataExportEncryption),
  }).annotate({ identifier: "S3BucketDestination" }),
);

export type S3BucketDestination = typeof S3BucketDestination.Type;

export const StorageLensTableDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IsEnabled: Schema.Boolean.annotate({ default: false }),
      Encryption: Schema.optionalKey(StorageLensDataExportEncryption),
    }).annotate({ identifier: "StorageLensTableDestination" }),
);

export type StorageLensTableDestination =
  typeof StorageLensTableDestination.Type;

export const PrefixLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StorageMetrics: PrefixLevelStorageMetrics,
  }).annotate({ identifier: "PrefixLevel" }),
);

export type PrefixLevel = typeof PrefixLevel.Type;

export const LifecycleRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    NoncurrentVersionExpiration: Schema.optionalKey(
      NoncurrentVersionExpiration,
    ),
    AbortIncompleteMultipartUpload: Schema.optionalKey(
      AbortIncompleteMultipartUpload,
    ),
  }).annotate({ identifier: "LifecycleRule" }),
);

export type LifecycleRule = typeof LifecycleRule.Type;

export const ListAccessGrantsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      AccessGrantsList: Schema.optionalKey(
        awsXmlList(Schema.Array(ListAccessGrantEntry), "AccessGrant"),
      ),
    }),
  ),
);

export type ListAccessGrantsResult = typeof ListAccessGrantsResult.Type;

export const ListAccessPointsForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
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
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
      }),
    ),
  );

export type ListAccessPointsForObjectLambdaResult =
  typeof ListAccessPointsForObjectLambdaResult.Type;

export const StorageLensGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_13,
    ),
    Filter: StorageLensGroupFilter,
    StorageLensGroupArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(4).annotate({
          expected: "a string with at least 4 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
        schemaPattern_27,
      ),
    ),
  }).annotate({ identifier: "StorageLensGroup" }),
);

export type StorageLensGroup = typeof StorageLensGroup.Type;

export const ListJobsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_21,
        ),
      ),
      Jobs: Schema.optionalKey(
        awsXmlList(Schema.Array(JobListDescriptor), "member"),
      ),
    }),
  ),
);

export type ListJobsResult = typeof ListJobsResult.Type;

export const ObjectLambdaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SupportingAccessPoint: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
      schemaPattern_24,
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
  }).annotate({ identifier: "ObjectLambdaConfiguration" }),
);

export type ObjectLambdaConfiguration = typeof ObjectLambdaConfiguration.Type;

export const AsyncOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_15,
        ),
      ),
      RequestParameters: Schema.optionalKey(AsyncRequestParameters),
      RequestStatus: Schema.optionalKey(Schema.String),
      ResponseDetails: Schema.optionalKey(AsyncResponseDetails),
    }).annotate({ identifier: "AsyncOperation" }),
  ),
);

export type AsyncOperation = typeof AsyncOperation.Type;

export const S3CopyObjectOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TargetResource: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
          schemaPattern_33,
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      ObjectLockLegalHoldStatus: Schema.optionalKey(
        S3ObjectLockLegalHoldStatus,
      ),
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
  ),
);

export type S3CopyObjectOperation = typeof S3CopyObjectOperation.Type;

export const S3AccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Owner: S3ObjectOwner,
    Grants: Schema.optionalKey(awsXmlList(Schema.Array(S3Grant), "member")),
  }).annotate({ identifier: "S3AccessControlList" }),
);

export type S3AccessControlList = typeof S3AccessControlList.Type;

export const S3JobManifestGenerator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExpectedBucketOwner: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
    ),
    SourceBucket: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_26,
    ),
    ManifestOutputLocation: Schema.optionalKey(S3ManifestOutputLocation),
    Filter: Schema.optionalKey(JobManifestGeneratorFilter),
    EnableManifestOutput: Schema.Boolean.annotate({ default: false }),
  }).annotate({ identifier: "S3JobManifestGenerator" }),
);

export type S3JobManifestGenerator = typeof S3JobManifestGenerator.Type;

export const ReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String),
    Priority: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Prefix: Schema.optionalKey(Schema.String),
    Filter: Schema.optionalKey(ReplicationRuleFilter),
    Status: ReplicationRuleStatus,
    SourceSelectionCriteria: Schema.optionalKey(SourceSelectionCriteria),
    ExistingObjectReplication: Schema.optionalKey(ExistingObjectReplication),
    Destination: Destination,
    DeleteMarkerReplication: Schema.optionalKey(DeleteMarkerReplication),
    Bucket: Schema.String,
  }).annotate({ identifier: "ReplicationRule" }),
);

export type ReplicationRule = typeof ReplicationRule.Type;

export const StorageLensDataExport = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      S3BucketDestination: Schema.optionalKey(S3BucketDestination),
      CloudWatchMetrics: Schema.optionalKey(CloudWatchMetrics),
      StorageLensTableDestination: Schema.optionalKey(
        StorageLensTableDestination,
      ),
    }).annotate({ identifier: "StorageLensDataExport" }),
  ),
);

export type StorageLensDataExport = typeof StorageLensDataExport.Type;

export const StorageLensExpandedPrefixesDataExport =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        S3BucketDestination: Schema.optionalKey(S3BucketDestination),
        StorageLensTableDestination: Schema.optionalKey(
          StorageLensTableDestination,
        ),
      }).annotate({ identifier: "StorageLensExpandedPrefixesDataExport" }),
    ),
  );

export type StorageLensExpandedPrefixesDataExport =
  typeof StorageLensExpandedPrefixesDataExport.Type;

export const BucketLevel = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ActivityMetrics: Schema.optionalKey(ActivityMetrics),
      PrefixLevel: Schema.optionalKey(PrefixLevel),
      AdvancedCostOptimizationMetrics: Schema.optionalKey(
        AdvancedCostOptimizationMetrics,
      ),
      AdvancedDataProtectionMetrics: Schema.optionalKey(
        AdvancedDataProtectionMetrics,
      ),
      DetailedStatusCodesMetrics: Schema.optionalKey(
        DetailedStatusCodesMetrics,
      ),
      AdvancedPerformanceMetrics: Schema.optionalKey(
        AdvancedPerformanceMetrics,
      ),
    }).annotate({ identifier: "BucketLevel" }),
  ),
);

export type BucketLevel = typeof BucketLevel.Type;

export const GetBucketLifecycleConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Rules: Schema.optionalKey(
          awsXmlList(Schema.Array(LifecycleRule), "Rule"),
        ),
      }),
    ),
  );

export type GetBucketLifecycleConfigurationResult =
  typeof GetBucketLifecycleConfigurationResult.Type;

export const LifecycleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Rules: Schema.optionalKey(
        awsXmlList(Schema.Array(LifecycleRule), "Rule"),
      ),
    }).annotate({ identifier: "LifecycleConfiguration" }),
  ),
);

export type LifecycleConfiguration = typeof LifecycleConfiguration.Type;

export const CreateStorageLensGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        StorageLensGroup: StorageLensGroup,
        Tags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(50).annotate({
                expected: "a value with a length of at most 50",
              }),
            ),
            "Tag",
          ),
        ),
      }),
    ),
);

export type CreateStorageLensGroupRequest =
  typeof CreateStorageLensGroupRequest.Type;

export const GetStorageLensGroupResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StorageLensGroup: Schema.optionalKey(StorageLensGroup),
    }),
  ),
);

export type GetStorageLensGroupResult = typeof GetStorageLensGroupResult.Type;

export const UpdateStorageLensGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Name: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_13,
        ),
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        StorageLensGroup: StorageLensGroup,
      }),
    ),
);

export type UpdateStorageLensGroupRequest =
  typeof UpdateStorageLensGroupRequest.Type;

export const CreateAccessPointForObjectLambdaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        Name: Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
          schemaPattern_11,
        ),
        Configuration: ObjectLambdaConfiguration,
      }),
    ),
  );

export type CreateAccessPointForObjectLambdaRequest =
  typeof CreateAccessPointForObjectLambdaRequest.Type;

export const GetAccessPointConfigurationForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Configuration: Schema.optionalKey(ObjectLambdaConfiguration),
      }),
    ),
  );

export type GetAccessPointConfigurationForObjectLambdaResult =
  typeof GetAccessPointConfigurationForObjectLambdaResult.Type;

export const PutAccessPointConfigurationForObjectLambdaRequest =
  CreateAccessPointForObjectLambdaRequest;

export type PutAccessPointConfigurationForObjectLambdaRequest =
  typeof PutAccessPointConfigurationForObjectLambdaRequest.Type;

export const DescribeMultiRegionAccessPointOperationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AsyncOperation: Schema.optionalKey(AsyncOperation),
      }),
    ),
  );

export type DescribeMultiRegionAccessPointOperationResult =
  typeof DescribeMultiRegionAccessPointOperationResult.Type;

export const S3AccessControlPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccessControlList: Schema.optionalKey(S3AccessControlList),
      CannedAccessControlList: Schema.optionalKey(S3CannedAccessControlList),
    }).annotate({ identifier: "S3AccessControlPolicy" }),
  ),
);

export type S3AccessControlPolicy = typeof S3AccessControlPolicy.Type;

export const JobManifestGenerator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        S3JobManifestGenerator: S3JobManifestGenerator,
      }).annotate({ title: "S3JobManifestGenerator" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "JobManifestGenerator" }),
);

export type JobManifestGenerator = typeof JobManifestGenerator.Type;

export const ReplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Role: Schema.String,
    Rules: awsXmlList(Schema.Array(ReplicationRule), "Rule"),
  }).annotate({ identifier: "ReplicationConfiguration" }),
);

export type ReplicationConfiguration = typeof ReplicationConfiguration.Type;

export const AccountLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  }).annotate({ identifier: "AccountLevel" }),
);

export type AccountLevel = typeof AccountLevel.Type;

export const PutBucketLifecycleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Bucket: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
    }),
  );

export type PutBucketLifecycleConfigurationRequest =
  typeof PutBucketLifecycleConfigurationRequest.Type;

export const S3SetObjectAclOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccessControlPolicy: Schema.optionalKey(S3AccessControlPolicy),
    }).annotate({ identifier: "S3SetObjectAclOperation" }),
  ),
);

export type S3SetObjectAclOperation = typeof S3SetObjectAclOperation.Type;

export const GetBucketReplicationResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
    }),
  ),
);

export type GetBucketReplicationResult = typeof GetBucketReplicationResult.Type;

export const PutBucketReplicationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      Bucket: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      ReplicationConfiguration: ReplicationConfiguration,
    }),
);

export type PutBucketReplicationRequest =
  typeof PutBucketReplicationRequest.Type;

export const StorageLensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern_16,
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
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
        schemaPattern_30,
      ),
    ),
    PrefixDelimiter: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1).annotate({
          expected: "a string with at most 1 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "StorageLensConfiguration" }),
);

export type StorageLensConfiguration = typeof StorageLensConfiguration.Type;

export const JobOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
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
  ),
);

export type JobOperation = typeof JobOperation.Type;

export const GetStorageLensConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        StorageLensConfiguration: Schema.optionalKey(StorageLensConfiguration),
      }),
    ),
  );

export type GetStorageLensConfigurationResult =
  typeof GetStorageLensConfigurationResult.Type;

export const PutStorageLensConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ConfigId: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_16,
        ),
        AccountId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
        StorageLensConfiguration: StorageLensConfiguration,
        Tags: Schema.optionalKey(
          awsXmlList(Schema.Array(StorageLensTag), "Tag"),
        ),
      }),
    ),
  );

export type PutStorageLensConfigurationRequest =
  typeof PutStorageLensConfigurationRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AccountId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern,
      ),
      ConfirmationRequired: Schema.optionalKey(Schema.Boolean),
      Operation: JobOperation,
      Report: JobReport,
      ClientRequestToken: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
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
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
      Priority: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      RoleArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
        schemaPattern_8,
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(S3Tag), "member")),
      ManifestGenerator: Schema.optionalKey(JobManifestGenerator),
    }),
  ),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const JobDescriptor = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      JobId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
          schemaPattern_13,
        ),
      ),
      ConfirmationRequired: Schema.optionalKey(Schema.Boolean),
      Description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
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
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
          schemaPattern_28,
        ),
      ),
      Status: Schema.optionalKey(JobStatus),
      Manifest: Schema.optionalKey(JobManifest),
      Operation: Schema.optionalKey(JobOperation),
      Priority: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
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
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_8,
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
  ),
);

export type JobDescriptor = typeof JobDescriptor.Type;

export const DescribeJobResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Job: Schema.optionalKey(JobDescriptor),
    }),
  ),
);

export type DescribeJobResult = typeof DescribeJobResult.Type;
