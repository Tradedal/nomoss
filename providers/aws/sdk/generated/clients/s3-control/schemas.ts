// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[^:]+:sso::(\\d{12}){0,1}:instance\\/.*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[^:]+:sso::\\d{12}:application\\/.*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/grant\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]+:iam::\\d{12}:role\\/", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:access-grants\\/location\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z\\\\-]{63}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]+:s3-object-lambda:[^:]*:\\d{12}:accesspoint\\/",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:.-]{3,200}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\+:\\/=\\?#-_]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:[^:]+:s3(express)?:[^:]|[a-z0-9][a-z0-9-]*:s3:::[A-Za-z0-9._-]{3,255}$)",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[^:]+:s3:[^:]*:\\d{12}:accesspoint\\/", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z\\\\-]{3,63}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]+:s3:", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens-group\\/",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:[^:]+:s3:[a-zA-Z0-9\\-]+:\\d{12}:job\\/", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9]*[.]mrap$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:s3:[a-z0-9\\-]+:\\d{12}:storage-lens\\/",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\-]+:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

export const AssociateAccessGrantsIdentityCenterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        IdentityCenterArn: Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(1224),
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
      Struct({
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        AccessGrantsInstanceId: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
        AccessGrantsInstanceArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
        IdentityCenterArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        IdentityCenterInstanceArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        IdentityCenterApplicationArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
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
      Struct({
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        AccessGrantsLocationId: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
        AccessGrantsLocationArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
        LocationScope: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
        IAMRoleArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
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
    Struct({
      AccessPointArn: optionalKey(
        Schema_String.check(isMinCodePoints(4), isMaxCodePoints(128)),
      ),
      Alias: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(63),
          schemaPattern_10,
        ),
      ),
    }),
  ),
);

export type CreateAccessPointResult = typeof CreateAccessPointResult.Type;

export const CreateBucketResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Location: optionalKey(Schema_String),
      BucketArn: optionalKey(
        Schema_String.check(isMinCodePoints(4), isMaxCodePoints(128)),
      ),
    }),
  ),
);

export type CreateBucketResult = typeof CreateBucketResult.Type;

export const BucketAlreadyExists = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type BucketAlreadyExists = typeof BucketAlreadyExists.Type;

export const BucketAlreadyOwnedByYou = BucketAlreadyExists;

export type BucketAlreadyOwnedByYou = typeof BucketAlreadyOwnedByYou.Type;

export const CreateJobResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      JobId: optionalKey(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(36),
          schemaPattern_13,
        ),
      ),
    }),
  ),
);

export type CreateJobResult = typeof CreateJobResult.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Message: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
      Struct({
        RequestTokenARN: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_15,
          ),
        ),
      }),
    ),
  );

export type CreateMultiRegionAccessPointResult =
  typeof CreateMultiRegionAccessPointResult.Type;

export const DeleteAccessGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    AccessGrantId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessGrantRequest = typeof DeleteAccessGrantRequest.Type;

export const DeleteAccessGrantsInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      AccessGrantsLocationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
  );

export type DeleteAccessGrantsLocationRequest =
  typeof DeleteAccessGrantsLocationRequest.Type;

export const DeleteAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
  }),
);

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequest.Type;

export const DeleteAccessPointForObjectLambdaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(45),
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
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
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
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    JobId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(36),
      schemaPattern_13,
    ),
  }),
);

export type DeleteJobTaggingRequest = typeof DeleteJobTaggingRequest.Type;

export const DeleteJobTaggingResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(Schema_Record(Schema_String, Never)),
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
    Struct({
      ConfigId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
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
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      RequestTokenARN: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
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
      Struct({
        AccessGrantsInstanceArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
        AccessGrantsInstanceId: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
        IdentityCenterArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        IdentityCenterInstanceArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        IdentityCenterApplicationArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_4,
          ),
        ),
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      }),
    ),
);

export type GetAccessGrantsInstanceResult =
  typeof GetAccessGrantsInstanceResult.Type;

export const GetAccessGrantsInstanceForPrefixRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      S3Prefix: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2000),
        schemaPattern_6,
      ),
    }),
  );

export type GetAccessGrantsInstanceForPrefixRequest =
  typeof GetAccessGrantsInstanceForPrefixRequest.Type;

export const GetAccessGrantsInstanceForPrefixResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccessGrantsInstanceArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
        AccessGrantsInstanceId: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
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
      Struct({
        Policy: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(350000)),
        ),
        Organization: optionalKey(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(34),
            schemaPattern_16,
          ),
        ),
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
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
    Struct({
      Policy: optionalKey(Schema_String),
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
    Struct({
      Bucket: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
      PublicAccessBlockEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CreationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Name: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_18,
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Mrap: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_19,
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
      Struct({
        Message: optionalKey(Schema_String),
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      LocationScope: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    }),
  );

export type ListAccessGrantsLocationsRequest =
  typeof ListAccessGrantsLocationsRequest.Type;

export const ListAccessPointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Bucket: optionalKey(
      Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    ),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    DataSourceId: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(191)),
    ),
    DataSourceType: optionalKey(Schema_String),
  }),
);

export type ListAccessPointsRequest = typeof ListAccessPointsRequest.Type;

export const ListAccessPointsForDirectoryBucketsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      DirectoryBucket: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListAccessPointsForObjectLambdaRequest =
  typeof ListAccessPointsForObjectLambdaRequest.Type;

export const InvalidNextTokenException = BadRequestException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const InvalidRequestException = BadRequestException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ListMultiRegionAccessPointsRequest =
  ListAccessPointsForObjectLambdaRequest;

export type ListMultiRegionAccessPointsRequest =
  typeof ListMultiRegionAccessPointsRequest.Type;

export const ListRegionalBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    OutpostId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
  }),
);

export type ListRegionalBucketsRequest = typeof ListRegionalBucketsRequest.Type;

export const ListStorageLensConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListStorageLensConfigurationsRequest =
  typeof ListStorageLensConfigurationsRequest.Type;

export const ListStorageLensGroupsRequest =
  ListStorageLensConfigurationsRequest;

export type ListStorageLensGroupsRequest =
  typeof ListStorageLensGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1011),
      schemaPattern_21,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAccessGrantsInstanceResourcePolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        Policy: Schema_String.check(isMinLength(1), isMaxCodePoints(350000)),
        Organization: optionalKey(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(34),
            schemaPattern_16,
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
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        Policy: Schema_String,
      }),
    ),
);

export type PutAccessPointPolicyRequest =
  typeof PutAccessPointPolicyRequest.Type;

export const PutAccessPointPolicyForObjectLambdaRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        Name: Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(45),
          schemaPattern_11,
        ),
        Policy: Schema_String,
      }),
    ),
  );

export type PutAccessPointPolicyForObjectLambdaRequest =
  typeof PutAccessPointPolicyForObjectLambdaRequest.Type;

export const PutBucketPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ConfirmRemoveSelfBucketAccess: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      Policy: Schema_String,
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
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1011),
      schemaPattern_21,
    ),
    TagKeys: awsXmlList(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_22,
        ),
      ).check(isMinLength(0), isMaxLength(50)),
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
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        AccessGrantsLocationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
        IAMRoleArn: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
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
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    JobId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(36),
      schemaPattern_13,
    ),
    Priority: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
  }),
);

export type UpdateJobPriorityRequest = typeof UpdateJobPriorityRequest.Type;

export const UpdateJobPriorityResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(36),
      schemaPattern_13,
    ),
    Priority: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2147483647).annotate({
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
      Struct({
        S3SubPrefix: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
      }).annotate({ identifier: "AccessGrantsLocationConfiguration" }),
    ),
  );

export type AccessGrantsLocationConfiguration =
  typeof AccessGrantsLocationConfiguration.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("READ"), Literal("WRITE"), Literal("READWRITE")]).annotate({
    identifier: "Permission",
  }),
);

export type Permission = typeof Permission.Type;

export const S3PrefixType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Object").annotate({ identifier: "S3PrefixType" }),
);

export type S3PrefixType = typeof S3PrefixType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_22,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const PublicAccessBlockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        BlockPublicAcls: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        IgnorePublicAcls: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        BlockPublicPolicy: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        RestrictPublicBuckets: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "PublicAccessBlockConfiguration" }),
    ),
);

export type PublicAccessBlockConfiguration =
  typeof PublicAccessBlockConfiguration.Type;

export const BucketCannedACL = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("private"),
    Literal("public-read"),
    Literal("public-read-write"),
    Literal("authenticated-read"),
  ]).annotate({ identifier: "BucketCannedACL" }),
);

export type BucketCannedACL = typeof BucketCannedACL.Type;

export const S3Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_22,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "S3Tag" }),
);

export type S3Tag = typeof S3Tag.Type;

export const DeleteMultiRegionAccessPointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_18,
      ),
    }).annotate({ identifier: "DeleteMultiRegionAccessPointInput" }),
  );

export type DeleteMultiRegionAccessPointInput =
  typeof DeleteMultiRegionAccessPointInput.Type;

export const NetworkOrigin = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Internet"), Literal("VPC")]).annotate({
    identifier: "NetworkOrigin",
  }),
);

export type NetworkOrigin = typeof NetworkOrigin.Type;

export const Endpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "Endpoints",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Endpoints = typeof Endpoints.Type;

export const PolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsPublic: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "PolicyStatus" }),
  ),
);

export type PolicyStatus = typeof PolicyStatus.Type;

export const BucketVersioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Suspended")]).annotate({
    identifier: "BucketVersioningStatus",
  }),
);

export type BucketVersioningStatus = typeof BucketVersioningStatus.Type;

export const MFADeleteStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "MFADeleteStatus",
  }),
);

export type MFADeleteStatus = typeof MFADeleteStatus.Type;

export const Privilege = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Minimal"), Literal("Default")]).annotate({
    identifier: "Privilege",
  }),
);

export type Privilege = typeof Privilege.Type;

export const InstanceScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELF"), Literal("ALL")]).annotate({
    identifier: "InstanceScope",
  }),
);

export type InstanceScope = typeof InstanceScope.Type;

export const Credentials = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccessKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      SecretAccessKey: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      SessionToken: optionalKey(Schema_String.annotate({ format: "password" })),
      Expiration: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "Credentials", format: "password" }),
  ),
);

export type Credentials = typeof Credentials.Type;

export const MultiRegionAccessPointRoute = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
      Region: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      TrafficDialPercentage: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "MultiRegionAccessPointRoute" }),
);

export type MultiRegionAccessPointRoute =
  typeof MultiRegionAccessPointRoute.Type;

export const StorageLensTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_22,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "StorageLensTag" }),
);

export type StorageLensTag = typeof StorageLensTag.Type;

export const GranteeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DIRECTORY_USER"),
    Literal("DIRECTORY_GROUP"),
    Literal("IAM"),
    Literal("ATTRIBUTE"),
  ]).annotate({ identifier: "GranteeType" }),
);

export type GranteeType = typeof GranteeType.Type;

export const ListAccessGrantsInstanceEntry = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AccessGrantsInstanceId: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
        AccessGrantsInstanceArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        IdentityCenterArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        IdentityCenterInstanceArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        IdentityCenterApplicationArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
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
      Struct({
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        AccessGrantsLocationId: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
        AccessGrantsLocationArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_9,
          ),
        ),
        LocationScope: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
        IAMRoleArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      }).annotate({ identifier: "ListAccessGrantsLocationsEntry" }),
    ),
);

export type ListAccessGrantsLocationsEntry =
  typeof ListAccessGrantsLocationsEntry.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Active"),
    Literal("Cancelled"),
    Literal("Cancelling"),
    Literal("Complete"),
    Literal("Completing"),
    Literal("Failed"),
    Literal("Failing"),
    Literal("New"),
    Literal("Paused"),
    Literal("Pausing"),
    Literal("Preparing"),
    Literal("Ready"),
    Literal("Suspended"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const RegionalBucket = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    BucketArn: optionalKey(
      Schema_String.check(isMinCodePoints(4), isMaxCodePoints(128)),
    ),
    PublicAccessBlockEnabled: Schema_Boolean.annotate({ default: false }),
    CreationDate: Schema_String.annotate({ format: "date-time" }),
    OutpostId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
  }).annotate({ identifier: "RegionalBucket" }),
);

export type RegionalBucket = typeof RegionalBucket.Type;

export const ListStorageLensConfigurationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
      StorageLensArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_29,
      ),
      HomeRegion: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(30),
        schemaPattern_30,
      ),
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "ListStorageLensConfigurationEntry" }),
  );

export type ListStorageLensConfigurationEntry =
  typeof ListStorageLensConfigurationEntry.Type;

export const ListStorageLensGroupEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    StorageLensGroupArn: Schema_String.check(
      isMinCodePoints(4),
      isMaxCodePoints(1024),
      schemaPattern_26,
    ),
    HomeRegion: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(30),
      schemaPattern_30,
    ),
  }).annotate({ identifier: "ListStorageLensGroupEntry" }),
);

export type ListStorageLensGroupEntry = typeof ListStorageLensGroupEntry.Type;

export const PutMultiRegionAccessPointPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_18,
      ),
      Policy: Schema_String,
    }).annotate({ identifier: "PutMultiRegionAccessPointPolicyInput" }),
  );

export type PutMultiRegionAccessPointPolicyInput =
  typeof PutMultiRegionAccessPointPolicyInput.Type;

export const RequestedJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Cancelled"), Literal("Ready")]).annotate({
    identifier: "RequestedJobStatus",
  }),
);

export type RequestedJobStatus = typeof RequestedJobStatus.Type;

export const ScopePermission = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GetObject"),
    Literal("GetObjectAttributes"),
    Literal("ListMultipartUploadParts"),
    Literal("ListBucket"),
    Literal("ListBucketMultipartUploads"),
    Literal("PutObject"),
    Literal("DeleteObject"),
    Literal("AbortMultipartUpload"),
  ]).annotate({ identifier: "ScopePermission" }),
);

export type ScopePermission = typeof ScopePermission.Type;

export const ObjectLambdaAllowedFeature = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GetObject-Range"),
    Literal("GetObject-PartNumber"),
    Literal("HeadObject-Range"),
    Literal("HeadObject-PartNumber"),
  ]).annotate({ identifier: "ObjectLambdaAllowedFeature" }),
);

export type ObjectLambdaAllowedFeature = typeof ObjectLambdaAllowedFeature.Type;

export const ObjectLambdaAccessPointAliasStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("PROVISIONING"), Literal("READY")]).annotate({
      identifier: "ObjectLambdaAccessPointAliasStatus",
    }),
  );

export type ObjectLambdaAccessPointAliasStatus =
  typeof ObjectLambdaAccessPointAliasStatus.Type;

export const BucketLocationConstraint = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EU"),
    Literal("eu-west-1"),
    Literal("us-west-1"),
    Literal("us-west-2"),
    Literal("ap-south-1"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-northeast-1"),
    Literal("sa-east-1"),
    Literal("cn-north-1"),
    Literal("eu-central-1"),
  ]).annotate({ identifier: "BucketLocationConstraint" }),
);

export type BucketLocationConstraint = typeof BucketLocationConstraint.Type;

export const S3DeleteObjectTaggingOperation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlEmptyStructure(
      Schema_Record(Schema_String, Never).annotate({
        identifier: "S3DeleteObjectTaggingOperation",
      }),
    ),
);

export type S3DeleteObjectTaggingOperation =
  typeof S3DeleteObjectTaggingOperation.Type;

export const S3ReplicateObjectOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "S3ReplicateObjectOperation",
    }),
  ),
);

export type S3ReplicateObjectOperation = typeof S3ReplicateObjectOperation.Type;

export const JobReportFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("Report_CSV_20180820").annotate({ identifier: "JobReportFormat" }),
);

export type JobReportFormat = typeof JobReportFormat.Type;

export const JobReportScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AllTasks"), Literal("FailedTasksOnly")]).annotate({
    identifier: "JobReportScope",
  }),
);

export type JobReportScope = typeof JobReportScope.Type;

export const JobManifestLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2000),
      schemaPattern_25,
    ),
    ObjectVersionId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
    ),
    ETag: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "JobManifestLocation" }),
);

export type JobManifestLocation = typeof JobManifestLocation.Type;

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    BucketAccountId: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    ),
  }).annotate({ identifier: "Region" }),
);

export type Region = typeof Region.Type;

export const JobFailure = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      FailureCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      FailureReason: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    }).annotate({ identifier: "JobFailure" }),
  ),
);

export type JobFailure = typeof JobFailure.Type;

export const AsyncOperationName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateMultiRegionAccessPoint"),
    Literal("DeleteMultiRegionAccessPoint"),
    Literal("PutMultiRegionAccessPointPolicy"),
  ]).annotate({ identifier: "AsyncOperationName" }),
);

export type AsyncOperationName = typeof AsyncOperationName.Type;

export const LifecycleExpiration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Days: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      ExpiredObjectDeleteMarker: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "LifecycleExpiration" }),
  ),
);

export type LifecycleExpiration = typeof LifecycleExpiration.Type;

export const ExpirationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ExpirationStatus",
  }),
);

export type ExpirationStatus = typeof ExpirationStatus.Type;

export const NoncurrentVersionExpiration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NoncurrentDays: optionalKey(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
        NewerNoncurrentVersions: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "NoncurrentVersionExpiration" }),
    ),
);

export type NoncurrentVersionExpiration =
  typeof NoncurrentVersionExpiration.Type;

export const AbortIncompleteMultipartUpload = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DaysAfterInitiation: optionalKey(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "AbortIncompleteMultipartUpload" }),
    ),
);

export type AbortIncompleteMultipartUpload =
  typeof AbortIncompleteMultipartUpload.Type;

export const MultiRegionAccessPointStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("READY"),
      Literal("INCONSISTENT_ACROSS_REGIONS"),
      Literal("CREATING"),
      Literal("PARTIALLY_CREATED"),
      Literal("PARTIALLY_DELETED"),
      Literal("DELETING"),
    ]).annotate({ identifier: "MultiRegionAccessPointStatus" }),
);

export type MultiRegionAccessPointStatus =
  typeof MultiRegionAccessPointStatus.Type;

export const RegionReport = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Bucket: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
      Region: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      BucketAccountId: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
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
      Struct({
        Policy: optionalKey(Schema_String),
      }).annotate({ identifier: "EstablishedMultiRegionAccessPointPolicy" }),
    ),
  );

export type EstablishedMultiRegionAccessPointPolicy =
  typeof EstablishedMultiRegionAccessPointPolicy.Type;

export const ProposedMultiRegionAccessPointPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Policy: optionalKey(Schema_String),
      }).annotate({ identifier: "ProposedMultiRegionAccessPointPolicy" }),
    ),
  );

export type ProposedMultiRegionAccessPointPolicy =
  typeof ProposedMultiRegionAccessPointPolicy.Type;

export const Include = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Buckets: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_25,
            ),
          ),
          "Arn",
        ),
      ),
      Regions: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(30),
              schemaPattern_30,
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
    Struct({
      Buckets: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(128),
              schemaPattern_25,
            ),
          ),
          "Arn",
        ),
      ),
      Regions: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(30),
              schemaPattern_30,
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
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_33,
    ),
  }).annotate({ identifier: "StorageLensAwsOrg" }),
);

export type StorageLensAwsOrg = typeof StorageLensAwsOrg.Type;

export const IntAccessTiers = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "IntAccessTiers" }),
  ),
);

export type IntAccessTiers = typeof IntAccessTiers.Type;

export const OperationName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LambdaInvoke"),
    Literal("S3PutObjectCopy"),
    Literal("S3PutObjectAcl"),
    Literal("S3PutObjectTagging"),
    Literal("S3DeleteObjectTagging"),
    Literal("S3InitiateRestoreObject"),
    Literal("S3PutObjectLegalHold"),
    Literal("S3PutObjectRetention"),
    Literal("S3ReplicateObject"),
    Literal("S3ComputeObjectChecksum"),
    Literal("S3UpdateObjectEncryption"),
  ]).annotate({ identifier: "OperationName" }),
);

export type OperationName = typeof OperationName.Type;

export const MFADelete = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "MFADelete",
  }),
);

export type MFADelete = typeof MFADelete.Type;

export const ObjectLambdaTransformationConfigurationAction =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("GetObject"),
      Literal("HeadObject"),
      Literal("ListObjects"),
      Literal("ListObjectsV2"),
    ]).annotate({
      identifier: "ObjectLambdaTransformationConfigurationAction",
    }),
  );

export type ObjectLambdaTransformationConfigurationAction =
  typeof ObjectLambdaTransformationConfigurationAction.Type;

export const UserArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).annotate({
      identifier: "UserArguments",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UserArguments = typeof UserArguments.Type;

export const S3CannedAccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("private"),
    Literal("public-read"),
    Literal("public-read-write"),
    Literal("aws-exec-read"),
    Literal("authenticated-read"),
    Literal("bucket-owner-read"),
    Literal("bucket-owner-full-control"),
  ]).annotate({ identifier: "S3CannedAccessControlList" }),
);

export type S3CannedAccessControlList = typeof S3CannedAccessControlList.Type;

export const S3MetadataDirective = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COPY"), Literal("REPLACE")]).annotate({
    identifier: "S3MetadataDirective",
  }),
);

export type S3MetadataDirective = typeof S3MetadataDirective.Type;

export const S3AnnotationDirective = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COPY"), Literal("EXCLUDE")]).annotate({
    identifier: "S3AnnotationDirective",
  }),
);

export type S3AnnotationDirective = typeof S3AnnotationDirective.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("GLACIER"),
    Literal("INTELLIGENT_TIERING"),
    Literal("DEEP_ARCHIVE"),
    Literal("GLACIER_IR"),
  ]).annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const S3ObjectLockLegalHoldStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("OFF"), Literal("ON")]).annotate({
      identifier: "S3ObjectLockLegalHoldStatus",
    }),
);

export type S3ObjectLockLegalHoldStatus =
  typeof S3ObjectLockLegalHoldStatus.Type;

export const S3ObjectLockMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLIANCE"), Literal("GOVERNANCE")]).annotate({
    identifier: "S3ObjectLockMode",
  }),
);

export type S3ObjectLockMode = typeof S3ObjectLockMode.Type;

export const S3ChecksumAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CRC32"),
    Literal("CRC32C"),
    Literal("SHA1"),
    Literal("SHA256"),
    Literal("CRC64NVME"),
    Literal("SHA512"),
    Literal("MD5"),
    Literal("XXHASH64"),
    Literal("XXHASH3"),
    Literal("XXHASH128"),
  ]).annotate({ identifier: "S3ChecksumAlgorithm" }),
);

export type S3ChecksumAlgorithm = typeof S3ChecksumAlgorithm.Type;

export const S3ObjectLockEventHold = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON"), Literal("OFF")]).annotate({
    identifier: "S3ObjectLockEventHold",
  }),
);

export type S3ObjectLockEventHold = typeof S3ObjectLockEventHold.Type;

export const S3ObjectLockEventHoldDuration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Days: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(36500).annotate({
              expected: "a value less than or equal to 36500",
            }),
          ),
        ),
        Years: optionalKey(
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
      }).annotate({ identifier: "S3ObjectLockEventHoldDuration" }),
    ),
);

export type S3ObjectLockEventHoldDuration =
  typeof S3ObjectLockEventHoldDuration.Type;

export const S3GlacierJobTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BULK"), Literal("STANDARD")]).annotate({
    identifier: "S3GlacierJobTier",
  }),
);

export type S3GlacierJobTier = typeof S3GlacierJobTier.Type;

export const ComputeObjectChecksumAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("CRC32"),
      Literal("CRC32C"),
      Literal("CRC64NVME"),
      Literal("MD5"),
      Literal("SHA1"),
      Literal("SHA256"),
      Literal("SHA512"),
      Literal("XXHASH64"),
      Literal("XXHASH3"),
      Literal("XXHASH128"),
    ]).annotate({ identifier: "ComputeObjectChecksumAlgorithm" }),
);

export type ComputeObjectChecksumAlgorithm =
  typeof ComputeObjectChecksumAlgorithm.Type;

export const ComputeObjectChecksumType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FULL_OBJECT"), Literal("COMPOSITE")]).annotate({
    identifier: "ComputeObjectChecksumType",
  }),
);

export type ComputeObjectChecksumType = typeof ComputeObjectChecksumType.Type;

export const JobManifestFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("S3BatchOperations_CSV_20180820"),
    Literal("S3InventoryReport_CSV_20161130"),
  ]).annotate({ identifier: "JobManifestFormat" }),
);

export type JobManifestFormat = typeof JobManifestFormat.Type;

export const JobManifestFieldName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Ignore"),
    Literal("Bucket"),
    Literal("Key"),
    Literal("VersionId"),
  ]).annotate({ identifier: "JobManifestFieldName" }),
);

export type JobManifestFieldName = typeof JobManifestFieldName.Type;

export const MatchObjectAge = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DaysGreaterThan: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      DaysLessThan: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "MatchObjectAge" }),
  ),
);

export type MatchObjectAge = typeof MatchObjectAge.Type;

export const MatchObjectSize = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BytesGreaterThan: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      BytesLessThan: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "MatchObjectSize" }),
  ),
);

export type MatchObjectSize = typeof MatchObjectSize.Type;

export const JobTimers = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ElapsedTimeInActiveSeconds: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "JobTimers" }),
  ),
);

export type JobTimers = typeof JobTimers.Type;

export const GeneratedManifestFormat = /* @__PURE__ */ initializeSchema(() =>
  Literal("S3InventoryReport_CSV_20211130").annotate({
    identifier: "GeneratedManifestFormat",
  }),
);

export type GeneratedManifestFormat = typeof GeneratedManifestFormat.Type;

export const AsyncErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Code: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      Message: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      Resource: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      RequestId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }).annotate({ identifier: "AsyncErrorDetails" }),
  ),
);

export type AsyncErrorDetails = typeof AsyncErrorDetails.Type;

export const TransitionStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GLACIER"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("INTELLIGENT_TIERING"),
    Literal("DEEP_ARCHIVE"),
  ]).annotate({ identifier: "TransitionStorageClass" }),
);

export type TransitionStorageClass = typeof TransitionStorageClass.Type;

export const ReplicationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ReplicationRuleStatus",
  }),
);

export type ReplicationRuleStatus = typeof ReplicationRuleStatus.Type;

export const ActivityMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "ActivityMetrics" }),
  ),
);

export type ActivityMetrics = typeof ActivityMetrics.Type;

export const AdvancedCostOptimizationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      }).annotate({ identifier: "AdvancedCostOptimizationMetrics" }),
    ),
);

export type AdvancedCostOptimizationMetrics =
  typeof AdvancedCostOptimizationMetrics.Type;

export const AdvancedDataProtectionMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      }).annotate({ identifier: "AdvancedDataProtectionMetrics" }),
    ),
);

export type AdvancedDataProtectionMetrics =
  typeof AdvancedDataProtectionMetrics.Type;

export const DetailedStatusCodesMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "DetailedStatusCodesMetrics" }),
  ),
);

export type DetailedStatusCodesMetrics = typeof DetailedStatusCodesMetrics.Type;

export const AdvancedPerformanceMetrics = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "AdvancedPerformanceMetrics" }),
  ),
);

export type AdvancedPerformanceMetrics = typeof AdvancedPerformanceMetrics.Type;

export const CloudWatchMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IsEnabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "CloudWatchMetrics" }),
);

export type CloudWatchMetrics = typeof CloudWatchMetrics.Type;

export const AwsLambdaTransformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FunctionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_31,
    ),
    FunctionPayload: optionalKey(Schema_String),
  }).annotate({ identifier: "AwsLambdaTransformation" }),
);

export type AwsLambdaTransformation = typeof AwsLambdaTransformation.Type;

export const S3Permission = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FULL_CONTROL"),
    Literal("READ"),
    Literal("WRITE"),
    Literal("READ_ACP"),
    Literal("WRITE_ACP"),
  ]).annotate({ identifier: "S3Permission" }),
);

export type S3Permission = typeof S3Permission.Type;

export const S3UserMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(8192).annotate({
      expected: "a value with at most 8192 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "S3UserMetadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type S3UserMetadata = typeof S3UserMetadata.Type;

export const S3SSEAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AES256"), Literal("KMS")]).annotate({
    identifier: "S3SSEAlgorithm",
  }),
);

export type S3SSEAlgorithm = typeof S3SSEAlgorithm.Type;

export const S3ObjectLockRetentionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLIANCE"), Literal("GOVERNANCE")]).annotate({
    identifier: "S3ObjectLockRetentionMode",
  }),
);

export type S3ObjectLockRetentionMode = typeof S3ObjectLockRetentionMode.Type;

export const S3ObjectLockRetentionEventHold = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ON"), Literal("OFF")]).annotate({
      identifier: "S3ObjectLockRetentionEventHold",
    }),
);

export type S3ObjectLockRetentionEventHold =
  typeof S3ObjectLockRetentionEventHold.Type;

export const S3ObjectLockRetentionEventHoldDuration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Days: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(36500).annotate({
              expected: "a value less than or equal to 36500",
            }),
          ),
        ),
        Years: optionalKey(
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
      }).annotate({ identifier: "S3ObjectLockRetentionEventHoldDuration" }),
    ),
  );

export type S3ObjectLockRetentionEventHoldDuration =
  typeof S3ObjectLockRetentionEventHoldDuration.Type;

export const S3UpdateObjectEncryptionSSEKMS = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KMSKeyArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_34,
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "S3UpdateObjectEncryptionSSEKMS" }),
);

export type S3UpdateObjectEncryptionSSEKMS =
  typeof S3UpdateObjectEncryptionSSEKMS.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("REPLICA"),
    Literal("NONE"),
  ]).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const KeyNameConstraint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MatchAnyPrefix: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
          "member",
        ),
      ),
      MatchAnySuffix: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
          "member",
        ),
      ),
      MatchAnySubstring: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
      Struct({
        Name: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
        RequestStatus: optionalKey(Schema_String),
      }).annotate({ identifier: "MultiRegionAccessPointRegionalResponse" }),
    ),
  );

export type MultiRegionAccessPointRegionalResponse =
  typeof MultiRegionAccessPointRegionalResponse.Type;

export const ExistingObjectReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "ExistingObjectReplicationStatus",
    }),
);

export type ExistingObjectReplicationStatus =
  typeof ExistingObjectReplicationStatus.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicaKmsKeyID: optionalKey(Schema_String),
    }).annotate({ identifier: "EncryptionConfiguration" }),
  ),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const ReplicationStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("REDUCED_REDUNDANCY"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("INTELLIGENT_TIERING"),
    Literal("GLACIER"),
    Literal("DEEP_ARCHIVE"),
    Literal("OUTPOSTS"),
    Literal("GLACIER_IR"),
  ]).annotate({ identifier: "ReplicationStorageClass" }),
);

export type ReplicationStorageClass = typeof ReplicationStorageClass.Type;

export const DeleteMarkerReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "DeleteMarkerReplicationStatus",
    }),
);

export type DeleteMarkerReplicationStatus =
  typeof DeleteMarkerReplicationStatus.Type;

export const StorageLensGroupLevelSelectionCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Include: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinCodePoints(4),
                isMaxCodePoints(1024),
                schemaPattern_26,
              ),
            ),
            "Arn",
          ),
        ),
        Exclude: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(
                isMinCodePoints(4),
                isMaxCodePoints(1024),
                schemaPattern_26,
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
  Union([Literal("CSV"), Literal("Parquet")]).annotate({
    identifier: "Format",
  }),
);

export type Format = typeof Format.Type;

export const OutputSchemaVersion = /* @__PURE__ */ initializeSchema(() =>
  Literal("V_1").annotate({ identifier: "OutputSchemaVersion" }),
);

export type OutputSchemaVersion = typeof OutputSchemaVersion.Type;

export const StorageLensCostAndUsageReportsSelectionCriteria =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        MinDepth: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
        MaxDepth: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      }).annotate({
        identifier: "StorageLensCostAndUsageReportsSelectionCriteria",
      }),
    ),
  );

export type StorageLensCostAndUsageReportsSelectionCriteria =
  typeof StorageLensCostAndUsageReportsSelectionCriteria.Type;

export const S3GranteeTypeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("id"), Literal("emailAddress"), Literal("uri")]).annotate({
    identifier: "S3GranteeTypeIdentifier",
  }),
);

export type S3GranteeTypeIdentifier = typeof S3GranteeTypeIdentifier.Type;

export const S3ObjectOwner = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ID: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      DisplayName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }).annotate({ identifier: "S3ObjectOwner" }),
  ),
);

export type S3ObjectOwner = typeof S3ObjectOwner.Type;

export const SSES3Encryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "SSES3Encryption",
    }),
  ),
);

export type SSES3Encryption = typeof SSES3Encryption.Type;

export const SSEKMSEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
  }).annotate({ identifier: "SSEKMSEncryption" }),
);

export type SSEKMSEncryption = typeof SSEKMSEncryption.Type;

export const SSES3Filter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({ identifier: "SSES3Filter" }),
  ),
);

export type SSES3Filter = typeof SSES3Filter.Type;

export const SSEKMSFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      KmsKeyArn: optionalKey(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_34,
        ),
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "SSEKMSFilter" }),
  ),
);

export type SSEKMSFilter = typeof SSEKMSFilter.Type;

export const DSSEKMSFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      KmsKeyArn: optionalKey(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_34,
        ),
      ),
    }).annotate({ identifier: "DSSEKMSFilter" }),
  ),
);

export type DSSEKMSFilter = typeof DSSEKMSFilter.Type;

export const SSECFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({ identifier: "SSECFilter" }),
  ),
);

export type SSECFilter = typeof SSECFilter.Type;

export const NotSSEFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "NotSSEFilter",
    }),
  ),
);

export type NotSSEFilter = typeof NotSSEFilter.Type;

export const SseKmsEncryptedObjectsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "SseKmsEncryptedObjectsStatus",
    }),
);

export type SseKmsEncryptedObjectsStatus =
  typeof SseKmsEncryptedObjectsStatus.Type;

export const ReplicaModificationsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ReplicaModificationsStatus",
  }),
);

export type ReplicaModificationsStatus = typeof ReplicaModificationsStatus.Type;

export const ReplicationTimeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ReplicationTimeStatus",
  }),
);

export type ReplicationTimeStatus = typeof ReplicationTimeStatus.Type;

export const ReplicationTimeValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Minutes: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ReplicationTimeValue" }),
  ),
);

export type ReplicationTimeValue = typeof ReplicationTimeValue.Type;

export const OwnerOverride = /* @__PURE__ */ initializeSchema(() =>
  Literal("Destination").annotate({ identifier: "OwnerOverride" }),
);

export type OwnerOverride = typeof OwnerOverride.Type;

export const MetricsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "MetricsStatus",
  }),
);

export type MetricsStatus = typeof MetricsStatus.Type;

export const SSES3 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({ identifier: "SSES3" }),
  ),
);

export type SSES3 = typeof SSES3.Type;

export const SSEKMS = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: Schema_String,
  }).annotate({ identifier: "SSEKMS" }),
);

export type SSEKMS = typeof SSEKMS.Type;

export const SelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Delimiter: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1)),
      ),
      MaxDepth: optionalKey(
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
      MinStorageBytesPercentage: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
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
      Struct({
        Permission: optionalKey(Permission),
        GrantScope: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_6,
          ),
        ),
        ApplicationArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_4,
          ),
        ),
        AccessGrantsInstanceArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_7,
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
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        IdentityCenterArn: optionalKey(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(1224),
            schemaPattern_2,
          ),
        ),
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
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
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        LocationScope: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
        IAMRoleArn: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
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
    Struct({
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "Tag",
        ),
      ),
    }),
  ),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      ResourceArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1011),
        schemaPattern_21,
      ),
      Tags: awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "Tag",
      ),
    }),
  ),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetPublicAccessBlockOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PublicAccessBlockConfiguration: optionalKey(
        PublicAccessBlockConfiguration,
      ),
    }),
  ),
);

export type GetPublicAccessBlockOutput = typeof GetPublicAccessBlockOutput.Type;

export const PutPublicAccessBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PublicAccessBlockConfiguration: PublicAccessBlockConfiguration,
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type PutPublicAccessBlockRequest =
  typeof PutPublicAccessBlockRequest.Type;

export const GetBucketTaggingResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSet: awsXmlList(Schema_Array(S3Tag), "member"),
  }),
);

export type GetBucketTaggingResult = typeof GetBucketTaggingResult.Type;

export const GetJobTaggingResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Tags: optionalKey(awsXmlList(Schema_Array(S3Tag), "member")),
    }),
  ),
);

export type GetJobTaggingResult = typeof GetJobTaggingResult.Type;

export const PutJobTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      JobId: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(36),
        schemaPattern_13,
      ),
      Tags: awsXmlList(Schema_Array(S3Tag), "member"),
    }),
  ),
);

export type PutJobTaggingRequest = typeof PutJobTaggingRequest.Type;

export const Tagging = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSet: awsXmlList(Schema_Array(S3Tag), "member"),
  }).annotate({ identifier: "Tagging" }),
);

export type Tagging = typeof Tagging.Type;

export const S3SetObjectTaggingOperation = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        TagSet: optionalKey(awsXmlList(Schema_Array(S3Tag), "member")),
      }).annotate({ identifier: "S3SetObjectTaggingOperation" }),
    ),
);

export type S3SetObjectTaggingOperation =
  typeof S3SetObjectTaggingOperation.Type;

export const LifecycleRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(S3Tag), "member")),
      ObjectSizeGreaterThan: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectSizeLessThan: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "LifecycleRuleAndOperator" }),
  ),
);

export type LifecycleRuleAndOperator = typeof LifecycleRuleAndOperator.Type;

export const ReplicationRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(S3Tag), "member")),
    }).annotate({ identifier: "ReplicationRuleAndOperator" }),
  ),
);

export type ReplicationRuleAndOperator = typeof ReplicationRuleAndOperator.Type;

export const DeleteMultiRegionAccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        ClientToken: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_14,
        ),
        Details: DeleteMultiRegionAccessPointInput,
      }),
    ),
  );

export type DeleteMultiRegionAccessPointRequest =
  typeof DeleteMultiRegionAccessPointRequest.Type;

export const AccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    NetworkOrigin: NetworkOrigin,
    VpcConfiguration: optionalKey(VpcConfiguration),
    Bucket: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    AccessPointArn: optionalKey(
      Schema_String.check(isMinCodePoints(4), isMaxCodePoints(128)),
    ),
    Alias: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(63),
        schemaPattern_10,
      ),
    ),
    BucketAccountId: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    ),
    DataSourceId: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(191)),
    ),
    DataSourceType: optionalKey(Schema_String),
  }).annotate({ identifier: "AccessPoint" }),
);

export type AccessPoint = typeof AccessPoint.Type;

export const GetAccessPointResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
      Bucket: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
      NetworkOrigin: optionalKey(NetworkOrigin),
      VpcConfiguration: optionalKey(VpcConfiguration),
      PublicAccessBlockConfiguration: optionalKey(
        PublicAccessBlockConfiguration,
      ),
      CreationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Alias: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(63),
          schemaPattern_10,
        ),
      ),
      AccessPointArn: optionalKey(
        Schema_String.check(isMinCodePoints(4), isMaxCodePoints(128)),
      ),
      Endpoints: optionalKey(awsXmlMap(Endpoints, "key", "value", false)),
      BucketAccountId: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      DataSourceId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(191)),
      ),
      DataSourceType: optionalKey(Schema_String),
    }),
  ),
);

export type GetAccessPointResult = typeof GetAccessPointResult.Type;

export const GetAccessPointPolicyStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        PolicyStatus: optionalKey(PolicyStatus),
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
      Struct({
        Established: optionalKey(PolicyStatus),
      }),
    ),
  );

export type GetMultiRegionAccessPointPolicyStatusResult =
  typeof GetMultiRegionAccessPointPolicyStatusResult.Type;

export const GetBucketVersioningResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(BucketVersioningStatus),
      MFADelete: optionalKey(MFADeleteStatus),
    }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type GetBucketVersioningResult = typeof GetBucketVersioningResult.Type;

export const GetDataAccessRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Target: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2000),
      schemaPattern_6,
    ),
    Permission: Permission,
    DurationSeconds: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(900).annotate({
          expected: "a value greater than or equal to 900",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    Privilege: optionalKey(Privilege),
    TargetType: optionalKey(S3PrefixType),
    AuditContext: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
    ),
    InstanceScope: optionalKey(InstanceScope),
  }),
);

export type GetDataAccessRequest = typeof GetDataAccessRequest.Type;

export const ListCallerAccessGrantsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      GrantScope: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      AllowedByApplication: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      InstanceScope: optionalKey(InstanceScope),
    }),
);

export type ListCallerAccessGrantsRequest =
  typeof ListCallerAccessGrantsRequest.Type;

export const GetMultiRegionAccessPointRoutesResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Mrap: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(200),
            schemaPattern_19,
          ),
        ),
        Routes: optionalKey(
          awsXmlList(Schema_Array(MultiRegionAccessPointRoute), "Route"),
        ),
      }),
    ),
  );

export type GetMultiRegionAccessPointRoutesResult =
  typeof GetMultiRegionAccessPointRoutesResult.Type;

export const SubmitMultiRegionAccessPointRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        Mrap: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_19,
        ),
        RouteUpdates: awsXmlList(
          Schema_Array(MultiRegionAccessPointRoute),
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
      Struct({
        Tags: optionalKey(awsXmlList(Schema_Array(StorageLensTag), "Tag")),
      }),
    ),
  );

export type GetStorageLensConfigurationTaggingResult =
  typeof GetStorageLensConfigurationTaggingResult.Type;

export const PutStorageLensConfigurationTaggingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ConfigId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        Tags: awsXmlList(Schema_Array(StorageLensTag), "Tag"),
      }),
    ),
  );

export type PutStorageLensConfigurationTaggingRequest =
  typeof PutStorageLensConfigurationTaggingRequest.Type;

export const ListAccessGrantsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    GranteeType: optionalKey(GranteeType),
    GranteeIdentifier: optionalKey(Schema_String),
    Permission: optionalKey(Permission),
    GrantScope: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2000),
        schemaPattern_6,
      ),
    ),
    ApplicationArn: optionalKey(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(1224),
        schemaPattern_4,
      ),
    ),
  }),
);

export type ListAccessGrantsRequest = typeof ListAccessGrantsRequest.Type;

export const Grantee = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GranteeType: optionalKey(GranteeType),
      GranteeIdentifier: optionalKey(Schema_String),
    }).annotate({ identifier: "Grantee" }),
  ),
);

export type Grantee = typeof Grantee.Type;

export const ListAccessGrantsInstancesResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        AccessGrantsInstancesList: optionalKey(
          awsXmlList(
            Schema_Array(ListAccessGrantsInstanceEntry),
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
      Struct({
        NextToken: optionalKey(Schema_String),
        AccessGrantsLocationsList: optionalKey(
          awsXmlList(
            Schema_Array(ListAccessGrantsLocationsEntry),
            "AccessGrantsLocation",
          ),
        ),
      }),
    ),
);

export type ListAccessGrantsLocationsResult =
  typeof ListAccessGrantsLocationsResult.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    JobStatuses: optionalKey(awsXmlList(Schema_Array(JobStatus), "member")),
    NextToken: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_20,
      ),
    ),
    MaxResults: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const UpdateJobStatusResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      JobId: optionalKey(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(36),
          schemaPattern_13,
        ),
      ),
      Status: optionalKey(JobStatus),
      StatusUpdateReason: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    }),
  ),
);

export type UpdateJobStatusResult = typeof UpdateJobStatusResult.Type;

export const ListRegionalBucketsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RegionalBucketList: optionalKey(
        awsXmlList(Schema_Array(RegionalBucket), "RegionalBucket"),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }),
  ),
);

export type ListRegionalBucketsResult = typeof ListRegionalBucketsResult.Type;

export const ListStorageLensConfigurationsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        StorageLensConfigurationList: optionalKey(
          awsXmlList(Schema_Array(ListStorageLensConfigurationEntry)),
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
      Struct({
        NextToken: optionalKey(Schema_String),
        StorageLensGroupList: optionalKey(
          awsXmlList(Schema_Array(ListStorageLensGroupEntry)),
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
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        ClientToken: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern_14,
        ),
        Details: PutMultiRegionAccessPointPolicyInput,
      }),
    ),
  );

export type PutMultiRegionAccessPointPolicyRequest =
  typeof PutMultiRegionAccessPointPolicyRequest.Type;

export const UpdateJobStatusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    JobId: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(36),
      schemaPattern_13,
    ),
    RequestedJobStatus: RequestedJobStatus,
    StatusUpdateReason: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
  }),
);

export type UpdateJobStatusRequest = typeof UpdateJobStatusRequest.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefixes: optionalKey(awsXmlList(Schema_Array(Schema_String), "Prefix")),
      Permissions: optionalKey(
        awsXmlList(Schema_Array(ScopePermission), "Permission"),
      ),
    }).annotate({ identifier: "Scope" }),
  ),
);

export type Scope = typeof Scope.Type;

export const ObjectLambdaAccessPointAlias = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Value: optionalKey(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_24,
          ),
        ),
        Status: optionalKey(ObjectLambdaAccessPointAliasStatus),
      }).annotate({ identifier: "ObjectLambdaAccessPointAlias" }),
    ),
);

export type ObjectLambdaAccessPointAlias =
  typeof ObjectLambdaAccessPointAlias.Type;

export const CreateBucketConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LocationConstraint: optionalKey(BucketLocationConstraint),
    }).annotate({ identifier: "CreateBucketConfiguration" }),
  ),
);

export type CreateBucketConfiguration = typeof CreateBucketConfiguration.Type;

export const JobReport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_25,
      ),
    ),
    Format: optionalKey(JobReportFormat),
    Enabled: Schema_Boolean.annotate({ default: false }),
    Prefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    ),
    ReportScope: optionalKey(JobReportScope),
    ExpectedBucketOwner: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    ),
  }).annotate({ identifier: "JobReport" }),
);

export type JobReport = typeof JobReport.Type;

export const CreateMultiRegionAccessPointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_18,
      ),
      PublicAccessBlock: optionalKey(PublicAccessBlockConfiguration),
      Regions: awsXmlList(Schema_Array(Region), "Region"),
    }).annotate({ identifier: "CreateMultiRegionAccessPointInput" }),
  );

export type CreateMultiRegionAccessPointInput =
  typeof CreateMultiRegionAccessPointInput.Type;

export const MultiRegionAccessPointReport = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Name: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_18,
          ),
        ),
        Alias: optionalKey(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(63),
            schemaPattern_28,
          ),
        ),
        CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
        PublicAccessBlock: optionalKey(PublicAccessBlockConfiguration),
        Status: optionalKey(MultiRegionAccessPointStatus),
        Regions: optionalKey(awsXmlList(Schema_Array(RegionReport), "Region")),
      }).annotate({ identifier: "MultiRegionAccessPointReport" }),
    ),
);

export type MultiRegionAccessPointReport =
  typeof MultiRegionAccessPointReport.Type;

export const MultiRegionAccessPointPolicyDocument =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Established: optionalKey(EstablishedMultiRegionAccessPointPolicy),
        Proposed: optionalKey(ProposedMultiRegionAccessPointPolicy),
      }).annotate({ identifier: "MultiRegionAccessPointPolicyDocument" }),
    ),
  );

export type MultiRegionAccessPointPolicyDocument =
  typeof MultiRegionAccessPointPolicyDocument.Type;

export const VersioningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MFADelete: optionalKey(MFADelete),
      Status: optionalKey(BucketVersioningStatus),
    }).annotate({ identifier: "VersioningConfiguration" }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type VersioningConfiguration = typeof VersioningConfiguration.Type;

export const LambdaInvokeOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      FunctionArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_31,
        ),
      ),
      InvocationSchemaVersion: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      UserArguments: optionalKey(
        awsXmlMap(UserArguments, "key", "value", false),
      ),
    }).annotate({ identifier: "LambdaInvokeOperation" }),
  ),
);

export type LambdaInvokeOperation = typeof LambdaInvokeOperation.Type;

export const S3ObjectLockLegalHold = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: S3ObjectLockLegalHoldStatus,
  }).annotate({ identifier: "S3ObjectLockLegalHold" }),
);

export type S3ObjectLockLegalHold = typeof S3ObjectLockLegalHold.Type;

export const S3InitiateRestoreObjectOperation =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ExpirationInDays: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
        GlacierJobTier: optionalKey(S3GlacierJobTier),
      }).annotate({ identifier: "S3InitiateRestoreObjectOperation" }),
    ),
  );

export type S3InitiateRestoreObjectOperation =
  typeof S3InitiateRestoreObjectOperation.Type;

export const S3ComputeObjectChecksumOperation =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ChecksumAlgorithm: optionalKey(ComputeObjectChecksumAlgorithm),
        ChecksumType: optionalKey(ComputeObjectChecksumType),
      }).annotate({ identifier: "S3ComputeObjectChecksumOperation" }),
    ),
  );

export type S3ComputeObjectChecksumOperation =
  typeof S3ComputeObjectChecksumOperation.Type;

export const JobManifestSpec = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: JobManifestFormat,
    Fields: optionalKey(
      awsXmlList(Schema_Array(JobManifestFieldName), "member"),
    ),
  }).annotate({ identifier: "JobManifestSpec" }),
);

export type JobManifestSpec = typeof JobManifestSpec.Type;

export const StorageLensGroupAndOperator = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        MatchAnyPrefix: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "Prefix"),
        ),
        MatchAnySuffix: optionalKey(
          awsXmlList(Schema_Array(Schema_String), "Suffix"),
        ),
        MatchAnyTag: optionalKey(awsXmlList(Schema_Array(S3Tag), "Tag")),
        MatchObjectAge: optionalKey(MatchObjectAge),
        MatchObjectSize: optionalKey(MatchObjectSize),
      }).annotate({ identifier: "StorageLensGroupAndOperator" }),
    ),
);

export type StorageLensGroupAndOperator =
  typeof StorageLensGroupAndOperator.Type;

export const StorageLensGroupOrOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MatchAnyPrefix: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "Prefix"),
      ),
      MatchAnySuffix: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "Suffix"),
      ),
      MatchAnyTag: optionalKey(awsXmlList(Schema_Array(S3Tag), "Tag")),
      MatchObjectAge: optionalKey(MatchObjectAge),
      MatchObjectSize: optionalKey(MatchObjectSize),
    }).annotate({ identifier: "StorageLensGroupOrOperator" }),
  ),
);

export type StorageLensGroupOrOperator = typeof StorageLensGroupOrOperator.Type;

export const JobProgressSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TotalNumberOfTasks: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NumberOfTasksSucceeded: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      NumberOfTasksFailed: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Timers: optionalKey(JobTimers),
    }).annotate({ identifier: "JobProgressSummary" }),
  ),
);

export type JobProgressSummary = typeof JobProgressSummary.Type;

export const S3GeneratedManifestDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Format: optionalKey(GeneratedManifestFormat),
        Location: optionalKey(JobManifestLocation),
      }).annotate({ identifier: "S3GeneratedManifestDescriptor" }),
    ),
);

export type S3GeneratedManifestDescriptor =
  typeof S3GeneratedManifestDescriptor.Type;

export const Transition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Days: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      StorageClass: optionalKey(TransitionStorageClass),
    }).annotate({ identifier: "Transition" }),
  ),
);

export type Transition = typeof Transition.Type;

export const NoncurrentVersionTransition = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NoncurrentDays: optionalKey(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
        StorageClass: optionalKey(TransitionStorageClass),
      }).annotate({ identifier: "NoncurrentVersionTransition" }),
    ),
);

export type NoncurrentVersionTransition =
  typeof NoncurrentVersionTransition.Type;

export const ObjectLambdaContentTransformation =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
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
    Struct({
      CacheControl: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      ContentDisposition: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      ContentEncoding: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      ContentLanguage: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      UserMetadata: optionalKey(
        awsXmlMap(S3UserMetadata, "key", "value", false),
      ),
      ContentLength: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ContentMD5: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      ContentType: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      HttpExpiresDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      RequesterCharged: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      SSEAlgorithm: optionalKey(S3SSEAlgorithm),
    }).annotate({ identifier: "S3ObjectMetadata" }),
  ),
);

export type S3ObjectMetadata = typeof S3ObjectMetadata.Type;

export const S3Retention = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Mode: optionalKey(S3ObjectLockRetentionMode),
      EventHold: optionalKey(S3ObjectLockRetentionEventHold),
      EventHoldDuration: optionalKey(S3ObjectLockRetentionEventHoldDuration),
    }).annotate({ identifier: "S3Retention" }),
  ),
);

export type S3Retention = typeof S3Retention.Type;

export const ObjectEncryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SSEKMS: optionalKey(S3UpdateObjectEncryptionSSEKMS),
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
      Struct({
        Regions: optionalKey(
          awsXmlList(
            Schema_Array(MultiRegionAccessPointRegionalResponse),
            "Region",
          ),
        ),
      }).annotate({ identifier: "MultiRegionAccessPointsAsyncResponse" }),
    ),
  );

export type MultiRegionAccessPointsAsyncResponse =
  typeof MultiRegionAccessPointsAsyncResponse.Type;

export const ExistingObjectReplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ExistingObjectReplicationStatus,
  }).annotate({ identifier: "ExistingObjectReplication" }),
);

export type ExistingObjectReplication = typeof ExistingObjectReplication.Type;

export const DeleteMarkerReplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DeleteMarkerReplicationStatus,
  }).annotate({ identifier: "DeleteMarkerReplication" }),
);

export type DeleteMarkerReplication = typeof DeleteMarkerReplication.Type;

export const StorageLensGroupLevel = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SelectionCriteria: optionalKey(StorageLensGroupLevelSelectionCriteria),
    }).annotate({ identifier: "StorageLensGroupLevel" }),
  ),
);

export type StorageLensGroupLevel = typeof StorageLensGroupLevel.Type;

export const StorageLensCostAndUsageReportsPrefixLevel =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IsEnabled: Schema_Boolean.annotate({ default: false }),
      SelectionCriteria: optionalKey(
        StorageLensCostAndUsageReportsSelectionCriteria,
      ),
    }).annotate({ identifier: "StorageLensCostAndUsageReportsPrefixLevel" }),
  );

export type StorageLensCostAndUsageReportsPrefixLevel =
  typeof StorageLensCostAndUsageReportsPrefixLevel.Type;

export const S3Grantee = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TypeIdentifier: optionalKey(S3GranteeTypeIdentifier),
      Identifier: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      DisplayName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    }).annotate({ identifier: "S3Grantee" }),
  ),
);

export type S3Grantee = typeof S3Grantee.Type;

export const GeneratedManifestEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SSES3: optionalKey(SSES3Encryption),
        SSEKMS: optionalKey(SSEKMSEncryption),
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
  Union(
    [
      awsXmlStruct(
        Struct({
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
        Struct({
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
        Struct({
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
        Struct({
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
        Struct({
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
  Struct({
    Status: SseKmsEncryptedObjectsStatus,
  }).annotate({ identifier: "SseKmsEncryptedObjects" }),
);

export type SseKmsEncryptedObjects = typeof SseKmsEncryptedObjects.Type;

export const ReplicaModifications = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ReplicaModificationsStatus,
  }).annotate({ identifier: "ReplicaModifications" }),
);

export type ReplicaModifications = typeof ReplicaModifications.Type;

export const ReplicationTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ReplicationTimeStatus,
    Time: ReplicationTimeValue,
  }).annotate({ identifier: "ReplicationTime" }),
);

export type ReplicationTime = typeof ReplicationTime.Type;

export const AccessControlTranslation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Owner: OwnerOverride,
  }).annotate({ identifier: "AccessControlTranslation" }),
);

export type AccessControlTranslation = typeof AccessControlTranslation.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: MetricsStatus,
    EventThreshold: optionalKey(ReplicationTimeValue),
  }).annotate({ identifier: "Metrics" }),
);

export type Metrics = typeof Metrics.Type;

export const StorageLensDataExportEncryption = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SSES3: optionalKey(SSES3),
        SSEKMS: optionalKey(SSEKMS),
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
    Struct({
      IsEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      SelectionCriteria: optionalKey(SelectionCriteria),
    }).annotate({ identifier: "PrefixLevelStorageMetrics" }),
  ),
);

export type PrefixLevelStorageMetrics = typeof PrefixLevelStorageMetrics.Type;

export const ListCallerAccessGrantsResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(Schema_String),
        CallerAccessGrantsList: optionalKey(
          awsXmlList(Schema_Array(ListCallerAccessGrantsEntry), "AccessGrant"),
        ),
      }),
    ),
);

export type ListCallerAccessGrantsResult =
  typeof ListCallerAccessGrantsResult.Type;

export const PutBucketTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    Tagging: Tagging,
  }),
);

export type PutBucketTaggingRequest = typeof PutBucketTaggingRequest.Type;

export const LifecycleRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tag: optionalKey(S3Tag),
      And: optionalKey(LifecycleRuleAndOperator),
      ObjectSizeGreaterThan: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectSizeLessThan: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "LifecycleRuleFilter" }),
  ),
);

export type LifecycleRuleFilter = typeof LifecycleRuleFilter.Type;

export const ReplicationRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tag: optionalKey(S3Tag),
      And: optionalKey(ReplicationRuleAndOperator),
    }).annotate({ identifier: "ReplicationRuleFilter" }),
  ),
);

export type ReplicationRuleFilter = typeof ReplicationRuleFilter.Type;

export const ListAccessPointsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccessPointList: optionalKey(
        awsXmlList(Schema_Array(AccessPoint), "AccessPoint"),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      AccessGrantsLocationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_3,
      ),
      AccessGrantsLocationConfiguration: optionalKey(
        AccessGrantsLocationConfiguration,
      ),
      Grantee: Grantee,
      Permission: Permission,
      ApplicationArn: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
      S3PrefixType: optionalKey(S3PrefixType),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "Tag",
        ),
      ),
    }),
  ),
);

export type CreateAccessGrantRequest = typeof CreateAccessGrantRequest.Type;

export const CreateAccessGrantResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      AccessGrantId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      AccessGrantArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
      Grantee: optionalKey(Grantee),
      AccessGrantsLocationId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      AccessGrantsLocationConfiguration: optionalKey(
        AccessGrantsLocationConfiguration,
      ),
      Permission: optionalKey(Permission),
      ApplicationArn: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
      GrantScope: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
    }),
  ),
);

export type CreateAccessGrantResult = typeof CreateAccessGrantResult.Type;

export const GetAccessGrantResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      AccessGrantId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      AccessGrantArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
      Grantee: optionalKey(Grantee),
      Permission: optionalKey(Permission),
      AccessGrantsLocationId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      AccessGrantsLocationConfiguration: optionalKey(
        AccessGrantsLocationConfiguration,
      ),
      GrantScope: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
      ApplicationArn: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    }),
  ),
);

export type GetAccessGrantResult = typeof GetAccessGrantResult.Type;

export const GetDataAccessResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Credentials: optionalKey(Credentials),
      MatchedGrantTarget: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
      Grantee: optionalKey(Grantee),
      MatchedInstanceArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    }),
  ),
);

export type GetDataAccessResult = typeof GetDataAccessResult.Type;

export const ListAccessGrantEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CreatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      AccessGrantId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      AccessGrantArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
      Grantee: optionalKey(Grantee),
      Permission: optionalKey(Permission),
      AccessGrantsLocationId: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
      AccessGrantsLocationConfiguration: optionalKey(
        AccessGrantsLocationConfiguration,
      ),
      GrantScope: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_6,
        ),
      ),
      ApplicationArn: optionalKey(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    }).annotate({ identifier: "ListAccessGrantEntry" }),
  ),
);

export type ListAccessGrantEntry = typeof ListAccessGrantEntry.Type;

export const CreateAccessPointRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      VpcConfiguration: optionalKey(VpcConfiguration),
      PublicAccessBlockConfiguration: optionalKey(
        PublicAccessBlockConfiguration,
      ),
      BucketAccountId: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
      Scope: optionalKey(Scope),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "Tag",
        ),
      ),
    }),
  ),
);

export type CreateAccessPointRequest = typeof CreateAccessPointRequest.Type;

export const GetAccessPointScopeResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Scope: optionalKey(Scope),
    }),
  ),
);

export type GetAccessPointScopeResult = typeof GetAccessPointScopeResult.Type;

export const PutAccessPointScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      Scope: Scope,
    }),
  ),
);

export type PutAccessPointScopeRequest = typeof PutAccessPointScopeRequest.Type;

export const CreateAccessPointForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ObjectLambdaAccessPointArn: optionalKey(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
        Alias: optionalKey(ObjectLambdaAccessPointAlias),
      }),
    ),
  );

export type CreateAccessPointForObjectLambdaResult =
  typeof CreateAccessPointForObjectLambdaResult.Type;

export const GetAccessPointForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Name: optionalKey(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(45),
            schemaPattern_11,
          ),
        ),
        PublicAccessBlockConfiguration: optionalKey(
          PublicAccessBlockConfiguration,
        ),
        CreationDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Alias: optionalKey(ObjectLambdaAccessPointAlias),
      }),
    ),
  );

export type GetAccessPointForObjectLambdaResult =
  typeof GetAccessPointForObjectLambdaResult.Type;

export const ObjectLambdaAccessPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(45),
      schemaPattern_11,
    ),
    ObjectLambdaAccessPointArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
    ),
    Alias: optionalKey(ObjectLambdaAccessPointAlias),
  }).annotate({ identifier: "ObjectLambdaAccessPoint" }),
);

export type ObjectLambdaAccessPoint = typeof ObjectLambdaAccessPoint.Type;

export const CreateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(BucketCannedACL),
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    CreateBucketConfiguration: optionalKey(CreateBucketConfiguration),
    GrantFullControl: optionalKey(Schema_String),
    GrantRead: optionalKey(Schema_String),
    GrantReadACP: optionalKey(Schema_String),
    GrantWrite: optionalKey(Schema_String),
    GrantWriteACP: optionalKey(Schema_String),
    ObjectLockEnabledForBucket: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OutpostId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
  }),
);

export type CreateBucketRequest = typeof CreateBucketRequest.Type;

export const CreateMultiRegionAccessPointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        ClientToken: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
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
    Struct({
      CreateMultiRegionAccessPointRequest: optionalKey(
        CreateMultiRegionAccessPointInput,
      ),
      DeleteMultiRegionAccessPointRequest: optionalKey(
        DeleteMultiRegionAccessPointInput,
      ),
      PutMultiRegionAccessPointPolicyRequest: optionalKey(
        PutMultiRegionAccessPointPolicyInput,
      ),
    }).annotate({ identifier: "AsyncRequestParameters" }),
  ),
);

export type AsyncRequestParameters = typeof AsyncRequestParameters.Type;

export const GetMultiRegionAccessPointResult = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AccessPoint: optionalKey(MultiRegionAccessPointReport),
      }),
    ),
);

export type GetMultiRegionAccessPointResult =
  typeof GetMultiRegionAccessPointResult.Type;

export const ListMultiRegionAccessPointsResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AccessPoints: optionalKey(
          awsXmlList(Schema_Array(MultiRegionAccessPointReport), "AccessPoint"),
        ),
        NextToken: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      }),
    ),
  );

export type ListMultiRegionAccessPointsResult =
  typeof ListMultiRegionAccessPointsResult.Type;

export const GetMultiRegionAccessPointPolicyResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Policy: optionalKey(MultiRegionAccessPointPolicyDocument),
      }),
    ),
  );

export type GetMultiRegionAccessPointPolicyResult =
  typeof GetMultiRegionAccessPointPolicyResult.Type;

export const PutBucketVersioningRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    MFA: optionalKey(Schema_String),
    VersioningConfiguration: VersioningConfiguration,
  }),
);

export type PutBucketVersioningRequest = typeof PutBucketVersioningRequest.Type;

export const S3SetObjectLegalHoldOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LegalHold: S3ObjectLockLegalHold,
    }).annotate({ identifier: "S3SetObjectLegalHoldOperation" }),
);

export type S3SetObjectLegalHoldOperation =
  typeof S3SetObjectLegalHoldOperation.Type;

export const JobManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Spec: JobManifestSpec,
    Location: JobManifestLocation,
  }).annotate({ identifier: "JobManifest" }),
);

export type JobManifest = typeof JobManifest.Type;

export const StorageLensGroupFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MatchAnyPrefix: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "Prefix"),
      ),
      MatchAnySuffix: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "Suffix"),
      ),
      MatchAnyTag: optionalKey(awsXmlList(Schema_Array(S3Tag), "Tag")),
      MatchObjectAge: optionalKey(MatchObjectAge),
      MatchObjectSize: optionalKey(MatchObjectSize),
      And: optionalKey(StorageLensGroupAndOperator),
      Or: optionalKey(StorageLensGroupOrOperator),
    }).annotate({ identifier: "StorageLensGroupFilter" }),
  ),
);

export type StorageLensGroupFilter = typeof StorageLensGroupFilter.Type;

export const JobListDescriptor = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      JobId: optionalKey(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(36),
          schemaPattern_13,
        ),
      ),
      Description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
      Operation: optionalKey(OperationName),
      Priority: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      Status: optionalKey(JobStatus),
      CreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TerminationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ProgressSummary: optionalKey(JobProgressSummary),
    }).annotate({ identifier: "JobListDescriptor" }),
  ),
);

export type JobListDescriptor = typeof JobListDescriptor.Type;

export const ObjectLambdaTransformationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Actions: awsXmlList(
        Schema_Array(ObjectLambdaTransformationConfigurationAction),
        "Action",
      ),
      ContentTransformation: ObjectLambdaContentTransformation,
    }).annotate({ identifier: "ObjectLambdaTransformationConfiguration" }),
  );

export type ObjectLambdaTransformationConfiguration =
  typeof ObjectLambdaTransformationConfiguration.Type;

export const S3SetObjectRetentionOperation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BypassGovernanceRetention: optionalKey(Schema_Boolean),
      Retention: S3Retention,
    }).annotate({ identifier: "S3SetObjectRetentionOperation" }),
);

export type S3SetObjectRetentionOperation =
  typeof S3SetObjectRetentionOperation.Type;

export const S3UpdateObjectEncryptionOperation =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ObjectEncryption: optionalKey(ObjectEncryption),
      }).annotate({ identifier: "S3UpdateObjectEncryptionOperation" }),
    ),
  );

export type S3UpdateObjectEncryptionOperation =
  typeof S3UpdateObjectEncryptionOperation.Type;

export const AsyncResponseDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MultiRegionAccessPointDetails: optionalKey(
        MultiRegionAccessPointsAsyncResponse,
      ),
      ErrorDetails: optionalKey(AsyncErrorDetails),
    }).annotate({ identifier: "AsyncResponseDetails" }),
  ),
);

export type AsyncResponseDetails = typeof AsyncResponseDetails.Type;

export const StorageLensCostAndUsageReportsPublish =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        PrefixLevel: optionalKey(StorageLensCostAndUsageReportsPrefixLevel),
      }).annotate({ identifier: "StorageLensCostAndUsageReportsPublish" }),
    ),
  );

export type StorageLensCostAndUsageReportsPublish =
  typeof StorageLensCostAndUsageReportsPublish.Type;

export const S3Grant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Grantee: optionalKey(S3Grantee),
      Permission: optionalKey(S3Permission),
    }).annotate({ identifier: "S3Grant" }),
  ),
);

export type S3Grant = typeof S3Grant.Type;

export const S3ManifestOutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExpectedManifestBucketOwner: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    ),
    Bucket: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
    ManifestPrefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    ),
    ManifestEncryption: optionalKey(GeneratedManifestEncryption),
    ManifestFormat: GeneratedManifestFormat,
  }).annotate({ identifier: "S3ManifestOutputLocation" }),
);

export type S3ManifestOutputLocation = typeof S3ManifestOutputLocation.Type;

export const JobManifestGeneratorFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EligibleForReplication: optionalKey(Schema_Boolean),
      CreatedAfter: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      CreatedBefore: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ObjectReplicationStatuses: optionalKey(
        awsXmlList(Schema_Array(ReplicationStatus), "member"),
      ),
      KeyNameConstraint: optionalKey(KeyNameConstraint),
      ObjectSizeGreaterThanBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectSizeLessThanBytes: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      MatchAnyStorageClass: optionalKey(
        awsXmlList(Schema_Array(S3StorageClass), "member"),
      ),
      MatchAnyObjectEncryption: optionalKey(
        awsXmlList(
          Schema_Array(ObjectEncryptionFilter).check(
            isMinLength(1),
            isMaxLength(1),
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
    Struct({
      SseKmsEncryptedObjects: optionalKey(SseKmsEncryptedObjects),
      ReplicaModifications: optionalKey(ReplicaModifications),
    }).annotate({ identifier: "SourceSelectionCriteria" }),
  ),
);

export type SourceSelectionCriteria = typeof SourceSelectionCriteria.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Account: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    ),
    Bucket: Schema_String,
    ReplicationTime: optionalKey(ReplicationTime),
    AccessControlTranslation: optionalKey(AccessControlTranslation),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    Metrics: optionalKey(Metrics),
    StorageClass: optionalKey(ReplicationStorageClass),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const S3BucketDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: Format,
    OutputSchemaVersion: OutputSchemaVersion,
    AccountId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
    Prefix: optionalKey(Schema_String),
    Encryption: optionalKey(StorageLensDataExportEncryption),
  }).annotate({ identifier: "S3BucketDestination" }),
);

export type S3BucketDestination = typeof S3BucketDestination.Type;

export const StorageLensTableDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IsEnabled: Schema_Boolean.annotate({ default: false }),
      Encryption: optionalKey(StorageLensDataExportEncryption),
    }).annotate({ identifier: "StorageLensTableDestination" }),
);

export type StorageLensTableDestination =
  typeof StorageLensTableDestination.Type;

export const PrefixLevel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StorageMetrics: PrefixLevelStorageMetrics,
  }).annotate({ identifier: "PrefixLevel" }),
);

export type PrefixLevel = typeof PrefixLevel.Type;

export const LifecycleRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Expiration: optionalKey(LifecycleExpiration),
    ID: optionalKey(Schema_String),
    Filter: optionalKey(LifecycleRuleFilter),
    Status: ExpirationStatus,
    Transitions: optionalKey(
      awsXmlList(Schema_Array(Transition), "Transition"),
    ),
    NoncurrentVersionTransitions: optionalKey(
      awsXmlList(
        Schema_Array(NoncurrentVersionTransition),
        "NoncurrentVersionTransition",
      ),
    ),
    NoncurrentVersionExpiration: optionalKey(NoncurrentVersionExpiration),
    AbortIncompleteMultipartUpload: optionalKey(AbortIncompleteMultipartUpload),
  }).annotate({ identifier: "LifecycleRule" }),
);

export type LifecycleRule = typeof LifecycleRule.Type;

export const ListAccessGrantsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(Schema_String),
      AccessGrantsList: optionalKey(
        awsXmlList(Schema_Array(ListAccessGrantEntry), "AccessGrant"),
      ),
    }),
  ),
);

export type ListAccessGrantsResult = typeof ListAccessGrantsResult.Type;

export const ListAccessPointsForObjectLambdaResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ObjectLambdaAccessPointList: optionalKey(
          awsXmlList(
            Schema_Array(ObjectLambdaAccessPoint),
            "ObjectLambdaAccessPoint",
          ),
        ),
        NextToken: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      }),
    ),
  );

export type ListAccessPointsForObjectLambdaResult =
  typeof ListAccessPointsForObjectLambdaResult.Type;

export const StorageLensGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    Filter: StorageLensGroupFilter,
    StorageLensGroupArn: optionalKey(
      Schema_String.check(
        isMinCodePoints(4),
        isMaxCodePoints(1024),
        schemaPattern_26,
      ),
    ),
  }).annotate({ identifier: "StorageLensGroup" }),
);

export type StorageLensGroup = typeof StorageLensGroup.Type;

export const ListJobsResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
      Jobs: optionalKey(awsXmlList(Schema_Array(JobListDescriptor), "member")),
    }),
  ),
);

export type ListJobsResult = typeof ListJobsResult.Type;

export const ObjectLambdaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SupportingAccessPoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_23,
    ),
    CloudWatchMetricsEnabled: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    AllowedFeatures: optionalKey(
      awsXmlList(Schema_Array(ObjectLambdaAllowedFeature), "AllowedFeature"),
    ),
    TransformationConfigurations: awsXmlList(
      Schema_Array(ObjectLambdaTransformationConfiguration),
      "TransformationConfiguration",
    ),
  }).annotate({ identifier: "ObjectLambdaConfiguration" }),
);

export type ObjectLambdaConfiguration = typeof ObjectLambdaConfiguration.Type;

export const AsyncOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Operation: optionalKey(AsyncOperationName),
      RequestTokenARN: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_15,
        ),
      ),
      RequestParameters: optionalKey(AsyncRequestParameters),
      RequestStatus: optionalKey(Schema_String),
      ResponseDetails: optionalKey(AsyncResponseDetails),
    }).annotate({ identifier: "AsyncOperation" }),
  ),
);

export type AsyncOperation = typeof AsyncOperation.Type;

export const S3CopyObjectOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TargetResource: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_32,
        ),
      ),
      CannedAccessControlList: optionalKey(S3CannedAccessControlList),
      AccessControlGrants: optionalKey(
        awsXmlList(Schema_Array(S3Grant), "member"),
      ),
      MetadataDirective: optionalKey(S3MetadataDirective),
      AnnotationDirective: optionalKey(S3AnnotationDirective),
      ModifiedSinceConstraint: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NewObjectMetadata: optionalKey(S3ObjectMetadata),
      NewObjectTagging: optionalKey(awsXmlList(Schema_Array(S3Tag), "member")),
      RedirectLocation: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
      RequesterPays: optionalKey(Schema_Boolean.annotate({ default: false })),
      StorageClass: optionalKey(S3StorageClass),
      UnModifiedSinceConstraint: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SSEAwsKmsKeyId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
      ),
      TargetKeyPrefix: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      ObjectLockLegalHoldStatus: optionalKey(S3ObjectLockLegalHoldStatus),
      ObjectLockMode: optionalKey(S3ObjectLockMode),
      ObjectLockRetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BucketKeyEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ChecksumAlgorithm: optionalKey(S3ChecksumAlgorithm),
      ObjectLockEventHold: optionalKey(S3ObjectLockEventHold),
      ObjectLockEventHoldDuration: optionalKey(S3ObjectLockEventHoldDuration),
    }).annotate({ identifier: "S3CopyObjectOperation" }),
  ),
);

export type S3CopyObjectOperation = typeof S3CopyObjectOperation.Type;

export const S3AccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Owner: S3ObjectOwner,
    Grants: optionalKey(awsXmlList(Schema_Array(S3Grant), "member")),
  }).annotate({ identifier: "S3AccessControlList" }),
);

export type S3AccessControlList = typeof S3AccessControlList.Type;

export const S3JobManifestGenerator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExpectedBucketOwner: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
    ),
    SourceBucket: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
    ManifestOutputLocation: optionalKey(S3ManifestOutputLocation),
    Filter: optionalKey(JobManifestGeneratorFilter),
    EnableManifestOutput: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "S3JobManifestGenerator" }),
);

export type S3JobManifestGenerator = typeof S3JobManifestGenerator.Type;

export const ReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ID: optionalKey(Schema_String),
    Priority: optionalKey(Schema_Number.check(Schema_isFinite())),
    Prefix: optionalKey(Schema_String),
    Filter: optionalKey(ReplicationRuleFilter),
    Status: ReplicationRuleStatus,
    SourceSelectionCriteria: optionalKey(SourceSelectionCriteria),
    ExistingObjectReplication: optionalKey(ExistingObjectReplication),
    Destination: Destination,
    DeleteMarkerReplication: optionalKey(DeleteMarkerReplication),
    Bucket: Schema_String,
  }).annotate({ identifier: "ReplicationRule" }),
);

export type ReplicationRule = typeof ReplicationRule.Type;

export const StorageLensDataExport = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      S3BucketDestination: optionalKey(S3BucketDestination),
      CloudWatchMetrics: optionalKey(CloudWatchMetrics),
      StorageLensTableDestination: optionalKey(StorageLensTableDestination),
    }).annotate({ identifier: "StorageLensDataExport" }),
  ),
);

export type StorageLensDataExport = typeof StorageLensDataExport.Type;

export const StorageLensExpandedPrefixesDataExport =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        S3BucketDestination: optionalKey(S3BucketDestination),
        StorageLensTableDestination: optionalKey(StorageLensTableDestination),
      }).annotate({ identifier: "StorageLensExpandedPrefixesDataExport" }),
    ),
  );

export type StorageLensExpandedPrefixesDataExport =
  typeof StorageLensExpandedPrefixesDataExport.Type;

export const BucketLevel = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ActivityMetrics: optionalKey(ActivityMetrics),
      PrefixLevel: optionalKey(PrefixLevel),
      AdvancedCostOptimizationMetrics: optionalKey(
        AdvancedCostOptimizationMetrics,
      ),
      AdvancedDataProtectionMetrics: optionalKey(AdvancedDataProtectionMetrics),
      DetailedStatusCodesMetrics: optionalKey(DetailedStatusCodesMetrics),
      AdvancedPerformanceMetrics: optionalKey(AdvancedPerformanceMetrics),
    }).annotate({ identifier: "BucketLevel" }),
  ),
);

export type BucketLevel = typeof BucketLevel.Type;

export const GetBucketLifecycleConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Rules: optionalKey(awsXmlList(Schema_Array(LifecycleRule), "Rule")),
      }),
    ),
  );

export type GetBucketLifecycleConfigurationResult =
  typeof GetBucketLifecycleConfigurationResult.Type;

export const LifecycleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Rules: optionalKey(awsXmlList(Schema_Array(LifecycleRule), "Rule")),
    }).annotate({ identifier: "LifecycleConfiguration" }),
  ),
);

export type LifecycleConfiguration = typeof LifecycleConfiguration.Type;

export const CreateStorageLensGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        StorageLensGroup: StorageLensGroup,
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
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
    Struct({
      StorageLensGroup: optionalKey(StorageLensGroup),
    }),
  ),
);

export type GetStorageLensGroupResult = typeof GetStorageLensGroupResult.Type;

export const UpdateStorageLensGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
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
      Struct({
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        Name: Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(45),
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
      Struct({
        Configuration: optionalKey(ObjectLambdaConfiguration),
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
      Struct({
        AsyncOperation: optionalKey(AsyncOperation),
      }),
    ),
  );

export type DescribeMultiRegionAccessPointOperationResult =
  typeof DescribeMultiRegionAccessPointOperationResult.Type;

export const S3AccessControlPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccessControlList: optionalKey(S3AccessControlList),
      CannedAccessControlList: optionalKey(S3CannedAccessControlList),
    }).annotate({ identifier: "S3AccessControlPolicy" }),
  ),
);

export type S3AccessControlPolicy = typeof S3AccessControlPolicy.Type;

export const JobManifestGenerator = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    Role: Schema_String,
    Rules: awsXmlList(Schema_Array(ReplicationRule), "Rule"),
  }).annotate({ identifier: "ReplicationConfiguration" }),
);

export type ReplicationConfiguration = typeof ReplicationConfiguration.Type;

export const AccountLevel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivityMetrics: optionalKey(ActivityMetrics),
    BucketLevel: BucketLevel,
    AdvancedCostOptimizationMetrics: optionalKey(
      AdvancedCostOptimizationMetrics,
    ),
    AdvancedDataProtectionMetrics: optionalKey(AdvancedDataProtectionMetrics),
    DetailedStatusCodesMetrics: optionalKey(DetailedStatusCodesMetrics),
    AdvancedPerformanceMetrics: optionalKey(AdvancedPerformanceMetrics),
    StorageLensGroupLevel: optionalKey(StorageLensGroupLevel),
  }).annotate({ identifier: "AccountLevel" }),
);

export type AccountLevel = typeof AccountLevel.Type;

export const PutBucketLifecycleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      LifecycleConfiguration: optionalKey(LifecycleConfiguration),
    }),
  );

export type PutBucketLifecycleConfigurationRequest =
  typeof PutBucketLifecycleConfigurationRequest.Type;

export const S3SetObjectAclOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccessControlPolicy: optionalKey(S3AccessControlPolicy),
    }).annotate({ identifier: "S3SetObjectAclOperation" }),
  ),
);

export type S3SetObjectAclOperation = typeof S3SetObjectAclOperation.Type;

export const GetBucketReplicationResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationConfiguration: optionalKey(ReplicationConfiguration),
    }),
  ),
);

export type GetBucketReplicationResult = typeof GetBucketReplicationResult.Type;

export const PutBucketReplicationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      Bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ReplicationConfiguration: ReplicationConfiguration,
    }),
);

export type PutBucketReplicationRequest =
  typeof PutBucketReplicationRequest.Type;

export const StorageLensConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    AccountLevel: AccountLevel,
    Include: optionalKey(Include),
    Exclude: optionalKey(Exclude),
    DataExport: optionalKey(StorageLensDataExport),
    ExpandedPrefixesDataExport: optionalKey(
      StorageLensExpandedPrefixesDataExport,
    ),
    CostAndUsageReportsPublish: optionalKey(
      StorageLensCostAndUsageReportsPublish,
    ),
    IsEnabled: Schema_Boolean.annotate({ default: false }),
    AwsOrg: optionalKey(StorageLensAwsOrg),
    StorageLensArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_29,
      ),
    ),
    PrefixDelimiter: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1)),
    ),
    IntAccessTiers: optionalKey(IntAccessTiers),
  }).annotate({ identifier: "StorageLensConfiguration" }),
);

export type StorageLensConfiguration = typeof StorageLensConfiguration.Type;

export const JobOperation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LambdaInvoke: optionalKey(LambdaInvokeOperation),
      S3PutObjectCopy: optionalKey(S3CopyObjectOperation),
      S3PutObjectAcl: optionalKey(S3SetObjectAclOperation),
      S3PutObjectTagging: optionalKey(S3SetObjectTaggingOperation),
      S3DeleteObjectTagging: optionalKey(S3DeleteObjectTaggingOperation),
      S3InitiateRestoreObject: optionalKey(S3InitiateRestoreObjectOperation),
      S3PutObjectLegalHold: optionalKey(S3SetObjectLegalHoldOperation),
      S3PutObjectRetention: optionalKey(S3SetObjectRetentionOperation),
      S3ReplicateObject: optionalKey(S3ReplicateObjectOperation),
      S3ComputeObjectChecksum: optionalKey(S3ComputeObjectChecksumOperation),
      S3UpdateObjectEncryption: optionalKey(S3UpdateObjectEncryptionOperation),
    }).annotate({ identifier: "JobOperation" }),
  ),
);

export type JobOperation = typeof JobOperation.Type;

export const GetStorageLensConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        StorageLensConfiguration: optionalKey(StorageLensConfiguration),
      }),
    ),
  );

export type GetStorageLensConfigurationResult =
  typeof GetStorageLensConfigurationResult.Type;

export const PutStorageLensConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ConfigId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
        AccountId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
          schemaPattern,
        ),
        StorageLensConfiguration: StorageLensConfiguration,
        Tags: optionalKey(awsXmlList(Schema_Array(StorageLensTag), "Tag")),
      }),
    ),
  );

export type PutStorageLensConfigurationRequest =
  typeof PutStorageLensConfigurationRequest.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AccountId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      ConfirmationRequired: optionalKey(Schema_Boolean),
      Operation: JobOperation,
      Report: JobReport,
      ClientRequestToken: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Manifest: optionalKey(JobManifest),
      Description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
      Priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
      RoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(S3Tag), "member")),
      ManifestGenerator: optionalKey(JobManifestGenerator),
    }),
  ),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const JobDescriptor = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      JobId: optionalKey(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(36),
          schemaPattern_13,
        ),
      ),
      ConfirmationRequired: optionalKey(Schema_Boolean),
      Description: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
      JobArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_27,
        ),
      ),
      Status: optionalKey(JobStatus),
      Manifest: optionalKey(JobManifest),
      Operation: optionalKey(JobOperation),
      Priority: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
      ProgressSummary: optionalKey(JobProgressSummary),
      StatusUpdateReason: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
      FailureReasons: optionalKey(
        awsXmlList(Schema_Array(JobFailure), "member"),
      ),
      Report: optionalKey(JobReport),
      CreationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      TerminationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      RoleArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
      SuspendedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      SuspendedCause: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      ManifestGenerator: optionalKey(JobManifestGenerator),
      GeneratedManifestDescriptor: optionalKey(S3GeneratedManifestDescriptor),
    }).annotate({ identifier: "JobDescriptor" }),
  ),
);

export type JobDescriptor = typeof JobDescriptor.Type;

export const DescribeJobResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Job: optionalKey(JobDescriptor),
    }),
  ),
);

export type DescribeJobResult = typeof DescribeJobResult.Type;
